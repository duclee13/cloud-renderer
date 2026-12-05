import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteWoodFrog } from "../AnimalSpriteKit";
import { CuteTardigrade } from "../TardigradeSpriteKit";
import { CuteMantisShrimp } from "../MantisShrimpSpriteKit";
import { CuteImmortalJelly } from "../ImmortalJellySpriteKit";
import {
  CuteAxolotl,
  CuteOrdinarySalamander,
  PlatypusSilhouetteHero,
} from "../AxolotlSpriteKit";
import type { CameraFramingId, LakeDetailId } from "../../lib/v7/episodeJsonSchema";

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

/** Auto-compute safe horizontal pill width with >= 44px padding on BOTH sides (0% text overflow!). */
function computeSafePillWidth(text: string, fontSize: number, minW = 240, padEachSide = 48): number {
  const est = Array.from(text).reduce((acc, ch) => {
    if (ch === " ") return acc + fontSize * 0.30;
    if (ch === "—") return acc + fontSize * 1.00;
    if ("iíìỉĩịI1l.,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.40;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.86 : 0.76);
    }
    return acc + fontSize * 0.65;
  }, 0);
  return Math.max(minW, Math.ceil(est) + padEachSide * 2);
}

/** Accurate bold-900 width estimate so pure flat SVG leading icons sit >= 22px clear of first glyph! */
function estimateBoldTextWidth(text: string, fontSize: number): number {
  return Array.from(text).reduce((acc, ch) => {
    if (ch === " ") return acc + fontSize * 0.30;
    if (ch === "—") return acc + fontSize * 0.96;
    if ("iíìỉĩịI1l.,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.38;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.84 : 0.74);
    }
    return acc + fontSize * 0.625;
  }, 0);
}

type AxoPillLeadingIcon = "comment" | "check" | "play";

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
  leadingIcon?: AxoPillLeadingIcon;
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
  padEachSide = 48,
  leadingIcon,
  id,
}) => {
  const iconReserve = leadingIcon === "comment" ? 68 : leadingIcon === "check" ? 84 : leadingIcon ? 60 : 0;
  const w = computeSafePillWidth(text, fontSize, minWidth, padEachSide) + iconReserve;
  const textX = leadingIcon === "comment" ? 24 : leadingIcon === "check" ? 24 : leadingIcon ? 22 : 0;
  const iconGap = leadingIcon === "comment" ? 36 : leadingIcon === "check" ? 38 : 30;
  const iconX = leadingIcon ? Math.round(textX - estimateBoldTextWidth(text, fontSize) / 2 - iconGap) : 0;
  return (
    <g id={id} data-leading-icon={leadingIcon} transform={`translate(${cx}, ${cy})`}>
      <rect x={-w / 2} y={-height / 2} width={w} height={height} rx={height / 2} fill={fill} stroke={stroke} strokeWidth={3.8} />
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
      {leadingIcon === "check" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <path d="M -5,0 L -1,4 L 6,-4" fill="none" stroke={fill} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {leadingIcon === "play" && (
        <g transform={`translate(${iconX}, 0)`}>
          <polygon points="-7,-9 10,0 -7,9" fill={textColor} stroke="none" />
        </g>
      )}
      <text x={textX} y={Math.round(fontSize * 0.35)} textAnchor="middle" fill={textColor} fontSize={fontSize} fontWeight={900} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
};

export function isAxolotlV24ExplainerMode(detail?: LakeDetailId): boolean {
  return typeof detail === "string" && detail.startsWith("V24_AXO_EXPLAIN_");
}

/**
 * Bắt buộc ẩn vạch chân trời y=790 trên CleanExplainerStage cho toàn bộ 24 beat
 * explainer, crossover 5 loài & teaser Thú mỏ vịt của Tập 15.
 */
export function shouldHideHorizonForAxoExplainer(detail?: LakeDetailId): boolean {
  return isAxolotlV24ExplainerMode(detail);
}

/* ============================================================================
 * AxolotlV24ExplainerKit — 24 Non-VisualId CLEAN_EXPLAINER Beats (Episode 15 V24.0)
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 0 color emojis in <text>!
 *   - Every character inside a rounded card/circle/pan uses matching <clipPath>
 *     with >= 14px top margin so lotus_leaf_cap / star_halo is NEVER clipped!
 * ========================================================================== */

export const AxolotlV24ExplainerKit: React.FC<{
  mode: LakeDetailId;
  cameraFraming?: CameraFramingId;
  frame: number;
  localFrame: number;
  durationFrames: number;
}> = ({ mode, cameraFraming, frame, localFrame }) => {
  const popIn = interpolate(localFrame, [0, 16], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  /* BEAT 13 (MINT_FRESH, SPLIT_SCREEN): Axolotl Macrophages (Regenerate Signal) vs Human Macrophages (Scar Signal) */
  if (mode === "V24_AXO_EXPLAIN_B13_HUMAN_MACROPHAGES") {
    return (
      <g id="v24-axo-explain-b13" data-camera-framing={cameraFraming}>
        {/* Left: Axolotl Macrophages */}
        <g transform={`translate(540, 490) scale(${popIn.toFixed(3)})`}>
          <rect x={-335} y={-225} width={670} height={450} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
          <text x={0} y={-162} textAnchor="middle" fill="#047857" fontSize={29} fontWeight={900} fontFamily={FONT}>
            ĐẠI THỰC BÀO AXOLOTL
          </text>
          <circle cx={0} cy={-26} r={104} fill="#ECFDF5" stroke="#10B981" strokeWidth={5} />
          <g transform="translate(0, -26)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <path d="M 0,-60 L 52,-38 L 46,14 C 40,46 18,62 0,70 C -18,62 -40,46 -46,14 L -52,-38 Z" fill="#10B981" />
            <path d="M -22,-2 L -6,14 L 24,-18" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
          </g>
          <SafePill cx={0} cy={146} text="Phát tín hiệu TÁI TẠO KHÔNG SẸO ✓" fontSize={22} height={54} fill="#065F46" stroke="#34D399" textColor="#ECFDF5" minWidth={480} padEachSide={28} />
        </g>

        <line x1={960} y1={255} x2={960} y2={735} stroke="#94A3B8" strokeWidth={4} strokeDasharray="14 12" opacity={0.65} />

        {/* Right: Human Macrophages */}
        <g transform={`translate(1380, 490) scale(${popIn.toFixed(3)})`}>
          <rect x={-335} y={-225} width={670} height={450} rx={36} fill="#FFFFFF" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-162} textAnchor="middle" fill="#B91C1C" fontSize={29} fontWeight={900} fontFamily={FONT}>
            ĐẠI THỰC BÀO CON NGƯỜI
          </text>
          <circle cx={0} cy={-26} r={104} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5} />
          <g transform="translate(0, -26)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <path d="M 0,-60 L 52,-38 L 46,14 C 40,46 18,62 0,70 C -18,62 -40,46 -46,14 L -52,-38 Z" fill="#F87171" />
            <line x1={-22} y1={-16} x2={22} y2={20} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
            <line x1={22} y1={-16} x2={-22} y2={20} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
          </g>
          <SafePill cx={0} cy={146} text="Phát tín hiệu ĐÓNG MÔ SẸO NHANH" fontSize={22} height={54} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FECACA" minWidth={480} padEachSide={28} />
        </g>
      </g>
    );
  }

  /* BEAT 17 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Glowing Pink Heart Healing Smoothly Without Scar! */
  if (mode === "V24_AXO_EXPLAIN_B17_HEART_REGROW") {
    const beatScale = 1 + Math.sin(frame * 0.24) * 0.06;
    const healPct = interpolate(localFrame, [0, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g id="v24-axo-explain-b17" data-camera-framing={cameraFraming}>
        <g transform="translate(960, 480)">
          <rect x={-560} y={-225} width={1120} height={445} rx={40} fill="#0F172A" stroke="#EC4899" strokeWidth={5.5} />
          {/* Steady Live ECG Heartbeat Wave across background */}
          <path
            d="M -500,0 L -290,0 L -265,-42 L -235,54 L -205,-68 L -175,26 L -150,0 L 150,0 L 175,-42 L 205,54 L 235,-68 L 265,26 L 290,0 L 500,0"
            fill="none"
            stroke="#34D399"
            strokeWidth={4.5}
            opacity={0.48}
          />
          {/* Beating Luminous Heart Self-Healing Tear */}
          <g transform={`translate(0, -14) scale(${beatScale.toFixed(3)})`}>
            <circle cx={0} cy={0} r={148} fill="#EC4899" opacity={0.14} stroke="none" />
            <path
              d="M 0,112 C -148,14 -148,-116 -62,-116 C -16,-116 0,-72 0,-56 C 0,-72 16,-116 62,-116 C 148,-116 148,14 0,112 Z"
              fill="#EC4899"
              stroke="#FDF2F8"
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            {/* Fading tear line smoothly sealing with emerald healing glow */}
            <path
              d="M 28,-54 L 46,-16 L 26,18 L 44,48"
              fill="none"
              stroke={healPct > 0.65 ? "#4ADE80" : "#FEF08A"}
              strokeWidth={7}
              strokeLinecap="round"
              opacity={(1 - healPct * 0.72).toFixed(2)}
            />
          </g>
        </g>

        <SafePill cx={960} cy={768} leadingIcon="check" text="Tái tạo cơ tim liên tục • Đập bình thường • 0 mô sẹo" fontSize={23} height={58} fill="#064E3B" stroke="#4ADE80" textColor="#A7F3D0" />
      </g>
    );
  }

  /* BEAT 18 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Spinal Cord Reconnect + Brain Tissue Regrowth! */
  if (mode === "V24_AXO_EXPLAIN_B18_SPINE_BRAIN") {
    const sparkX = -95 + ((frame * 3.8) % 190);
    return (
      <g id="v24-axo-explain-b18" data-camera-framing={cameraFraming}>
        {/* Left Card: Spinal Cord Reconnection */}
        <g transform={`translate(545, 485) scale(${popIn.toFixed(3)})`}>
          <rect x={-325} y={-215} width={650} height={430} rx={36} fill="#0F172A" stroke="#F472B6" strokeWidth={5} />
          <circle cx={0} cy={-48} r={104} fill="#831843" stroke="#F472B6" strokeWidth={4.5} />
          <g transform="translate(0, -48)" stroke="#FDF2F8" strokeWidth={3.8}>
            {[-48, -24, 0, 24, 48].map((vy) => (
              <rect key={vy} x={-26} y={vy - 8} width={52} height={16} rx={7} fill="#F472B6" />
            ))}
            <line x1={0} y1={-66} x2={0} y2={66} stroke="#4ADE80" strokeWidth={5.5} strokeLinecap="round" />
            <circle cx={0} cy={-56 + ((frame * 3) % 112)} r={8} fill="#FEF08A" stroke="none" />
          </g>
          <text x={0} y={108} textAnchor="middle" fill="#FACC15" fontSize={30} fontWeight={900} fontFamily={FONT}>
            TỦY SỐNG TỰ NỐI LẠI ✓
          </text>
          <text x={0} y={152} textAnchor="middle" fill="#FBCFE8" fontSize={22} fontWeight={700} fontFamily={FONT}>
            Tín hiệu thần kinh truyền thông suốt
          </text>
        </g>

        {/* Right Card: Brain Section Regeneration */}
        <g transform={`translate(1375, 485) scale(${popIn.toFixed(3)})`}>
          <rect x={-325} y={-215} width={650} height={430} rx={36} fill="#0F172A" stroke="#A855F7" strokeWidth={5} />
          <circle cx={0} cy={-48} r={104} fill="#3B0764" stroke="#C084FC" strokeWidth={4.5} />
          <g transform="translate(0, -48)" stroke="#FDF2F8" strokeWidth={4} strokeLinejoin="round">
            <path d="M -52,6 C -64,-42 -18,-62 0,-44 C 18,-62 64,-42 52,6 C 58,36 18,52 0,38 C -18,52 -58,36 -52,6 Z" fill="#F472B6" />
            <path d="M 0,-44 C 18,-62 64,-42 52,6 C 40,26 16,36 0,38 Z" fill="#34D399" fillOpacity={0.65} />
            <circle cx={sparkX * 0.25} cy={-10} r={7} fill="#FEF08A" stroke="none" />
          </g>
          <text x={0} y={108} textAnchor="middle" fill="#E9D5FF" fontSize={30} fontWeight={900} fontFamily={FONT}>
            MẢNG NÃO BỘ TÁI TẠO ✓
          </text>
          <text x={0} y={152} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={700} fontFamily={FONT}>
            Hoạt động trở lại bình thường
          </text>
        </g>

        <SafePill cx={960} cy={768} text="Từ chi, tim tới hệ thần kinh trung ương — Đều tự xây lại nguyên vẹn!" fontSize={23} height={56} fill="#1E1B4B" stroke="#F472B6" textColor="#FBCFE8" />
      </g>
    );
  }

  /* BEAT 20 (MINT_FRESH, SPLIT_SCREEN): Ordinary Land Salamander (No Gills) vs Eternal Baby Axolotl (6 Gills) */
  if (mode === "V24_AXO_EXPLAIN_B20_SALAMANDER_VS_AXO") {
    return (
      <g id="v24-axo-explain-b20" data-camera-framing={cameraFraming}>
        {/* Left: Ordinary Salamander */}
        <g transform={`translate(540, 490) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b20-left">
              <rect x={-292} y={-188} width={584} height={236} rx={22} />
            </clipPath>
          </defs>
          <rect x={-335} y={-228} width={670} height={456} rx={36} fill="#FFFFFF" stroke="#D97706" strokeWidth={5} />
          <rect x={-294} y={-190} width={588} height={240} rx={24} fill="#FEF3C7" stroke={INK} strokeWidth={3.5} />
          <g clipPath="url(#clip-axo-b20-left)">
            <CuteOrdinarySalamander x={24} y={-72} scale={1.38} frame={frame} />
          </g>
          <text x={0} y={102} textAnchor="middle" fill="#92400E" fontSize={30} fontWeight={900} fontFamily={FONT}>
            KỲ GIÔNG THƯỜNG
          </text>
          <SafePill cx={0} cy={164} text="Rụng mang • Mọc phổi ➔ Lên cạn" fontSize={22} height={52} fill="#FEF3C7" stroke="#D97706" textColor="#92400E" minWidth={430} padEachSide={28} />
        </g>

        {/* Right: Axolotl (Neoteny — Eternal Baby!) */}
        <g transform={`translate(1380, 490) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b20-right">
              <rect x={-292} y={-188} width={584} height={236} rx={22} />
            </clipPath>
          </defs>
          <rect x={-335} y={-228} width={670} height={456} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-294} y={-190} width={588} height={240} rx={24} fill="#0C4A6E" stroke={INK} strokeWidth={3.5} />
          <g clipPath="url(#clip-axo-b20-right)">
            <CuteAxolotl x={0} y={-64} scale={1.12} frame={frame} pose="smile_float" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <text x={0} y={102} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            KỲ GIÔNG AXOLOTL
          </text>
          <SafePill cx={0} cy={164} text="Giữ 6 mang • Ở dưới nước suốt đời ✓" fontSize={22} height={52} fill="#E0F2FE" stroke="#0284C7" textColor="#075985" minWidth={450} padEachSide={28} />
        </g>
      </g>
    );
  }

  /* BEAT 30 (SOFT_SLATE, SPLIT_SCREEN): Wild Lifespan (~5 Years) vs Clean Tank Lifespan (10–15 Years) */
  if (mode === "V24_AXO_EXPLAIN_B30_LIFESPAN_5_VS_15") {
    return (
      <g id="v24-axo-explain-b30" data-camera-framing={cameraFraming}>
        {/* Left: Wild Harsh Lake (~5 Years) — accessory="none" */}
        <g transform={`translate(540, 490) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b30-left">
              <rect x={-292} y={-188} width={584} height={224} rx={22} />
            </clipPath>
          </defs>
          <rect x={-335} y={-228} width={670} height={456} rx={36} fill="#FFFFFF" stroke="#EF4444" strokeWidth={5} />
          <rect x={-294} y={-190} width={588} height={228} rx={24} fill="#1E293B" stroke="#475569" strokeWidth={3.5} />
          <g clipPath="url(#clip-axo-b30-left)">
            <CuteAxolotl x={0} y={-72} scale={1.06} frame={frame} pose="smile_float" emotion="scared" colorMorph="wild_brown" accessory="none" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#B91C1C" fontSize={30} fontWeight={900} fontFamily={FONT}>
            NGOÀI TỰ NHIÊN KHẮC NGHIỆT
          </text>
          <SafePill cx={0} cy={160} text="Tuổi thọ trung bình: ~5 năm" fontSize={23} height={54} fill="#FEE2E2" stroke="#EF4444" textColor="#991B1B" minWidth={410} padEachSide={30} />
        </g>

        {/* Right: Clean Cool Water Tank (10–15 Years) — accessory="none" */}
        <g transform={`translate(1380, 490) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b30-right">
              <rect x={-292} y={-188} width={584} height={224} rx={22} />
            </clipPath>
          </defs>
          <rect x={-335} y={-228} width={670} height={456} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
          <rect x={-294} y={-190} width={588} height={228} rx={24} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3.5} />
          <g clipPath="url(#clip-axo-b30-right)">
            <CuteAxolotl x={0} y={-72} scale={1.06} flipX={true} frame={frame} pose="smile_float" emotion="happy" colorMorph="pink" accessory="none" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#047857" fontSize={30} fontWeight={900} fontFamily={FONT}>
            MÔI TRƯỜNG NƯỚC SẠCH MÁT
          </text>
          <SafePill cx={0} cy={160} text="Sống khỏe tới 10 – 15 năm ✓" fontSize={23} height={54} fill="#ECFDF5" stroke="#059669" textColor="#065F46" minWidth={410} padEachSide={30} />
        </g>
      </g>
    );
  }

  /* BEAT 32 (MINT_FRESH, FULL_BLEED_SCIENCE): Good News 2025 Conservation Study! */
  if (mode === "V24_AXO_EXPLAIN_B32_GOOD_NEWS_2025") {
    const steps = [
      { x: 425, step: "1. PHỤC HỒI ĐẦM LẦY", sub: "Lọc nước sạch & chặn cá xâm lấn", col: "#0284C7" },
      { x: 960, step: "2. THẢ VỀ TỰ NHIÊN", sub: "Gắn thẻ theo dõi sức khỏe", col: "#059669" },
      { x: 1495, step: "3. TỰ SĂN MỒI TỐT ✓", sub: "Chứng minh sống khỏe ngoài hồ!", col: "#15803D" },
    ];
    return (
      <g id="v24-axo-explain-b32" data-camera-framing={cameraFraming}>
        {[695, 1225].map((ax) => (
          <g key={ax} transform={`translate(${ax}, 485)`}>
            <line x1={-46} y1={0} x2={24} y2={0} stroke="#059669" strokeWidth={9} strokeLinecap="round" />
            <polygon points="50,0 18,-20 18,20" fill="#059669" stroke="none" />
          </g>
        ))}

        {steps.map((s, idx) => (
          <g key={idx} transform={`translate(${s.x}, 485) scale(${popIn.toFixed(3)})`}>
            <rect x={-215} y={-205} width={430} height={410} rx={36} fill="#FFFFFF" stroke={s.col} strokeWidth={5} />
            <circle cx={0} cy={-54} r={88} fill="#ECFDF5" stroke={s.col} strokeWidth={4.5} />
            {idx === 0 && (
              <path d="M 0,-96 C 34,-48 44,-22 44,-6 A 44,44 0 1,1 -44,-6 C -44,-22 -34,-48 0,-96 Z" fill="#38BDF8" stroke={INK} strokeWidth={4} />
            )}
            {idx === 1 && (
              <g>
                <defs>
                  <clipPath id="clip-axo-b32-mid">
                    <circle cx={0} cy={-54} r={84} />
                  </clipPath>
                </defs>
                <g clipPath="url(#clip-axo-b32-mid)">
                  <CuteAxolotl x={0} y={-48} scale={0.68} frame={frame} pose="smile_float" accessory="lotus_leaf_cap" />
                </g>
              </g>
            )}
            {idx === 2 && (
              <path d="M -36,-54 L -8,-24 L 40,-78" fill="none" stroke="#16A34A" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            )}
            <text x={0} y={96} textAnchor="middle" fill={s.col} fontSize={26} fontWeight={900} fontFamily={FONT}>
              {s.step}
            </text>
            <text x={0} y={142} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
              {s.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={768} leadingIcon="check" text="Nghiên cứu 2025: Hy vọng hồi sinh Axolotl ngay tại quê hương cổ!" fontSize={23} height={56} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  /* BEAT 36 (WARM_CREAM, SPLIT_SCREEN): Why Mammals Lost Limb Regrowth */
  if (mode === "V24_AXO_EXPLAIN_B36_WHY_HUMANS_CANT") {
    return (
      <g id="v24-axo-explain-b36" data-camera-framing={cameraFraming}>
        {/* Left: Warm-blooded Mammals */}
        <g transform={`translate(540, 490) scale(${popIn.toFixed(3)})`}>
          <rect x={-335} y={-225} width={670} height={450} rx={36} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5} />
          <text x={0} y={-162} textAnchor="middle" fill="#C2410C" fontSize={29} fontWeight={900} fontFamily={FONT}>
            ĐỘNG VẬT MÁU NÓNG &amp; NGƯỜI
          </text>
          <circle cx={0} cy={-26} r={96} fill="#FFEDD5" stroke="#EA580C" strokeWidth={4.5} />
          {/* Fast shield + lightning clock icon (0 emoji!) */}
          <g transform="translate(0, -26)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <path d="M 0,-56 L 48,-36 L 44,12 C 38,42 18,58 0,66 C -18,58 -38,42 -44,12 L -48,-36 Z" fill="#FB923C" />
            <polygon points="4,-28 -16,4 0,4 -6,32 18,-4 2,-4" fill="#FEF08A" />
          </g>
          <SafePill cx={0} cy={146} text="Ưu tiên cầm máu nhanh & chặn khối u" fontSize={20} height={54} fill="#7C2D12" stroke="#FB923C" textColor="#FFEDD5" minWidth={570} padEachSide={44} />
        </g>

        <line x1={960} y1={255} x2={960} y2={735} stroke="#94A3B8" strokeWidth={4} strokeDasharray="14 12" opacity={0.65} />

        {/* Right: Cold-water Salamander */}
        <g transform={`translate(1380, 490) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b36-right">
              <circle cx={0} cy={-26} r={93} />
            </clipPath>
          </defs>
          <rect x={-335} y={-225} width={670} height={450} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <text x={0} y={-162} textAnchor="middle" fill="#0369A1" fontSize={29} fontWeight={900} fontFamily={FONT}>
            KỲ GIÔNG NƯỚC LẠNH
          </text>
          <circle cx={0} cy={-26} r={96} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
          <g clipPath="url(#clip-axo-b36-right)">
            <CuteAxolotl x={0} y={-18} scale={0.72} frame={frame} pose="blastema_glow" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <SafePill cx={0} cy={146} text="Ưu tiên tái tạo chậm mà hoàn hảo ✓" fontSize={20} height={54} fill="#0C4A6E" stroke="#38BDF8" textColor="#BAE6FD" minWidth={570} padEachSide={44} />
        </g>
      </g>
    );
  }

  /* BEAT 37 (MINT_FRESH, FULL_BLEED_SCIENCE): Evolutionary Trade-off Balance Scale */
  if (mode === "V24_AXO_EXPLAIN_B37_EVOLUTION_SCALE") {
    const tilt = Math.sin(frame * 0.045) * 2.2;
    return (
      <g id="v24-axo-explain-b37" data-camera-framing={cameraFraming}>
        <g transform="translate(960, 520)">
          <rect x={-16} y={-165} width={32} height={310} rx={12} fill="#334155" stroke={INK} strokeWidth={4} />
          <path d="M -115,155 L 115,155 L 88,125 L -88,125 Z" fill="#475569" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-165} r={22} fill="#FACC15" stroke={INK} strokeWidth={4} />

          <g transform={`translate(0, -165) rotate(${tilt.toFixed(2)})`}>
            <line x1={-410} y1={0} x2={410} y2={0} stroke="#FACC15" strokeWidth={11} strokeLinecap="round" />

            {/* Left Pan: Fast Clotting Shield */}
            <g transform="translate(-410, 0)">
              <line x1={0} y1={0} x2={-78} y2={155} stroke="#0369A1" strokeWidth={3.5} />
              <line x1={0} y1={0} x2={78} y2={155} stroke="#0369A1" strokeWidth={3.5} />
              <g transform="translate(0, 102)" stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
                <path d="M 0,-42 L 38,-28 L 34,10 C 30,32 14,44 0,50 C -14,44 -30,32 -34,10 L -38,-28 Z" fill="#F97316" />
                <polygon points="3,-20 -12,2 0,2 -5,24 14,-3 2,-3" fill="#FEF08A" />
              </g>
              <path d="M -110,155 Q 0,192 110,155 Z" fill="#0284C7" stroke={INK} strokeWidth={4} />
            </g>

            {/* Right Pan: Clipped Axolotl strictly below yellow beam & above pan rim! */}
            <g transform="translate(410, 0)">
              <defs>
                <clipPath id="clip-axo-b37-right-pan">
                  <rect x={-110} y={8} width={220} height={147} />
                </clipPath>
              </defs>
              <line x1={0} y1={0} x2={-78} y2={155} stroke="#059669" strokeWidth={3.5} />
              <line x1={0} y1={0} x2={78} y2={155} stroke="#059669" strokeWidth={3.5} />
              <g clipPath="url(#clip-axo-b37-right-pan)">
                <CuteAxolotl x={0} y={96} scale={0.72} frame={frame} pose="blastema_glow" accessory="lotus_leaf_cap" />
              </g>
              <path d="M -110,155 Q 0,192 110,155 Z" fill="#059669" stroke={INK} strokeWidth={4} />
            </g>
          </g>
        </g>

        <SafePill cx={550} cy={748} text="Vá nhanh • Chống nhiễm trùng" fontSize={23} height={58} fill="#7C2D12" stroke="#FB923C" textColor="#FFEDD5" minWidth={400} padEachSide={30} />
        <SafePill cx={1370} cy={748} text="Tái tạo chậm • Không để sẹo ✓" fontSize={23} height={58} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" minWidth={400} padEachSide={30} />
      </g>
    );
  }

  /* BEAT 38 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): 5 GÓC Superstars Luminous Crossover Arc! */
  if (mode === "V24_AXO_EXPLAIN_B38_FIVE_POWERS") {
    return (
      <g id="v24-axo-explain-b38" data-camera-framing={cameraFraming}>
        {/* Luminous Golden-Cyan Connecting Arc */}
        <path d="M 310,550 Q 960,260 1610,550" fill="none" stroke="#38BDF8" strokeWidth={6} strokeDasharray="16 12" opacity={0.68} />

        {/* 1. Wood Frog */}
        <g transform={`translate(310, 550) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b38-frog">
              <circle cx={0} cy={0} r={93} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={96} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <g clipPath="url(#clip-axo-b38-frog)">
            <CuteWoodFrog x={0} y={26} scale={0.68} frame={frame} freezeState="normal" accessory="scarf_red" hideEmotionBadge={true} />
          </g>
          <SafePill cx={0} cy={112} text="1. Ếch gỗ" fontSize={20} height={44} fill="#1E293B" stroke="#38BDF8" textColor="#BAE6FD" minWidth={180} padEachSide={24} />
        </g>

        {/* 2. Tardigrade */}
        <g transform={`translate(635, 430) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b38-tardi">
              <circle cx={0} cy={0} r={93} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={96} fill="#0F172A" stroke="#FACC15" strokeWidth={5} />
          <g clipPath="url(#clip-axo-b38-tardi)">
            <CuteTardigrade x={0} y={28} scale={0.74} frame={frame} tunState="active" accessory="scarf_yellow" />
          </g>
          <SafePill cx={0} cy={112} text="2. Gấu nước" fontSize={20} height={44} fill="#1E293B" stroke="#FACC15" textColor="#FEF08A" minWidth={195} padEachSide={24} />
        </g>

        {/* 3. Mantis Shrimp */}
        <g transform={`translate(960, 382) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b38-mantis">
              <circle cx={0} cy={0} r={93} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={96} fill="#0F172A" stroke="#F97316" strokeWidth={5} />
          <g clipPath="url(#clip-axo-b38-mantis)">
            <CuteMantisShrimp x={-14} y={22} scale={0.50} frame={frame} pose="punch" accessory="headband_red" hideEmotionBadge={true} />
          </g>
          <SafePill cx={0} cy={112} text="3. Tôm tích" fontSize={20} height={44} fill="#1E293B" stroke="#F97316" textColor="#FED7AA" minWidth={190} padEachSide={24} />
        </g>

        {/* 4. Immortal Jellyfish (top clearance >= 14px!) */}
        <g transform={`translate(1285, 430) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b38-jelly">
              <circle cx={0} cy={0} r={93} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={96} fill="#0F172A" stroke="#C084FC" strokeWidth={5} />
          <g clipPath="url(#clip-axo-b38-jelly)">
            <CuteImmortalJelly x={0} y={-16} scale={0.41} frame={frame} pose="front_float" accessory="star_halo" />
          </g>
          <SafePill cx={0} cy={112} text="4. Sứa bất tử" fontSize={20} height={44} fill="#1E293B" stroke="#C084FC" textColor="#F3E8FF" minWidth={205} padEachSide={24} />
        </g>

        {/* 5. Axolotl (Highlighted Ep15 Hero!) */}
        <g transform={`translate(1610, 550) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b38-axo">
              <circle cx={0} cy={0} r={93} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={96} fill="#1E1B4B" stroke="#F472B6" strokeWidth={6} />
          <g clipPath="url(#clip-axo-b38-axo)">
            <CuteAxolotl x={0} y={10} scale={0.72} frame={frame} pose="smile_float" accessory="lotus_leaf_cap" />
          </g>
          <SafePill cx={0} cy={112} text="5. Axolotl" fontSize={20} height={44} fill="#831843" stroke="#F472B6" textColor="#FBCFE8" minWidth={185} padEachSide={24} />
        </g>

        <SafePill cx={960} cy={768} text="Hành trình 5 tập kênh GÓC — 5 mảnh ghép kỳ diệu của sự sống!" fontSize={23} height={56} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  /* BEAT 39 (SKY_BLUE, SPLIT_SCREEN): 3 Columns Crossover — Mantis Shrimp + Immortal Jellyfish + Axolotl! */
  if (mode === "V24_AXO_EXPLAIN_B39_THREE_MIRACLES") {
    return (
      <g id="v24-axo-explain-b39" data-camera-framing={cameraFraming}>
        {/* Column 1: Mantis Shrimp */}
        <g transform={`translate(420, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b39-mantis">
              <rect x={-194} y={-196} width={388} height={240} rx={24} />
            </clipPath>
          </defs>
          <rect x={-232} y={-235} width={464} height={470} rx={36} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5} />
          <rect x={-194} y={-196} width={388} height={240} rx={24} fill="#FFF7ED" />
          <g clipPath="url(#clip-axo-b39-mantis)">
            <CuteMantisShrimp x={-18} y={-14} scale={0.92} frame={frame} pose="punch" accessory="headband_red" hideEmotionBadge={true} />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#C2410C" fontSize={30} fontWeight={900} fontFamily={FONT}>
            TÔM TÍCH
          </text>
          <SafePill cx={0} cy={166} text="CÚ ĐẤM VIÊN ĐẠN" fontSize={22} height={54} fill="#EA580C" stroke={INK} textColor="#FFFFFF" minWidth={290} padEachSide={28} />
        </g>

        {/* Column 2: Immortal Jellyfish (centered cleanly inside dark box with >= 37px top & bottom clearance!) */}
        <g transform={`translate(960, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b39-jelly">
              <rect x={-194} y={-196} width={388} height={240} rx={24} />
            </clipPath>
          </defs>
          <rect x={-232} y={-235} width={464} height={470} rx={36} fill="#FFFFFF" stroke="#6366F1" strokeWidth={5} />
          <rect x={-194} y={-196} width={388} height={240} rx={24} fill="#0F172A" />
          <g clipPath="url(#clip-axo-b39-jelly)">
            <CuteImmortalJelly x={0} y={-83} scale={0.50} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#4338CA" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ
          </text>
          <SafePill cx={0} cy={166} text="TUA NGƯỢC THỜI GIAN" fontSize={21} height={54} fill="#4F46E5" stroke={INK} textColor="#FFFFFF" minWidth={310} padEachSide={24} />
        </g>

        {/* Column 3: Axolotl (top margin >= 24px inside dark box!) */}
        <g transform={`translate(1500, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b39-axo">
              <rect x={-194} y={-196} width={388} height={240} rx={24} />
            </clipPath>
          </defs>
          <rect x={-232} y={-235} width={464} height={470} rx={36} fill="#FFFFFF" stroke="#EC4899" strokeWidth={5.5} />
          <rect x={-194} y={-196} width={388} height={240} rx={24} fill="#1E1B4B" />
          <g clipPath="url(#clip-axo-b39-axo)">
            <CuteAxolotl x={0} y={-68} scale={1.06} frame={frame} pose="blastema_glow" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#BE185D" fontSize={30} fontWeight={900} fontFamily={FONT}>
            AXOLOTL
          </text>
          <SafePill cx={0} cy={166} text="TỰ IN LẠI CƠ THỂ" fontSize={22} height={54} fill="#BE185D" stroke={INK} textColor="#FFFFFF" minWidth={290} padEachSide={28} />
        </g>
      </g>
    );
  }

  /* BEAT 42 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Pure Water Drop Cradling Axolotl */
  if (mode === "V24_AXO_EXPLAIN_B42_WATER_DROP_SAVE") {
    const floatY = Math.sin(frame * 0.06) * 8;
    return (
      <g id="v24-axo-explain-b42" data-camera-framing={cameraFraming}>
        <g transform={`translate(960, ${(495 + floatY).toFixed(1)})`}>
          <defs>
            <clipPath id="clip-axo-b42-drop">
              <path d="M 0,-232 C 138,-72 192,16 192,88 A 192,192 0 1,1 -192,88 C -192,16 -138,-72 0,-232 Z" />
            </clipPath>
          </defs>
          <circle cx={0} cy={52} r={242} fill="#38BDF8" opacity={0.12} stroke="none" />
          <path
            d="M 0,-238 C 142,-74 198,16 198,90 A 198,198 0 1,1 -198,90 C -198,16 -142,-74 0,-238 Z"
            fill="#082F49"
            stroke="#38BDF8"
            strokeWidth={6}
          />
          <g clipPath="url(#clip-axo-b42-drop)">
            <CuteAxolotl x={0} y={84} scale={1.18} frame={frame} pose="smile_float" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <path d="M -112,26 C -118,-18 -86,-72 -44,-128" fill="none" stroke="#BAE6FD" strokeWidth={7} strokeLinecap="round" opacity={0.62} />
        </g>

        <SafePill cx={960} cy={784} text="Giữ lại dòng nước sạch để nụ cười Axolotl mãi bơi giữa thiên nhiên!" fontSize={23} height={56} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
      </g>
    );
  }

  /* BEAT 47 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): 3 Puzzle Pieces — Duck Bill + Beaver Tail + Webbed Feet! */
  if (mode === "V24_AXO_EXPLAIN_B47_THREE_PARTS_PUZZLE") {
    const pieces = [
      { x: 425, title: "1. MỎ VỊT", sub: "Dẹt, mềm & siêu nhạy", col: "#38BDF8", kind: "bill" },
      { x: 960, title: "2. ĐUÔI HẢI LY", sub: "Bản dẹt dự trữ mỡ", col: "#FACC15", kind: "tail" },
      { x: 1495, title: "3. CHÂN CÓ MÀNG", sub: "Chèo nước như rái cá", col: "#2DD4BF", kind: "foot" },
    ];
    return (
      <g id="v24-axo-explain-b47" data-camera-framing={cameraFraming}>
        {[695, 1225].map((px) => (
          <g key={px} transform={`translate(${px}, 475)`}>
            <circle cx={0} cy={0} r={34} fill="#FACC15" stroke={INK} strokeWidth={4} />
            <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={44} fontWeight={900} fontFamily={FONT}>
              +
            </text>
          </g>
        ))}

        {pieces.map((p, idx) => (
          <g key={idx} transform={`translate(${p.x}, 475) scale(${popIn.toFixed(3)})`}>
            <rect x={-210} y={-200} width={420} height={400} rx={36} fill="#0F172A" stroke={p.col} strokeWidth={5} />
            <circle cx={0} cy={-48} r={92} fill="#1E293B" stroke={p.col} strokeWidth={4} />
            <g transform="translate(0, -48)" stroke="#FFFFFF" strokeWidth={4} strokeLinejoin="round">
              {p.kind === "bill" && (
                <path d="M -56,-14 C -20,-34 38,-28 60,0 C 60,26 16,38 -56,22 Z" fill="#38BDF8" />
              )}
              {p.kind === "tail" && (
                <g>
                  <path d="M -64,0 C -58,-34 18,-36 62,-16 L 62,16 C 18,36 -58,34 -64,0 Z" fill="#D97706" />
                  <path d="M -38,-14 L 38,14 M -38,14 L 38,-14" stroke="#FEF08A" strokeWidth={3} opacity={0.75} />
                </g>
              )}
              {p.kind === "foot" && (
                <path d="M -18,-44 L -52,32 L -16,24 L 0,40 L 16,24 L 52,32 L 18,-44 Z" fill="#2DD4BF" />
              )}
            </g>
            <text x={0} y={96} textAnchor="middle" fill={p.col} fontSize={29} fontWeight={900} fontFamily={FONT}>
              {p.title}
            </text>
            <text x={0} y={142} textAnchor="middle" fill="#E2E8F0" fontSize={22} fontWeight={700} fontFamily={FONT}>
              {p.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={764} text="Khoa học châu Âu từng tưởng ai đó khâu ghép 3 loài vật để trêu đùa!" fontSize={23} height={56} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  /* BEAT 48 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Mammal Nursing Milk YET Lays Eggs! */
  if (mode === "V24_AXO_EXPLAIN_B48_EGG_LAYING_MAMMAL") {
    return (
      <g id="v24-axo-explain-b48" data-camera-framing={cameraFraming}>
        {/* Left: Mammal Milk */}
        <g transform={`translate(545, 485) scale(${popIn.toFixed(3)})`}>
          <rect x={-320} y={-215} width={640} height={430} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <circle cx={0} cy={-56} r={96} fill="#082F49" stroke="#38BDF8" strokeWidth={4.5} />
          {/* Pure vector milk droplet icon */}
          <path d="M 0,-116 C 38,-62 50,-32 50,-14 A 50,50 0 1,1 -50,-14 C -50,-32 -38,-62 0,-116 Z" fill="#F8FAFC" stroke="#38BDF8" strokeWidth={4.5} />
          <text x={0} y={98} textAnchor="middle" fill="#BAE6FD" fontSize={30} fontWeight={900} fontFamily={FONT}>
            ĐỘNG VẬT CÓ VÚ
          </text>
          <text x={0} y={146} textAnchor="middle" fill="#E2E8F0" fontSize={23} fontWeight={700} fontFamily={FONT}>
            Nuôi con bằng sữa mẹ chuẩn thú
          </text>
        </g>

        <g transform="translate(960, 485)">
          <circle cx={0} cy={0} r={54} fill="#EF4444" stroke="#FFFFFF" strokeWidth={4.5} />
          <text x={0} y={12} textAnchor="middle" fill="#FFFFFF" fontSize={34} fontWeight={900} fontFamily={FONT}>
            +
          </text>
        </g>

        {/* Right: Yet Lays Eggs! */}
        <g transform={`translate(1375, 485) scale(${popIn.toFixed(3)})`}>
          <rect x={-320} y={-215} width={640} height={430} rx={36} fill="#450A0A" stroke="#FACC15" strokeWidth={5.5} />
          <circle cx={0} cy={-56} r={96} fill="#7F1D1D" stroke="#FACC15" strokeWidth={4.5} />
          {/* Clean Egg Vector */}
          <path d="M 0,-112 C 38,-112 52,-46 46,-10 C 40,24 -40,24 -46,-10 C -52,-46 -38,-112 0,-112 Z" fill="#FEF3C7" stroke={INK} strokeWidth={4.5} />
          <path d="M -22,-54 L -4,-40 L 14,-54 L 26,-42" fill="none" stroke="#EA580C" strokeWidth={4} />
          <text x={0} y={98} textAnchor="middle" fill="#FEF08A" fontSize={30} fontWeight={900} fontFamily={FONT}>
            NHƯNG LẠI ĐẺ TRỨNG!
          </text>
          <text x={0} y={146} textAnchor="middle" fill="#FECACA" fontSize={23} fontWeight={700} fontFamily={FONT}>
            Phá vỡ mọi quy tắc sách giáo khoa
          </text>
        </g>

        <SafePill cx={960} cy={768} text="Một trong hai nhóm thú đẻ trứng kỳ lạ nhất còn tồn tại trên Trái Đất!" fontSize={23} height={56} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  /* BEAT 49 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Male Rear Foot Venomous Spur Warning! */
  if (mode === "V24_AXO_EXPLAIN_B49_VENOM_SPUR") {
    const pulse = 1 + Math.sin(frame * 0.16) * 0.1;
    return (
      <g id="v24-axo-explain-b49" data-camera-framing={cameraFraming}>
        {/* Left: Clipped Platypus with Glowing Rear Venom Spur */}
        <g transform="translate(650, 485)">
          <defs>
            <clipPath id="clip-axo-b49-platy">
              <circle cx={0} cy={0} r={202} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={208} fill="#0F172A" stroke="#EF4444" strokeWidth={5.5} />
          <g clipPath="url(#clip-axo-b49-platy)">
            <PlatypusSilhouetteHero x={0} y={-4} scale={1.18} frame={frame} variant="silhouette" showVenomSpur={true} />
          </g>
        </g>

        {/* Right: Zoomed Venom Spur Alert Card */}
        <g transform={`translate(1320, 485) scale(${popIn.toFixed(3)})`}>
          <rect x={-345} y={-205} width={690} height={410} rx={36} fill="#450A0A" stroke="#EF4444" strokeWidth={5.5} />
          <g transform={`translate(0, -58) scale(${pulse.toFixed(3)})`}>
            <circle cx={0} cy={0} r={74} fill="#EF4444" opacity={0.22} stroke="none" />
            <polygon points="-44,36 44,36 0,-46" fill="#EF4444" stroke="#FEF08A" strokeWidth={5} strokeLinejoin="round" />
            <text x={0} y={24} textAnchor="middle" fill="#FEF08A" fontSize={48} fontWeight={900} fontFamily={FONT}>
              !
            </text>
          </g>
          <text x={0} y={76} textAnchor="middle" fill="#FEF08A" fontSize={32} fontWeight={900} fontFamily={FONT}>
            CẶP CỰA CHỨA NỌC ĐỘC
          </text>
          <text x={0} y={124} textAnchor="middle" fill="#FECACA" fontSize={23} fontWeight={700} fontFamily={FONT}>
            Giấu ở chân sau con đực • Đau dữ dội
          </text>
        </g>

        <SafePill cx={960} cy={768} text="Một trong rất ít loài động vật có vú sở hữu nọc độc tự nhiên!" fontSize={23} height={56} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FEF08A" />
      </g>
    );
  }

  /* BEAT 50 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Underwater Electro-Reception Hunting! */
  if (mode === "V24_AXO_EXPLAIN_B50_ELECTRO_HUNT") {
    const ping = 1 + Math.sin(frame * 0.16) * 0.15;
    return (
      <g id="v24-axo-explain-b50" data-camera-framing={cameraFraming}>
        <g transform="translate(960, 485)">
          <rect x={-720} y={-225} width={1440} height={445} rx={38} fill="#081C2E" stroke="#38BDF8" strokeWidth={5} />
          {/* Muddy riverbed at bottom */}
          <path d="M -716,130 Q -240,95 240,130 T 716,120 L 716,216 L -716,216 Z" fill="#1E293B" stroke="none" />

          {/* Diving Platypus with Active Electro-Radar Waves */}
          <PlatypusSilhouetteHero x={-180} y={-10} scale={1.55} frame={frame} variant="uv_glow" showElectroWaves={true} />

          {/* Hidden Shrimp emitting tiny electric heartbeat pulse under mud */}
          <g transform="translate(420, 62)">
            <g transform={`scale(${ping.toFixed(3)})`} fill="none" stroke="#FACC15" strokeWidth={4}>
              <circle cx={0} cy={0} r={54} opacity={0.45} />
              <circle cx={0} cy={0} r={84} strokeDasharray="10 8" opacity={0.35} />
            </g>
            <path d="M -28,0 C -22,-22 18,-22 30,0 C 18,14 -16,14 -28,0 Z" fill="#FB923C" stroke="#FFFFFF" strokeWidth={3} />
            <text x={0} y={-68} textAnchor="middle" fill="#FEF08A" fontSize={22} fontWeight={900} fontFamily={FONT}>
              XUNG ĐIỆN CON MỒI
            </text>
          </g>
        </g>

        <SafePill cx={960} cy={768} leadingIcon="check" text="Nhắm tịt mắt & tai — Vẫn săn mồi chuẩn xác bằng giác quan điện ✓" fontSize={23} height={56} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
      </g>
    );
  }

  /* BEAT 51 (LAVENDER_NIGHT, SILHOUETTE_DRAMATIC): Neon Cyan-Teal Biofluorescence under UV Light (2020)! */
  if (mode === "V24_AXO_EXPLAIN_B51_UV_GLOW_PLATYPUS") {
    return (
      <g id="v24-axo-explain-b51" data-camera-framing={cameraFraming}>
        {/* Top Purple UV Lamp Housing */}
        <g transform="translate(960, 265)">
          <rect x={-95} y={-24} width={190} height={42} rx={21} fill="#581C87" stroke="#C084FC" strokeWidth={4} />
          <text x={0} y={6} textAnchor="middle" fill="#F3E8FF" fontSize={22} fontWeight={900} fontFamily={FONT}>
            TIA CỰC TÍM UV
          </text>
        </g>
        <PlatypusSilhouetteHero x={960} y={525} scale={1.92} frame={frame} variant="uv_glow" showUvBeam={true} />
        <SafePill cx={960} cy={768} text="Phát hiện năm 2020: Bộ lông nâu bừng sáng xanh lam-lục dưới tia UV!" fontSize={23} height={58} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" />
      </g>
    );
  }

  /* BEAT 53 (SKY_BLUE, SPLIT_SCREEN): Audience Choice — Axolotl vs Platypus with Vietnamese "HOẶC"! */
  if (mode === "V24_AXO_EXPLAIN_B53_REGROW_OR_UV") {
    return (
      <g id="v24-axo-explain-b53" data-camera-framing={cameraFraming}>
        {/* Left Choice: Axolotl (clipped strictly above pill!) */}
        <g transform={`translate(545, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b53-left">
              <rect x={-307} y={-227} width={614} height={338} rx={33} />
            </clipPath>
          </defs>
          <rect x={-310} y={-230} width={620} height={460} rx={36} fill="#FFFFFF" stroke="#EC4899" strokeWidth={5.5} />
          <g clipPath="url(#clip-axo-b53-left)">
            <CuteAxolotl x={0} y={-36} scale={1.36} frame={frame} pose="blastema_glow" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <SafePill cx={0} cy={156} text="Tự mọc lại 0 sẹo ✓" fontSize={24} height={56} fill="#BE185D" stroke="#FBCFE8" textColor="#FFFFFF" minWidth={340} padEachSide={36} />
        </g>

        {/* Center Enlarged Golden Circle with Vietnamese "HOẶC" (NEVER "OR"!) */}
        <g id="v24-axo-b53-hoac-badge" transform="translate(960, 495)">
          <circle cx={0} cy={0} r={68} fill="#FACC15" stroke={INK} strokeWidth={5.5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
            HOẶC
          </text>
        </g>

        {/* Right Choice: Platypus (clipped strictly above pill!) */}
        <g transform={`translate(1375, 495) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b53-right">
              <rect x={-307} y={-227} width={614} height={338} rx={33} />
            </clipPath>
          </defs>
          <rect x={-310} y={-230} width={620} height={460} rx={36} fill="#0F172A" stroke="#2DD4BF" strokeWidth={5.5} />
          <g clipPath="url(#clip-axo-b53-right)">
            <PlatypusSilhouetteHero x={0} y={-40} scale={1.32} flipX={true} frame={frame} variant="uv_glow" showElectroWaves={true} />
          </g>
          <SafePill cx={0} cy={156} text="Dò điện & Phát sáng UV" fontSize={24} height={56} fill="#0F766E" stroke="#5EEAD4" textColor="#FFFFFF" minWidth={350} padEachSide={34} />
        </g>
      </g>
    );
  }

  /* BEAT 54 (LAVENDER_NIGHT, FULL_BLEED_SCIENCE): Protect Both Freshwater Habitats (Mexico & Australia) */
  if (mode === "V24_AXO_EXPLAIN_B54_PROTECT_BOTH") {
    return (
      <g id="v24-axo-explain-b54" data-camera-framing={cameraFraming}>
        {/* Left: Xochimilco Mexico Medallion */}
        <g transform={`translate(490, 485) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b54-left">
              <circle cx={0} cy={0} r={148} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={152} fill="#1E1B4B" stroke="#F472B6" strokeWidth={5.5} />
          <g clipPath="url(#clip-axo-b54-left)">
            <CuteAxolotl x={0} y={10} scale={1.06} frame={frame} pose="smile_float" accessory="lotus_leaf_cap" />
          </g>
          <SafePill cx={0} cy={176} text="Hồ Xochimilco (Mexico)" fontSize={22} height={50} fill="#831843" stroke="#F472B6" textColor="#FBCFE8" minWidth={330} padEachSide={26} />
        </g>

        {/* Center: Clean Water Drop Connecting Both */}
        <g transform="translate(960, 485)">
          <line x1={-280} y1={0} x2={-112} y2={0} stroke="#38BDF8" strokeWidth={6} strokeDasharray="12 10" />
          <line x1={112} y1={0} x2={280} y2={0} stroke="#2DD4BF" strokeWidth={6} strokeDasharray="12 10" />
          <circle cx={0} cy={0} r={96} fill="#082F49" stroke="#38BDF8" strokeWidth={5} />
          <path d="M 0,-56 C 30,-14 40,8 40,24 A 40,40 0 1,1 -40,24 C -40,8 -30,-14 0,-56 Z" fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3.5} />
        </g>

        {/* Right: Australia Freshwater Rivers Medallion */}
        <g transform={`translate(1430, 485) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b54-right">
              <circle cx={0} cy={0} r={148} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={152} fill="#0F172A" stroke="#2DD4BF" strokeWidth={5.5} />
          <g clipPath="url(#clip-axo-b54-right)">
            <PlatypusSilhouetteHero x={0} y={0} scale={0.92} flipX={true} frame={frame} variant="uv_glow" />
          </g>
          <SafePill cx={0} cy={176} text="Sông nước ngọt (Úc)" fontSize={22} height={50} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" minWidth={320} padEachSide={26} />
        </g>

        <SafePill cx={960} cy={768} text="Bảo vệ môi trường nước ngọt — Bảo vệ những kỳ quan sống quý giá!" fontSize={23} height={56} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
      </g>
    );
  }

  /* BEAT 57 (SKY_BLUE, FULL_BLEED_SCIENCE): Two Balanced Interactive Circular Badges + Flat Vector Comment Pill! */
  if (mode === "V24_AXO_EXPLAIN_B57_CHOOSE_COMMENT") {
    const bob1 = Math.sin(frame * 0.1) * 8;
    const bob2 = Math.sin(frame * 0.1 + Math.PI) * 8;
    return (
      <g id="v24-axo-explain-b57" data-camera-framing={cameraFraming}>
        {/* Left Medallion: Axolotl */}
        <g transform={`translate(620, ${(468 + bob1).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b57-left">
              <circle cx={0} cy={0} r={184} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={188} fill="#FFFFFF" stroke="#EC4899" strokeWidth={6} />
          <g clipPath="url(#clip-axo-b57-left)">
            <CuteAxolotl x={0} y={-20} scale={1.18} frame={frame} pose="smile_float" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <SafePill cx={0} cy={156} text="KỲ GIÔNG AXOLOTL" fontSize={24} height={56} fill="#BE185D" stroke={INK} textColor="#FFFFFF" minWidth={320} padEachSide={34} />
        </g>

        {/* Right Medallion: Platypus */}
        <g transform={`translate(1300, ${(468 + bob2).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b57-right">
              <circle cx={0} cy={0} r={184} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={188} fill="#0F172A" stroke="#2DD4BF" strokeWidth={6} />
          <g clipPath="url(#clip-axo-b57-right)">
            <PlatypusSilhouetteHero x={0} y={-22} scale={1.14} flipX={true} frame={frame} variant="uv_glow" />
          </g>
          <SafePill cx={0} cy={156} text="THÚ MỎ VỊT" fontSize={25} height={56} fill="#0F766E" stroke="#5EEAD4" textColor="#FFFFFF" minWidth={270} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={762} leadingIcon="comment" text="Bình luận lựa chọn của bạn ngay bên dưới nhé!" fontSize={24} height={60} fill="#FFFFFF" stroke={INK} textColor="#0369A1" />
      </g>
    );
  }

  /* BEAT 58 (MINT_FRESH, FULL_BLEED_SCIENCE): Two Balanced Interactive Fact Cards */
  if (mode === "V24_AXO_EXPLAIN_B58_MOST_SHOCKING") {
    const b1 = Math.sin(frame * 0.09) * 8;
    const b2 = Math.sin(frame * 0.09 + Math.PI) * 8;
    return (
      <g id="v24-axo-explain-b58" data-camera-framing={cameraFraming}>
        {/* Left Fact: Genome ×10 */}
        <g transform={`translate(565, ${(482 + b1).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <rect x={-305} y={-205} width={610} height={410} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
          <circle cx={0} cy={-56} r={92} fill="#FEF3C7" stroke="#D97706" strokeWidth={5} />
          <text x={0} y={-34} textAnchor="middle" fill="#92400E" fontSize={64} fontWeight={900} fontFamily={FONT}>
            ×10
          </text>
          <text x={0} y={92} textAnchor="middle" fill="#047857" fontSize={30} fontWeight={900} fontFamily={FONT}>
            BỘ GEN KHỔNG LỒ
          </text>
          <text x={0} y={138} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
            32 tỷ cặp bazơ — Gấp 10 lần con người!
          </text>
        </g>

        {/* Right Fact: Wild Brown Color */}
        <g transform={`translate(1355, ${(482 + b2).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b58-right">
              <circle cx={0} cy={-56} r={89} />
            </clipPath>
          </defs>
          <rect x={-305} y={-205} width={610} height={410} rx={36} fill="#FFFFFF" stroke="#57534E" strokeWidth={5.5} />
          <circle cx={0} cy={-56} r={92} fill="#1E3A2F" stroke="#57534E" strokeWidth={5} />
          <g clipPath="url(#clip-axo-b58-right)">
            <CuteAxolotl x={0} y={-48} scale={0.76} frame={frame} pose="smile_float" colorMorph="wild_brown" accessory="none" />
          </g>
          <text x={0} y={92} textAnchor="middle" fill="#44403C" fontSize={30} fontWeight={900} fontFamily={FONT}>
            NGOÀI ĐỜI MÀU NÂU ĐỐM
          </text>
          <text x={0} y={138} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
            Màu hồng phấn chỉ là đột biến cực hiếm!
          </text>
        </g>

        <SafePill cx={960} cy={768} leadingIcon="comment" text="Sự thật nào về Axolotl khiến bạn bất ngờ nhất?" fontSize={24} height={58} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  /* BEAT 59 (SKY_BLUE, WIDE_OCEAN): 3 Floating Mystery Creature Silhouette Cards + Flat Vector Comment Pill! */
  if (mode === "V24_AXO_EXPLAIN_B59_SUGGEST_NEXT") {
    const cards = [
      { x: 465, label: "CHUỘT CHŨI TRỤI LÔNG?", kind: "molerat" },
      { x: 960, label: "BỌ CÁNH CỨNG PHÁO THỦ?", kind: "beetle" },
      { x: 1455, label: "CÁ CHÌNH ĐIỆN?", kind: "eel" },
    ];
    return (
      <g id="v24-axo-explain-b59" data-camera-framing={cameraFraming}>
        {cards.map((c, idx) => {
          const bob = Math.sin(frame * 0.08 + idx * 1.8) * 10;
          return (
            <g key={idx} transform={`translate(${c.x}, ${(465 + bob).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
              <rect x={-215} y={-205} width={430} height={385} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
              <circle cx={0} cy={-44} r={106} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
              {c.kind === "molerat" && (
                <g transform="translate(0, -40)" stroke="#F472B6" strokeWidth={3.5} strokeLinejoin="round">
                  <ellipse cx={-6} cy={4} rx={58} ry={34} fill="#1E293B" />
                  <path d="M 44,-6 L 62,-4 L 58,14 L 44,12 Z" fill="#F8FAFC" />
                  <path d="M -62,10 Q -84,18 -92,4" fill="none" strokeWidth={4.5} />
                  <circle cx={28} cy={-8} r={4} fill="#FEF08A" stroke="none" />
                </g>
              )}
              {c.kind === "beetle" && (
                <g transform="translate(0, -40)" stroke="#F97316" strokeWidth={3.5} strokeLinejoin="round">
                  <ellipse cx={0} cy={4} rx={48} ry={36} fill="#1E293B" />
                  <circle cx={46} cy={4} r={18} fill="#1E293B" />
                  <path d="M -48,4 L -78,-14 M -48,4 L -84,4 M -48,4 L -78,22" stroke="#FACC15" strokeWidth={4.5} strokeLinecap="round" />
                  <circle cx={52} cy={-2} r={3.5} fill="#FEF08A" stroke="none" />
                </g>
              )}
              {c.kind === "eel" && (
                <g transform="translate(0, -42)" stroke="#38BDF8" strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M -72,14 Q -36,-32 0,8 T 74,-8" fill="none" stroke="#38BDF8" strokeWidth={18} />
                  <path d="M -44,-22 L -28,-38 L -34,-18 L -18,-32" fill="none" stroke="#FACC15" strokeWidth={3.8} />
                  <path d="M 24,22 L 42,6 L 34,26 L 52,12" fill="none" stroke="#FACC15" strokeWidth={3.8} />
                </g>
              )}
              <g transform="translate(82, -124)">
                <circle cx={0} cy={0} r={24} fill="#FACC15" stroke={INK} strokeWidth={3.5} />
                <text x={0} y={8} textAnchor="middle" fill={INK} fontSize={26} fontWeight={900} fontFamily={FONT}>
                  ?
                </text>
              </g>
              <SafePill cx={0} cy={124} text={c.label} fontSize={17} height={50} fill="#E0F2FE" stroke="#0284C7" textColor="#0369A1" minWidth={386} padEachSide={34} />
            </g>
          );
        })}

        <SafePill cx={960} cy={760} leadingIcon="comment" text="Nhắn tên loài vật kỳ lạ bạn muốn nghe trên kênh GÓC nhé!" fontSize={24} height={60} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  /* BEAT 60 (MINT_FRESH, FULL_BLEED_SCIENCE): Cheerful Axolotl Beside Prominent Pure-Vector Like Button! */
  if (mode === "V24_AXO_EXPLAIN_B60_LIKE_BUTTON") {
    const likePulse = 1 + Math.sin(frame * 0.14) * 0.06;
    return (
      <g id="v24-axo-explain-b60" data-camera-framing={cameraFraming}>
        {/* Left: Cheerful Clipped Axolotl Medallion */}
        <g transform={`translate(660, 488) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b60-left">
              <circle cx={0} cy={0} r={192} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={196} fill="#0F172A" stroke="#F472B6" strokeWidth={6} />
          <g clipPath="url(#clip-axo-b60-left)">
            <CuteAxolotl x={0} y={14} scale={1.36} frame={frame} pose="smile_float" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
        </g>

        {/* Right: Crisp Flat Vector Thumbs-Up Like Button (0 emoji!) */}
        <g id="v24-axo-b60-like-icon" transform={`translate(1285, 488) scale(${likePulse.toFixed(3)})`}>
          <circle cx={0} cy={0} r={178} fill="#FFFFFF" stroke="#059669" strokeWidth={6.5} />
          <g transform="translate(-4, -18)" stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
            <rect x={-72} y={-8} width={38} height={86} rx={10} fill="#0284C7" />
            <path d="M -34,-2 C -20,-18 -10,-52 -6,-72 C 0,-84 20,-80 20,-62 L 16,-18 L 62,-18 C 76,-18 82,-4 76,12 L 66,58 C 62,72 48,78 32,78 L -34,78 Z" fill="#38BDF8" />
          </g>
          <SafePill cx={0} cy={132} text="BẤM THÍCH ỦNG HỘ ✓" fontSize={22} height={52} fill="#059669" stroke={INK} textColor="#FFFFFF" minWidth={310} padEachSide={28} />
        </g>
      </g>
    );
  }

  /* BEAT 61 (SKY_BLUE, SPLIT_SCREEN): Subscribe GÓC — Axolotl Left & Platypus Right! */
  if (mode === "V24_AXO_EXPLAIN_B61_SUBSCRIBE_GOC") {
    return (
      <g id="v24-axo-explain-b61" data-camera-framing={cameraFraming}>
        {/* Left: Axolotl */}
        <g transform={`translate(585, 472) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b61-left">
              <circle cx={0} cy={0} r={180} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={184} fill="#FFFFFF" stroke="#EC4899" strokeWidth={6} />
          <g clipPath="url(#clip-axo-b61-left)">
            <CuteAxolotl x={0} y={10} scale={1.24} frame={frame} pose="smile_float" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
        </g>

        {/* Center Arrow */}
        <g transform="translate(960, 472)">
          <line x1={-110} y1={0} x2={74} y2={0} stroke="#FACC15" strokeWidth={12} strokeLinecap="round" />
          <polygon points="110,0 64,-28 64,28" fill="#FACC15" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        </g>

        {/* Right: Platypus Teaser */}
        <g transform={`translate(1335, 472) scale(${popIn.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b61-right">
              <circle cx={0} cy={0} r={180} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={184} fill="#0F172A" stroke="#2DD4BF" strokeWidth={6.5} />
          <g clipPath="url(#clip-axo-b61-right)">
            <PlatypusSilhouetteHero x={0} y={-10} scale={1.14} flipX={true} frame={frame} variant="uv_glow" showUvBeam={true} />
          </g>
        </g>

        <SafePill cx={960} cy={756} leadingIcon="play" text="ĐĂNG KÝ KÊNH GÓC • TẬP SAU: THÚ MỎ VỊT!" fontSize={24} height={60} fill="#DC2626" stroke="#FFFFFF" textColor="#FFFFFF" minWidth={640} padEachSide={34} />
      </g>
    );
  }

  /* BEAT 62 (SKY_BLUE, EXTREME_CLOSEUP): Cheerful Close-up Axolotl Saying Goodbye Beside Circular Platypus Badge! */
  return (
    <g id="v24-axo-explain-b62" data-camera-framing={cameraFraming}>
      {/* Left: Cheerful Closeup Protagonist Axolotl (clipped strictly inside circle with >= 28px top clearance!) */}
      <g transform={`translate(640, 520) scale(${popIn.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-axo-b62-left">
            <circle cx={0} cy={-16} r={212} />
          </clipPath>
        </defs>
        <circle cx={0} cy={-16} r={216} fill="#0F172A" stroke="#F472B6" strokeWidth={6} />
        <g clipPath="url(#clip-axo-b62-left)">
          <CuteAxolotl x={0} y={14} scale={1.48} frame={frame} pose="closeup_smile" emotion="happy" accessory="lotus_leaf_cap" />
        </g>
      </g>

      {/* Right: Circular Ep16 Platypus Badge */}
      <g id="v24-axo-b62-outro-platypus-badge" transform={`translate(1315, 505) scale(${popIn.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-axo-b62-right">
            <circle cx={0} cy={0} r={188} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={192} fill="#0F172A" stroke="#2DD4BF" strokeWidth={6.5} />
        <g clipPath="url(#clip-axo-b62-right)">
          <PlatypusSilhouetteHero x={0} y={-28} scale={1.1} flipX={true} frame={frame} variant="uv_glow" />
        </g>
        <SafePill
          cx={0}
          cy={124}
          text="TẬP SAU: THÚ MỎ VỊT"
          fontSize={22}
          height={56}
          fill="#FACC15"
          stroke={INK}
          textColor={INK}
          minWidth={330}
          padEachSide={32}
        />
      </g>
    </g>
  );
};
