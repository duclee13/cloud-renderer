import crypto from "node:crypto";
import type {
  RenderQueueItem,
  RenderQueueItemStatus,
  WorkflowRunSummary,
} from "@/lib/github";
import { isUpstashConfigured, redisCommand, redisPipeline } from "@/lib/redis";
import {
  dispatchRenderWorkflow,
  getWorkflowRunById,
  getWorkflowRunJobs,
  isWorkflowRunActiveStatus,
  listRecentWorkflowRuns,
  normalizeDispatchInput,
  tryFindDispatchedRunId,
  type RawDispatchInput,
} from "@/lib/renderDispatch";

export const QUEUE_ITEMS_KEY = "render_queue:items";
export const QUEUE_PAUSED_KEY = "render_queue:paused";
export const QUEUE_DISPATCH_LOCK_KEY = "render_queue:dispatch_lock";
const DISPATCH_LOCK_TTL_SEC = 30;
const MAX_QUEUE_ITEMS = 50;
const AUTO_ADVANCE_STEP_PATTERN = /Auto-Advance Render Queue/i;

export interface RenderQueueState {
  items: RenderQueueItem[];
  paused: boolean;
  redisEnabled: boolean;
}

function isValidQueueStatus(s: unknown): s is RenderQueueItemStatus {
  return (
    s === "pending" || s === "running" || s === "completed" || s === "failed"
  );
}

function parseQueueItems(raw: unknown): RenderQueueItem[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const out: RenderQueueItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const item = entry as Partial<RenderQueueItem>;
      if (
        typeof item.id !== "string" ||
        typeof item.jsonFile !== "string" ||
        typeof item.outputName !== "string" ||
        !isValidQueueStatus(item.status)
      ) {
        continue;
      }
      out.push({
        id: item.id,
        jsonFile: item.jsonFile,
        vmCount:
          typeof item.vmCount === "number" && Number.isFinite(item.vmCount)
            ? item.vmCount
            : 20,
        quality: item.quality || "1080p",
        fps: item.fps || 45,
        outputName: item.outputName,
        previewOnly: Boolean(item.previewOnly),
        status: item.status,
        runId:
          typeof item.runId === "number" && Number.isFinite(item.runId)
            ? item.runId
            : undefined,
        createdAt:
          typeof item.createdAt === "string"
            ? item.createdAt
            : new Date().toISOString(),
        startedAt:
          typeof item.startedAt === "string" ? item.startedAt : undefined,
        completedAt:
          typeof item.completedAt === "string" ? item.completedAt : undefined,
        error: typeof item.error === "string" ? item.error : undefined,
      });
    }
    return out;
  } catch {
    return [];
  }
}

export async function getRenderQueueState(): Promise<RenderQueueState> {
  const redisEnabled = isUpstashConfigured();
  if (!redisEnabled) {
    return { items: [], paused: false, redisEnabled: false };
  }

  const pipe = await redisPipeline([
    ["GET", QUEUE_ITEMS_KEY],
    ["GET", QUEUE_PAUSED_KEY],
  ]);

  if (!pipe.ok) {
    return { items: [], paused: false, redisEnabled: true };
  }

  const items = parseQueueItems(pipe.results[0]?.result);
  const pausedRaw = pipe.results[1]?.result;
  const paused = pausedRaw === "1" || pausedRaw === "true" || pausedRaw === true;

  return { items, paused, redisEnabled: true };
}

export async function saveRenderQueueItems(
  items: RenderQueueItem[]
): Promise<boolean> {
  const trimmed = items.slice(-MAX_QUEUE_ITEMS);
  const res = await redisCommand(["SET", QUEUE_ITEMS_KEY, JSON.stringify(trimmed)]);
  return res.ok;
}

export async function setRenderQueuePaused(paused: boolean): Promise<boolean> {
  const res = await redisCommand(["SET", QUEUE_PAUSED_KEY, paused ? "1" : "0"]);
  return res.ok;
}

/**
 * Chiếm Redis distributed lock chống bắn trùng job: `SET render_queue:dispatch_lock <token> NX EX 30`.
 */
export async function acquireQueueDispatchLock(
  ttlSec = DISPATCH_LOCK_TTL_SEC
): Promise<string | null> {
  const token = crypto.randomUUID();
  const res = await redisCommand<string>([
    "SET",
    QUEUE_DISPATCH_LOCK_KEY,
    token,
    "NX",
    "EX",
    ttlSec,
  ]);
  if (res.ok && res.result === "OK") {
    return token;
  }
  return null;
}

export async function releaseQueueDispatchLock(token: string): Promise<void> {
  const current = await redisCommand<string>(["GET", QUEUE_DISPATCH_LOCK_KEY]);
  if (current.ok && current.result === token) {
    await redisCommand(["DEL", QUEUE_DISPATCH_LOCK_KEY]);
  }
}

/**
 * Xác minh trực tiếp qua GitHub Jobs API xem `completedRunId` có thật sự đã chạy xong toàn bộ
 * render/upload và chỉ còn duy nhất step cuối "Auto-Advance Render Queue" đang chạy hay không.
 * Ngăn hoàn toàn giả mạo webhook trong lúc run vẫn đang render giữa chừng.
 */
async function verifyFinishingRunFromGitHub(
  runId: number,
  reportedConclusion?: string
): Promise<{
  isFinishingFinalStep: boolean;
  finalStatus: "completed" | "failed";
  error?: string;
}> {
  const jobs = await getWorkflowRunJobs(runId);
  if (!jobs || jobs.length === 0) {
    return { isFinishingFinalStep: false, finalStatus: "failed" };
  }

  const activeJobs = jobs.filter((j) => j.status !== "completed");
  if (activeJobs.length > 1) {
    return { isFinishingFinalStep: false, finalStatus: "failed" };
  }

  let hasAnyFailure =
    reportedConclusion === "failure" || reportedConclusion === "cancelled";

  for (const job of jobs) {
    if (job.status === "completed") {
      if (
        job.conclusion &&
        job.conclusion !== "success" &&
        job.conclusion !== "skipped" &&
        job.conclusion !== "neutral"
      ) {
        hasAnyFailure = true;
      }
      continue;
    }

    // Active job duy nhất phải đang ở đúng step thông báo Auto-Advance cuối cùng
    const steps = Array.isArray(job.steps) ? job.steps : [];
    const activeSteps = steps.filter((s) => s.status !== "completed");
    if (activeSteps.length === 0) {
      continue;
    }

    const inProgressSteps = steps.filter((s) => s.status === "in_progress");
    const hasAutoAdvanceActive = inProgressSteps.some((s) =>
      AUTO_ADVANCE_STEP_PATTERN.test(s.name)
    );
    if (!hasAutoAdvanceActive) {
      return { isFinishingFinalStep: false, finalStatus: "failed" };
    }

    // Đảm bảo không còn step render nào phía sau Auto-Advance (ngoại trừ các step post-checkout/complete job)
    const autoStepNumber =
      inProgressSteps.find((s) => AUTO_ADVANCE_STEP_PATTERN.test(s.name))
        ?.number ?? 0;
    const blockingPriorStep = steps.some(
      (s) => s.number < autoStepNumber && s.status !== "completed"
    );
    if (blockingPriorStep) {
      return { isFinishingFinalStep: false, finalStatus: "failed" };
    }

    const failedPriorStep = steps.some(
      (s) =>
        s.number < autoStepNumber &&
        s.conclusion &&
        s.conclusion !== "success" &&
        s.conclusion !== "skipped" &&
        s.conclusion !== "neutral"
    );
    if (failedPriorStep) {
      hasAnyFailure = true;
    }
  }

  return {
    isFinishingFinalStep: true,
    finalStatus: hasAnyFailure ? "failed" : "completed",
    error: hasAnyFailure ? "Workflow trên GitHub kết thúc với trạng thái lỗi." : undefined,
  };
}

function resolveRunConclusionStatus(run: WorkflowRunSummary): {
  status: "completed" | "failed";
  error?: string;
} {
  if (run.conclusion === "success") {
    return { status: "completed" };
  }
  if (run.conclusion === "cancelled") {
    return { status: "failed", error: "Workflow đã bị hủy trên GitHub Actions." };
  }
  return {
    status: "failed",
    error: `Workflow kết thúc thất bại (${run.conclusion || "failure"}).`,
  };
}

/**
 * Đối chiếu các item đang `running` trong hàng đợi với trạng thái thực tế trên GitHub Actions.
 */
export async function reconcileRunningQueueItems(
  items: RenderQueueItem[],
  recentRuns: WorkflowRunSummary[],
  finishingRunOverride?: {
    runId: number;
    finalStatus: "completed" | "failed";
    error?: string;
  }
): Promise<{ items: RenderQueueItem[]; changed: boolean }> {
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  let changed = false;

  const runsById = new Map<number, WorkflowRunSummary>();
  for (const r of recentRuns) {
    runsById.set(r.id, r);
  }

  const nextItems: RenderQueueItem[] = [];

  for (const item of items) {
    if (item.status !== "running") {
      nextItems.push(item);
      continue;
    }

    let matchedRun: WorkflowRunSummary | null = null;
    if (typeof item.runId === "number") {
      matchedRun =
        runsById.get(item.runId) ?? (await getWorkflowRunById(item.runId));
    } else if (item.startedAt) {
      const startMs = Date.parse(item.startedAt);
      if (Number.isFinite(startMs)) {
        // Khớp run mới nhất được khởi tạo quanh thời điểm item bắt đầu chạy
        const candidate = recentRuns.find((r) => {
          const cMs = Date.parse(r.createdAt);
          return Number.isFinite(cMs) && cMs >= startMs - 25_000;
        });
        if (candidate) {
          matchedRun = candidate;
        }
      }
    }

    if (
      finishingRunOverride &&
      ((typeof item.runId === "number" &&
        item.runId === finishingRunOverride.runId) ||
        (matchedRun && matchedRun.id === finishingRunOverride.runId) ||
        (!item.runId && !matchedRun))
    ) {
      changed = true;
      nextItems.push({
        ...item,
        runId: item.runId ?? finishingRunOverride.runId,
        status: finishingRunOverride.finalStatus,
        completedAt: nowIso,
        error: finishingRunOverride.error,
      });
      continue;
    }

    if (matchedRun) {
      const needsRunIdBackfill = item.runId !== matchedRun.id;
      if (isWorkflowRunActiveStatus(matchedRun.status)) {
        if (needsRunIdBackfill) {
          changed = true;
          nextItems.push({ ...item, runId: matchedRun.id });
        } else {
          nextItems.push(item);
        }
        continue;
      }

      // Run đã hoàn tất / lỗi / hủy trên GitHub
      const resolved = resolveRunConclusionStatus(matchedRun);
      changed = true;
      nextItems.push({
        ...item,
        runId: matchedRun.id,
        status: resolved.status,
        completedAt: matchedRun.updatedAt || nowIso,
        error: resolved.error,
      });
      continue;
    }

    // Chưa tìm thấy run trên GitHub: chờ tối đa 60s để GitHub lập chỉ mục run mới
    const startedMs = item.startedAt ? Date.parse(item.startedAt) : 0;
    const ageMs = Number.isFinite(startedMs) ? nowMs - startedMs : 999_999;
    if (ageMs < 60_000) {
      nextItems.push(item);
    } else {
      changed = true;
      nextItems.push({
        ...item,
        status: "failed",
        completedAt: nowIso,
        error: "Không tìm thấy workflow run tương ứng trên GitHub Actions.",
      });
    }
  }

  return { items: nextItems, changed };
}

export interface AdvanceQueueOptions {
  completedRunId?: number;
  conclusion?: string;
}

export interface AdvanceQueueResult {
  ok: boolean;
  advanced: boolean;
  reason:
    | "dispatched"
    | "busy"
    | "paused"
    | "empty"
    | "locked"
    | "redis_unconfigured"
    | "github_error"
    | "dispatch_failed";
  dispatchedItem?: RenderQueueItem;
  items: RenderQueueItem[];
  paused: boolean;
  redisEnabled: boolean;
  error?: string;
}

/**
 * Lõi Auto-Advance (dùng chung cho POST /api/queue, PATCH /api/queue khi tiếp tục,
 * Lớp 1 Browser polling, và Lớp 2 GitHub Actions webhook cuối Stage 3):
 *   1. Kiểm tra trực tiếp GitHub Actions API xem còn run nào active không.
 *   2. Cập nhật trạng thái item `running` trước đó thành `completed` / `failed`.
 *   3. Kiểm tra `paused === false` & còn item `pending`.
 *   4. Chiếm Redis lock `SET NX EX 30` chống bắn trùng tuyệt đối.
 *   5. Lấy item `pending` đầu tiên -> dispatch GitHub Actions -> lưu trạng thái `running` (+ `runId`).
 */
export async function advanceRenderQueue(
  options: AdvanceQueueOptions = {}
): Promise<AdvanceQueueResult> {
  if (!isUpstashConfigured()) {
    return {
      ok: false,
      advanced: false,
      reason: "redis_unconfigured",
      items: [],
      paused: false,
      redisEnabled: false,
      error: "Upstash Redis chưa được cấu hình (thiếu UPSTASH_REDIS_REST_URL / TOKEN).",
    };
  }

  const initialState = await getRenderQueueState();

  // 1. Luôn kiểm tra trực tiếp trạng thái thực tế trên GitHub Actions API
  const runsRes = await listRecentWorkflowRuns(15);
  if (!runsRes.ok) {
    return {
      ok: false,
      advanced: false,
      reason: "github_error",
      items: initialState.items,
      paused: initialState.paused,
      redisEnabled: true,
      error: runsRes.error || "Không thể kiểm tra trạng thái GitHub Actions.",
    };
  }

  const recentRuns = runsRes.runs;
  const activeRuns = recentRuns.filter((r) =>
    isWorkflowRunActiveStatus(r.status)
  );

  let finishingRunOverride:
    | {
        runId: number;
        finalStatus: "completed" | "failed";
        error?: string;
      }
    | undefined;

  if (activeRuns.length > 0) {
    // Trường hợp đặc biệt Lớp 2: chính workflow đang chạy step cuối cùng gọi curl /api/queue/advance
    const singleMatchingRun =
      activeRuns.length === 1 &&
      typeof options.completedRunId === "number" &&
      activeRuns[0].id === options.completedRunId;

    if (singleMatchingRun && options.completedRunId) {
      const verified = await verifyFinishingRunFromGitHub(
        options.completedRunId,
        options.conclusion
      );
      if (verified.isFinishingFinalStep) {
        finishingRunOverride = {
          runId: options.completedRunId,
          finalStatus: verified.finalStatus,
          error: verified.error,
        };
      }
    }

    if (!finishingRunOverride) {
      // Vẫn còn ít nhất 1 workflow run đang render/queued -> đối chiếu runId nếu cần rồi trả về busy
      const reconciled = await reconcileRunningQueueItems(
        initialState.items,
        recentRuns
      );
      if (reconciled.changed) {
        await saveRenderQueueItems(reconciled.items);
      }
      return {
        ok: true,
        advanced: false,
        reason: "busy",
        items: reconciled.items,
        paused: initialState.paused,
        redisEnabled: true,
      };
    }
  }

  // 2. Cập nhật item `running` trước đó thành completed / failed theo kết quả run thực tế
  const preReconciled = await reconcileRunningQueueItems(
    initialState.items,
    recentRuns,
    finishingRunOverride
  );
  if (preReconciled.changed) {
    await saveRenderQueueItems(preReconciled.items);
  }

  // Nếu vẫn còn item `running` chưa hết 60s grace period -> coi như busy
  if (preReconciled.items.some((it) => it.status === "running")) {
    return {
      ok: true,
      advanced: false,
      reason: "busy",
      items: preReconciled.items,
      paused: initialState.paused,
      redisEnabled: true,
    };
  }

  // 3. Kiểm tra cờ tạm dừng & item pending
  if (initialState.paused) {
    return {
      ok: true,
      advanced: false,
      reason: "paused",
      items: preReconciled.items,
      paused: true,
      redisEnabled: true,
    };
  }

  if (!preReconciled.items.some((it) => it.status === "pending")) {
    return {
      ok: true,
      advanced: false,
      reason: "empty",
      items: preReconciled.items,
      paused: false,
      redisEnabled: true,
    };
  }

  // 4. Chiếm Redis lock `SET NX EX 30` đảm bảo tuyệt đối không bắn trùng job
  const lockToken = await acquireQueueDispatchLock(DISPATCH_LOCK_TTL_SEC);
  if (!lockToken) {
    return {
      ok: true,
      advanced: false,
      reason: "locked",
      items: preReconciled.items,
      paused: initialState.paused,
      redisEnabled: true,
    };
  }

  let keepLockAfterDispatch = false;
  try {
    // Double-check state ngay sau khi giữ lock
    const lockedState = await getRenderQueueState();
    const lockedReconciled = await reconcileRunningQueueItems(
      lockedState.items,
      recentRuns,
      finishingRunOverride
    );
    const items = lockedReconciled.items;

    if (lockedState.paused) {
      if (lockedReconciled.changed) await saveRenderQueueItems(items);
      return {
        ok: true,
        advanced: false,
        reason: "paused",
        items,
        paused: true,
        redisEnabled: true,
      };
    }

    if (items.some((it) => it.status === "running")) {
      return {
        ok: true,
        advanced: false,
        reason: "busy",
        items,
        paused: false,
        redisEnabled: true,
      };
    }

    const nextIdx = items.findIndex((it) => it.status === "pending");
    if (nextIdx === -1) {
      if (lockedReconciled.changed) await saveRenderQueueItems(items);
      return {
        ok: true,
        advanced: false,
        reason: "empty",
        items,
        paused: false,
        redisEnabled: true,
      };
    }

    const target = items[nextIdx];
    const normalized = normalizeDispatchInput({
      jsonFile: target.jsonFile,
      vmCount: target.vmCount,
      quality: target.quality,
      fps: target.fps,
      outputName: target.outputName,
      previewOnly: target.previewOnly,
    });

    if (!normalized.ok) {
      const failedItem: RenderQueueItem = {
        ...target,
        status: "failed",
        completedAt: new Date().toISOString(),
        error: normalized.error,
      };
      const updated = [...items];
      updated[nextIdx] = failedItem;
      await saveRenderQueueItems(updated);
      return {
        ok: false,
        advanced: false,
        reason: "dispatch_failed",
        items: updated,
        paused: false,
        redisEnabled: true,
        error: normalized.error,
      };
    }

    const existingRunIds = new Set(recentRuns.map((r) => r.id));
    const dispatchedAtMs = Date.now();
    const dispatchRes = await dispatchRenderWorkflow(normalized.params);

    if (!dispatchRes.ok) {
      const failedItem: RenderQueueItem = {
        ...target,
        status: "failed",
        completedAt: new Date().toISOString(),
        error: dispatchRes.error,
      };
      const updated = [...items];
      updated[nextIdx] = failedItem;
      await saveRenderQueueItems(updated);
      return {
        ok: false,
        advanced: false,
        reason: "dispatch_failed",
        items: updated,
        paused: false,
        redisEnabled: true,
        error: dispatchRes.error,
      };
    }

    // Dispatch thành công -> giữ lock 30s để ngăn bắn trùng trong lúc GitHub khởi tạo run mới!
    keepLockAfterDispatch = true;
    const detectedRunId = await tryFindDispatchedRunId(
      dispatchedAtMs,
      existingRunIds
    );

    const runningItem: RenderQueueItem = {
      ...target,
      jsonFile: normalized.params.episodeFile,
      vmCount: normalized.params.vmCount,
      quality: normalized.params.quality,
      fps: normalized.params.fps,
      outputName: normalized.params.outputName,
      previewOnly: normalized.params.previewOnly,
      status: "running",
      runId: detectedRunId ?? undefined,
      startedAt: new Date(dispatchedAtMs).toISOString(),
      completedAt: undefined,
      error: undefined,
    };

    const updated = [...items];
    updated[nextIdx] = runningItem;
    await saveRenderQueueItems(updated);

    return {
      ok: true,
      advanced: true,
      reason: "dispatched",
      dispatchedItem: runningItem,
      items: updated,
      paused: false,
      redisEnabled: true,
    };
  } finally {
    if (!keepLockAfterDispatch) {
      await releaseQueueDispatchLock(lockToken);
    }
  }
}

export async function enqueueRenderItem(input: RawDispatchInput): Promise<{
  ok: boolean;
  status: number;
  item?: RenderQueueItem;
  autoStarted?: boolean;
  items: RenderQueueItem[];
  paused: boolean;
  redisEnabled: boolean;
  message?: string;
  error?: string;
}> {
  if (!isUpstashConfigured()) {
    return {
      ok: false,
      status: 503,
      items: [],
      paused: false,
      redisEnabled: false,
      error:
        "Chưa cấu hình Upstash Redis trên server (cần UPSTASH_REDIS_REST_URL và UPSTASH_REDIS_REST_TOKEN để dùng Hàng đợi Render).",
    };
  }

  const normalized = normalizeDispatchInput(input);
  if (!normalized.ok) {
    const state = await getRenderQueueState();
    return {
      ok: false,
      status: 400,
      items: state.items,
      paused: state.paused,
      redisEnabled: true,
      error: normalized.error,
    };
  }

  const { params } = normalized;
  const state = await getRenderQueueState();
  const newItem: RenderQueueItem = {
    id: crypto.randomUUID(),
    jsonFile: params.episodeFile,
    vmCount: params.vmCount,
    quality: params.quality,
    fps: params.fps,
    outputName: params.outputName,
    previewOnly: params.previewOnly,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  const updatedItems = [...state.items, newItem];
  const saved = await saveRenderQueueItems(updatedItems);
  if (!saved) {
    return {
      ok: false,
      status: 500,
      items: state.items,
      paused: state.paused,
      redisEnabled: true,
      error: "Không thể lưu hàng đợi vào Upstash Redis.",
    };
  }

  // Nếu hàng đợi không tạm dừng, thử gọi advance ngay (sẽ tự chạy nếu GitHub đang rảnh!)
  let autoStarted = false;
  let finalItems = updatedItems;
  let finalPaused = state.paused;
  let finalItem = newItem;

  if (!state.paused) {
    const adv = await advanceRenderQueue();
    finalItems = adv.items;
    finalPaused = adv.paused;
    const refreshed = finalItems.find((it) => it.id === newItem.id);
    if (refreshed) finalItem = refreshed;
    autoStarted = Boolean(adv.advanced && adv.dispatchedItem?.id === newItem.id);
  }

  const shortName = params.episodeFile.replace(/^episodes\//, "");
  return {
    ok: true,
    status: 200,
    item: finalItem,
    autoStarted,
    items: finalItems,
    paused: finalPaused,
    redisEnabled: true,
    message: autoStarted
      ? `Đã thêm ${shortName} vào hàng đợi và tự động bắt đầu Render ngay!`
      : state.paused
      ? `Đã thêm ${shortName} vào hàng đợi (hàng đợi đang tạm dừng).`
      : `Đã thêm ${shortName} vào hàng đợi — sẽ tự động chạy ngay khi video hiện tại hoàn tất!`,
  };
}

export async function reorderPendingQueueItem(
  id: string,
  direction: "moveUp" | "moveDown"
): Promise<{
  ok: boolean;
  status: number;
  items: RenderQueueItem[];
  paused: boolean;
  error?: string;
}> {
  const state = await getRenderQueueState();
  const idx = state.items.findIndex((it) => it.id === id);
  if (idx === -1) {
    return {
      ok: false,
      status: 404,
      items: state.items,
      paused: state.paused,
      error: "Không tìm thấy mục này trong hàng đợi.",
    };
  }

  if (state.items[idx].status !== "pending") {
    return {
      ok: false,
      status: 409,
      items: state.items,
      paused: state.paused,
      error: "Chỉ có thể đổi thứ tự các mục đang chờ (pending).",
    };
  }

  const step = direction === "moveUp" ? -1 : 1;
  let targetIdx = -1;
  for (let i = idx + step; i >= 0 && i < state.items.length; i += step) {
    if (state.items[i].status === "pending") {
      targetIdx = i;
      break;
    }
  }

  if (targetIdx === -1) {
    return {
      ok: true,
      status: 200,
      items: state.items,
      paused: state.paused,
    };
  }

  const updated = [...state.items];
  const tmp = updated[idx];
  updated[idx] = updated[targetIdx];
  updated[targetIdx] = tmp;

  const saved = await saveRenderQueueItems(updated);
  if (!saved) {
    return {
      ok: false,
      status: 500,
      items: state.items,
      paused: state.paused,
      error: "Không thể cập nhật thứ tự hàng đợi trên Redis.",
    };
  }

  return {
    ok: true,
    status: 200,
    items: updated,
    paused: state.paused,
  };
}

export async function deleteQueueItemById(id: string): Promise<{
  ok: boolean;
  status: number;
  items: RenderQueueItem[];
  paused: boolean;
  removedCount: number;
  error?: string;
}> {
  const state = await getRenderQueueState();
  const found = state.items.find((it) => it.id === id);
  if (!found) {
    return {
      ok: false,
      status: 404,
      items: state.items,
      paused: state.paused,
      removedCount: 0,
      error: "Không tìm thấy mục cần xóa trong hàng đợi.",
    };
  }

  if (found.status === "running") {
    return {
      ok: false,
      status: 409,
      items: state.items,
      paused: state.paused,
      removedCount: 0,
      error: "Không thể xóa mục đang render. Hãy hủy run trên GitHub trước.",
    };
  }

  const updated = state.items.filter((it) => it.id !== id);
  const saved = await saveRenderQueueItems(updated);
  if (!saved) {
    return {
      ok: false,
      status: 500,
      items: state.items,
      paused: state.paused,
      removedCount: 0,
      error: "Không thể xóa mục trên Redis.",
    };
  }

  return {
    ok: true,
    status: 200,
    items: updated,
    paused: state.paused,
    removedCount: 1,
  };
}

export async function clearCompletedQueueItems(): Promise<{
  ok: boolean;
  status: number;
  items: RenderQueueItem[];
  paused: boolean;
  removedCount: number;
  error?: string;
}> {
  const state = await getRenderQueueState();
  const updated = state.items.filter(
    (it) => it.status !== "completed" && it.status !== "failed"
  );
  const removedCount = state.items.length - updated.length;

  if (removedCount === 0) {
    return {
      ok: true,
      status: 200,
      items: state.items,
      paused: state.paused,
      removedCount: 0,
    };
  }

  const saved = await saveRenderQueueItems(updated);
  if (!saved) {
    return {
      ok: false,
      status: 500,
      items: state.items,
      paused: state.paused,
      removedCount: 0,
      error: "Không thể dọn danh sách đã xong trên Redis.",
    };
  }

  return {
    ok: true,
    status: 200,
    items: updated,
    paused: state.paused,
    removedCount,
  };
}
