import { NextResponse } from "next/server";
import { advanceRenderQueue } from "@/lib/renderQueue";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

interface AdvanceBody {
  completedRunId?: number | string;
  conclusion?: string;
}

/**
 * POST /api/queue/advance
 * Được gọi bởi:
 *   - Lớp 1: Dashboard trình duyệt khi thấy run vừa hoàn tất/thất bại
 *   - Lớp 2: Step cuối `if: always()` của `.github/workflows/render-json-movie.yml`
 *
 * Endpoint tự xác minh trạng thái thật từ GitHub Actions API (cả workflow runs lẫn jobs)
 * và dùng Redis lock `SET NX EX 30` nên an toàn tuyệt đối chống bắn trùng.
 */
export async function POST(req: Request) {
  let completedRunId: number | undefined;
  let conclusion: string | undefined;

  try {
    const rawText = await req.text();
    if (rawText.trim()) {
      const body = JSON.parse(rawText) as AdvanceBody;
      const parsedId = Number(body.completedRunId);
      if (Number.isInteger(parsedId) && parsedId > 0) {
        completedRunId = parsedId;
      }
      if (typeof body.conclusion === "string" && body.conclusion.trim()) {
        conclusion = body.conclusion.trim().toLowerCase();
      }
    }
  } catch {
    // Cho phép gọi POST không kèm body (ví dụ: curl -X POST .../api/queue/advance)
  }

  const result = await advanceRenderQueue({ completedRunId, conclusion });
  const statusCode =
    result.reason === "redis_unconfigured"
      ? 503
      : !result.ok && result.reason === "github_error"
      ? 502
      : 200;

  return NextResponse.json(result, {
    status: statusCode,
    headers: NO_STORE_HEADERS,
  });
}
