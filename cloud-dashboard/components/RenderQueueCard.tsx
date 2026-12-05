"use client";

import React from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Clock,
  ExternalLink,
  ListOrdered,
  Loader2,
  Pause,
  Play,
  Trash2,
  XCircle,
} from "lucide-react";
import type { RenderQualityOption, RenderQueueItem } from "@/lib/github";

const QUALITY_LABELS: Record<RenderQualityOption, string> = {
  "720p": "720p",
  "1080p": "1080p",
  "1440p": "1440p",
  "4k": "4K",
};

function getQueueStatusMeta(status: RenderQueueItem["status"]): {
  label: string;
  badgeClass: string;
  dotClass: string;
} {
  switch (status) {
    case "running":
      return {
        label: "Đang render",
        badgeClass: "border-sky-400/40 bg-sky-500/15 text-sky-200",
        dotClass: "bg-sky-400 animate-pulse",
      };
    case "completed":
      return {
        label: "Hoàn tất",
        badgeClass: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
        dotClass: "bg-emerald-400",
      };
    case "failed":
      return {
        label: "Lỗi",
        badgeClass: "border-rose-400/40 bg-rose-500/15 text-rose-200",
        dotClass: "bg-rose-400",
      };
    case "pending":
    default:
      return {
        label: "Đang chờ",
        badgeClass: "border-amber-400/40 bg-amber-500/15 text-amber-200",
        dotClass: "bg-amber-400",
      };
  }
}

export interface RenderQueueCardProps {
  items: RenderQueueItem[];
  paused: boolean;
  redisEnabled: boolean | null;
  loading: boolean;
  busyAction: string | null;
  error: string | null;
  onTogglePause: () => void;
  onMoveItem: (id: string, direction: "moveUp" | "moveDown") => void;
  onDeleteItem: (id: string) => void;
  onClearCompleted: () => void;
  onSelectRunId?: (runId: number) => void;
}

export function RenderQueueCard({
  items,
  paused,
  redisEnabled,
  loading,
  busyAction,
  error,
  onTogglePause,
  onMoveItem,
  onDeleteItem,
  onClearCompleted,
  onSelectRunId,
}: RenderQueueCardProps) {
  const pendingItems = items.filter((it) => it.status === "pending");
  const pendingCount = pendingItems.length;
  const runningCount = items.filter((it) => it.status === "running").length;
  const finishedCount = items.filter(
    (it) => it.status === "completed" || it.status === "failed"
  ).length;
  const firstPendingId = pendingItems[0]?.id ?? null;
  const lastPendingId = pendingItems[pendingItems.length - 1]?.id ?? null;

  return (
    <section
      aria-labelledby="render-queue-heading"
      className="rounded-2xl border border-white/10 bg-[#111827]/85 p-5 shadow-2xl backdrop-blur-md"
    >
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300">
            <ListOrdered className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="render-queue-heading"
                className="text-base font-bold text-white"
              >
                Hàng đợi Render ({pendingCount} chờ)
              </h2>
              {runningCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                  <span>{runningCount} đang chạy</span>
                </span>
              )}
              {paused && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Đã tạm dừng</span>
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Xếp sẵn 2–5 tập chạy nối tiếp tự động (Auto-Advance chạy ngầm kể cả
              khi đóng tab trình duyệt)
            </p>
          </div>
        </div>

        {/* Header Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePause}
            disabled={busyAction !== null || redisEnabled === false}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-45 ${
              paused
                ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                : "border-amber-400/35 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20"
            }`}
          >
            {busyAction === "pause" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : paused ? (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{paused ? "Tiếp tục hàng đợi" : "Tạm dừng hàng đợi"}</span>
          </button>

          <button
            type="button"
            onClick={onClearCompleted}
            disabled={
              finishedCount === 0 ||
              busyAction !== null ||
              redisEnabled === false
            }
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-[#0b1120] px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busyAction === "clear" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              Dọn mục đã xong{finishedCount > 0 ? ` (${finishedCount})` : ""}
            </span>
          </button>
        </div>
      </div>

      {/* Redis Missing Banner */}
      {redisEnabled === false && (
        <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-200">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
            aria-hidden="true"
          />
          <span>
            Tính năng Hàng đợi Render cần Upstash Redis (
            <code className="font-mono">UPSTASH_REDIS_REST_URL</code> &amp;{" "}
            <code className="font-mono">UPSTASH_REDIS_REST_TOKEN</code>).
          </span>
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="mb-3 flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200"
        >
          <XCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
            aria-hidden="true"
          />
          <span>{error}</span>
        </div>
      )}

      {/* Body */}
      {loading && items.length === 0 ? (
        <div className="flex h-24 items-center justify-center gap-2 text-xs text-slate-400">
          <Loader2
            className="h-4 w-4 animate-spin text-sky-400"
            aria-hidden="true"
          />
          <span>Đang đồng bộ hàng đợi từ Redis...</span>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#0b1120]/65 px-4 py-6 text-center">
          <Clock className="mb-2 h-5 w-5 text-slate-500" aria-hidden="true" />
          <p className="text-xs font-medium text-slate-300">
            Hàng đợi đang trống
          </p>
          <p className="mt-0.5 max-w-md text-[11px] text-slate-400">
            Chọn tập kịch bản và bấm{" "}
            <span className="font-semibold text-sky-300">
              + Thêm vào hàng đợi
            </span>{" "}
            để xếp nhiều video tự động render nối tiếp nhau.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((item, idx) => {
            const statusMeta = getQueueStatusMeta(item.status);
            const shortJson = item.jsonFile.replace(/^episodes\//, "");
            const qualityLabel =
              QUALITY_LABELS[item.quality] || item.quality.toUpperCase();
            const isPending = item.status === "pending";
            const isRunning = item.status === "running";
            const canDelete = !isRunning;
            const isItemBusy = busyAction === item.id;

            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between gap-3 rounded-xl border px-3.5 py-3 transition sm:flex-row sm:items-center ${
                  isRunning
                    ? "border-sky-400/45 bg-sky-500/10 shadow-[0_0_16px_rgba(56,189,248,0.12)]"
                    : item.status === "completed"
                    ? "border-emerald-500/25 bg-emerald-950/15"
                    : item.status === "failed"
                    ? "border-rose-500/30 bg-rose-950/15"
                    : "border-white/10 bg-[#0b1120]/90 hover:border-white/20"
                }`}
              >
                {/* Left: #Index + File info */}
                <div className="flex min-w-0 items-start gap-3 sm:items-center">
                  <span
                    className={`flex h-7 min-w-[34px] shrink-0 items-center justify-center rounded-lg border px-1.5 font-mono text-xs font-bold ${
                      isRunning
                        ? "border-sky-400/40 bg-sky-500/20 text-sky-200"
                        : isPending
                        ? "border-white/10 bg-slate-900 text-slate-200"
                        : "border-white/5 bg-slate-900/60 text-slate-400"
                    }`}
                  >
                    #{idx + 1}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="truncate font-mono text-xs font-semibold text-white"
                        title={item.jsonFile}
                      >
                        {shortJson}
                      </span>
                      <span className="rounded-md border border-white/10 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300">
                        {item.previewOnly
                          ? `Preview · ${qualityLabel} · ${item.fps}fps`
                          : `${item.vmCount} VMs · ${qualityLabel} · ${item.fps}fps`}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400">
                      <span className="truncate font-mono text-slate-400">
                        → {item.outputName}
                      </span>
                      {item.runId && onSelectRunId && (
                        <button
                          type="button"
                          onClick={() => onSelectRunId(item.runId!)}
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-sky-400 hover:text-sky-300"
                        >
                          <span>Run #{item.runId}</span>
                          <ExternalLink
                            className="h-2.5 w-2.5"
                            aria-hidden="true"
                          />
                        </button>
                      )}
                      {item.error && (
                        <span
                          className="truncate text-rose-300"
                          title={item.error}
                        >
                          • {item.error}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Status Badge + Reorder / Delete Controls */}
                <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                  >
                    {item.status === "completed" ? (
                      <CheckCircle2
                        className="h-3 w-3 shrink-0"
                        aria-hidden="true"
                      />
                    ) : item.status === "failed" ? (
                      <XCircle
                        className="h-3 w-3 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                      />
                    )}
                    <span>{statusMeta.label}</span>
                  </span>

                  <div className="flex items-center gap-1">
                    {isPending && (
                      <>
                        <button
                          type="button"
                          onClick={() => onMoveItem(item.id, "moveUp")}
                          disabled={
                            item.id === firstPendingId || busyAction !== null
                          }
                          aria-label={`Đưa ${shortJson} lên trên`}
                          title="Đưa lên trên"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onMoveItem(item.id, "moveDown")}
                          disabled={
                            item.id === lastPendingId || busyAction !== null
                          }
                          aria-label={`Đưa ${shortJson} xuống dưới`}
                          title="Đưa xuống dưới"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </button>
                      </>
                    )}

                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        disabled={busyAction !== null}
                        aria-label={`Xóa ${shortJson} khỏi hàng đợi`}
                        title="Xóa khỏi hàng đợi"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-slate-900/80 text-slate-400 transition hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        {isItemBusy ? (
                          <Loader2
                            className="h-3.5 w-3.5 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
