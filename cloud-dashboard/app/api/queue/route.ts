import { NextResponse } from "next/server";
import { verifyDashboardPin } from "@/lib/github";
import { isUpstashConfigured } from "@/lib/redis";
import { listRecentWorkflowRuns, type RawDispatchInput } from "@/lib/renderDispatch";
import {
  advanceRenderQueue,
  clearCompletedQueueItems,
  deleteQueueItemById,
  enqueueRenderItem,
  getRenderQueueState,
  reconcileRunningQueueItems,
  reorderPendingQueueItem,
  saveRenderQueueItems,
  setRenderQueuePaused,
} from "@/lib/renderQueue";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const state = await getRenderQueueState();
    let items = state.items;

    // Khi có job đang `running`, tự đối chiếu nhẹ trạng thái & runId thật từ GitHub Actions
    if (state.redisEnabled && items.some((it) => it.status === "running")) {
      const runsRes = await listRecentWorkflowRuns(10);
      if (runsRes.ok) {
        const reconciled = await reconcileRunningQueueItems(items, runsRes.runs);
        items = reconciled.items;
        if (reconciled.changed) {
          await saveRenderQueueItems(items);
        }
      }
    }

    return NextResponse.json(
      {
        ok: true,
        items,
        paused: state.paused,
        redisEnabled: state.redisEnabled,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        items: [],
        paused: false,
        redisEnabled: isUpstashConfigured(),
        error:
          err instanceof Error
            ? err.message
            : "Không thể đọc trạng thái Hàng đợi Render.",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(req: Request) {
  const pinCheck = verifyDashboardPin(req);
  if (!pinCheck.ok) {
    return NextResponse.json(
      { ok: false, error: pinCheck.error },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  let body: RawDispatchInput;
  try {
    body = (await req.json()) as RawDispatchInput;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Body JSON gửi lên không hợp lệ." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const result = await enqueueRenderItem(body);
  return NextResponse.json(
    {
      ok: result.ok,
      item: result.item,
      autoStarted: Boolean(result.autoStarted),
      items: result.items,
      paused: result.paused,
      redisEnabled: result.redisEnabled,
      message: result.message,
      error: result.error,
    },
    { status: result.status, headers: NO_STORE_HEADERS }
  );
}

interface PatchQueueBody {
  paused?: boolean;
  action?: "moveUp" | "moveDown";
  id?: string;
  moveUp?: string;
  moveDown?: string;
}

export async function PATCH(req: Request) {
  const pinCheck = verifyDashboardPin(req);
  if (!pinCheck.ok) {
    return NextResponse.json(
      { ok: false, error: pinCheck.error },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!isUpstashConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        items: [],
        paused: false,
        redisEnabled: false,
        error: "Upstash Redis chưa được cấu hình trên server.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  let body: PatchQueueBody;
  try {
    body = (await req.json()) as PatchQueueBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Body JSON gửi lên không hợp lệ." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // 1. Bật / tắt trạng thái tạm dừng hàng đợi
  if (typeof body.paused === "boolean") {
    const saved = await setRenderQueuePaused(body.paused);
    if (!saved) {
      return NextResponse.json(
        { ok: false, error: "Không thể lưu trạng thái tạm dừng trên Redis." },
        { status: 500, headers: NO_STORE_HEADERS }
      );
    }

    // Nếu vừa bấm "Tiếp tục" (paused=false) và đang rảnh -> thử tự chạy job chờ đầu tiên ngay
    if (!body.paused) {
      const adv = await advanceRenderQueue();
      return NextResponse.json(
        {
          ok: true,
          items: adv.items,
          paused: adv.paused,
          advanced: adv.advanced,
          redisEnabled: true,
          message: adv.advanced
            ? "Đã tiếp tục hàng đợi và tự động bắt đầu video kế tiếp!"
            : "Đã tiếp tục hàng đợi Render.",
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const state = await getRenderQueueState();
    return NextResponse.json(
      {
        ok: true,
        items: state.items,
        paused: state.paused,
        advanced: false,
        redisEnabled: true,
        message: "Đã tạm dừng hàng đợi Render (video đang chạy vẫn tiếp tục).",
      },
      { headers: NO_STORE_HEADERS }
    );
  }

  // 2. Đổi thứ tự item đang `pending` (moveUp / moveDown)
  const direction: "moveUp" | "moveDown" | null =
    body.action === "moveUp" || body.action === "moveDown"
      ? body.action
      : typeof body.moveUp === "string"
      ? "moveUp"
      : typeof body.moveDown === "string"
      ? "moveDown"
      : null;

  const targetId =
    typeof body.id === "string"
      ? body.id.trim()
      : typeof body.moveUp === "string"
      ? body.moveUp.trim()
      : typeof body.moveDown === "string"
      ? body.moveDown.trim()
      : "";

  if (!direction || !targetId) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Thiếu tham số hợp lệ (hỗ trợ { paused: boolean } hoặc { action: 'moveUp' | 'moveDown', id }).",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const reordered = await reorderPendingQueueItem(targetId, direction);
  return NextResponse.json(
    {
      ok: reordered.ok,
      items: reordered.items,
      paused: reordered.paused,
      redisEnabled: true,
      error: reordered.error,
    },
    { status: reordered.status, headers: NO_STORE_HEADERS }
  );
}

export async function DELETE(req: Request) {
  const pinCheck = verifyDashboardPin(req);
  if (!pinCheck.ok) {
    return NextResponse.json(
      { ok: false, error: pinCheck.error },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!isUpstashConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        items: [],
        paused: false,
        redisEnabled: false,
        error: "Upstash Redis chưa được cấu hình trên server.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const url = new URL(req.url);
  let id = (url.searchParams.get("id") || "").trim();
  let clearCompleted = url.searchParams.get("clearCompleted") === "true";

  if (!id && !clearCompleted) {
    try {
      const body = (await req.json()) as {
        id?: string;
        clearCompleted?: boolean;
      };
      if (typeof body?.id === "string") id = body.id.trim();
      if (body?.clearCompleted === true) clearCompleted = true;
    } catch {
      // ignore empty body
    }
  }

  if (clearCompleted) {
    const cleared = await clearCompletedQueueItems();
    return NextResponse.json(
      {
        ok: cleared.ok,
        items: cleared.items,
        paused: cleared.paused,
        removedCount: cleared.removedCount,
        redisEnabled: true,
        message:
          cleared.removedCount > 0
            ? `Đã dọn ${cleared.removedCount} mục đã xong/lỗi khỏi hàng đợi.`
            : "Không có mục đã xong/lỗi nào để dọn.",
        error: cleared.error,
      },
      { status: cleared.status, headers: NO_STORE_HEADERS }
    );
  }

  if (!id) {
    return NextResponse.json(
      {
        ok: false,
        error: "Thiếu tham số id hoặc clearCompleted=true.",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const deleted = await deleteQueueItemById(id);
  return NextResponse.json(
    {
      ok: deleted.ok,
      items: deleted.items,
      paused: deleted.paused,
      removedCount: deleted.removedCount,
      redisEnabled: true,
      error: deleted.error,
    },
    { status: deleted.status, headers: NO_STORE_HEADERS }
  );
}
