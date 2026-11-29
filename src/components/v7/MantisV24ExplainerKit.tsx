import React from "react";
import { Easing, interpolate } from "remotion";
import {
  CuteMantisShrimp,
  CuteReefCrab,
  ImmortalJellyfishSilhouetteHero,
} from "../MantisShrimpSpriteKit";
import { CuteTardigrade } from "../TardigradeSpriteKit";
import { GroundShadow } from "../SceneBackdropKit";
import type { ReefDetailId } from "../../lib/v7/episodeJsonSchema";

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

/** Auto-compute safe horizontal pill width with >= 36px padding on BOTH sides (0% text overflow!). */
function computeSafePillWidth(text: string, fontSize: number, minW = 240, padEachSide = 38): number {
  const est = Array.from(text).reduce((acc, ch) => {
    if ("I1l .,:;-•!✓✕➔()~".includes(ch)) return acc + fontSize * 0.44;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO".includes(ch) ? 0.84 : 0.74);
    }
    return acc + fontSize * 0.62;
  }, 0);
  return Math.max(minW, Math.ceil(est) + padEachSide * 2);
}

const SafePill: React.FC<{
  cx: number;
  cy: number;
  text: string;
  fontSize?: number;
  height?: number;
  fill: string;
  stroke: string;
  textColor: string;
  minWidth?: number;
  id?: string;
}> = ({ cx, cy, text, fontSize = 23, height = 60, fill, stroke, textColor, minWidth = 240, id }) => {
  const w = computeSafePillWidth(text, fontSize, minWidth, 38);
  return (
    <g id={id} transform={`translate(${cx}, ${cy})`}>
      <rect x={-w / 2} y={-height / 2} width={w} height={height} rx={height / 2} fill={fill} stroke={stroke} strokeWidth={3.8} />
      <text x={0} y={Math.round(fontSize * 0.35)} textAnchor="middle" fill={textColor} fontSize={fontSize} fontWeight={900} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
};

export function isMantisV24ExplainerMode(detail?: ReefDetailId): boolean {
  return typeof detail === "string" && detail.startsWith("V24_MANTIS_EXPLAIN_");
}

const HIDE_HORIZON_MANTIS_MODES = new Set<string>([
  "V24_MANTIS_EXPLAIN_B20_BIOMIMICRY",
  "V24_MANTIS_EXPLAIN_B22_TRINOCULAR_EYE",
  "V24_MANTIS_EXPLAIN_B24_UV_POLARIZED",
  "V24_MANTIS_EXPLAIN_B27_BEE_BUTTERFLY",
  "V24_MANTIS_EXPLAIN_B36_FRESH_CLUBS",
  "V24_MANTIS_EXPLAIN_B39_TAIL_SANDBAG",
  "V24_MANTIS_EXPLAIN_B40_MOTHER_EGGS",
  "V24_MANTIS_EXPLAIN_B41_LIFESPAN_3_6Y",
  "V24_MANTIS_EXPLAIN_B44_TARDI_VS_MANTIS",
  "V24_MANTIS_EXPLAIN_B48_THREE_WONDERS",
  "V24_MANTIS_EXPLAIN_B49_400M_YEARS",
  "V24_MANTIS_EXPLAIN_B53_THIRD_PATH",
  "V24_MANTIS_EXPLAIN_B54_TRANSPARENT_GLOW",
  "V24_MANTIS_EXPLAIN_B55_REVERSE_CLOCK",
  "V24_MANTIS_EXPLAIN_B57_BECOME_BABY",
  "V24_MANTIS_EXPLAIN_B58_INFINITE_LOOP",
  "V24_MANTIS_EXPLAIN_B59_JELLY_MYSTERY",
]);

/**
 * Bắt buộc ẩn vạch chân trời y=790 trên CleanExplainerStage cho toàn bộ các beat
 * sơ đồ, infographic, crossover & teaser Sứa bất tử (Beat 20, 22, 24, 27, 36, 39, 40, 41, 44, 48, 49, 53–59).
 */
export function shouldHideHorizonForMantisExplainer(detail?: ReefDetailId): boolean {
  return typeof detail === "string" && HIDE_HORIZON_MANTIS_MODES.has(detail);
}

/* ============================================================================
 * MantisV24ExplainerKit — 28 Non-SVG CLEAN_EXPLAINER Beats (Episode 13 V24.0)
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 100% crisp 2D flat vector!
 *   - Safe zone: y=220..820; every pill auto-sized via SafePill (>= 38px padding each side!)
 *   - Crossover Ep12: Reuses CuteTardigrade(accessory="scarf_yellow") at Beat 44 & Beat 61!
 *   - Exclusive micro-prop: ONLY protagonist wears headband_red (Beat 40 mother uses accessory="none"!)
 * ========================================================================== */

export const MantisV24ExplainerKit: React.FC<{
  mode: ReefDetailId;
  frame: number;
  localFrame: number;
  durationFrames: number;
}> = ({ mode, frame, localFrame, durationFrames }) => {
  const safeDur = Math.max(1, durationFrames);
  const popIn = interpolate(localFrame, [0, 16], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.28)),
  });

  /* BEAT 5 (SKY_BLUE): Boxer Intro — "TÔI LÀ TÔM TÍCH" */
  if (mode === "V24_MANTIS_EXPLAIN_B05_HELLO") {
    return (
      <g id="v24-mantis-explain-b05">
        <GroundShadow cx={960} cy={792} rx={165} ry={22} />
        <g transform={`translate(960, 774) scale(${popIn.toFixed(3)}) translate(-960, -774)`}>
          <CuteMantisShrimp x={960} y={774} scale={1.45} frame={frame} pose="idle" accessory="headband_red" />
        </g>
        <SafePill
          cx={960}
          cy={312}
          text="TÔM TÍCH CÔNG • ~10–18 CM"
          fontSize={25}
          height={64}
          fill="#FFFFFF"
          stroke={INK}
          textColor="#0369A1"
        />
      </g>
    );
  }

  /* BEAT 8 (WARM_CREAM): Cocked Mantis looking at glowing orange-red "?" */
  if (mode === "V24_MANTIS_EXPLAIN_B08_MISS_STILL_HIT") {
    const qBob = Math.sin(frame * 0.1) * 10;
    return (
      <g id="v24-mantis-explain-b08">
        <GroundShadow cx={700} cy={792} rx={145} ry={20} />
        <CuteMantisShrimp x={700} y={774} scale={1.36} frame={frame} pose="cocked" accessory="headband_red" />
        <g transform={`translate(1240, ${(475 + qBob).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <circle cx={0} cy={0} r={126} fill="#FED7AA" opacity={0.55} stroke="none" />
          <circle cx={0} cy={0} r={96} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5} />
          <text x={0} y={42} textAnchor="middle" fill="#EA580C" fontSize={126} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 16 (MINT_FRESH): Looking at glowing orange club + big red "?" */
  if (mode === "V24_MANTIS_EXPLAIN_B16_WHY_NO_BREAK") {
    const qBob = Math.sin(frame * 0.1) * 9;
    return (
      <g id="v24-mantis-explain-b16">
        <GroundShadow cx={700} cy={792} rx={145} ry={20} />
        <CuteMantisShrimp x={700} y={774} scale={1.36} frame={frame} pose="idle" accessory="headband_red" />
        <g transform={`translate(1245, ${(470 + qBob).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <circle cx={0} cy={0} r={124} fill="#FECACA" opacity={0.55} stroke="none" />
          <circle cx={0} cy={0} r={96} fill="#FFFFFF" stroke="#DC2626" strokeWidth={5} />
          <text x={0} y={42} textAnchor="middle" fill="#DC2626" fontSize={126} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 20 (MINT_FRESH, hideHorizon=true): 3 Biomimicry Engineering Application Cards */
  if (mode === "V24_MANTIS_EXPLAIN_B20_BIOMIMICRY") {
    const apps = [
      { x: 460, title: "Áo giáp bảo vệ", sub: "Chịu va đập cực mạnh", bg: "#E0F2FE", border: "#0284C7", color: "#0369A1", kind: "vest" },
      { x: 960, title: "Mũ bảo hiểm", sub: "Hấp thụ chấn động", bg: "#FEF3C7", border: "#D97706", color: "#B45309", kind: "helmet" },
      { x: 1460, title: "Vật liệu hàng không", sub: "Nhẹ & chống nứt vỡ", bg: "#ECFDF5", border: "#059669", color: "#047857", kind: "plane" },
    ];
    return (
      <g id="v24-mantis-explain-b20">
        {apps.map((card, i) => (
          <g key={i} transform={`translate(${card.x}, 505) scale(${popIn.toFixed(3)})`}>
            <rect x={-218} y={-198} width={436} height={396} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
            <rect x={-186} y={-166} width={372} height={198} rx={24} fill={card.bg} stroke={card.border} strokeWidth={3.5} />
            {card.kind === "vest" && (
              <g transform="translate(0, -66)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
                <path d="M -52,-52 L -20,-52 L 0,-28 L 20,-52 L 52,-52 L 62,-8 L 48,58 L -48,58 L -62,-8 Z" fill="#0284C7" />
                <line x1={-38} y1={4} x2={38} y2={4} stroke="#BAE6FD" strokeWidth={5} />
                <line x1={-34} y1={28} x2={34} y2={28} stroke="#BAE6FD" strokeWidth={5} />
              </g>
            )}
            {card.kind === "helmet" && (
              <g transform="translate(0, -60)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
                <path d="M -68,18 C -68,-44 -34,-66 6,-66 C 48,-66 72,-34 72,18 L 42,18 L 28,-8 L -20,-8 L -20,38 L -52,38 Z" fill="#F59E0B" />
                <path d="M 10,-26 L 60,-20 L 58,8 L 10,8 Z" fill="#38BDF8" />
              </g>
            )}
            {card.kind === "plane" && (
              <g transform="translate(0, -66)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
                <path d="M -78,6 L 20,-8 L 78,-42 L 58,-2 L 82,12 L 24,18 L -28,54 L -40,20 L -78,24 Z" fill="#10B981" />
              </g>
            )}
            <text x={0} y={88} textAnchor="middle" fill={card.color} fontSize={29} fontWeight={900} fontFamily={FONT}>
              {card.title}
            </text>
            <text x={0} y={132} textAnchor="middle" fill={INK} fontSize={23} fontWeight={700} fontFamily={FONT}>
              {card.sub}
            </text>
          </g>
        ))}
      </g>
    );
  }

  /* BEAT 22 (SKY_BLUE, hideHorizon=true): Single Eye Trinocular 3-Band Depth Perception */
  if (mode === "V24_MANTIS_EXPLAIN_B22_TRINOCULAR_EYE") {
    return (
      <g id="v24-mantis-explain-b22">
        {/* Giant 3-Zone Mantis Compound Eye on Left */}
        <g transform="translate(560, 485)">
          <circle cx={0} cy={0} r={168} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
          {/* Top, Middle (Midband), and Bottom Eye Hemispheres */}
          <path d="M -154,-56 L 154,-56 M -154,56 L 154,56" stroke="#0284C7" strokeWidth={5} strokeDasharray="10 8" />
          <rect x={-162} y={-50} width={324} height={100} rx={24} fill="#38BDF8" fillOpacity={0.28} stroke="none" />
          {/* 3 Independent Focal Pupils */}
          <circle cx={68} cy={-102} r={22} fill="#0F172A" />
          <circle cx={88} cy={0} r={24} fill="#EC4899" />
          <circle cx={68} cy={102} r={22} fill="#0F172A" />
          <text x={-62} y={-96} textAnchor="middle" fill="#0369A1" fontSize={22} fontWeight={900} fontFamily={FONT}>PHẦN 1</text>
          <text x={-52} y={8} textAnchor="middle" fill="#BE185D" fontSize={22} fontWeight={900} fontFamily={FONT}>PHẦN 2</text>
          <text x={-62} y={108} textAnchor="middle" fill="#0369A1" fontSize={22} fontWeight={900} fontFamily={FONT}>PHẦN 3</text>
        </g>

        {/* 3 Converging Depth-Lock Sightlines with clear arrowheads meeting on target crab! */}
        <g strokeWidth={5} strokeLinecap="round">
          <line x1={650} y1={383} x2={1280} y2={485} stroke="#0284C7" strokeDasharray="12 8" />
          <line x1={672} y1={485} x2={1280} y2={485} stroke="#EC4899" strokeDasharray="12 8" />
          <line x1={650} y1={587} x2={1280} y2={485} stroke="#0284C7" strokeDasharray="12 8" />
          <polygon points="1298,485 1266,470 1266,500" fill="#EC4899" />
        </g>

        {/* Right: Target Crab Locked in Depth Reticle */}
        <g transform="translate(1395, 515)">
          <circle cx={0} cy={-30} r={104} fill="#FEF3C7" fillOpacity={0.65} stroke="#F59E0B" strokeWidth={4.5} strokeDasharray="14 8" />
          <CuteReefCrab x={0} y={14} scale={0.94} flipX={true} frame={frame} />
        </g>

        <SafePill
          cx={960}
          cy={746}
          text="Thị giác 3 điểm trên 1 mắt ✓"
          fontSize={24}
          height={64}
          fill="#ECFDF5"
          stroke="#059669"
          textColor="#047857"
        />
      </g>
    );
  }

  /* BEAT 24 (SKY_BLUE, hideHorizon=true): UV & Circular Polarized Light revealed through Mantis Lens */
  if (mode === "V24_MANTIS_EXPLAIN_B24_UV_POLARIZED") {
    const waveShift = (frame * 4) % 80;
    return (
      <g id="v24-mantis-explain-b24">
        {/* Left: Incoming Invisible Rays (UV Purple + Circular Spiral Wave) */}
        <g transform="translate(520, 485)">
          <rect x={-260} y={-180} width={520} height={360} rx={36} fill="#0F172A" stroke="#64748B" strokeWidth={4.5} />
          <text x={0} y={-122} textAnchor="middle" fill="#94A3B8" fontSize={24} fontWeight={900} fontFamily={FONT}>
            MẮT NGƯỜI: VÔ HÌNH
          </text>
          <path d={`M -190,-30 Q -120,-80 -50,-30 T 90,-30 T 190,-30`} fill="none" stroke="#A855F7" strokeWidth={5} strokeDasharray="10 10" opacity={0.45} />
          <path d={`M -190,60 Q -120,10 -50,60 T 90,60 T 190,60`} fill="none" stroke="#38BDF8" strokeWidth={5} strokeDasharray="10 10" opacity={0.45} />
        </g>

        {/* Center Arrow with bold head */}
        <g transform="translate(960, 485)">
          <line x1={-110} y1={0} x2={75} y2={0} stroke="#7C3AED" strokeWidth={11} strokeLinecap="round" />
          <polygon points="110,0 64,-28 64,28" fill="#7C3AED" />
        </g>

        {/* Right: Mantis Eye Lens Revealing Brilliant UV + Circular Polarized Light */}
        <g transform="translate(1400, 485)">
          <rect x={-260} y={-180} width={520} height={360} rx={36} fill="#1E1B4B" stroke="#C084FC" strokeWidth={5.5} />
          <text x={0} y={-122} textAnchor="middle" fill="#FEF08A" fontSize={24} fontWeight={900} fontFamily={FONT}>
            MẮT TÔM TÍCH: HIỆN RÕ NÉT!
          </text>
          {/* Bright UV Purple Wave */}
          <path d={`M -195,-36 Q ${-130 + waveShift * 0.2},-92 -65,-36 T 65,-36 T 195,-36`} fill="none" stroke="#E879F9" strokeWidth={9} strokeLinecap="round" />
          <text x={0} y={14} textAnchor="middle" fill="#F5D0FE" fontSize={22} fontWeight={900} fontFamily={FONT}>
            TIA CỰC TÍM (UV)
          </text>
          {/* Circular Polarized Corkscrew Wave */}
          <ellipse cx={-110} cy={84} rx={42} ry={22} fill="none" stroke="#38BDF8" strokeWidth={6} />
          <ellipse cx={0} cy={84} rx={42} ry={22} fill="none" stroke="#38BDF8" strokeWidth={6} />
          <ellipse cx={110} cy={84} rx={42} ry={22} fill="none" stroke="#38BDF8" strokeWidth={6} />
          <text x={0} y={144} textAnchor="middle" fill="#BAE6FD" fontSize={22} fontWeight={900} fontFamily={FONT}>
            ÁNH SÁNG PHÂN CỰC XOẮN TRÒN
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 25 (WARM_CREAM): Hero beside sparkling rainbow & big "?" */
  if (mode === "V24_MANTIS_EXPLAIN_B25_RAINBOW_MYTH") {
    return (
      <g id="v24-mantis-explain-b25">
        <GroundShadow cx={660} cy={792} rx={142} ry={20} />
        <CuteMantisShrimp x={660} y={774} scale={1.34} frame={frame} pose="idle" accessory="headband_red" />
        {/* Crisp Rainbow Arc + Big Question Mark cleanly above floor (y=310..625) */}
        <g transform="translate(1255, 540)">
          {[
            { r: 195, col: "#EF4444" },
            { r: 173, col: "#F97316" },
            { r: 151, col: "#FACC15" },
            { r: 129, col: "#22C55E" },
            { r: 107, col: "#38BDF8" },
            { r: 85, col: "#A855F7" },
          ].map((arc, i) => (
            <path
              key={i}
              d={`M ${-arc.r},0 A ${arc.r},${arc.r} 0 0,1 ${arc.r},0`}
              fill="none"
              stroke={arc.col}
              strokeWidth={18}
              strokeLinecap="round"
            />
          ))}
          <circle cx={0} cy={-26} r={54} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <text x={0} y={-4} textAnchor="middle" fill="#D97706" fontSize={68} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 27 (SKY_BLUE, hideHorizon=true): Color Discrimination Precision Bar Chart (Human & Bee > Mantis!) */
  if (mode === "V24_MANTIS_EXPLAIN_B27_BEE_BUTTERFLY") {
    const grow = interpolate(localFrame, [0, 32], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const bars = [
      { x: -340, h: Math.round(350 * grow), col: "#10B981", stroke: "#047857", title: "Con người", tag: "Rất tinh" },
      { x: 0, h: Math.round(285 * grow), col: "#F59E0B", stroke: "#B45309", title: "Ong & Bướm", tag: "Tốt" },
      { x: 340, h: Math.round(115 * grow), col: "#EF4444", stroke: "#B91C1C", title: "Tôm tích", tag: "Kém hơn!" },
    ];
    return (
      <g id="v24-mantis-explain-b27">
        <g transform="translate(960, 720)">
          <rect x={-560} y={-470} width={1120} height={540} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text x={0} y={-402} textAnchor="middle" fill={INK} fontSize={29} fontWeight={900} fontFamily={FONT}>
            KHẢ NĂNG PHÂN BIỆT SẮC ĐỘ MÀU GẦN NHAU
          </text>
          <line x1={-470} y1={-40} x2={470} y2={-40} stroke="#94A3B8" strokeWidth={5} />
          {bars.map((b, idx) => (
            <g key={idx} transform={`translate(${b.x}, -40)`}>
              <rect x={-96} y={-b.h} width={192} height={b.h} rx={18} fill={b.col} stroke={b.stroke} strokeWidth={4} />
              <text x={0} y={-b.h - 20} textAnchor="middle" fill={b.stroke} fontSize={26} fontWeight={900} fontFamily={FONT}>
                {b.tag}
              </text>
              <text x={0} y={44} textAnchor="middle" fill={INK} fontSize={27} fontWeight={900} fontFamily={FONT}>
                {b.title}
              </text>
            </g>
          ))}
        </g>
      </g>
    );
  }

  /* BEAT 30 (WARM_CREAM): Cracked Gold Ocean Champion Trophy beside Hero */
  if (mode === "V24_MANTIS_EXPLAIN_B30_CRACKED_TROPHY") {
    return (
      <g id="v24-mantis-explain-b30">
        <GroundShadow cx={660} cy={792} rx={142} ry={20} />
        <CuteMantisShrimp x={660} y={774} scale={1.34} frame={frame} pose="idle" accessory="headband_red" />
        {/* Cracked Gold Trophy cleanly above floor (y=280..650) */}
        <g transform={`translate(1250, 445) scale(${popIn.toFixed(3)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          {/* Trophy Handles */}
          <path d="M -86,-106 C -144,-106 -144,-22 -74,-12 M 86,-106 C 144,-106 144,-22 74,-12" fill="none" stroke="#D97706" strokeWidth={12} />
          {/* Cup Body */}
          <path d="M -90,-124 L 90,-124 L 74,8 C 66,56 32,78 0,84 C -32,78 -66,56 -74,8 Z" fill="#FACC15" />
          {/* Crisp Crack Zigzag on Cup */}
          <polyline points="18,-122 -4,-74 22,-42 -12,8 8,54" fill="none" stroke="#DC2626" strokeWidth={6} strokeLinecap="round" />
          {/* Stem & Pedestal */}
          <rect x={-18} y={84} width={36} height={48} fill="#EAB308" />
          <rect x={-96} y={132} width={192} height={46} rx={12} fill="#1E293B" />
          <text x={0} y={163} textAnchor="middle" fill="#FEF08A" fontSize={20} fontWeight={900} stroke="none" fontFamily={FONT}>
            VÔ ĐỊCH ĐẠI DƯƠNG
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 31 (LAVENDER_NIGHT, SILENT): Vulnerable solitary soft Mantis looking down */
  if (mode === "V24_MANTIS_EXPLAIN_B31_WEAKEST_MOMENT") {
    return (
      <g id="v24-mantis-explain-b31">
        <ellipse cx={960} cy={778} rx={240} ry={40} fill="#38BDF8" opacity={0.12} stroke="none" />
        <CuteMantisShrimp x={960} y={774} scale={1.36} frame={frame} pose="soft" hideEmotionBadge={true} accessory="headband_red" />
      </g>
    );
  }

  /* BEAT 36 (MINT_FRESH, hideHorizon=true): Brand-New Gleaming Orange-Gold Smashing Clubs! */
  if (mode === "V24_MANTIS_EXPLAIN_B36_FRESH_CLUBS") {
    const glint = 1 + Math.sin(frame * 0.16) * 0.12;
    return (
      <g id="v24-mantis-explain-b36">
        <g transform="translate(960, 485)">
          <circle cx={0} cy={-24} r={206} fill="#FFFFFF" stroke="#10B981" strokeWidth={6} />
          {/* Gleaming Twin New Smashing Clubs */}
          <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M -128,44 L -32,-12 C 18,-36 52,8 22,52 L -68,94 Z" fill="#F97316" />
            <circle cx={-10} cy={22} r={54} fill="#FACC15" />
            <circle cx={-26} cy={4} r={16} fill="#FFFFFF" opacity={0.75} stroke="none" />
            <path d="M 128,44 L 32,-12 C -18,-36 -52,8 -22,52 L 68,94 Z" fill="#EA580C" opacity={0.92} />
            <circle cx={42} cy={14} r={52} fill="#FDE047" />
            <circle cx={28} cy={-4} r={15} fill="#FFFFFF" opacity={0.78} stroke="none" />
          </g>
          {/* Crisp 4-point sparkle stars */}
          {[
            { x: -130, y: -115 },
            { x: 138, y: -108 },
            { x: 0, y: -162 },
          ].map((sp, i) => (
            <path
              key={i}
              d="M 0,-22 L 6,-6 L 22,0 L 6,6 L 0,22 L -6,6 L -22,0 L -6,-6 Z"
              transform={`translate(${sp.x}, ${sp.y}) scale(${glint.toFixed(2)})`}
              fill="#FACC15"
              stroke="#D97706"
              strokeWidth={2}
            />
          ))}
        </g>
        <SafePill
          cx={960}
          cy={744}
          text="Càng mới tinh • Sẵn sàng chiến đấu ✓"
          fontSize={24}
          height={64}
          fill="#ECFDF5"
          stroke="#059669"
          textColor="#047857"
        />
      </g>
    );
  }

  /* BEAT 37 (SOFT_SLATE): Solitary Territorial Circle — Small Fish & Crab Backing Away! */
  if (mode === "V24_MANTIS_EXPLAIN_B37_LONELY_TERRITORY") {
    const fleeDx = interpolate(localFrame, [0, safeDur], [0, 75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g id="v24-mantis-explain-b37">
        {/* Red Territorial Keep-Out Ring */}
        <ellipse cx={960} cy={732} rx={320} ry={76} fill="#EF4444" fillOpacity={0.14} stroke="#EF4444" strokeWidth={5} strokeDasharray="16 10" />
        <GroundShadow cx={960} cy={788} rx={138} ry={18} />
        <CuteMantisShrimp x={960} y={770} scale={1.26} frame={frame} pose="idle" accessory="headband_red" />
        {/* Little Blue Reef Fish fleeing left */}
        <g transform={`translate(${(430 - fleeDx).toFixed(1)}, 475)`} stroke={INK} strokeWidth={4}>
          <path d="M -52,0 C -26,-32 24,-32 48,0 C 24,32 -26,32 -52,0 Z" fill="#38BDF8" />
          <polygon points="44,0 76,-24 70,0 76,24" fill="#0284C7" />
          <circle cx={-26} cy={-4} r={5} fill={INK} stroke="none" />
        </g>
        {/* Reef Crab retreating right */}
        <CuteReefCrab x={1485 + fleeDx} y={778} scale={0.92} flipX={false} frame={frame} />
        <SafePill
          cx={960}
          cy={312}
          text="VÙNG CẤM XÂM PHẠM • CÔ ĐỘC"
          fontSize={24}
          height={62}
          fill="#FEF2F2"
          stroke="#EF4444"
          textColor="#B91C1C"
        />
      </g>
    );
  }

  /* BEAT 39 (WARM_CREAM, hideHorizon=true): Armored Telson Tail as Punching-Bag Shield! */
  if (mode === "V24_MANTIS_EXPLAIN_B39_TAIL_SANDBAG") {
    const impactPulse = Math.sin(frame * 0.2) * 8;
    return (
      <g id="v24-mantis-explain-b39">
        <g transform="translate(960, 485)">
          <rect x={-560} y={-205} width={1120} height={370} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          {/* Left: Incoming Rival Punch Arrow */}
          <g transform={`translate(${(-250 + impactPulse).toFixed(1)}, 0)`}>
            <line x1={-190} y1={0} x2={76} y2={0} stroke="#F97316" strokeWidth={14} strokeLinecap="round" />
            <polygon points="116,0 64,-32 64,32" fill="#F97316" />
            <text x={-55} y={-36} textAnchor="middle" fill="#EA580C" fontSize={25} fontWeight={900} fontFamily={FONT}>
              LỰC ĐẤM ĐỐI THỦ
            </text>
          </g>
          {/* Right: Curved Thick Armored Telson Shield absorbing shock cleanly */}
          <g transform="translate(185, 0)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M -85,-125 C 45,-120 115,-56 115,0 C 115,56 45,120 -85,125 C -20,82 -20,-82 -85,-125 Z" fill="#10B981" />
            <path d="M -42,-92 C 38,-82 78,-36 78,0 C 78,36 38,82 -42,92" fill="none" stroke="#A7F3D0" strokeWidth={9} strokeLinecap="round" />
            <circle cx={-60} cy={0} r={24} fill="#FACC15" opacity={0.8} stroke="none" />
            <text x={155} y={-12} textAnchor="middle" fill="#047857" fontSize={26} fontWeight={900} stroke="none" fontFamily={FONT}>
              GIÁP ĐUÔI
            </text>
            <text x={155} y={24} textAnchor="middle" fill="#059669" fontSize={23} fontWeight={800} stroke="none" fontFamily={FONT}>
              (Bao cát dày)
            </text>
          </g>
        </g>
        <SafePill
          cx={960}
          cy={744}
          text="Đuôi dày hấp thụ lực đấm ✓"
          fontSize={24}
          height={64}
          fill="#ECFDF5"
          stroke="#059669"
          textColor="#047857"
        />
      </g>
    );
  }

  /* BEAT 40 (SKY_BLUE, hideHorizon=true): Mother Mantis Shrimp (STRICTLY accessory="none"!) Cradling Coral-Pink Egg Cluster */
  if (mode === "V24_MANTIS_EXPLAIN_B40_MOTHER_EGGS") {
    return (
      <g id="v24-mantis-explain-b40">
        <g transform="translate(960, 520)">
          <circle cx={0} cy={-36} r={225} fill="#FFF1F2" fillOpacity={0.78} stroke="#FB7185" strokeWidth={5} />
          {/* Female Mantis Shrimp — STRICTLY accessory="none"! */}
          <CuteMantisShrimp x={-52} y={78} scale={1.34} frame={frame} pose="idle" hideEmotionBadge={true} accessory="none" />
          {/* Warm Glowing Coral-Pink Egg Cluster gently held in front of chest */}
          <g id="mantis-b40-egg-cluster" transform="translate(104, 18)">
            {[
              { x: 0, y: 0 }, { x: 24, y: -14 }, { x: -24, y: -12 }, { x: 16, y: 20 },
              { x: -16, y: 22 }, { x: 42, y: 8 }, { x: -38, y: 12 }, { x: 0, y: -32 },
              { x: 28, y: -36 }, { x: -26, y: -34 }, { x: 0, y: 38 },
            ].map((egg, i) => (
              <g key={i}>
                <circle cx={egg.x} cy={egg.y} r={16} fill="#FB7185" stroke="#BE123C" strokeWidth={3} />
                <circle cx={egg.x - 5} cy={egg.y - 5} r={4.5} fill="#FFE4E6" stroke="none" />
              </g>
            ))}
          </g>
        </g>
        <SafePill
          cx={960}
          cy={764}
          text="Ôm hàng nghìn trứng chăm sóc nhiều tuần"
          fontSize={23}
          height={62}
          fill="#FFF1F2"
          stroke="#E11D48"
          textColor="#BE123C"
        />
      </g>
    );
  }

  /* BEAT 41 (LAVENDER_NIGHT, hideHorizon=true): Calm Short Lifespan Bar ("3 – 6 năm ngoài tự nhiên") */
  if (mode === "V24_MANTIS_EXPLAIN_B41_LIFESPAN_3_6Y") {
    const barW = interpolate(localFrame, [0, 34], [0, 310], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return (
      <g id="v24-mantis-explain-b41">
        <g transform="translate(960, 505)">
          <rect x={-590} y={-225} width={1180} height={450} rx={40} fill="#0F172A" fillOpacity={0.85} stroke="#475569" strokeWidth={4} />
          {/* Title cleanly elevated >= 120px above CuteMantisShrimp! */}
          <text x={0} y={-152} textAnchor="middle" fill="#CBD5E1" fontSize={29} fontWeight={800} fontFamily={FONT}>
            TUỔI THỌ NGOÀI TỰ NHIÊN CỦA TÔM TÍCH
          </text>
          <rect x={-450} y={42} width={900} height={46} rx={23} fill="#1E293B" stroke="#475569" strokeWidth={3.5} />
          <rect x={-450} y={42} width={barW} height={46} rx={23} fill="#F59E0B" />
          <CuteMantisShrimp
            x={-450 + Math.max(92, barW)}
            y={34}
            scale={0.74}
            frame={frame}
            pose="idle"
            hideEmotionBadge={true}
            accessory="headband_red"
          />
          <text x={-450} y={148} textAnchor="start" fill="#FDE047" fontSize={34} fontWeight={900} fontFamily={FONT}>
            3 – 6 năm ngoài tự nhiên
          </text>
          <text x={450} y={148} textAnchor="end" fill="#94A3B8" fontSize={24} fontWeight={700} fontFamily={FONT}>
            (Rực rỡ & ngắn ngủi)
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 42 (LAVENDER_NIGHT): Hero looking up toward shimmering ocean surface light */
  if (mode === "V24_MANTIS_EXPLAIN_B42_BRIGHT_BRIEF") {
    return (
      <g id="v24-mantis-explain-b42">
        {/* Shimmering soft top-down ocean surface shafts */}
        <polygon points="740,0 1180,0 1320,790 600,790" fill="#38BDF8" opacity={0.1} stroke="none" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const sx = 660 + i * 120;
          const sy = 260 + ((i * 53) % 190) + Math.sin(frame * 0.05 + i) * 14;
          return <circle key={i} cx={sx} cy={sy} r={5 + (i % 3) * 2} fill="#FEF08A" opacity={0.48} stroke="none" />;
        })}
        <ellipse cx={960} cy={788} rx={165} ry={22} fill="#020617" opacity={0.35} stroke="none" />
        <CuteMantisShrimp x={960} y={774} scale={1.34} frame={frame} pose="idle" hideEmotionBadge={true} accessory="headband_red" />
      </g>
    );
  }

  /* BEAT 44 (LAVENDER_NIGHT, hideHorizon=true): CROSSOVER Ep12 CuteTardigrade vs Ep13 CuteMantisShrimp! */
  if (mode === "V24_MANTIS_EXPLAIN_B44_TARDI_VS_MANTIS") {
    return (
      <g id="v24-mantis-explain-b44">
        {/* Left Card: Ep12 Tardigrade — Max Defense */}
        <g transform="translate(530, 505)">
          <rect x={-345} y={-230} width={690} height={460} rx={38} fill="#0F172A" fillOpacity={0.85} stroke="#38BDF8" strokeWidth={5} />
          <CuteTardigrade x={0} y={56} scale={1.34} frame={frame} pose="wave" tunState="active" emotion="proud" hideEmotionBadge={true} accessory="scarf_yellow" />
          <SafePill
            cx={0}
            cy={158}
            text="Gấu nước • Phòng thủ tối đa"
            fontSize={24}
            height={62}
            fill="#0284C7"
            stroke="#BAE6FD"
            textColor="#FFFFFF"
          />
        </g>
        {/* Center VS Emblem */}
        <g transform="translate(960, 505)">
          <circle cx={0} cy={0} r={46} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={34} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>
        {/* Right Card: Ep13 Mantis Shrimp — Max Offense */}
        <g transform="translate(1390, 505)">
          <rect x={-345} y={-230} width={690} height={460} rx={38} fill="#0F172A" fillOpacity={0.85} stroke="#F97316" strokeWidth={5} />
          <CuteMantisShrimp x={-10} y={62} scale={1.24} frame={frame} pose="punch" hideEmotionBadge={true} accessory="headband_red" />
          <SafePill
            cx={0}
            cy={158}
            text="Tôm tích • Tấn công tối đa"
            fontSize={24}
            height={62}
            fill="#EA580C"
            stroke="#FED7AA"
            textColor="#FFFFFF"
          />
        </g>
      </g>
    );
  }

  /* BEAT 45 (LAVENDER_NIGHT, SILENT): Single Focused Golden Gleam on Coiled Claws */
  if (mode === "V24_MANTIS_EXPLAIN_B45_ALL_IN_STRIKE") {
    return (
      <g id="v24-mantis-explain-b45">
        <ellipse cx={960} cy={788} rx={170} ry={22} fill="#020617" opacity={0.42} stroke="none" />
        <CuteMantisShrimp x={920} y={774} scale={1.38} frame={frame} pose="cocked" hideEmotionBadge={true} accessory="headband_red" />
        {/* Single crisp golden focus beam right on the coiled smashing claws */}
        <g transform="translate(1038, 728)" stroke="none">
          <circle cx={0} cy={0} r={62} fill="#FACC15" opacity={0.18} />
          <path d="M 0,-32 L 7,-7 L 32,0 L 7,7 L 0,32 L -7,7 L -32,0 L -7,-7 Z" fill="#FEF08A" />
        </g>
      </g>
    );
  }

  /* BEAT 48 (MINT_FRESH, hideHorizon=true): 3 Evolutionary Wonders Aligned Badges */
  if (mode === "V24_MANTIS_EXPLAIN_B48_THREE_WONDERS") {
    const items = [
      { x: 460, num: "1", title: "Lò xo yên ngựa", sub: "Tích & phóng lực siêu tốc", bg: "#FEF3C7", border: "#D97706", color: "#B45309" },
      { x: 960, num: "2", title: "Giáp xoắn ốc", sub: "Chặn nứt & lọc chấn động", bg: "#ECFDF5", border: "#059669", color: "#047857" },
      { x: 1460, num: "3", title: "Mắt quét 16 kênh", sub: "Nhận diện & ra đòn tức thì", bg: "#E0F2FE", border: "#0284C7", color: "#0369A1" },
    ];
    return (
      <g id="v24-mantis-explain-b48">
        {items.map((it, idx) => (
          <g key={idx} transform={`translate(${it.x}, 505) scale(${popIn.toFixed(3)})`}>
            <rect x={-218} y={-188} width={436} height={376} rx={36} fill="#FFFFFF" stroke={it.border} strokeWidth={5} />
            <circle cx={0} cy={-72} r={62} fill={it.bg} stroke={it.border} strokeWidth={5} />
            <text x={0} y={-50} textAnchor="middle" fill={it.color} fontSize={54} fontWeight={900} fontFamily={FONT}>
              {it.num}
            </text>
            <text x={0} y={56} textAnchor="middle" fill={it.color} fontSize={30} fontWeight={900} fontFamily={FONT}>
              {it.title}
            </text>
            <text x={0} y={104} textAnchor="middle" fill={INK} fontSize={23} fontWeight={700} fontFamily={FONT}>
              {it.sub}
            </text>
          </g>
        ))}
      </g>
    );
  }

  /* BEAT 49 (LAVENDER_NIGHT, hideHorizon=true): 400-Million-Year Full-Bleed Timeline Ribbon */
  if (mode === "V24_MANTIS_EXPLAIN_B49_400M_YEARS") {
    const progW = interpolate(localFrame, [0, Math.min(48, safeDur)], [0, 1140], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return (
      <g id="v24-mantis-explain-b49">
        <g transform="translate(960, 540)">
          <rect x={-570} y={-14} width={1140} height={28} rx={14} fill="#1E293B" stroke="#475569" strokeWidth={3} />
          <rect x={-570} y={-14} width={progW} height={28} rx={14} fill="#06B6D4" />
          {[
            { x: -520, yr: "~400 TRIỆU NĂM", sub: "Xuất hiện đại dương cổ" },
            { x: -30, yr: "230 TRIỆU NĂM", sub: "Cùng thời khủng long" },
            { x: 520, yr: "HIỆN TẠI", sub: "Vẫn tung hoành rạn san hô" },
          ].map((m, idx) => (
            <g key={idx} transform={`translate(${m.x}, 0)`}>
              <circle cx={0} cy={0} r={22} fill="#FACC15" stroke="#0F172A" strokeWidth={4} />
              <text x={0} y={66} textAnchor="middle" fill="#FEF08A" fontSize={25} fontWeight={900} fontFamily={FONT}>
                {m.yr}
              </text>
              <text x={0} y={102} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={700} fontFamily={FONT}>
                {m.sub}
              </text>
            </g>
          ))}
          <CuteMantisShrimp x={-570 + progW} y={-44} scale={0.92} frame={frame} pose="idle" hideEmotionBadge={true} accessory="headband_red" />
        </g>
      </g>
    );
  }

  /* BEAT 53 (LAVENDER_NIGHT, hideHorizon=true): Shield (Tardigrade) + Boxing Glove (Mantis) + Mysterious Purple "?" */
  if (mode === "V24_MANTIS_EXPLAIN_B53_THIRD_PATH") {
    return (
      <g id="v24-mantis-explain-b53">
        {/* Left: Shield Badge */}
        <g transform="translate(460, 505)">
          <rect x={-210} y={-155} width={420} height={310} rx={34} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
          <path d="M 0,-96 L 74,-66 L 66,14 C 58,56 26,84 0,98 C -26,84 -58,56 -66,14 L -74,-66 Z" fill="#0284C7" stroke="#BAE6FD" strokeWidth={4} />
          <text x={0} y={128} textAnchor="middle" fill="#BAE6FD" fontSize={25} fontWeight={900} fontFamily={FONT}>
            KHIÊN • GẤU NƯỚC
          </text>
        </g>
        {/* Center: Glowing Purple Third Path Mystery */}
        <g transform={`translate(960, 505) scale(${popIn.toFixed(3)})`}>
          <circle cx={0} cy={0} r={144} fill="#A855F7" opacity={0.18} stroke="none" />
          <circle cx={0} cy={0} r={108} fill="#1E1B4B" stroke="#C084FC" strokeWidth={6} />
          <text x={0} y={40} textAnchor="middle" fill="#E9D5FF" fontSize={122} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
          <SafePill cx={0} cy={176} text="LỐI ĐI THỨ BA" fontSize={24} height={58} fill="#581C87" stroke="#C084FC" textColor="#F3E8FF" />
        </g>
        {/* Right: Punching Club Badge */}
        <g transform="translate(1460, 505)">
          <rect x={-210} y={-155} width={420} height={310} rx={34} fill="#0F172A" stroke="#F97316" strokeWidth={4.5} />
          <circle cx={0} cy={-16} r={66} fill="#EA580C" stroke="#FED7AA" strokeWidth={4.5} />
          <path d="M -30,0 L 28,-22 L 34,12 L -20,28 Z" fill="#FACC15" stroke={INK} strokeWidth={3.5} />
          <text x={0} y={128} textAnchor="middle" fill="#FED7AA" fontSize={25} fontWeight={900} fontFamily={FONT}>
            CÚ ĐẤM • TÔM TÍCH
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 54 (LAVENDER_NIGHT, hideHorizon=true): Ethereal Deep-Ocean Bioluminescent Glow Motes */
  if (mode === "V24_MANTIS_EXPLAIN_B54_TRANSPARENT_GLOW") {
    return (
      <g id="v24-mantis-explain-b54">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
          const dx = 320 + i * 140;
          const dy = 300 + ((i * 89) % 360) + Math.sin(frame * 0.05 + i) * 18;
          const r = 6 + (i % 3) * 4;
          return (
            <g key={i}>
              <circle cx={dx} cy={dy} r={r * 2.4} fill={i % 2 === 0 ? "#38BDF8" : "#C084FC"} opacity={0.14} />
              <circle cx={dx} cy={dy} r={r} fill={i % 2 === 0 ? "#BAE6FD" : "#E9D5FF"} opacity={0.78} />
            </g>
          );
        })}
        {/* Subtle Translucent Outline teasing a soft, armorless ocean creature */}
        <g transform="translate(960, 515)" opacity={0.45}>
          <circle cx={0} cy={0} r={168} fill="#38BDF8" opacity={0.12} />
          <circle cx={0} cy={0} r={116} fill="none" stroke="#7DD3FC" strokeWidth={4} strokeDasharray="12 10" />
        </g>
        <SafePill
          cx={960}
          cy={746}
          text="KHÔNG GIÁP • KHÔNG CÀNG • TRONG SUỐT"
          fontSize={24}
          height={64}
          fill="#0F172A"
          stroke="#38BDF8"
          textColor="#BAE6FD"
        />
      </g>
    );
  }

  /* BEAT 55 (LAVENDER_NIGHT, hideHorizon=true): Expanding Cyan-Violet Glow + Counter-Clockwise Rewinding Clock! */
  if (mode === "V24_MANTIS_EXPLAIN_B55_REVERSE_CLOCK") {
    const revDeg = -(frame * 5) % 360;
    return (
      <g id="v24-mantis-explain-b55">
        <g transform="translate(960, 500)">
          <circle cx={0} cy={0} r={240} fill="#818CF8" opacity={0.11} />
          <circle cx={0} cy={0} r={185} fill="#38BDF8" opacity={0.14} />
          {/* Clock Dial */}
          <circle cx={0} cy={0} r={138} fill="#0F172A" stroke="#38BDF8" strokeWidth={7} />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={Math.cos(rad) * 112}
                y1={Math.sin(rad) * 112}
                x2={Math.cos(rad) * 126}
                y2={Math.sin(rad) * 126}
                stroke="#BAE6FD"
                strokeWidth={deg % 90 === 0 ? 6 : 3}
              />
            );
          })}
          {/* Counter-clockwise spinning clock hands */}
          <line x1={0} y1={0} x2={0} y2={-88} stroke="#FACC15" strokeWidth={8} strokeLinecap="round" transform={`rotate(${revDeg})`} />
          <line x1={0} y1={0} x2={58} y2={0} stroke="#C084FC" strokeWidth={8} strokeLinecap="round" transform={`rotate(${(revDeg * 0.25).toFixed(1)})`} />
          <circle cx={0} cy={0} r={12} fill="#FFFFFF" />
          {/* Bold Counter-Clockwise Rewind Arc + Arrowhead */}
          <path d="M 185,-54 A 192,192 0 1,0 136,136" fill="none" stroke="#C084FC" strokeWidth={9} strokeLinecap="round" />
          <polygon points="164,-82 198,-32 146,-46" fill="#C084FC" />
        </g>
        <SafePill
          cx={960}
          cy={758}
          text="PHÁ VỠ QUY LUẬT THỜI GIAN"
          fontSize={24}
          height={62}
          fill="#1E1B4B"
          stroke="#C084FC"
          textColor="#F3E8FF"
        />
      </g>
    );
  }

  /* BEAT 57 (LAVENDER_NIGHT, hideHorizon=true): Adult Jellyfish Rewinding Back into Infant Polyp Bud! */
  if (mode === "V24_MANTIS_EXPLAIN_B57_BECOME_BABY") {
    return (
      <g id="v24-mantis-explain-b57">
        {/* Left: Adult Immortal Jellyfish */}
        <g transform="translate(540, 480)">
          <ImmortalJellyfishSilhouetteHero x={0} y={0} scale={0.94} frame={frame} />
          <SafePill cx={0} cy={218} text="Sứa trưởng thành (Bị thương / Già)" fontSize={22} height={58} fill="#1E1B4B" stroke="#38BDF8" textColor="#BAE6FD" />
        </g>
        {/* Center: Glowing Curved Rewind Arrow */}
        <g transform="translate(960, 470)">
          <path d="M -120,0 Q 0,-96 112,-14" fill="none" stroke="#C084FC" strokeWidth={11} strokeLinecap="round" />
          <polygon points="140,8 90,-28 118,-48" fill="#C084FC" />
          <SafePill cx={0} cy={52} text="TỰ LẬP TRÌNH LẠI TẾ BÀO" fontSize={21} height={54} fill="#581C87" stroke="#E9D5FF" textColor="#FFFFFF" />
        </g>
        {/* Right: Tiny Newborn Polyp Bud */}
        <g transform="translate(1390, 505)">
          <circle cx={0} cy={-24} r={136} fill="#38BDF8" opacity={0.14} />
          <circle cx={0} cy={-24} r={96} fill="#0F172A" stroke="#4ADE80" strokeWidth={5.5} />
          {/* Cute glowing newborn polyp sprout */}
          <path d="M 0,34 L 0,-26 M 0,-22 L -28,-54 M 0,-22 L 28,-54 M 0,-26 L -14,-66 M 0,-26 L 14,-66" fill="none" stroke="#4ADE80" strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={-22} r={16} fill="#BAE6FD" stroke="#38BDF8" strokeWidth={4} />
          <SafePill cx={0} cy={193} text="Trạng thái sơ sinh (Em bé!)" fontSize={22} height={58} fill="#064E3B" stroke="#4ADE80" textColor="#A7F3D0" />
        </g>
      </g>
    );
  }

  /* BEAT 58 (LAVENDER_NIGHT, hideHorizon=true): Smooth Biological Infinite Rewind Loop */
  if (mode === "V24_MANTIS_EXPLAIN_B58_INFINITE_LOOP") {
    const nodes = [
      { cx: 960, cy: 290, label: "1. TRƯỞNG THÀNH", fill: "#1E1B4B", stroke: "#38BDF8", col: "#BAE6FD" },
      { cx: 1410, cy: 505, label: "2. BỊ THƯƠNG / GIÀ", fill: "#450A0A", stroke: "#EF4444", col: "#FECACA" },
      { cx: 960, cy: 720, label: "3. TUA NGƯỢC THÀNH EM BÉ", fill: "#581C87", stroke: "#C084FC", col: "#F3E8FF" },
      { cx: 510, cy: 505, label: "4. LỚN LÊN VÒNG ĐỜI MỚI", fill: "#064E3B", stroke: "#4ADE80", col: "#A7F3D0" },
    ];
    return (
      <g id="v24-mantis-explain-b58">
        {/* Smooth Circular Loop Track */}
        <ellipse cx={960} cy={505} rx={450} ry={215} fill="none" stroke="#38BDF8" strokeWidth={7} strokeDasharray="18 12" opacity={0.75} />
        {/* Center Infinity Sign */}
        <text x={960} y={536} textAnchor="middle" fill="#FACC15" fontSize={128} fontWeight={900} fontFamily={FONT}>
          ∞
        </text>
        {nodes.map((n, idx) => (
          <SafePill
            key={idx}
            cx={n.cx}
            cy={n.cy}
            text={n.label}
            fontSize={22}
            height={60}
            fill={n.fill}
            stroke={n.stroke}
            textColor={n.col}
          />
        ))}
      </g>
    );
  }

  /* BEAT 59 (LAVENDER_NIGHT, hideHorizon=true): Neon Immortal Jellyfish + Big Golden "?" */
  if (mode === "V24_MANTIS_EXPLAIN_B59_JELLY_MYSTERY") {
    const qBob = Math.sin(frame * 0.1) * 10;
    return (
      <g id="v24-mantis-explain-b59">
        <ImmortalJellyfishSilhouetteHero x={760} y={505} scale={1.38} frame={frame} />
        <g transform={`translate(1285, ${(485 + qBob).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <circle cx={0} cy={0} r={134} fill="#FACC15" opacity={0.16} stroke="none" />
          <circle cx={0} cy={0} r={104} fill="#0F172A" stroke="#FACC15" strokeWidth={6} />
          <text x={0} y={42} textAnchor="middle" fill="#FACC15" fontSize={126} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 61 (SKY_BLUE): Crossover Audience Choice — Mantis Shrimp (left) vs Tardigrade + Shield (right)! */
  if (mode === "V24_MANTIS_EXPLAIN_B61_WHICH_SIDE") {
    return (
      <g id="v24-mantis-explain-b61">
        <GroundShadow cx={610} cy={792} rx={145} ry={20} />
        <CuteMantisShrimp x={610} y={774} scale={1.32} frame={frame} pose="punch" accessory="headband_red" />
        <SafePill cx={610} cy={355} text="CÚ ĐẤM XÉ NƯỚC" fontSize={24} height={60} fill="#FFF7ED" stroke="#EA580C" textColor="#C2410C" />

        <g transform="translate(960, 520)">
          <circle cx={0} cy={0} r={46} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={32} fontWeight={900} fontFamily={FONT}>
            OR
          </text>
        </g>

        <GroundShadow cx={1310} cy={792} rx={145} ry={20} />
        <CuteTardigrade x={1310} y={774} scale={1.32} flipX={true} frame={frame} pose="wave" tunState="active" emotion="happy" accessory="scarf_yellow" />
        <SafePill cx={1310} cy={355} text="GIÁP VŨ TRỤ" fontSize={24} height={60} fill="#F0F9FF" stroke="#0284C7" textColor="#0369A1" />
      </g>
    );
  }

  /* BEAT 62 (SKY_BLUE): Warm Outro Wave + Small Circular Ep14 Immortal Jellyfish Badge */
  return (
    <g id="v24-mantis-explain-b62">
      <GroundShadow cx={670} cy={792} rx={155} ry={22} />
      <CuteMantisShrimp x={670} y={774} scale={1.42} frame={frame} pose="idle" accessory="headband_red" />
      <g transform={`translate(1295, 480) scale(${popIn.toFixed(3)})`}>
        <circle cx={0} cy={0} r={178} fill="#0F172A" stroke="#38BDF8" strokeWidth={6} />
        <ImmortalJellyfishSilhouetteHero x={0} y={-22} scale={0.62} frame={frame} />
        <SafePill
          cx={0}
          cy={112}
          text="TẬP SAU: SỨA BẤT TỬ"
          fontSize={22}
          height={54}
          fill="#FACC15"
          stroke={INK}
          textColor={INK}
        />
      </g>
    </g>
  );
};
