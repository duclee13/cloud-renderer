import { NextResponse } from "next/server";
import { verifyDashboardPin } from "@/lib/github";
import {
  dispatchRenderWorkflow,
  normalizeDispatchInput,
  type RawDispatchInput,
} from "@/lib/renderDispatch";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const pinCheck = verifyDashboardPin(req);
  if (!pinCheck.ok) {
    return NextResponse.json({ error: pinCheck.error }, { status: 401 });
  }

  let body: RawDispatchInput;
  try {
    body = (await req.json()) as RawDispatchInput;
  } catch {
    return NextResponse.json(
      { error: "Body JSON gửi lên không hợp lệ." },
      { status: 400 }
    );
  }

  const normalized = normalizeDispatchInput(body);
  if (!normalized.ok) {
    return NextResponse.json({ error: normalized.error }, { status: 400 });
  }

  const { params } = normalized;
  const result = await dispatchRenderWorkflow(params);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status }
    );
  }

  return NextResponse.json({
    ok: true,
    message: params.previewOnly
      ? `Đã kích hoạt Preview Render (4 ảnh đại diện) cho ${params.episodeFile}!`
      : `Đã kích hoạt Cloud Render (${params.vmCount} VMs • ${params.quality.toUpperCase()} @ ${params.fps}fps) cho ${params.episodeFile} -> ${params.outputName}!`,
    dispatched: result.dispatched,
  });
}
