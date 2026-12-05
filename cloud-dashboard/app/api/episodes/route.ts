import { NextResponse } from "next/server";
import {
  getRepoConfig,
  githubFetch,
  readGitHubError,
  WORKFLOW_FILE,
  WORKFLOW_NAME,
  type EpisodeFileItem,
} from "@/lib/github";

export const dynamic = "force-dynamic";

const EPISODES_DIR = "web-studio/episodes";
const GRAPHQL_HISTORY_BATCH_SIZE = 40;
const CDN_CACHE_CONTROL = "public, s-maxage=60, stale-while-revalidate=120";
const MAX_MEMORY_CACHE_ENTRIES = 20;

interface GitHubContentEntry {
  name: string;
  path: string;
  size: number;
  type: string;
  html_url?: string;
}

interface GraphQLTreeEntry {
  name: string;
  type: string;
  object?: {
    byteSize?: number;
  } | null;
}

interface GraphQLTreeHeadResponse {
  data?: {
    repository?: {
      ref?: {
        target?: {
          oid?: string;
        } | null;
      } | null;
      object?: {
        entries?: GraphQLTreeEntry[] | null;
      } | null;
    } | null;
  };
  errors?: Array<{ message?: string }>;
}

interface GraphQLHistoryBatchResponse {
  data?: {
    repository?: {
      object?: Record<
        string,
        { nodes?: Array<{ committedDate?: string | null }> | null } | null
      > | null;
    } | null;
  };
  errors?: Array<{ message?: string }>;
}

interface CachedEpisodesSnapshot {
  headSha: string;
  episodes: EpisodeFileItem[];
  hasCommitDates: boolean;
  cachedAt: number;
}

// Module-level cache keyed by `${owner}/${repo}@${branch}` and invalidated automatically when HEAD SHA changes.
const episodesCache = new Map<string, CachedEpisodesSnapshot>();

function extractVersionRank(filename: string): number {
  const stem = filename.replace(/\.json$/i, "");
  const matches = [
    ...stem.matchAll(/(?:^|[_\-.])v(\d+)(?:[._](\d+))?(?=$|[_\-.])/gi),
  ];
  if (matches.length === 0) return 0;
  const last = matches[matches.length - 1];
  const major = Number.parseInt(last[1] || "0", 10);
  const minor = Number.parseInt(last[2] || "0", 10);
  if (!Number.isFinite(major)) return 0;
  return major * 1000 + (Number.isFinite(minor) ? Math.min(minor, 999) : 0);
}

function parseTimestampMs(iso: string | null | undefined): number {
  if (!iso) return -1;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : -1;
}

function compareEpisodesNewestFirst(
  a: EpisodeFileItem,
  b: EpisodeFileItem
): number {
  const timeA = parseTimestampMs(a.updatedAt);
  const timeB = parseTimestampMs(b.updatedAt);
  if (timeA !== timeB) {
    return timeB - timeA;
  }

  const verA = extractVersionRank(a.name);
  const verB = extractVersionRank(b.name);
  if (verA !== verB) {
    return verB - verA;
  }

  return a.name.localeCompare(b.name, "vi");
}

function isEpisodeJsonFile(name: string): boolean {
  return (
    name.toLowerCase().endsWith(".json") && name !== "current_episode.json"
  );
}

function buildBlobHtmlUrl(
  owner: string,
  repo: string,
  branch: string,
  filename: string
): string {
  const shortBranch = branch.replace(/^refs\/heads\//, "");
  return `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(
    repo
  )}/blob/${encodeURIComponent(shortBranch)}/${EPISODES_DIR}/${encodeURIComponent(
    filename
  )}`;
}

async function fetchCommitDatesBatch(
  owner: string,
  repo: string,
  headExpr: string,
  filenames: string[]
): Promise<Map<string, string | null>> {
  const datesByFile = new Map<string, string | null>();
  if (filenames.length === 0) return datesByFile;

  for (let start = 0; start < filenames.length; start += GRAPHQL_HISTORY_BATCH_SIZE) {
    const chunk = filenames.slice(start, start + GRAPHQL_HISTORY_BATCH_SIZE);
    const varDefs: string[] = [
      "$owner: String!",
      "$repo: String!",
      "$headExpr: String!",
    ];
    const fieldLines: string[] = [];
    const variables: Record<string, string> = {
      owner,
      repo,
      headExpr,
    };

    chunk.forEach((filename, idx) => {
      const varName = `p${idx}`;
      const alias = `f${idx}`;
      varDefs.push(`$${varName}: String!`);
      variables[varName] = `${EPISODES_DIR}/${filename}`;
      fieldLines.push(
        `${alias}: history(first: 1, path: $${varName}) { nodes { committedDate } }`
      );
    });

    const query = `
      query EpisodesCommitDates(${varDefs.join(", ")}) {
        repository(owner: $owner, name: $repo) {
          object(expression: $headExpr) {
            ... on Commit {
              ${fieldLines.join("\n              ")}
            }
          }
        }
      }
    `;

    const res = await githubFetch("/graphql", {
      method: "POST",
      body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) {
      continue;
    }

    const payload = (await res.json()) as GraphQLHistoryBatchResponse;
    const commitObj = payload?.data?.repository?.object;
    if (!commitObj) {
      continue;
    }

    chunk.forEach((filename, idx) => {
      const alias = `f${idx}`;
      const committedDate = commitObj[alias]?.nodes?.[0]?.committedDate ?? null;
      datesByFile.set(
        filename,
        typeof committedDate === "string" && committedDate.trim()
          ? committedDate
          : null
      );
    });
  }

  return datesByFile;
}

async function fetchEpisodesViaGraphQL(
  owner: string,
  repo: string,
  branch: string
): Promise<{
  episodes: EpisodeFileItem[];
  headSha: string | null;
  fromCache: boolean;
} | null> {
  const shortBranch = branch.replace(/^refs\/heads\//, "");
  const qualifiedName = branch.startsWith("refs/")
    ? branch
    : `refs/heads/${shortBranch}`;
  const treeExpr = `${shortBranch}:${EPISODES_DIR}`;

  const treeHeadQuery = `
    query EpisodesTreeAndHead($owner: String!, $repo: String!, $qualifiedName: String!, $treeExpr: String!) {
      repository(owner: $owner, name: $repo) {
        ref(qualifiedName: $qualifiedName) {
          target {
            oid
          }
        }
        object(expression: $treeExpr) {
          ... on Tree {
            entries {
              name
              type
              object {
                ... on Blob {
                  byteSize
                }
              }
            }
          }
        }
      }
    }
  `;

  const treeRes = await githubFetch("/graphql", {
    method: "POST",
    body: JSON.stringify({
      query: treeHeadQuery,
      variables: { owner, repo, qualifiedName, treeExpr },
    }),
  });

  if (!treeRes.ok) {
    return null;
  }

  const treePayload = (await treeRes.json()) as GraphQLTreeHeadResponse;
  const repoData = treePayload?.data?.repository;
  const entries = repoData?.object?.entries;
  if (!Array.isArray(entries)) {
    return null;
  }

  const headSha =
    typeof repoData?.ref?.target?.oid === "string" &&
    repoData.ref.target.oid.trim()
      ? repoData.ref.target.oid.trim()
      : null;

  const cacheKey = `${owner}/${repo}@${shortBranch}`;
  if (headSha) {
    const cached = episodesCache.get(cacheKey);
    if (cached && cached.headSha === headSha && cached.hasCommitDates) {
      return {
        episodes: cached.episodes,
        headSha,
        fromCache: true,
      };
    }
  }

  const jsonEntries = entries.filter(
    (entry) => entry.type === "blob" && isEpisodeJsonFile(entry.name)
  );

  const commitDates = await fetchCommitDatesBatch(
    owner,
    repo,
    headSha || shortBranch,
    jsonEntries.map((entry) => entry.name)
  );

  const episodes: EpisodeFileItem[] = jsonEntries
    .map((entry) => ({
      name: entry.name,
      path: `episodes/${entry.name}`,
      suggestedOutput: entry.name.replace(/\.json$/i, ".mp4"),
      size:
        typeof entry.object?.byteSize === "number" &&
        Number.isFinite(entry.object.byteSize)
          ? entry.object.byteSize
          : 0,
      htmlUrl: buildBlobHtmlUrl(owner, repo, shortBranch, entry.name),
      updatedAt: commitDates.get(entry.name) ?? null,
    }))
    .sort(compareEpisodesNewestFirst);

  const hasCommitDates =
    episodes.length === 0 ||
    episodes.some((ep) => typeof ep.updatedAt === "string" && ep.updatedAt.length > 0);

  if (headSha) {
    if (episodesCache.size >= MAX_MEMORY_CACHE_ENTRIES) {
      const oldestKey = episodesCache.keys().next().value;
      if (oldestKey) episodesCache.delete(oldestKey);
    }
    episodesCache.set(cacheKey, {
      headSha,
      episodes,
      hasCommitDates,
      cachedAt: Date.now(),
    });
  }

  return {
    episodes,
    headSha,
    fromCache: false,
  };
}

export async function GET(req: Request) {
  const { owner, repo, branch, token, pinRequired } = getRepoConfig();
  const bypassCdnCache = new URL(req.url).searchParams.get("fresh") === "1";
  const successCacheControl = bypassCdnCache ? "no-store" : CDN_CACHE_CONTROL;

  try {
    // Primary path (when GITHUB_TOKEN is available):
    // 1) Fetch HEAD commit SHA + web-studio/episodes tree in 1 GraphQL call
    // 2) Reuse in-memory cache if HEAD SHA is unchanged, else fetch latest commit timestamps
    //    for all .json files in 1 batched GraphQL query.
    if (token) {
      try {
        const gqlResult = await fetchEpisodesViaGraphQL(owner, repo, branch);
        if (gqlResult) {
          return NextResponse.json(
            {
              episodes: gqlResult.episodes,
              repo: `${owner}/${repo}`,
              branch,
              headSha: gqlResult.headSha,
              cached: gqlResult.fromCache,
              workflowFile: WORKFLOW_FILE,
              workflowName: WORKFLOW_NAME,
              hasToken: true,
              pinRequired,
            },
            {
              headers: {
                "Cache-Control": successCacheControl,
              },
            }
          );
        }
      } catch {
        // Fall back cleanly to REST Contents API below
      }
    }

    // Fallback path (no token or GraphQL unavailable): single REST Contents call, sorted by version then name.
    const res = await githubFetch(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo
      )}/contents/${EPISODES_DIR}?ref=${encodeURIComponent(branch)}`
    );

    if (!res.ok) {
      const errMsg = await readGitHubError(res);
      const hint = !token
        ? " (Chưa cấu hình biến môi trường GITHUB_TOKEN trên server)"
        : "";
      return NextResponse.json(
        {
          error: `${errMsg}${hint}`,
          episodes: [],
          repo: `${owner}/${repo}`,
          branch,
          workflowFile: WORKFLOW_FILE,
          workflowName: WORKFLOW_NAME,
          hasToken: Boolean(token),
          pinRequired,
        },
        {
          status: res.status,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    const raw = (await res.json()) as unknown;
    const entries: GitHubContentEntry[] = Array.isArray(raw) ? raw : [];

    const episodes: EpisodeFileItem[] = entries
      .filter((item) => item.type === "file" && isEpisodeJsonFile(item.name))
      .map((item) => ({
        name: item.name,
        path: `episodes/${item.name}`,
        suggestedOutput: item.name.replace(/\.json$/i, ".mp4"),
        size: item.size,
        htmlUrl: item.html_url,
        updatedAt: null,
      }))
      .sort(compareEpisodesNewestFirst);

    return NextResponse.json(
      {
        episodes,
        repo: `${owner}/${repo}`,
        branch,
        workflowFile: WORKFLOW_FILE,
        workflowName: WORKFLOW_NAME,
        hasToken: Boolean(token),
        pinRequired,
      },
      {
        headers: {
          "Cache-Control": successCacheControl,
        },
      }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Không thể kết nối GitHub Contents API.",
        episodes: [],
        repo: `${owner}/${repo}`,
        branch,
        workflowFile: WORKFLOW_FILE,
        workflowName: WORKFLOW_NAME,
        hasToken: Boolean(token),
        pinRequired,
      },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
