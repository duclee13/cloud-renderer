import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteWoodFrog } from "../AnimalSpriteKit";
import { CuteTardigrade } from "../TardigradeSpriteKit";
import { CuteMantisShrimp } from "../MantisShrimpSpriteKit";
import {
  AxolotlSilhouetteHero,
  CuteImmortalJelly,
  CutePredatorFish,
  CuteSeaTurtle,
} from "../ImmortalJellySpriteKit";
import type { CameraFramingId, PelagicDetailId } from "../../lib/v7/episodeJsonSchema";

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

/** Auto-compute safe horizontal pill width with >= 52px padding on BOTH sides (0% text overflow!). */
function computeSafePillWidth(text: string, fontSize: number, minW = 240, padEachSide = 52): number {
  const est = Array.from(text).reduce((acc, ch) => {
    if ("I1l .,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.44;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO".includes(ch) ? 0.86 : 0.76);
    }
    return acc + fontSize * 0.64;
  }, 0);
  return Math.max(minW, Math.ceil(est) + padEachSide * 2);
}

function estimateBoldTextWidth(text: string, fontSize: number): number {
  return Array.from(text).reduce((acc, ch) => {
    if (ch === " ") return acc + fontSize * 0.28;
    if ("iíìỉĩịI1l.,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.36;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.82 : 0.72);
    }
    return acc + fontSize * 0.60;
  }, 0);
}

type PillLeadingIcon = "pause" | "rewind" | "comment";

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
  padEachSide?: number;
  leadingIcon?: PillLeadingIcon;
  id?: string;
}> = ({
  cx,
  cy,
  text,
  fontSize = 23,
  height = 58,
  fill,
  stroke,
  textColor,
  minWidth = 240,
  padEachSide = 52,
  leadingIcon,
  id,
}) => {
  const iconReserve = leadingIcon === "comment" ? 64 : leadingIcon ? 56 : 0;
  const w = computeSafePillWidth(text, fontSize, minWidth, padEachSide) + iconReserve;
  const textX = leadingIcon === "comment" ? 24 : leadingIcon ? 22 : 0;
  const iconGap = leadingIcon === "comment" ? 36 : 30;
  const iconX = leadingIcon ? Math.round(textX - estimateBoldTextWidth(text, fontSize) / 2 - iconGap) : 0;
  return (
    <g id={id} data-leading-icon={leadingIcon} transform={`translate(${cx}, ${cy})`}>
      <rect x={-w / 2} y={-height / 2} width={w} height={height} rx={height / 2} fill={fill} stroke={stroke} strokeWidth={3.8} />
      {leadingIcon === "pause" && (
        <g transform={`translate(${iconX}, 0)`} stroke="none">
          <rect x={-7} y={-9} width={5} height={18} rx={1.5} fill={textColor} />
          <rect x={2} y={-9} width={5} height={18} rx={1.5} fill={textColor} />
        </g>
      )}
      {leadingIcon === "rewind" && (
        <g transform={`translate(${iconX}, 0)`} stroke="none">
          <polygon points="-12,0 0,-9 0,9" fill={textColor} />
          <polygon points="-1,0 11,-9 11,9" fill={textColor} />
        </g>
      )}
      {leadingIcon === "comment" && (
        <g transform={`translate(${iconX}, -1)`}>
          <path
            d="M -11,-9 L 11,-9 C 13,-9 14,-8 14,-6 L 14,4 C 14,6 13,7 11,7 L -2,7 L -9,13 L -7,7 L -11,7 C -13,7 -14,6 -14,4 L -14,-6 C -14,-8 -13,-9 -11,-9 Z"
            fill={textColor}
            stroke="none"
          />
          <line x1={-8} y1={-3} x2={8} y2={-3} stroke={fill} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-8} y1={2} x2={4} y2={2} stroke={fill} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      )}
      <text x={textX} y={Math.round(fontSize * 0.35)} textAnchor="middle" fill={textColor} fontSize={fontSize} fontWeight={900} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
};

export function isJellyV24ExplainerMode(detail?: PelagicDetailId): boolean {
  return typeof detail === "string" && detail.startsWith("V24_JELLY_EXPLAIN_");
}

/**
 * Bắt buộc ẩn vạch chân trời y=790 trên CleanExplainerStage cho toàn bộ các beat
 * sơ đồ, split-screen, infographic, crossover & teaser Axolotl của Tập 14.
 */
export function shouldHideHorizonForJellyExplainer(detail?: PelagicDetailId): boolean {
  return isJellyV24ExplainerMode(detail);
}

/* ============================================================================
 * JellyV24ExplainerKit — 19 Non-VisualId CLEAN_EXPLAINER Beats (Episode 14 V24.0)
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, safe vertical zone y=220..820!
 *   - Never leaves a beat empty or stuck as "character standing next to ?"!
 * ========================================================================== */

export const JellyV24ExplainerKit: React.FC<{
  mode: PelagicDetailId;
  cameraFraming?: CameraFramingId;
  frame: number;
  localFrame: number;
  durationFrames: number;
}> = ({ mode, cameraFraming, frame, localFrame, durationFrames }) => {
  const safeDur = Math.max(1, durationFrames);
  const popIn = interpolate(localFrame, [0, 16], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });

  /* BEAT 24 (LAVENDER_NIGHT, SPLIT_SCREEN): Safe Lab (10×) vs Real Predator-Filled Ocean */
  if (mode === "V24_JELLY_EXPLAIN_B24_LAB_VS_OCEAN") {
    return (
      <g id="v24-jelly-explain-b24" data-camera-framing={cameraFraming}>
        {/* Left Half: Safe Laboratory */}
        <g transform={`translate(540, 490) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b24-lab-circle">
              <circle cx={0} cy={-16} r={113} />
            </clipPath>
          </defs>
          <rect x={-340} y={-230} width={680} height={460} rx={36} fill="#0F172A" stroke="#4ADE80" strokeWidth={5} />
          <text x={0} y={-172} textAnchor="middle" fill="#86EFAC" fontSize={30} fontWeight={900} fontFamily={FONT}>
            PHÒNG THÍ NGHIỆM
          </text>
          <circle cx={0} cy={-16} r={116} fill="#082F49" stroke="#38BDF8" strokeWidth={4.5} />
          <g clipPath="url(#clip-jelly-b24-lab-circle)">
            <CuteImmortalJelly x={0} y={-30} scale={0.66} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
          <SafePill cx={0} cy={156} text="An toàn ➔ Trẻ hóa 10 lần ✓" fontSize={23} height={54} fill="#064E3B" stroke="#4ADE80" textColor="#A7F3D0" minWidth={420} padEachSide={36} />
        </g>

        {/* Crisp Split Divider */}
        <line x1={960} y1={245} x2={960} y2={745} stroke="#94A3B8" strokeWidth={4} strokeDasharray="14 12" opacity={0.65} />

        {/* Right Half: Harsh Real Ocean */}
        <g transform={`translate(1380, 490) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b24-ocean-box">
              <rect x={-283} y={-130} width={566} height={221} rx={22} />
            </clipPath>
          </defs>
          <rect x={-340} y={-230} width={680} height={460} rx={36} fill="#0F172A" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-172} textAnchor="middle" fill="#FCA5A5" fontSize={30} fontWeight={900} fontFamily={FONT}>
            ĐẠI DƯƠNG THẬT
          </text>
          <rect x={-285} y={-132} width={570} height={225} rx={24} fill="#082F49" stroke="#334155" strokeWidth={3} />
          <g clipPath="url(#clip-jelly-b24-ocean-box)">
            <CuteSeaTurtle x={-165} y={-55} scale={0.62} frame={frame} />
            <CutePredatorFish x={158} y={-16} scale={0.94} flipX={true} frame={frame} mouthOpen={true} />
            <CuteImmortalJelly x={-16} y={-6} scale={0.62} frame={frame} pose="panic_shrink" emotion="scared" accessory="none" hideEmotionBadge={true} />
          </g>
          <SafePill cx={0} cy={156} text="Đầy kẻ săn mồi ➔ Sống sót cực khó" fontSize={22} height={54} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={480} padEachSide={34} />
        </g>
      </g>
    );
  }

  /* BEAT 34 (WARM_CREAM, SPLIT_SCREEN): Warm Tropical Sea (Few Tentacles) vs Cool Temperate Sea (Dense 90 Tentacles) */
  if (mode === "V24_JELLY_EXPLAIN_B34_WARM_VS_COOL") {
    return (
      <g id="v24-jelly-explain-b34" data-camera-framing={cameraFraming}>
        {/* Left: Warm Tropical Ocean */}
        <g transform={`translate(540, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b34-left">
              <rect x={-293} y={-186} width={586} height={236} rx={22} />
            </clipPath>
          </defs>
          <rect x={-340} y={-230} width={680} height={460} rx={36} fill="#FFFFFF" stroke="#F97316" strokeWidth={5} />
          <rect x={-295} y={-188} width={590} height={240} rx={24} fill="#0284C7" stroke={INK} strokeWidth={3.5} />
          {/* Warm tropical sun badge top-right */}
          <circle cx={220} cy={-124} r={34} fill="#FACC15" stroke="#EA580C" strokeWidth={4} />
          <g clipPath="url(#clip-jelly-b34-left)">
            <CuteImmortalJelly x={-20} y={-72} scale={1.26} frame={frame} pose="baby_medusa" emotion="happy" accessory="none" />
          </g>
          <text x={0} y={102} textAnchor="middle" fill="#C2410C" fontSize={30} fontWeight={900} fontFamily={FONT}>
            BIỂN NHIỆT ĐỚI ẤM
          </text>
          <SafePill cx={0} cy={164} text="Ít xúc tu gọn (~8 sợi)" fontSize={23} height={52} fill="#FFEDD5" stroke="#EA580C" textColor="#9A3412" minWidth={340} padEachSide={36} />
        </g>

        {/* Right: Cool Temperate Ocean */}
        <g transform={`translate(1380, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b34-right">
              <rect x={-293} y={-186} width={586} height={236} rx={22} />
            </clipPath>
          </defs>
          <rect x={-340} y={-230} width={680} height={460} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-295} y={-188} width={590} height={240} rx={24} fill="#0F172A" stroke={INK} strokeWidth={3.5} />
          {/* Cool snowflake/thermometer dot top-right */}
          <circle cx={220} cy={-124} r={32} fill="#BAE6FD" stroke="#0284C7" strokeWidth={4} />
          <path d="M 220,-142 L 220,-106 M 202,-124 L 238,-124 M 208,-136 L 232,-112 M 232,-136 L 208,-112" stroke="#0369A1" strokeWidth={3.2} />
          <g clipPath="url(#clip-jelly-b34-right)">
            <CuteImmortalJelly x={-16} y={-70} scale={0.60} frame={frame} pose="front_float" emotion="proud" accessory="star_halo" />
          </g>
          <text x={0} y={102} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            BIỂN ÔN ĐỚI MÁT
          </text>
          <SafePill cx={0} cy={164} text="Xúc tu dày đặc tới 90 sợi" fontSize={23} height={52} fill="#E0F2FE" stroke="#0284C7" textColor="#075985" minWidth={380} padEachSide={36} />
        </g>
      </g>
    );
  }

  /* BEAT 36 (MINT_FRESH, FULL_BLEED_SCIENCE): Pause vs Rewind — Wood Frog • Tardigrade • Immortal Jellyfish */
  if (mode === "V24_JELLY_EXPLAIN_B36_NOT_HIBERNATION") {
    return (
      <g id="v24-jelly-explain-b36" data-camera-framing={cameraFraming}>
        {/* Card 1: Wood Frog (Pause Heart) */}
        <g transform={`translate(425, 495) scale(${popIn.toFixed(3)})`}>
          <rect x={-230} y={-230} width={460} height={455} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <rect x={-194} y={-192} width={388} height={222} rx={24} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3.5} />
          <CuteWoodFrog x={0} y={-36} scale={1.05} frame={frame} freezeState="frozen_solid" accessory="scarf_red" hideEmotionBadge={true} />
          <text x={0} y={84} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            ẾCH GỖ
          </text>
          <SafePill cx={0} cy={150} leadingIcon="pause" text="Tạm dừng tim" fontSize={22} height={54} fill="#F1F5F9" stroke="#64748B" textColor={INK} minWidth={300} padEachSide={32} />
        </g>

        {/* Card 2: Tardigrade (Pause Water) */}
        <g transform={`translate(960, 495) scale(${popIn.toFixed(3)})`}>
          <rect x={-230} y={-230} width={460} height={455} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <rect x={-194} y={-192} width={388} height={222} rx={24} fill="#FEF3C7" stroke="#D97706" strokeWidth={3.5} />
          <CuteTardigrade x={0} y={-40} scale={1.18} frame={frame} tunState="tun" accessory="none" />
          <text x={0} y={84} textAnchor="middle" fill="#B45309" fontSize={30} fontWeight={900} fontFamily={FONT}>
            GẤU NƯỚC
          </text>
          <SafePill cx={0} cy={150} leadingIcon="pause" text="Tạm dừng nước" fontSize={22} height={54} fill="#F1F5F9" stroke="#64748B" textColor={INK} minWidth={300} padEachSide={32} />
        </g>

        {/* Card 3 (Highlighted!): Immortal Jellyfish (Rewind to Baby — pure flat vector icon, 0 color emoji!) */}
        <g transform={`translate(1495, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b36-jelly">
              <rect x={-192} y={-190} width={384} height={218} rx={22} />
            </clipPath>
          </defs>
          <rect x={-230} y={-230} width={460} height={455} rx={36} fill="#ECFDF5" stroke="#059669" strokeWidth={6} />
          <rect x={-194} y={-192} width={388} height={222} rx={24} fill="#0F172A" stroke="#38BDF8" strokeWidth={4} />
          <g clipPath="url(#clip-jelly-b36-jelly)">
            <CuteImmortalJelly x={0} y={-74} scale={0.90} frame={frame} pose="baby_medusa" emotion="happy" accessory="star_halo" />
          </g>
          <text x={0} y={84} textAnchor="middle" fill="#047857" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ
          </text>
          <SafePill cx={0} cy={150} leadingIcon="rewind" text="Tua ngược thành em bé ✓" fontSize={21} height={54} fill="#065F46" stroke="#34D399" textColor="#ECFDF5" minWidth={360} padEachSide={26} />
        </g>
      </g>
    );
  }

  /* BEAT 37 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): 4 GÓC Superstars Luminous Ring! */
  if (mode === "V24_JELLY_EXPLAIN_B37_FOUR_SURVIVORS") {
    return (
      <g id="v24-jelly-explain-b37" data-camera-framing={cameraFraming}>
        {/* Luminous Ring Connecting All 4 Episodes */}
        <ellipse cx={960} cy={505} rx={455} ry={185} fill="none" stroke="#38BDF8" strokeWidth={6} strokeDasharray="18 12" opacity={0.65} />

        {/* Center Channel GÓC Emblem */}
        <g transform="translate(960, 505)">
          <circle cx={0} cy={0} r={84} fill="#0F172A" stroke="#FACC15" strokeWidth={5.5} />
          <text x={0} y={-6} textAnchor="middle" fill="#FACC15" fontSize={34} fontWeight={900} fontFamily={FONT}>
            GÓC
          </text>
          <text x={0} y={32} textAnchor="middle" fill="#BAE6FD" fontSize={20} fontWeight={800} fontFamily={FONT}>
            4 TUYỆT KỸ
          </text>
        </g>

        {/* Top-Left: Ep11 Wood Frog */}
        <g transform={`translate(530, 355) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b37-frog">
              <circle cx={0} cy={0} r={105} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={108} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-b37-frog)">
            <CuteWoodFrog x={0} y={32} scale={0.78} frame={frame} freezeState="normal" accessory="scarf_red" hideEmotionBadge={true} />
          </g>
          <SafePill cx={0} cy={112} text="1. Ếch gỗ" fontSize={22} height={46} fill="#1E293B" stroke="#38BDF8" textColor="#BAE6FD" minWidth={200} padEachSide={30} />
        </g>

        {/* Top-Right: Ep12 Tardigrade */}
        <g transform={`translate(1390, 355) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b37-tardi">
              <circle cx={0} cy={0} r={105} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={108} fill="#0F172A" stroke="#FACC15" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-b37-tardi)">
            <CuteTardigrade x={0} y={34} scale={0.86} frame={frame} tunState="active" accessory="scarf_yellow" />
          </g>
          <SafePill cx={0} cy={112} text="2. Gấu nước" fontSize={22} height={46} fill="#1E293B" stroke="#FACC15" textColor="#FEF08A" minWidth={210} padEachSide={30} />
        </g>

        {/* Bottom-Left: Ep13 Mantis Shrimp (scaled + circular clipPath so claw stays 100% inside rim!) */}
        <g transform={`translate(530, 650) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b37-mantis">
              <circle cx={0} cy={0} r={105} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={108} fill="#0F172A" stroke="#F97316" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-b37-mantis)">
            <CuteMantisShrimp x={-16} y={24} scale={0.56} frame={frame} pose="punch" accessory="headband_red" hideEmotionBadge={true} />
          </g>
          <SafePill cx={0} cy={112} text="3. Tôm tích" fontSize={22} height={46} fill="#1E293B" stroke="#F97316" textColor="#FED7AA" minWidth={210} padEachSide={30} />
        </g>

        {/* Bottom-Right: Ep14 Immortal Jellyfish (lifted + scaled + circular clipPath clear of pill!) */}
        <g transform={`translate(1390, 650) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b37-jelly">
              <circle cx={0} cy={0} r={105} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={108} fill="#0F172A" stroke="#C084FC" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-b37-jelly)">
            <CuteImmortalJelly x={0} y={-20} scale={0.56} frame={frame} pose="front_float" accessory="star_halo" />
          </g>
          <SafePill cx={0} cy={112} text="4. Sứa bất tử" fontSize={22} height={46} fill="#1E293B" stroke="#C084FC" textColor="#F3E8FF" minWidth={220} padEachSide={30} />
        </g>
      </g>
    );
  }

  /* BEAT 38 (SKY_BLUE, SPLIT_SCREEN): Crossover 3 Columns — CuteTardigrade + CuteMantisShrimp + CuteImmortalJelly! */
  if (mode === "V24_JELLY_EXPLAIN_B38_DEFENSE_ATTACK_RESET") {
    return (
      <g id="v24-jelly-explain-b38" data-camera-framing={cameraFraming}>
        {/* Column 1: Tardigrade (Giáp cứng) */}
        <g transform={`translate(420, 495) scale(${popIn.toFixed(3)})`}>
          <rect x={-232} y={-235} width={464} height={470} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-194} y={-196} width={388} height={240} rx={24} fill="#E0F2FE" />
          <CuteTardigrade x={0} y={-14} scale={1.16} frame={frame} tunState="active" emotion="proud" accessory="scarf_yellow" />
          <text x={0} y={96} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            GẤU NƯỚC
          </text>
          <SafePill cx={0} cy={166} text="GIÁP CỨNG" fontSize={24} height={56} fill="#0369A1" stroke={INK} textColor="#FFFFFF" minWidth={260} padEachSide={38} />
        </g>

        {/* Column 2: Mantis Shrimp (Cú đấm) */}
        <g transform={`translate(960, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b38-mantis">
              <rect x={-194} y={-196} width={388} height={240} rx={24} />
            </clipPath>
          </defs>
          <rect x={-232} y={-235} width={464} height={470} rx={36} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5} />
          <rect x={-194} y={-196} width={388} height={240} rx={24} fill="#FFF7ED" />
          <g clipPath="url(#clip-jelly-b38-mantis)">
            <CuteMantisShrimp x={-18} y={-14} scale={0.94} frame={frame} pose="punch" accessory="headband_red" hideEmotionBadge={true} />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#C2410C" fontSize={30} fontWeight={900} fontFamily={FONT}>
            TÔM TÍCH
          </text>
          <SafePill cx={0} cy={166} text="CÚ ĐẤM" fontSize={24} height={56} fill="#EA580C" stroke={INK} textColor="#FFFFFF" minWidth={260} padEachSide={38} />
        </g>

        {/* Column 3: Immortal Jellyfish (Làm lại từ đầu — lifted + scaled + dark-box clipPath!) */}
        <g transform={`translate(1500, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b38-jelly">
              <rect x={-194} y={-196} width={388} height={240} rx={24} />
            </clipPath>
          </defs>
          <rect x={-232} y={-235} width={464} height={470} rx={36} fill="#FFFFFF" stroke="#6366F1" strokeWidth={5} />
          <rect x={-194} y={-196} width={388} height={240} rx={24} fill="#0F172A" />
          <g clipPath="url(#clip-jelly-b38-jelly)">
            <CuteImmortalJelly x={0} y={-80} scale={0.61} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#4338CA" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ
          </text>
          <SafePill cx={0} cy={166} text="LÀM LẠI TỪ ĐẦU" fontSize={23} height={56} fill="#4F46E5" stroke={INK} textColor="#FFFFFF" minWidth={280} padEachSide={34} />
        </g>
      </g>
    );
  }

  /* BEAT 43 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Luminous Balance Scale — Rewind Power vs Fragile Cost */
  if (mode === "V24_JELLY_EXPLAIN_B43_BALANCE_SCALE") {
    const tilt = Math.sin(frame * 0.045) * 2.2;
    return (
      <g id="v24-jelly-explain-b43" data-camera-framing={cameraFraming}>
        {/* Central Balance Scale Stand */}
        <g transform="translate(960, 520)">
          <rect x={-16} y={-165} width={32} height={310} rx={12} fill="#334155" stroke="#94A3B8" strokeWidth={3.5} />
          <path d="M -115,155 L 115,155 L 88,125 L -88,125 Z" fill="#475569" stroke="#94A3B8" strokeWidth={3.5} />
          <circle cx={0} cy={-165} r={22} fill="#FACC15" stroke={INK} strokeWidth={4} />

          {/* Gently Balanced Beam */}
          <g transform={`translate(0, -165) rotate(${tilt.toFixed(2)})`}>
            <line x1={-410} y1={0} x2={410} y2={0} stroke="#FACC15" strokeWidth={11} strokeLinecap="round" />

            {/* Left Pan: Time Rewind Gift */}
            <g transform="translate(-410, 0)">
              <line x1={0} y1={0} x2={-78} y2={155} stroke="#BAE6FD" strokeWidth={3.5} />
              <line x1={0} y1={0} x2={78} y2={155} stroke="#BAE6FD" strokeWidth={3.5} />
              <path d="M -110,155 Q 0,192 110,155 Z" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth={4} />
              {/* Glowing Rewind Emblem on Pan */}
              <circle cx={0} cy={104} r={46} fill="#0F172A" stroke="#FACC15" strokeWidth={4.5} />
              <polygon points="-20,104 4,86 4,122" fill="#FACC15" stroke="none" />
              <polygon points="2,104 26,86 26,122" fill="#FACC15" stroke="none" />
            </g>

            {/* Right Pan: Tiny Fragile 4.5 mm Body (strictly below yellow beam & strictly above pan rim!) */}
            <g transform="translate(410, 0)">
              <defs>
                <clipPath id="clip-jelly-b43-right-pan">
                  <rect x={-110} y={6} width={220} height={149} />
                </clipPath>
              </defs>
              <line x1={0} y1={0} x2={-78} y2={155} stroke="#FDA4AF" strokeWidth={3.5} />
              <line x1={0} y1={0} x2={78} y2={155} stroke="#FDA4AF" strokeWidth={3.5} />
              <g clipPath="url(#clip-jelly-b43-right-pan)">
                <CuteImmortalJelly x={0} y={75} scale={0.44} frame={frame} pose="front_float" accessory="star_halo" hideEmotionBadge={true} />
              </g>
              <path d="M -110,155 Q 0,192 110,155 Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth={4} />
            </g>
          </g>
        </g>

        {/* Bottom Balanced Labels */}
        <SafePill cx={550} cy={748} text="Quyền năng tua ngược thời gian" fontSize={23} height={58} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" minWidth={420} padEachSide={34} />
        <SafePill cx={1370} cy={748} text="4,5 mm • Không não • Dễ bị ăn" fontSize={23} height={58} fill="#450A0A" stroke="#FDA4AF" textColor="#FECACA" minWidth={420} padEachSide={34} />
      </g>
    );
  }

  /* BEAT 48 (SKY_BLUE, SPLIT_SCREEN): Jellyfish (Must Erase Whole Body) vs Pink Mystery Vault */
  if (mode === "V24_JELLY_EXPLAIN_B48_ERASE_VS_MYSTERY") {
    const qBob = Math.sin(frame * 0.1) * 8;
    return (
      <g id="v24-jelly-explain-b48" data-camera-framing={cameraFraming}>
        {/* Left: Jellyfish Resets Whole Body */}
        <g transform={`translate(540, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b48-left">
              <rect x={-293} y={-186} width={586} height={236} rx={22} />
            </clipPath>
          </defs>
          <rect x={-340} y={-230} width={680} height={460} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-295} y={-188} width={590} height={240} rx={24} fill="#0F172A" />
          <g clipPath="url(#clip-jelly-b48-left)">
            <CuteImmortalJelly x={-110} y={-68} scale={0.82} frame={frame} pose="cyst_glow" accessory="star_halo" />
            <line x1={-36} y1={-68} x2={46} y2={-68} stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" />
            <polygon points="70,-68 38,-86 38,-50" fill="#38BDF8" stroke="none" />
            <CuteImmortalJelly x={142} y={-10} scale={0.76} frame={frame} pose="polyp_sprout" accessory="none" />
          </g>
          <text x={0} y={102} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ
          </text>
          <SafePill cx={0} cy={164} text="Phải xóa toàn bộ cơ thể cũ" fontSize={23} height={52} fill="#E0F2FE" stroke="#0284C7" textColor="#075985" minWidth={380} padEachSide={34} />
        </g>

        {/* Right: Glowing Pink Mystery Chamber */}
        <g transform={`translate(1380, 495) scale(${popIn.toFixed(3)})`}>
          <rect x={-340} y={-230} width={680} height={460} rx={36} fill="#1E1B4B" stroke="#F472B6" strokeWidth={5.5} />
          <circle cx={0} cy={-56} r={126} fill="#F472B6" opacity={0.14} stroke="none" />
          <circle cx={0} cy={-56} r={96} fill="#0F172A" stroke="#F472B6" strokeWidth={5} strokeDasharray="16 10" />
          <text x={0} y={(-16 + qBob).toFixed(1)} textAnchor="middle" fill="#F472B6" fontSize={120} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
          <text x={0} y={102} textAnchor="middle" fill="#FBCFE8" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SINH VẬT BÍ ẨN HỒ NƯỚC NGỌT
          </text>
          <SafePill cx={0} cy={164} text="Chữa lành mà KHÔNG xóa mình?" fontSize={22} height={52} fill="#831843" stroke="#F472B6" textColor="#FDF2F8" minWidth={420} padEachSide={34} />
        </g>
      </g>
    );
  }

  /* BEAT 49 (MINT_FRESH, FULL_BLEED_SCIENCE): 3 Glowing Pink Regeneration Icons (Leg • Heart • Brain) */
  if (mode === "V24_JELLY_EXPLAIN_B49_REGROW_ORGANS") {
    const rot = (frame * 2.4) % 360;
    const organs = [
      { x: 430, title: "Đứt chân", sub: "Mọc lại đủ xương & ngón", kind: "leg" },
      { x: 960, title: "Hỏng tim", sub: "Tái tạo mô cơ tim", kind: "heart" },
      { x: 1490, title: "Tổn thương não", sub: "Tái sinh từng mảng não", kind: "brain" },
    ];
    return (
      <g id="v24-jelly-explain-b49" data-camera-framing={cameraFraming}>
        {organs.map((o, idx) => (
          <g key={idx} transform={`translate(${o.x}, 485) scale(${popIn.toFixed(3)})`}>
            <rect x={-225} y={-220} width={450} height={440} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
            {/* Rotating Pink Regeneration Ring */}
            <g transform={`translate(0, -56) rotate(${(rot + idx * 45).toFixed(1)})`}>
              <circle cx={0} cy={0} r={104} fill="#FDF2F8" stroke="#EC4899" strokeWidth={6} strokeDasharray="28 14" />
              <polygon points="104,-14 90,14 118,14" fill="#EC4899" stroke="none" />
            </g>
            {/* Clean Organ Vector Icon */}
            <g transform="translate(0, -56)" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
              {o.kind === "leg" && (
                <path d="M -38,-22 L 10,-22 L 32,8 L 46,4 M 32,8 L 44,20 M 32,8 L 28,26 M 10,-22 L -38,6 Z" fill="#F472B6" />
              )}
              {o.kind === "heart" && (
                <path d="M 0,40 C -58,2 -58,-48 -24,-48 C -6,-48 0,-30 0,-24 C 0,-30 6,-48 24,-48 C 58,-48 58,2 0,40 Z" fill="#EC4899" />
              )}
              {o.kind === "brain" && (
                <g>
                  <path d="M -48,4 C -58,-38 -18,-56 0,-40 C 18,-56 58,-38 48,4 C 54,32 18,46 0,34 C -18,46 -54,32 -48,4 Z" fill="#F472B6" />
                  <line x1={0} y1={-40} x2={0} y2={34} stroke="#831843" strokeWidth={3.5} />
                </g>
              )}
            </g>
            <text x={0} y={108} textAnchor="middle" fill="#BE185D" fontSize={30} fontWeight={900} fontFamily={FONT}>
              {o.title}
            </text>
            <text x={0} y={154} textAnchor="middle" fill={INK} fontSize={22} fontWeight={800} fontFamily={FONT}>
              {o.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={768} text="Giữ nguyên ký ức — Đứt phần nào tự in lại phần đó!" fontSize={24} height={58} fill="#064E3B" stroke="#F472B6" textColor="#FDF2F8" />
      </g>
    );
  }

  /* BEAT 50 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Tranquil Ancient Night Lake in Mexico + Pink Underwater Glow */
  if (mode === "V24_JELLY_EXPLAIN_B50_MEXICO_LAKE") {
    const glowPulse = 1 + Math.sin(frame * 0.08) * 0.07;
    return (
      <g id="v24-jelly-explain-b50" data-camera-framing={cameraFraming}>
        {/* Night Lake Frame */}
        <g transform="translate(960, 495)">
          <rect x={-720} y={-245} width={1440} height={485} rx={40} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          {/* Night sky crescent moon & stars above lake */}
          <path d="M -520,-185 A 36,36 0 1,0 -520,-115 A 28,28 0 1,1 -520,-185 Z" fill="#FEF08A" stroke="none" />
          {/* Lake Water Surface Band */}
          <rect x={-716} y={-70} width={1432} height={306} rx={36} fill="#0C4A6E" opacity={0.85} stroke="none" />
          <line x1={-716} y1={-70} x2={716} y2={-70} stroke="#38BDF8" strokeWidth={4} />

          {/* Soft Pink Bioluminescent Glow Rising From Lakebed */}
          <g transform={`translate(0, 120) scale(${glowPulse.toFixed(3)})`} stroke="none">
            <ellipse cx={0} cy={0} rx={310} ry={110} fill="#F472B6" opacity={0.18} />
            <ellipse cx={0} cy={0} rx={190} ry={66} fill="#EC4899" opacity={0.26} />
            <ellipse cx={0} cy={0} rx={88} ry={34} fill="#FBCFE8" opacity={0.42} />
          </g>

          {/* Floating Water-Lily Pads & Pink Blossoms on Lake Surface */}
          {[-420, -140, 210, 480].map((lx, idx) => (
            <g key={idx} transform={`translate(${lx}, ${-62 + (idx % 2) * 14})`} stroke={INK} strokeWidth={3.5}>
              <ellipse cx={0} cy={0} rx={72} ry={20} fill="#15803D" />
              {idx % 2 === 1 && (
                <g transform="translate(0, -14)">
                  <circle cx={-12} cy={0} r={12} fill="#F472B6" />
                  <circle cx={12} cy={0} r={12} fill="#F472B6" />
                  <circle cx={0} cy={-8} r={13} fill="#FBCFE8" />
                  <circle cx={0} cy={-2} r={6} fill="#FACC15" stroke="none" />
                </g>
              )}
            </g>
          ))}
        </g>

        <SafePill cx={960} cy={778} text="Hồ cổ Xochimilco (Mexico) — Ánh sáng hồng huyền bí dưới đáy hồ" fontSize={23} height={56} fill="#1E1B4B" stroke="#F472B6" textColor="#FBCFE8" />
      </g>
    );
  }

  /* BEAT 51 (LAVENDER_NIGHT, SILHOUETTE_DRAMATIC): Glowing Pink Axolotl Silhouette with 6 Feathery Gills! */
  if (mode === "V24_JELLY_EXPLAIN_B51_AXOLOTL_REVEAL") {
    return (
      <g id="v24-jelly-explain-b51" data-camera-framing={cameraFraming}>
        <AxolotlSilhouetteHero x={960} y={488} scale={1.68} frame={frame} variant="silhouette" />
        <SafePill cx={960} cy={764} text="Giữ nguyên hình hài em bé suốt đời • 6 nhánh mang hồng xòe như vương miện" fontSize={23} height={58} fill="#0F172A" stroke="#F472B6" textColor="#FBCFE8" />
      </g>
    );
  }

  /* BEAT 52 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Limb Regrowth Step-by-Step — Zero Scar ✓ */
  if (mode === "V24_JELLY_EXPLAIN_B52_REGROW_LIMB") {
    const stages = [
      { x: 430, step: "1. TỔN THƯƠNG", sub: "Mất nguyên chi", pct: 0.25 },
      { x: 960, step: "2. MẦM TÁI TẠO", sub: "Tạo chồi tế bào mới", pct: 0.62 },
      { x: 1490, step: "3. HOÀN HẢO ✓", sub: "Đủ xương, cơ & ngón", pct: 1.0 },
    ];
    return (
      <g id="v24-jelly-explain-b52" data-camera-framing={cameraFraming}>
        {/* Connecting Arrows */}
        {[695, 1225].map((ax) => (
          <g key={ax} transform={`translate(${ax}, 485)`}>
            <line x1={-48} y1={0} x2={26} y2={0} stroke="#F472B6" strokeWidth={9} strokeLinecap="round" />
            <polygon points="50,0 18,-20 18,20" fill="#F472B6" stroke="none" />
          </g>
        ))}

        {stages.map((s, idx) => (
          <g key={idx} transform={`translate(${s.x}, 485) scale(${popIn.toFixed(3)})`}>
            <rect x={-215} y={-205} width={430} height={410} rx={36} fill="#0F172A" stroke={idx === 2 ? "#4ADE80" : "#F472B6"} strokeWidth={5} />
            {/* Stylized Limb Regrowth Vector */}
            <g transform="translate(-70, -35)" stroke="#F472B6" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M -30,0 L 35,0" stroke="#FBCFE8" strokeWidth={24} />
              {s.pct < 0.5 && (
                <path d="M 38,-18 L 48,-6 L 38,6 L 48,18" fill="none" stroke="#EF4444" strokeWidth={5} />
              )}
              {s.pct >= 0.5 && s.pct < 0.9 && (
                <>
                  <path d="M 35,0 L 95,0" stroke="#F472B6" strokeWidth={18} strokeDasharray="8 6" />
                  <circle cx={102} cy={0} r={16} fill="#EC4899" stroke="#FBCFE8" strokeWidth={3} />
                </>
              )}
              {s.pct >= 0.9 && (
                <>
                  <path d="M 35,0 L 125,0" stroke="#4ADE80" strokeWidth={22} />
                  <line x1={125} y1={0} x2={156} y2={-22} stroke="#4ADE80" strokeWidth={9} />
                  <line x1={125} y1={0} x2={164} y2={-4} stroke="#4ADE80" strokeWidth={9} />
                  <line x1={125} y1={0} x2={158} y2={16} stroke="#4ADE80" strokeWidth={9} />
                  <line x1={125} y1={0} x2={146} y2={30} stroke="#4ADE80" strokeWidth={9} />
                </>
              )}
            </g>
            <text x={0} y={96} textAnchor="middle" fill={idx === 2 ? "#86EFAC" : "#FBCFE8"} fontSize={28} fontWeight={900} fontFamily={FONT}>
              {s.step}
            </text>
            <text x={0} y={142} textAnchor="middle" fill="#E2E8F0" fontSize={22} fontWeight={700} fontFamily={FONT}>
              {s.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={764} text="Tự mọc lại nguyên vẹn từng ngón chân • Không một vết sẹo ✓" fontSize={23} height={58} fill="#064E3B" stroke="#4ADE80" textColor="#A7F3D0" />
      </g>
    );
  }

  /* BEAT 53 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): 3 Glowing Pink Icons — Spinal Cord • Heart • Brain! */
  if (mode === "V24_JELLY_EXPLAIN_B53_REGROW_HEART_BRAIN") {
    const items = [
      { x: 425, title: "TỦY SỐNG ✓", sub: "Nối lại dây thần kinh", kind: "spine", delay: 0 },
      { x: 960, title: "TRÁI TIM ✓", sub: "Mọc lại một phần cơ tim", kind: "heart", delay: 8 },
      { x: 1495, title: "MỘT PHẦN NÃO BỘ ✓", sub: "Hoạt động bình thường", kind: "brain", delay: 16 },
    ];
    return (
      <g id="v24-jelly-explain-b53" data-camera-framing={cameraFraming}>
        {items.map((it, idx) => {
          const itemPop = interpolate(localFrame - it.delay, [0, 14], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.25)),
          });
          return (
            <g key={idx} transform={`translate(${it.x}, 490) scale(${itemPop.toFixed(3)})`}>
              <rect x={-225} y={-215} width={450} height={430} rx={36} fill="#0F172A" stroke="#F472B6" strokeWidth={5.5} />
              <circle cx={0} cy={-56} r={96} fill="#831843" stroke="#F472B6" strokeWidth={4.5} />
              <g transform="translate(0, -56)" stroke="#FDF2F8" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
                {it.kind === "spine" && (
                  <g>
                    {[-42, -21, 0, 21, 42].map((vy) => (
                      <rect key={vy} x={-22} y={vy - 7} width={44} height={14} rx={6} fill="#F472B6" />
                    ))}
                    <line x1={0} y1={-54} x2={0} y2={54} stroke="#FEF08A" strokeWidth={4.5} />
                  </g>
                )}
                {it.kind === "heart" && (
                  <path d="M 0,42 C -58,4 -58,-48 -24,-48 C -6,-48 0,-28 0,-22 C 0,-28 6,-48 24,-48 C 58,-48 58,4 0,42 Z" fill="#EC4899" />
                )}
                {it.kind === "brain" && (
                  <g>
                    <path d="M -46,6 C -56,-36 -16,-54 0,-38 C 16,-54 56,-36 46,6 C 52,32 16,46 0,34 C -16,46 -52,32 -46,6 Z" fill="#F472B6" />
                    <line x1={0} y1={-38} x2={0} y2={34} stroke="#831843" strokeWidth={3.5} />
                  </g>
                )}
              </g>
              <text x={0} y={102} textAnchor="middle" fill="#FACC15" fontSize={29} fontWeight={900} fontFamily={FONT}>
                {it.title}
              </text>
              <text x={0} y={148} textAnchor="middle" fill="#FBCFE8" fontSize={22} fontWeight={700} fontFamily={FONT}>
                {it.sub}
              </text>
            </g>
          );
        })}

        <SafePill cx={960} cy={768} text="Bậc thầy tái tạo siêu thực nhất giới động vật có xương sống!" fontSize={23} height={58} fill="#831843" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  /* BEAT 54 (LAVENDER_NIGHT, EXTREME_CLOSEUP): Close-up Bio-Scan Grid on Axolotl Silhouette (tail 100% inside scan frame!) */
  if (mode === "V24_JELLY_EXPLAIN_B54_NO_SCAR_SCAN") {
    const scanY = -148 + ((frame * 3.8) % 296);
    return (
      <g id="v24-jelly-explain-b54" data-camera-framing={cameraFraming}>
        <g transform="translate(960, 490)">
          <defs>
            <clipPath id="clip-jelly-b54-scan">
              <rect x={-238} y={-166} width={476} height={332} rx={22} />
            </clipPath>
          </defs>
          <g clipPath="url(#clip-jelly-b54-scan)">
            <AxolotlSilhouetteHero x={40} y={12} scale={1.48} frame={frame} variant="silhouette" showScanGrid={false} />
          </g>
          <g id="axolotl-bio-scan-grid">
            <rect x={-240} y={-168} width={480} height={336} rx={24} fill="none" stroke="#38BDF8" strokeWidth={3.8} strokeDasharray="14 10" opacity={0.78} />
            <line x1={-232} y1={scanY} x2={232} y2={scanY} stroke="#38BDF8" strokeWidth={4.5} opacity={0.92} />
          </g>
        </g>
        <SafePill cx={420} cy={380} text="Con người: Tạo mô sẹo" fontSize={22} height={54} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={320} padEachSide={34} />
        <SafePill cx={1500} cy={380} text="Axolotl: Tái tạo 0 sẹo ✓" fontSize={22} height={54} fill="#064E3B" stroke="#4ADE80" textColor="#A7F3D0" minWidth={340} padEachSide={34} />
        <SafePill cx={960} cy={768} text="Bí mật sinh học nào giúp nó tự in lại cơ thể hoàn hảo?" fontSize={23} height={56} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
      </g>
    );
  }

  /* BEAT 55 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Endangered Alert Chart — < 1,000 Adults in Wild */
  if (mode === "V24_JELLY_EXPLAIN_B55_ENDANGERED") {
    const bars = [
      { x: -240, h: 250, yr: "1998", col: "#38BDF8" },
      { x: -80, h: 160, yr: "2004", col: "#FACC15" },
      { x: 80, h: 74, yr: "2014", col: "#F97316" },
      { x: 240, h: 28, yr: "Hiện nay", col: "#EF4444" },
    ];
    return (
      <g id="v24-jelly-explain-b55" data-camera-framing={cameraFraming}>
        {/* Left: Declining Wild Population Bar Chart */}
        <g transform="translate(650, 505)">
          <rect x={-370} y={-220} width={740} height={425} rx={36} fill="#0F172A" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-166} textAnchor="middle" fill="#FECACA" fontSize={26} fontWeight={900} fontFamily={FONT}>
            QUẦN THỂ AXOLOTL NGOÀI TỰ NHIÊN
          </text>
          <line x1={-315} y1={115} x2={315} y2={115} stroke="#64748B" strokeWidth={4} />
          {bars.map((b, idx) => (
            <g key={idx}>
              <rect x={b.x - 42} y={115 - b.h} width={84} height={b.h} rx={10} fill={b.col} stroke="#FFFFFF" strokeWidth={2.5} />
              <text x={b.x} y={154} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={800} fontFamily={FONT}>
                {b.yr}
              </text>
            </g>
          ))}
          <text x={240} y={66} textAnchor="middle" fill="#FCA5A5" fontSize={24} fontWeight={900} fontFamily={FONT}>
            &lt; 1.000!
          </text>
        </g>

        {/* Right: Small Gentle Glowing Axolotl (centered + circular clipPath!) */}
        <g transform="translate(1390, 500)">
          <defs>
            <clipPath id="clip-jelly-b55-axolotl">
              <circle cx={0} cy={0} r={192} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={195} fill="#450A0A" fillOpacity={0.62} stroke="#EF4444" strokeWidth={5} strokeDasharray="16 12" />
          <g clipPath="url(#clip-jelly-b55-axolotl)">
            <AxolotlSilhouetteHero x={24} y={10} scale={0.96} frame={frame} variant="silhouette" />
          </g>
        </g>

        <SafePill cx={960} cy={768} text="Ngoài tự nhiên: Chưa tới 1.000 cá thể trưởng thành — Cận kề tuyệt chủng" fontSize={23} height={58} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" />
      </g>
    );
  }

  /* BEAT 57 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Cyan Beam (Jelly) + Pink Beam (Axolotl) -> Glowing Center DNA! */
  if (mode === "V24_JELLY_EXPLAIN_B57_MEDICINE_KEY") {
    return (
      <g id="v24-jelly-explain-b57" data-camera-framing={cameraFraming}>
        {/* Twin Converging Energy Beams */}
        <line x1={480} y1={490} x2={815} y2={490} stroke="#38BDF8" strokeWidth={11} strokeLinecap="round" />
        <polygon points="840,490 806,470 806,510" fill="#38BDF8" stroke="none" />
        <line x1={1440} y1={490} x2={1105} y2={490} stroke="#F472B6" strokeWidth={11} strokeLinecap="round" />
        <polygon points="1080,490 1114,470 1114,510" fill="#F472B6" stroke="none" />

        {/* Left: Immortal Jellyfish (lifted + scaled + circular clipPath!) */}
        <g transform="translate(360, 490)">
          <defs>
            <clipPath id="clip-jelly-b57-left">
              <circle cx={0} cy={0} r={133} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={136} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-b57-left)">
            <CuteImmortalJelly x={0} y={-18} scale={0.76} frame={frame} pose="front_float" accessory="star_halo" />
          </g>
        </g>

        {/* Center: Radiant Golden-Emerald DNA Medallion */}
        <g transform="translate(960, 490)">
          <circle cx={0} cy={0} r={158} fill="#064E3B" stroke="#FACC15" strokeWidth={6} />
          {[-88, -52, -16, 20, 56, 92].map((dy, idx) => {
            const w = Math.sin(dy * 0.04 + frame * 0.1) * 56;
            return (
              <g key={idx}>
                <line x1={-w} y1={dy} x2={w} y2={dy} stroke="#34D399" strokeWidth={5} />
                <circle cx={-w} cy={dy} r={9} fill="#38BDF8" />
                <circle cx={w} cy={dy} r={9} fill="#F472B6" />
              </g>
            );
          })}
        </g>

        {/* Right: Axolotl (centered + circular clipPath!) */}
        <g transform="translate(1560, 490)">
          <defs>
            <clipPath id="clip-jelly-b57-right">
              <circle cx={0} cy={0} r={133} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={136} fill="#0F172A" stroke="#F472B6" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-b57-right)">
            <AxolotlSilhouetteHero x={18} y={4} scale={0.68} frame={frame} variant="silhouette" />
          </g>
        </g>

        <SafePill cx={960} cy={756} text="Giấc mơ y học tái tạo: Chữa lành căn bệnh nan y & làm chậm lão hóa ✓" fontSize={23} height={58} fill="#0F172A" stroke="#34D399" textColor="#A7F3D0" />
      </g>
    );
  }

  /* BEAT 59 (SKY_BLUE, SPLIT_SCREEN): Audience Choice — Jellyfish vs Axolotl with Vietnamese "HOẶC" Medallion! */
  if (mode === "V24_JELLY_EXPLAIN_B59_WHICH_CHOICE") {
    return (
      <g id="v24-jelly-explain-b59" data-camera-framing={cameraFraming}>
        {/* Left Choice: Immortal Jellyfish (lifted + scaled + card clipPath strictly above pill!) */}
        <g transform={`translate(545, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b59-left">
              <rect x={-307} y={-227} width={614} height={340} rx={33} />
            </clipPath>
          </defs>
          <rect x={-310} y={-230} width={620} height={460} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
          <g clipPath="url(#clip-jelly-b59-left)">
            <CuteImmortalJelly x={0} y={-64} scale={0.94} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
          <SafePill cx={0} cy={156} text="Trẻ lại (Quên ký ức)" fontSize={24} height={56} fill="#0284C7" stroke="#BAE6FD" textColor="#FFFFFF" minWidth={340} padEachSide={38} />
        </g>

        {/* Center Enlarged Golden Circle with Vietnamese "HOẶC" (NEVER "OR"!) */}
        <g id="v24-jelly-b59-hoac-badge" transform="translate(960, 495)">
          <circle cx={0} cy={0} r={68} fill="#FACC15" stroke={INK} strokeWidth={5.5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
            HOẶC
          </text>
        </g>

        {/* Right Choice: Axolotl (centered + card clipPath strictly above pill!) */}
        <g transform={`translate(1375, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b59-right">
              <rect x={-307} y={-227} width={614} height={340} rx={33} />
            </clipPath>
          </defs>
          <rect x={-310} y={-230} width={620} height={460} rx={36} fill="#FFFFFF" stroke="#EC4899" strokeWidth={5.5} />
          <g clipPath="url(#clip-jelly-b59-right)">
            <AxolotlSilhouetteHero x={-20} y={-34} scale={0.96} flipX={true} frame={frame} variant="pastel" />
          </g>
          <SafePill cx={0} cy={156} text="Tự mọc lại (Giữ ký ức)" fontSize={24} height={56} fill="#BE185D" stroke="#FBCFE8" textColor="#FFFFFF" minWidth={350} padEachSide={38} />
        </g>
      </g>
    );
  }

  /* BEAT 60 (SKY_BLUE, FULL_BLEED_SCIENCE): Two Balanced Interactive Circular Badges (Jelly vs Axolotl) */
  if (mode === "V24_JELLY_EXPLAIN_B60_COMMENT_BADGES") {
    const bob1 = Math.sin(frame * 0.1) * 9;
    const bob2 = Math.sin(frame * 0.1 + Math.PI) * 9;
    return (
      <g id="v24-jelly-explain-b60" data-camera-framing={cameraFraming}>
        {/* Left Medallion: Immortal Jellyfish (lifted + scaled + circular clipPath!) */}
        <g transform={`translate(620, ${(470 + bob1).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b60-left">
              <circle cx={0} cy={0} r={187} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={190} fill="#0F172A" stroke="#38BDF8" strokeWidth={6} />
          <g clipPath="url(#clip-jelly-b60-left)">
            <CuteImmortalJelly x={0} y={-52} scale={0.84} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
          <SafePill cx={0} cy={158} text="SỨA BẤT TỬ" fontSize={25} height={56} fill="#0284C7" stroke="#FFFFFF" textColor="#FFFFFF" minWidth={260} padEachSide={38} />
        </g>

        {/* Right Medallion: Axolotl (centered + circular clipPath!) */}
        <g transform={`translate(1300, ${(470 + bob2).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-b60-right">
              <circle cx={0} cy={0} r={187} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={190} fill="#FFFFFF" stroke="#EC4899" strokeWidth={6} />
          <g clipPath="url(#clip-jelly-b60-right)">
            <AxolotlSilhouetteHero x={18} y={-22} scale={0.86} frame={frame} variant="pastel" />
          </g>
          <SafePill cx={0} cy={158} text="KỲ GIÔNG AXOLOTL" fontSize={24} height={56} fill="#BE185D" stroke={INK} textColor="#FFFFFF" minWidth={310} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={762} leadingIcon="comment" text="Bình luận lựa chọn & lý do của bạn ngay bên dưới nhé!" fontSize={24} height={60} fill="#FFFFFF" stroke={INK} textColor="#0369A1" />
      </g>
    );
  }

  /* BEAT 61 (SKY_BLUE, WIDE_OCEAN): 3 Floating Mystery Marine Creature Silhouette Cards + Animated Comment Icon */
  if (mode === "V24_JELLY_EXPLAIN_B61_SUGGEST_NEXT") {
    const cards = [
      { x: 465, label: "CÁ ĐÈN LỒNG BIỂN SÂU?", kind: "angler" },
      { x: 960, label: "CÁ NGỰA ĐẠI DƯƠNG?", kind: "seahorse" },
      { x: 1455, label: "CÁ ĐUỐI KHỔNG LỒ?", kind: "manta" },
    ];
    return (
      <g id="v24-jelly-explain-b61" data-camera-framing={cameraFraming}>
        {cards.map((c, idx) => {
          const bob = Math.sin(frame * 0.08 + idx * 1.8) * 10;
          return (
            <g key={idx} transform={`translate(${c.x}, ${(465 + bob).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
              <rect x={-215} y={-205} width={430} height={385} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
              <circle cx={0} cy={-44} r={108} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
              {/* Crisp Marine Creature Silhouettes (0 blur!) */}
              {c.kind === "angler" && (
                <g transform="translate(0, -40)" stroke="#38BDF8" strokeWidth={3.5} strokeLinejoin="round">
                  <path d="M -52,6 C -48,-36 16,-48 54,-14 L 22,8 L 56,28 C 16,52 -46,42 -52,6 Z" fill="#1E293B" />
                  <path d="M -52,6 L -78,-18 L -72,6 L -78,28 Z" fill="#1E293B" />
                  <path d="M 10,-38 Q 42,-78 68,-44" fill="none" stroke="#FACC15" strokeWidth={4} strokeLinecap="round" />
                  <circle cx={68} cy={-42} r={10} fill="#FEF08A" stroke="#FACC15" strokeWidth={3} />
                </g>
              )}
              {c.kind === "seahorse" && (
                <g transform="translate(0, -40)" stroke="#A78BFA" strokeWidth={3.5} strokeLinejoin="round">
                  <path
                    d="M -4,-58 C 18,-62 32,-46 28,-28 L 48,-24 L 48,-14 L 24,-12 C 30,8 14,24 -4,34 C -20,42 -24,60 -8,64 C 8,68 12,50 0,48 C -20,44 -34,12 -22,-18 C -26,-36 -20,-54 -4,-58 Z"
                    fill="#1E293B"
                  />
                  <circle cx={10} cy={-40} r={4.5} fill="#FEF08A" stroke="none" />
                </g>
              )}
              {c.kind === "manta" && (
                <g transform="translate(0, -42)" stroke="#38BDF8" strokeWidth={3.5} strokeLinejoin="round">
                  <path d="M 0,-42 C 26,-16 62,-22 86,-8 C 52,18 28,26 8,44 L 0,76 L -8,44 C -28,26 -52,18 -86,-8 C -62,-22 -26,-16 0,-42 Z" fill="#1E293B" />
                  <circle cx={-16} cy={-14} r={3.5} fill="#FEF08A" stroke="none" />
                  <circle cx={16} cy={-14} r={3.5} fill="#FEF08A" stroke="none" />
                </g>
              )}
              {/* Small Gold Mystery Corner Badge */}
              <g transform="translate(82, -124)">
                <circle cx={0} cy={0} r={24} fill="#FACC15" stroke={INK} strokeWidth={3.5} />
                <text x={0} y={8} textAnchor="middle" fill={INK} fontSize={26} fontWeight={900} fontFamily={FONT}>
                  ?
                </text>
              </g>
              <SafePill cx={0} cy={124} text={c.label} fontSize={20} height={50} fill="#E0F2FE" stroke="#0284C7" textColor="#0369A1" minWidth={330} padEachSide={28} />
            </g>
          );
        })}

        <SafePill cx={960} cy={760} leadingIcon="comment" text="Nhắn tên loài vật kỳ lạ bạn muốn nghe trên kênh GÓC nhé!" fontSize={24} height={60} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  /* BEAT 62 (SKY_BLUE, EXTREME_CLOSEUP): Cheerful Close-up Jellyfish Waving Beside Circular Axolotl Ep15 Badge! */
  return (
    <g id="v24-jelly-explain-b62" data-camera-framing={cameraFraming}>
      {/* Left: Cheerful Closeup Protagonist Jellyfish Waving (lifted + scaled + circular clipPath!) */}
      <g transform={`translate(640, 535) scale(${popIn.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-jelly-b62-left">
            <circle cx={0} cy={-26} r={217} />
          </clipPath>
        </defs>
        <circle cx={0} cy={-26} r={220} fill="#0F172A" stroke="#38BDF8" strokeWidth={6} />
        <g clipPath="url(#clip-jelly-b62-left)">
          <CuteImmortalJelly x={0} y={-32} scale={1.20} frame={frame} pose="closeup_bell" emotion="happy" accessory="star_halo" hideEmotionBadge={true} />
        </g>
      </g>

      {/* Right: Circular Ep15 Axolotl Badge (centered + circular clipPath!) */}
      <g id="v24-jelly-b62-outro-axolotl-badge" transform={`translate(1315, 505) scale(${popIn.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-jelly-b62-right">
            <circle cx={0} cy={0} r={189} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={192} fill="#0F172A" stroke="#F472B6" strokeWidth={6.5} />
        <g clipPath="url(#clip-jelly-b62-right)">
          <AxolotlSilhouetteHero x={16} y={-28} scale={0.76} frame={frame} variant="silhouette" />
        </g>
        <SafePill
          cx={0}
          cy={124}
          text="TẬP SAU: KỲ GIÔNG AXOLOTL"
          fontSize={21}
          height={56}
          fill="#FACC15"
          stroke={INK}
          textColor={INK}
          minWidth={360}
          padEachSide={32}
        />
      </g>
    </g>
  );
};
