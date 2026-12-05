import {
  getRepoConfig,
  githubFetch,
  readGitHubError,
  RENDER_QUALITY_OPTIONS,
  WORKFLOW_FILE,
  type RenderFpsOption,
  type RenderQualityOption,
  type WorkflowRunSummary,
} from "@/lib/github";

export const ALLOWED_VM_COUNTS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
]);
export const ALLOWED_QUALITIES = new Set<string>(RENDER_QUALITY_OPTIONS);
export const ALLOWED_FPS = new Set<number>([30, 45, 60]);

export interface RawDispatchInput {
  episode_file?: string;
  jsonFile?: string;
  total_chapters?: string | number;
  vmCount?: string | number;
  quality?: string;
  fps?: string | number;
  output_name?: string;
  outputName?: string;
  preview_only?: boolean;
  previewOnly?: boolean;
}

export interface NormalizedDispatchParams {
  episodeFile: string;
  vmCount: number;
  quality: RenderQualityOption;
  fps: RenderFpsOption;
  outputName: string;
  previewOnly: boolean;
}

export function normalizeDispatchInput(
  input: RawDispatchInput
):
  | { ok: true; params: NormalizedDispatchParams }
  | { ok: false; error: string } {
  const rawEpisode = String(input.episode_file ?? input.jsonFile ?? "")
    .trim()
    .replace(/^web-studio\//, "")
    .replace(/^\/+/, "");

  if (
    !rawEpisode ||
    !rawEpisode.toLowerCase().endsWith(".json") ||
    rawEpisode.includes("..")
  ) {
    return {
      ok: false,
      error:
        "Đường dẫn episode_file không hợp lệ (cần file .json trong episodes/).",
    };
  }

  const episodeFile = rawEpisode.startsWith("episodes/")
    ? rawEpisode
    : `episodes/${rawEpisode}`;

  const vmCount = Number(input.total_chapters ?? input.vmCount ?? 20);
  if (!Number.isInteger(vmCount) || !ALLOWED_VM_COUNTS.has(vmCount)) {
    return {
      ok: false,
      error:
        "Số lượng máy ảo (total_chapters) không hợp lệ với matrix của render-json-movie.yml (hỗ trợ 1–20).",
    };
  }

  const normalizedQuality = String(input.quality || "1080p")
    .trim()
    .toLowerCase();
  if (!ALLOWED_QUALITIES.has(normalizedQuality)) {
    return {
      ok: false,
      error:
        "Tham số quality không hợp lệ (chỉ hỗ trợ 720p, 1080p, 1440p, 4k).",
    };
  }
  const quality = normalizedQuality as RenderQualityOption;

  const fpsNum = Number(input.fps ?? 45);
  if (!Number.isInteger(fpsNum) || !ALLOWED_FPS.has(fpsNum)) {
    return {
      ok: false,
      error: "Tham số fps không hợp lệ (hỗ trợ 30, 45, 60).",
    };
  }
  const fps = fpsNum as RenderFpsOption;

  const fallbackOut = episodeFile
    .replace(/^episodes\//, "")
    .replace(/\.json$/i, ".mp4");
  const rawOutput = String(input.output_name ?? input.outputName ?? fallbackOut)
    .trim()
    .replace(/[\\/]+/g, "_")
    .replace(/\.\.+/g, ".");
  const cleanOut = rawOutput || fallbackOut;
  const outputName = cleanOut.toLowerCase().endsWith(".mp4")
    ? cleanOut
    : `${cleanOut}.mp4`;

  const previewOnly = Boolean(input.preview_only ?? input.previewOnly);

  return {
    ok: true,
    params: {
      episodeFile,
      vmCount,
      quality,
      fps,
      outputName,
      previewOnly,
    },
  };
}

export async function dispatchRenderWorkflow(
  params: NormalizedDispatchParams
): Promise<
  | {
      ok: true;
      dispatched: {
        ref: string;
        episode_file: string;
        total_chapters: string;
        quality: RenderQualityOption;
        fps: string;
        output_name: string;
        preview_only: boolean;
      };
    }
  | { ok: false; status: number; error: string }
> {
  const { owner, repo, branch, token } = getRepoConfig();
  if (!token) {
    return {
      ok: false,
      status: 500,
      error:
        "Thiếu biến môi trường GITHUB_TOKEN trên server. Hãy cấu hình GITHUB_TOKEN (quyền Actions: Read & Write).",
    };
  }

  try {
    const res = await githubFetch(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo
      )}/actions/workflows/${encodeURIComponent(WORKFLOW_FILE)}/dispatches`,
      {
        method: "POST",
        body: JSON.stringify({
          ref: branch,
          inputs: {
            episode_file: params.episodeFile,
            total_chapters: String(params.vmCount),
            quality: params.quality,
            fps: String(params.fps),
            output_name: params.outputName,
            preview_only: params.previewOnly,
          },
        }),
      }
    );

    if (!res.ok) {
      const errMsg = await readGitHubError(res);
      return { ok: false, status: res.status, error: errMsg };
    }

    return {
      ok: true,
      dispatched: {
        ref: branch,
        episode_file: params.episodeFile,
        total_chapters: String(params.vmCount),
        quality: params.quality,
        fps: String(params.fps),
        output_name: params.outputName,
        preview_only: params.previewOnly,
      },
    };
  } catch (err) {
    return {
      ok: false,
      status: 500,
      error:
        err instanceof Error
          ? err.message
          : "Lỗi kết nối khi gọi GitHub workflow_dispatch.",
    };
  }
}

export function isWorkflowRunActiveStatus(
  status: string | null | undefined
): boolean {
  return (
    status === "queued" ||
    status === "in_progress" ||
    status === "waiting" ||
    status === "pending" ||
    status === "requested"
  );
}

interface GitHubRunRaw {
  id: number;
  run_number: number;
  name?: string;
  display_title?: string;
  status?: string;
  conclusion?: string | null;
  event?: string;
  head_branch?: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  run_started_at?: string;
  actor?: {
    login?: string;
    avatar_url?: string;
  };
}

function mapRawRun(r: GitHubRunRaw, defaultBranch: string): WorkflowRunSummary {
  return {
    id: r.id,
    runNumber: r.run_number,
    name: r.name || WORKFLOW_FILE,
    displayTitle: r.display_title || r.name || `Run #${r.run_number}`,
    status: r.status || "queued",
    conclusion: r.conclusion ?? null,
    event: r.event || "workflow_dispatch",
    branch: r.head_branch || defaultBranch,
    htmlUrl: r.html_url,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    runStartedAt: r.run_started_at || r.created_at,
    actorLogin: r.actor?.login,
    actorAvatar: r.actor?.avatar_url,
  };
}

export async function listRecentWorkflowRuns(perPage = 15): Promise<{
  ok: boolean;
  runs: WorkflowRunSummary[];
  status?: number;
  error?: string;
}> {
  const { owner, repo, branch } = getRepoConfig();
  try {
    const res = await githubFetch(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo
      )}/actions/workflows/${encodeURIComponent(
        WORKFLOW_FILE
      )}/runs?per_page=${Math.max(1, Math.min(50, perPage))}`
    );

    if (!res.ok) {
      return {
        ok: false,
        runs: [],
        status: res.status,
        error: await readGitHubError(res),
      };
    }

    const data = (await res.json()) as { workflow_runs?: GitHubRunRaw[] };
    const rawRuns = Array.isArray(data.workflow_runs) ? data.workflow_runs : [];
    return {
      ok: true,
      runs: rawRuns.map((r) => mapRawRun(r, branch)),
    };
  } catch (err) {
    return {
      ok: false,
      runs: [],
      status: 500,
      error:
        err instanceof Error
          ? err.message
          : "Không thể truy vấn danh sách workflow runs trên GitHub.",
    };
  }
}

export async function getWorkflowRunById(
  runId: number
): Promise<WorkflowRunSummary | null> {
  const { owner, repo, branch } = getRepoConfig();
  try {
    const res = await githubFetch(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo
      )}/actions/runs/${runId}`
    );
    if (!res.ok) return null;
    const raw = (await res.json()) as GitHubRunRaw;
    if (!raw || typeof raw.id !== "number") return null;
    return mapRawRun(raw, branch);
  } catch {
    return null;
  }
}

export interface GitHubWorkflowJobRaw {
  id: number;
  name: string;
  status: string;
  conclusion: string | null;
  steps?: Array<{
    name: string;
    status: string;
    conclusion: string | null;
    number: number;
  }>;
}

export async function getWorkflowRunJobs(
  runId: number
): Promise<GitHubWorkflowJobRaw[] | null> {
  const { owner, repo } = getRepoConfig();
  try {
    const res = await githubFetch(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo
      )}/actions/runs/${runId}/jobs?per_page=100`
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { jobs?: GitHubWorkflowJobRaw[] };
    return Array.isArray(data.jobs) ? data.jobs : [];
  } catch {
    return null;
  }
}

/**
 * Thăm dò nhẹ 1 lần sau ~1.2s để lấy runId vừa được GitHub tạo ra sau workflow_dispatch.
 * Nếu GitHub chưa kịp lập chỉ mục run mới -> trả về null an toàn (sẽ tự đối chiếu ở lần poll sau).
 */
export async function tryFindDispatchedRunId(
  dispatchedAtMs: number,
  existingRunIds: Set<number>
): Promise<number | null> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const res = await listRecentWorkflowRuns(5);
  if (!res.ok) return null;

  for (const run of res.runs) {
    if (existingRunIds.has(run.id)) continue;
    const createdMs = Date.parse(run.createdAt);
    if (Number.isFinite(createdMs) && createdMs >= dispatchedAtMs - 15_000) {
      return run.id;
    }
  }
  return null;
}
