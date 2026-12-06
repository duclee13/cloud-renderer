import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteWoodFrog } from "../../AnimalSpriteKit";
import {
  CuteBombardierBeetle,
  CuteFireAnt,
  CuteForestToad,
  CuteGiantSpider,
  CuteTexasHornedLizard,
  EmeraldSeaSlugHero,
} from "../../BombardierBeetleSpriteKit";

/**
 * EPISODE 19 / VIDEO 7 KÊNH HÓA RA VẬY (V24.0 — CINEMATIC ANIMAL POV):
 * TÔI NHỎ BẰNG ĐỐT NGÓN TAY... NHƯNG BỤNG CHỨA PHÁO HÓA HỌC SÔI 100°C BẮN 500 PHÁT/GIÂY!
 *
 * 12 FULL-BLEED SCIENCE VISUALS (covering 100% of all 27 CLEAN_EXPLAINER beats!):
 *   1. BEETLE_SIZE_MYTH         (2 steps: WARM_CREAM -> LAVENDER_NIGHT) — Beat 3, 4
 *   2. BEETLE_TWO_CHAMBERS      (2 steps: SKY_BLUE -> LAVENDER_NIGHT)   — Beat 6, 7
 *   3. BEETLE_BOILING_REACTION  (2 steps: MINT_FRESH -> WARM_CREAM)     — Beat 8, 9
 *   4. BEETLE_500_PULSES        (2 steps: LAVENDER_NIGHT -> SKY_BLUE)   — Beat 12, 13
 *   5. BEETLE_SELF_PROTECT      (1 step:  MINT_FRESH)                   — Beat 14
 *   6. BEETLE_270_TURRET        (2 steps: WARM_CREAM -> MINT_FRESH)     — Beat 16, 17
 *   7. BEETLE_TOAD_ESCAPE       (3 steps: LAVENDER_NIGHT -> SKY_BLUE -> WARM_CREAM) — Beat 19, 20, 21
 *   8. BEETLE_MIT_BIOMIMICRY    (2 steps: SKY_BLUE -> LAVENDER_NIGHT)   — Beat 24, 25
 *   9. BEETLE_HABITAT_LOSS      (2 steps: SOFT_SLATE -> MINT_FRESH)     — Beat 28, 29
 *  10. BEETLE_POWER_SUMMARY     (2 steps: SKY_BLUE -> LAVENDER_NIGHT)   — Beat 31, 33
 *  11. BEETLE_SLUG_TEASER       (5 steps: SKY_BLUE -> LAVENDER_NIGHT -> WARM_CREAM -> LAVENDER_NIGHT -> MINT_FRESH) — Beat 36..40
 *  12. BEETLE_OUTRO_POLL        (2 steps: WARM_CREAM -> SKY_BLUE)       — Beat 42, 43
 *
 * ZERO-DEFECT RENDER-1 STANDARDS:
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 0 SVG filter URLs, 0 color emojis in <text>
 *   - Dark bottom contrast band (y=814..1080) behind white subtitles on ALL 12 visuals
 *   - Strict <clipPath> with >= 14px top margin & disableBlink={true} on all enclosed characters
 *   - SafePill enforces padEachSide >= 36px & iconGap >= 14px (26px clear), synced leading icons, single checkmark
 *   - Accurate chemical symbols: HQ (Hydroquinone) and H₂O₂ (Hydrogen Peroxide)
 */

const INK = "#0F172A";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface BeetleVisualProps {
  progress: number;
  frame: number;
  fps: number;
  step?: number;
  visualStep?: number;
}

function resolveStep(props: BeetleVisualProps): number {
  return props.step ?? props.visualStep ?? 0;
}

function computeSafePillWidth(
  text: string,
  fontSize: number,
  minW = 250,
  padEachSide = 40
): number {
  const safePad = Math.max(36, padEachSide);
  const est = Array.from(text).reduce((acc, ch) => {
    if (ch === " ") return acc + fontSize * 0.3;
    if (ch === "—") return acc + fontSize * 1.0;
    if ("iíìỉĩịI1l.,:;-•!→()~<>°".includes(ch)) return acc + fontSize * 0.4;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.86 : 0.76);
    }
    return acc + fontSize * 0.65;
  }, 0);
  return Math.max(minW, Math.ceil(est) + safePad * 2);
}

function estimateBoldTextWidth(text: string, fontSize: number): number {
  return Array.from(text).reduce((acc, ch) => {
    if (ch === " ") return acc + fontSize * 0.3;
    if (ch === "—") return acc + fontSize * 0.96;
    if ("iíìỉĩịI1l.,:;-•!→()~<>°".includes(ch)) return acc + fontSize * 0.38;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.84 : 0.74);
    }
    return acc + fontSize * 0.63;
  }, 0);
}

type BeetleLeadingIcon = "check" | "cross" | "bolt" | "shield" | "comment" | "spark" | "flame" | "sun";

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
  leadingIcon?: BeetleLeadingIcon;
  id?: string;
}> = ({
  cx,
  cy,
  text,
  fontSize = 21,
  height = 54,
  fill,
  stroke,
  textColor,
  minWidth = 250,
  padEachSide = 40,
  leadingIcon,
  id,
}) => {
  const safePad = Math.max(36, padEachSide);
  const iconReserve = leadingIcon ? 84 : 0;
  const w = computeSafePillWidth(text, fontSize, minWidth, safePad) + iconReserve;
  const textX = leadingIcon ? 24 : 0;
  const iconGap = 38; // Circle r=12 -> 26px clear gap (>= 14px!)
  const iconX = leadingIcon
    ? Math.round(textX - estimateBoldTextWidth(text, fontSize) / 2 - iconGap)
    : 0;

  return (
    <g id={id} data-leading-icon={leadingIcon} transform={`translate(${cx}, ${cy})`}>
      <rect
        x={-w / 2}
        y={-height / 2}
        width={w}
        height={height}
        rx={height / 2}
        fill={fill}
        stroke={stroke}
        strokeWidth={3.6}
      />
      {leadingIcon === "check" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <path d="M -5,0 L -1,4 L 6,-4" fill="none" stroke={fill} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {leadingIcon === "cross" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <path d="M -4.5,-4.5 L 4.5,4.5 M 4.5,-4.5 L -4.5,4.5" fill="none" stroke={fill} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
      {leadingIcon === "bolt" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <polygon points="1,-8 -5,1 0,1 -2,8 5,-1 0,-1" fill={fill} stroke="none" />
        </g>
      )}
      {leadingIcon === "shield" && (
        <g transform={`translate(${iconX}, 0)`}>
          <path d="M 0,-11 L 10,-7 L 9,2 C 8,8 4,11 0,13 C -4,11 -8,8 -9,2 L -10,-7 Z" fill={textColor} stroke="none" />
          <path d="M -3.5,1 L -0.5,4 L 4.5,-2.5" fill="none" stroke={fill} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      )}
      {leadingIcon === "comment" && (
        <g transform={`translate(${iconX}, -1)`}>
          <path
            d="M -11,-8 L 11,-8 C 13,-8 14,-7 14,-5 L 14,4 C 14,6 13,7 11,7 L -2,7 L -9,13 L -7,7 L -11,7 C -13,7 -14,6 -14,4 L -14,-5 C -14,-7 -13,-8 -11,-8 Z"
            fill={textColor}
            stroke="none"
          />
          <line x1={-7} y1={-2} x2={7} y2={-2} stroke={fill} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-7} y1={2.5} x2={3} y2={2.5} stroke={fill} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      )}
      {leadingIcon === "spark" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <path d="M 0,-8 L 2.2,-2.2 L 8,0 L 2.2,2.2 L 0,8 L -2.2,2.2 L -8,0 L -2.2,-2.2 Z" fill={fill} stroke="none" />
        </g>
      )}
      {leadingIcon === "flame" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <path d="M 0,-8 C 5,-3 6,2 4,6 C 2,8 -2,8 -4,6 C -6,2 -5,-3 0,-8 Z" fill={fill} stroke="none" />
        </g>
      )}
      {leadingIcon === "sun" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <circle cx={0} cy={0} r={5} fill={fill} stroke="none" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={Math.cos((deg * Math.PI) / 180) * 6.8}
              y1={Math.sin((deg * Math.PI) / 180) * 6.8}
              x2={Math.cos((deg * Math.PI) / 180) * 9.5}
              y2={Math.sin((deg * Math.PI) / 180) * 9.5}
              stroke={fill}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}
      <text
        x={textX}
        y={Math.round(fontSize * 0.35)}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight={900}
        fontFamily={FONT}
      >
        {text}
      </text>
    </g>
  );
};

/** Mandatory dark bottom contrast band (y=814..1080) behind white subtitles on ALL 12 BEETLE_* visuals! */
const BottomSubtitleContrastBand: React.FC<{ accent?: string }> = ({ accent = "#F97316" }) => (
  <g id="beetle-subtitle-contrast-band" stroke="none">
    <path d="M 0,836 Q 960,814 1920,836 L 1920,1080 L 0,1080 Z" fill="#0F172A" opacity={0.95} />
    <path d="M 0,850 Q 960,830 1920,850 L 1920,1080 L 0,1080 Z" fill="#020617" />
    <path d="M 0,836 Q 960,814 1920,836" fill="none" stroke={accent} strokeWidth={3.5} opacity={0.74} />
  </g>
);

/* ============================================================================
 * 1. BEETLE_SIZE_MYTH (2 steps: WARM_CREAM -> LAVENDER_NIGHT) — Beat 3 & Beat 4
 * ========================================================================== */

export const BeetleSizeMythVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 3 (WARM_CREAM): Real Tiny Size (~1,5 cm, < 1g) vs Ferocious Artillery Threat!
    return (
      <g id="beetle-visual-size-myth-step0">
        <BottomSubtitleContrastBand accent="#D97706" />

        {/* Left Card: Fingertip Scale Reference (strictly clipped, accessory="none", disableBlink!) */}
        <g transform={`translate(565, 464) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-beetle-b03-scale">
              <rect x={-284} y={-174} width={568} height={214} rx={22} />
            </clipPath>
          </defs>
          <rect x={-322} y={-210} width={644} height={422} rx={36} fill="#FFFFFF" stroke="#D97706" strokeWidth={5} />
          <rect x={-284} y={-174} width={568} height={214} rx={22} fill="#1E293B" />
          <g clipPath="url(#clip-beetle-b03-scale)">
            {/* Stylized Human Fingertip Segment Ruler on Left */}
            <g transform="translate(-145, -52)">
              <path d="M -52,80 L -52,-28 C -52,-68 38,-68 38,-28 L 38,80 Z" fill="#FDBA74" stroke={INK} strokeWidth={3.5} />
              <rect x={-30} y={-48} width={46} height={36} rx={14} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
              {/* Vertical 1,5 cm caliper bracket */}
              <line x1={62} y1={-46} x2={62} y2={48} stroke="#FACC15" strokeWidth={4} />
              <line x1={52} y1={-46} x2={72} y2={-46} stroke="#FACC15" strokeWidth={4} />
              <line x1={52} y1={48} x2={72} y2={48} stroke="#FACC15" strokeWidth={4} />
            </g>
            {/* Tiny Real-Scale Beetle Beside Fingertip */}
            <CuteBombardierBeetle x={108} y={-62} scale={0.78} frame={frame} pose="guard_stance" accessory="none" disableBlink={true} />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#92400E" fontSize={29} fontWeight={900} fontFamily={FONT}>
            KÍCH THƯỚC THẬT: ~1,5 CM
          </text>
          <SafePill cx={0} cy={154} leadingIcon="spark" text="Nặng chưa tới 1 gam — Nhỏ bằng đốt ngón tay" fontSize={18} height={48} fill="#FEF3C7" stroke="#D97706" textColor="#78350F" minWidth={495} padEachSide={36} />
        </g>

        {/* Center VS/Arrow Badge (pure flat SVG vector arrow) */}
        <g transform="translate(960, 464)">
          <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <line x1={-22} y1={0} x2={10} y2={0} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <polygon points="26,0 4,-16 4,16" fill={INK} stroke="none" />
        </g>

        {/* Right Card: High-Temperature Chemical Artillery Warning */}
        <g transform={`translate(1355, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-322} y={-210} width={644} height={422} rx={36} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5} />
          <rect x={-284} y={-174} width={568} height={214} rx={22} fill="#431407" />
          {/* Crisp Flat Thermal Hazard Emblem (0 emojis!) */}
          <g transform="translate(0, -66)">
            <polygon points="0,-78 82,56 -82,56" fill="#FACC15" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M 0,-36 C 24,-10 26,18 14,34 C 6,42 -6,42 -14,34 C -26,18 -24,-10 0,-36 Z" fill="#DC2626" stroke={INK} strokeWidth={3} />
            <path d="M 0,-12 C 10,2 10,16 4,24 C -4,24 -10,16 -10,2 C -6,-4 -2,-8 0,-12 Z" fill="#FEF08A" stroke="none" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#9A3412" fontSize={29} fontWeight={900} fontFamily={FONT}>
            PHÁO HÓA HỌC SÔI 100°C!
          </text>
          <SafePill cx={0} cy={154} leadingIcon="flame" text="Kiến, nhện hay cóc lớn đều phải dè chừng!" fontSize={18} height={48} fill="#7C2D12" stroke="#FB923C" textColor="#FEF08A" minWidth={485} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="bolt" text="Nhỏ bé nhất khu rừng — nhưng mang vũ khí phòng vệ hạng nặng!" fontSize={21} fill="#0F172A" stroke="#F59E0B" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 4, LAVENDER_NIGHT): Global Distribution Map (>500 Species Everywhere Except Antarctica!)
  return (
    <g id="beetle-visual-size-myth-step1">
      <BottomSubtitleContrastBand accent="#38BDF8" />

      <g transform={`translate(960, 466) scale(${pop.toFixed(3)})`}>
        <rect x={-690} y={-224} width={1380} height={450} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
        <rect x={-648} y={-190} width={1296} height={316} rx={24} fill="#071526" stroke="#1E3A8A" strokeWidth={3} />

        {/* Subtle Latitude/Longitude Telemetry Grid */}
        <g stroke="#38BDF8" strokeWidth={1.5} opacity={0.14}>
          {[-420, -210, 0, 210, 420].map((gx) => (
            <line key={gx} x1={gx} y1={-190} x2={gx} y2={126} />
          ))}
          {[-90, -10, 70].map((gy) => (
            <line key={gy} x1={-648} y1={gy} x2={648} y2={gy} />
          ))}
        </g>

        {/* Stylized Flat Continents Highlighted in Emerald-Gold (>500 Species Habitat!) */}
        <g stroke={INK} strokeWidth={3} strokeLinejoin="round">
          {/* North & South America */}
          <path d="M -530,-135 L -370,-135 L -330,-45 L -410,-15 L -345,45 L -395,100 L -445,75 L -455,-5 L -545,-55 Z" fill="#10B981" />
          {/* Europe & Africa */}
          <path d="M -115,-135 L 35,-135 L 55,-65 L -10,-45 L 40,20 L -15,96 L -85,68 L -110,-15 L -75,-60 L -120,-85 Z" fill="#34D399" />
          {/* Asia */}
          <path d="M 55,-145 L 375,-135 L 435,-55 L 345,15 L 220,20 L 140,-15 L 55,-55 Z" fill="#10B981" />
          {/* Australia */}
          <path d="M 335,40 L 455,34 L 478,84 L 385,98 L 330,72 Z" fill="#34D399" />
          {/* Antarctica (Dimmed & Crossed Out!) */}
          <path d="M -290,114 L 290,114 L 260,124 L -260,124 Z" fill="#475569" stroke="none" />
        </g>

        {/* Glowing Amber Range Pins Across All 6 Continents */}
        {[
          [-450, -82],
          [-400, 48],
          [-45, -96],
          [-35, 18],
          [225, -62],
          [408, 68],
        ].map(([px, py], i) => (
          <g key={i} transform={`translate(${px}, ${py})`}>
            <circle cx={0} cy={0} r={14} fill="#F59E0B" opacity={0.32} stroke="none" />
            <circle cx={0} cy={0} r={7} fill="#FACC15" stroke={INK} strokeWidth={2.2} />
          </g>
        ))}

        {/* Prominent Stat Badges Flanking Map */}
        <SafePill cx={-340} cy={176} leadingIcon="check" text="Hơn 500 loài trên khắp 6 châu lục" fontSize={20} height={48} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={450} padEachSide={36} />
        <SafePill cx={350} cy={176} leadingIcon="cross" text="Chỉ trừ vùng băng giá Nam Cực" fontSize={20} height={48} fill="#450A0A" stroke="#F87171" textColor="#FEE2E2" minWidth={410} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="spark" text="Sinh sống rộng khắp các khu rừng ẩm và đồng cỏ trên toàn thế giới!" fontSize={21} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 2. BEETLE_TWO_CHAMBERS (2 steps: SKY_BLUE -> LAVENDER_NIGHT) — Beat 6 & Beat 7
 * ========================================================================== */

export const BeetleTwoChambersVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const pulse = 0.86 + Math.sin(frame * 0.2) * 0.14;

  if (activeStep === 0) {
    // Beat 6 (SKY_BLUE): Two Strictly Separated Chemical Tanks (HQ & H₂O₂)!
    return (
      <g id="beetle-visual-two-chambers-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {/* Left Tank: Hydroquinone (HQ — chemically accurate!) */}
        <g transform={`translate(560, 448) scale(${pop.toFixed(3)})`}>
          <rect x={-300} y={-196} width={600} height={392} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5.5} />
          <rect x={-262} y={-162} width={524} height={186} rx={24} fill="#082F49" />
          {/* Bubbling Cyan HQ Reservoir Visual */}
          <rect x={-220} y={-68} width={440} height={74} rx={16} fill="#0284C7" opacity={0.55} />
          <circle cx={-128} cy={-68} r={54} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
          <text x={-128} y={-57} textAnchor="middle" fill="#38BDF8" fontSize={32} fontWeight={900} fontFamily={FONT}>
            HQ
          </text>
          <text x={58} y={-78} textAnchor="middle" fill="#E0F2FE" fontSize={28} fontWeight={900} fontFamily={FONT}>
            HYDROQUINONE
          </text>
          <text x={58} y={-40} textAnchor="middle" fill="#7DD3FC" fontSize={20} fontWeight={700} fontFamily={FONT}>
            Hợp chất phản ứng chính
          </text>
          <text x={0} y={84} textAnchor="middle" fill="#0369A1" fontSize={27} fontWeight={900} fontFamily={FONT}>
            KHO CHỨA RIÊNG BIỆT SỐ 1
          </text>
          <SafePill cx={0} cy={142} leadingIcon="shield" text="Ổn định an toàn khi tách riêng" fontSize={19} height={46} fill="#E0F2FE" stroke="#0284C7" textColor="#0C4A6E" minWidth={420} padEachSide={36} />
        </g>

        {/* Center Separation Wall Badge */}
        <g transform="translate(960, 448)">
          <rect x={-12} y={-160} width={24} height={320} rx={12} fill="#334155" stroke={INK} strokeWidth={3.5} />
          <circle cx={0} cy={0} r={44} fill="#FACC15" stroke={INK} strokeWidth={4.5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={32} fontWeight={900} fontFamily={FONT}>
            | |
          </text>
        </g>

        {/* Right Tank: Hydrogen Peroxide (H₂O₂) */}
        <g transform={`translate(1360, 448) scale(${pop.toFixed(3)})`}>
          <rect x={-300} y={-196} width={600} height={392} rx={36} fill="#FFFFFF" stroke="#9333EA" strokeWidth={5.5} />
          <rect x={-262} y={-162} width={524} height={186} rx={24} fill="#2E1065" />
          <rect x={-220} y={-68} width={440} height={74} rx={16} fill="#9333EA" opacity={0.5} />
          <circle cx={-128} cy={-68} r={54} fill="#0F172A" stroke="#C084FC" strokeWidth={4.5} />
          <text x={-128} y={-58} textAnchor="middle" fill="#E9D5FF" fontSize={26} fontWeight={900} fontFamily={FONT}>
            H₂O₂
          </text>
          <text x={58} y={-78} textAnchor="middle" fill="#F3E8FF" fontSize={28} fontWeight={900} fontFamily={FONT}>
            OXY GIÀ (H₂O₂)
          </text>
          <text x={58} y={-40} textAnchor="middle" fill="#D8B4FE" fontSize={20} fontWeight={700} fontFamily={FONT}>
            Nồng độ cao sẵn sàng kích nổ
          </text>
          <text x={0} y={84} textAnchor="middle" fill="#7E22CE" fontSize={27} fontWeight={900} fontFamily={FONT}>
            KHO CHỨA RIÊNG BIỆT SỐ 2
          </text>
          <SafePill cx={0} cy={142} leadingIcon="shield" text="Vách ngăn kín không rò rỉ" fontSize={19} height={46} fill="#F3E8FF" stroke="#9333EA" textColor="#581C87" minWidth={420} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="check" text="Hai kho hóa chất tách biệt 100% — Luôn sẵn sàng chờ lệnh khai hỏa!" fontSize={21} fill="#082F49" stroke="#38BDF8" textColor="#E0F2FE" />
      </g>
    );
  }

  // Step 1 (Beat 7, LAVENDER_NIGHT): Valve Opens -> Chemicals Mix in Enzyme Reaction Chamber!
  return (
    <g id="beetle-visual-two-chambers-step1">
      <BottomSubtitleContrastBand accent="#F97316" />

      {/* Top Left Tank HQ */}
      <g transform={`translate(500, 326) scale(${pop.toFixed(3)})`}>
        <rect x={-265} y={-100} width={530} height={200} rx={30} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
        <circle cx={-168} cy={0} r={52} fill="#082F49" stroke="#38BDF8" strokeWidth={4} />
        <text x={-168} y={11} textAnchor="middle" fill="#38BDF8" fontSize={30} fontWeight={900} fontFamily={FONT}>
          HQ
        </text>
        <text x={-90} y={-12} textAnchor="start" fill="#E0F2FE" fontSize={27} fontWeight={900} fontFamily={FONT}>
          HYDROQUINONE
        </text>
        <text x={-90} y={26} textAnchor="start" fill="#7DD3FC" fontSize={20} fontWeight={700} fontFamily={FONT}>
          Cơ bụng ép chất lỏng chảy xuống
        </text>
      </g>

      {/* Top Right Tank H₂O₂ */}
      <g transform={`translate(1420, 326) scale(${pop.toFixed(3)})`}>
        <rect x={-265} y={-100} width={530} height={200} rx={30} fill="#0F172A" stroke="#C084FC" strokeWidth={5} />
        <circle cx={-168} cy={0} r={52} fill="#2E1065" stroke="#C084FC" strokeWidth={4} />
        <text x={-168} y={10} textAnchor="middle" fill="#E9D5FF" fontSize={25} fontWeight={900} fontFamily={FONT}>
          H₂O₂
        </text>
        <text x={-90} y={-12} textAnchor="start" fill="#F3E8FF" fontSize={27} fontWeight={900} fontFamily={FONT}>
          OXY GIÀ (H₂O₂)
        </text>
        <text x={-90} y={26} textAnchor="start" fill="#D8B4FE" fontSize={20} fontWeight={700} fontFamily={FONT}>
          Tràn đồng thời qua van trộn
        </text>
      </g>

      {/* Converging Flow Arrows Through Golden Valve */}
      <g>
        <path d="M 765,360 Q 852,418 872,492" fill="none" stroke="#38BDF8" strokeWidth={8} strokeDasharray="12 8" strokeLinecap="round" />
        <polygon points="878,506 854,486 882,480" fill="#38BDF8" stroke="none" />
        <path d="M 1155,360 Q 1068,418 1048,492" fill="none" stroke="#C084FC" strokeWidth={8} strokeDasharray="12 8" strokeLinecap="round" />
        <polygon points="1042,506 1038,480 1066,486" fill="#C084FC" stroke="none" />
        {/* Central Golden Valve Gate */}
        <SafePill cx={960} cy={432} leadingIcon="bolt" text="VAN MỞ!" fontSize={20} height={46} fill="#FACC15" stroke={INK} textColor={INK} minWidth={190} padEachSide={36} />
      </g>

      {/* Bottom Glowing Reaction Chamber Full of Catalase & Peroxidase Enzymes */}
      <g transform={`translate(960, 608) scale(${(pop * (0.98 + pulse * 0.02)).toFixed(3)})`}>
        <rect x={-480} y={-100} width={960} height={200} rx={36} fill="#431407" stroke="#F97316" strokeWidth={6} />
        <text x={0} y={-32} textAnchor="middle" fill="#FEF08A" fontSize={31} fontWeight={900} fontFamily={FONT}>
          BUỒNG PHẢN ỨNG CHỨA ENZYME XÚC TÁC
        </text>
        <text x={0} y={14} textAnchor="middle" fill="#FED7AA" fontSize={23} fontWeight={800} fontFamily={FONT}>
          Enzyme Catalase & Peroxidase kích hoạt vụ nổ trong tích tắc!
        </text>
        <SafePill cx={0} cy={64} leadingIcon="flame" text="Trộn HQ + H₂O₂ → Tỏa nhiệt cực mạnh tức thì" fontSize={19} height={46} fill="#7C2D12" stroke="#FACC15" textColor="#FEF08A" minWidth={560} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={756} leadingIcon="spark" text="Bí mật vũ khí: Trộn ngay trước khoảnh khắc khai hỏa!" fontSize={21} fill="#1E1B4B" stroke="#FB923C" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 3. BEETLE_BOILING_REACTION (2 steps: MINT_FRESH -> WARM_CREAM) — Beat 8 & 9
 * ========================================================================== */

export const BeetleBoilingReactionVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const mercuryP = interpolate(frame, [0, 28], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    // Beat 8 (MINT_FRESH): Exothermic Reaction Equation -> O₂ Gas Propelling Benzoquinone!
    return (
      <g id="beetle-visual-boiling-reaction-step0">
        <BottomSubtitleContrastBand accent="#059669" />

        {/* Step A: Reactants Card */}
        <g transform={`translate(360, 466) scale(${pop.toFixed(3)})`}>
          <rect x={-230} y={-172} width={460} height={344} rx={32} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-194} y={-136} width={388} height={154} rx={22} fill="#082F49" />
          <text x={0} y={-68} textAnchor="middle" fill="#38BDF8" fontSize={36} fontWeight={900} fontFamily={FONT}>
            HQ + H₂O₂
          </text>
          <text x={0} y={-18} textAnchor="middle" fill="#BAE6FD" fontSize={21} fontWeight={700} fontFamily={FONT}>
            + Enzyme Catalase
          </text>
          <text x={0} y={76} textAnchor="middle" fill="#0369A1" fontSize={26} fontWeight={900} fontFamily={FONT}>
            NGUYÊN LIỆU NẠP VÀO
          </text>
          <text x={0} y={120} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Hòa trộn trong buồng phản ứng
          </text>
        </g>

        {/* Bold Orange Reaction Arrow */}
        <g transform="translate(658, 466)">
          <line x1={-48} y1={0} x2={26} y2={0} stroke="#EA580C" strokeWidth={12} strokeLinecap="round" />
          <polygon points="56,0 16,-24 16,24" fill="#EA580C" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>

        {/* Step B: Explosive Oxygen Gas Pressure */}
        <g transform={`translate(960, 466) scale(${pop.toFixed(3)})`}>
          <rect x={-220} y={-172} width={440} height={344} rx={32} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5} />
          <rect x={-184} y={-136} width={368} height={154} rx={22} fill="#7C2D12" />
          {/* Starburst Pressure Explosion Vector (0 blur) */}
          <polygon
            points="0,-116 24,-78 72,-92 52,-50 96,-34 52,-14 68,26 18,4 0,34 -18,4 -68,26 -52,-14 -96,-34 -52,-50 -72,-92 -24,-78"
            fill="#FACC15"
            stroke={INK}
            strokeWidth={3}
          />
          <text x={0} y={-34} textAnchor="middle" fill={INK} fontSize={34} fontWeight={900} fontFamily={FONT}>
            KHÍ O₂
          </text>
          <text x={0} y={76} textAnchor="middle" fill="#9A3412" fontSize={26} fontWeight={900} fontFamily={FONT}>
            SINH ÁP SUẤT ĐẨY
          </text>
          <text x={0} y={120} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Nở khí cực mạnh trong tích tắc
          </text>
        </g>

        {/* Second Bold Arrow */}
        <g transform="translate(1254, 466)">
          <line x1={-46} y1={0} x2={26} y2={0} stroke="#DC2626" strokeWidth={12} strokeLinecap="round" />
          <polygon points="56,0 16,-24 16,24" fill="#DC2626" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>

        {/* Step C: Boiling Benzoquinone Toxin Jet */}
        <g transform={`translate(1560, 466) scale(${pop.toFixed(3)})`}>
          <rect x={-230} y={-172} width={460} height={344} rx={32} fill="#FFFFFF" stroke="#DC2626" strokeWidth={5} />
          <rect x={-194} y={-136} width={388} height={154} rx={22} fill="#450A0A" />
          <text x={0} y={-68} textAnchor="middle" fill="#FEF08A" fontSize={31} fontWeight={900} fontFamily={FONT}>
            BENZOQUINONE
          </text>
          <text x={0} y={-18} textAnchor="middle" fill="#FCA5A5" fontSize={22} fontWeight={800} fontFamily={FONT}>
            Độc tố sôi bốc hơi 100°C!
          </text>
          <text x={0} y={76} textAnchor="middle" fill="#B91C1C" fontSize={26} fontWeight={900} fontFamily={FONT}>
            PHUN VỌT RA NGOÀI
          </text>
          <text x={0} y={120} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Làm bỏng rát & tê liệt kẻ săn mồi
          </text>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="flame" text="Phản ứng tỏa nhiệt tức thì sinh khí oxy đẩy hỗn hợp độc tố ra ngoài!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  // Step 1 (Beat 9, WARM_CREAM): Thermometer Hitting 100°C Red Line + Boiling Kettle Comparison!
  const fillH = Math.round(210 * mercuryP);
  return (
    <g id="beetle-visual-boiling-reaction-step1">
      <BottomSubtitleContrastBand accent="#DC2626" />

      {/* Left Card: Animated Precision 100°C Thermometer */}
      <g transform={`translate(580, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#DC2626" strokeWidth={5.5} />
        <rect x={-282} y={-176} width={564} height={290} rx={24} fill="#0F172A" />
        {/* Thermometer Tube */}
        <g transform="translate(-95, -24)">
          <rect x={-22} y={-126} width={44} height={224} rx={22} fill="#1E293B" stroke="#94A3B8" strokeWidth={4} />
          <rect x={-12} y={96 - fillH} width={24} height={fillH} rx={10} fill="#EF4444" stroke="none" />
          <circle cx={0} cy={104} r={34} fill="#DC2626" stroke="#FCA5A5" strokeWidth={4} />
          {/* 100°C Red Threshold Marker */}
          <line x1={32} y1={-114} x2={82} y2={-114} stroke="#EF4444" strokeWidth={5} />
          <line x1={32} y1={-18} x2={64} y2={-18} stroke="#94A3B8" strokeWidth={3} />
          <line x1={32} y1={62} x2={64} y2={62} stroke="#94A3B8" strokeWidth={3} />
        </g>
        {/* Big Digital Readout Inside Dark Screen */}
        <text x={110} y={-56} textAnchor="middle" fill="#EF4444" fontSize={78} fontWeight={900} fontFamily={FONT}>
          100°C
        </text>
        <text x={110} y={4} textAnchor="middle" fill="#FEF08A" fontSize={26} fontWeight={900} fontFamily={FONT}>
          CHẠM NGƯỠNG SÔI!
        </text>
        <text x={110} y={48} textAnchor="middle" fill="#CBD5E1" fontSize={20} fontWeight={700} fontFamily={FONT}>
          Hỗn hợp bốc hơi tức thì
        </text>
        <SafePill cx={0} cy={156} leadingIcon="flame" text="100°C • Nóng ngang nước đang sôi!" fontSize={20} height={48} fill="#7F1D1D" stroke="#F87171" textColor="#FEF08A" minWidth={450} padEachSide={36} />
      </g>

      {/* Center Equals Badge */}
      <g transform="translate(960, 464)">
        <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
        <text x={0} y={14} textAnchor="middle" fill={INK} fontSize={44} fontWeight={900} fontFamily={FONT}>
          =
        </text>
      </g>

      {/* Right Card: Boiling Kitchen Kettle Comparison */}
      <g transform={`translate(1340, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5.5} />
        <rect x={-282} y={-176} width={564} height={290} rx={24} fill="#431407" />
        {/* Clean Flat Vector Boiling Kettle + Rising Steam Puffs (0 blur) */}
        <g transform="translate(0, -14)">
          {/* Steam puffs rising from spout */}
          <circle cx={92} cy={-96} r={20} fill="#FFF7ED" opacity={0.85} stroke="#FB923C" strokeWidth={3} />
          <circle cx={126} cy={-122} r={26} fill="#FFF7ED" opacity={0.72} stroke="#FB923C" strokeWidth={3} />
          <circle cx={68} cy={-66} r={12} fill="#FEF08A" stroke="none" />
          {/* Kettle handle & body */}
          <path d="M -68,-46 C -68,-118 68,-118 68,-46" fill="none" stroke="#CBD5E1" strokeWidth={12} strokeLinecap="round" />
          <path d="M 64,-12 L 108,-46 L 94,-58 L 54,-32 Z" fill="#94A3B8" stroke={INK} strokeWidth={3.5} />
          <path d="M -86,58 C -94,-24 -56,-56 0,-56 C 56,-56 94,-24 86,58 Z" fill="#CBD5E1" stroke={INK} strokeWidth={4} />
          <rect x={-44} y={-68} width={88} height={18} rx={9} fill="#475569" stroke={INK} strokeWidth={3.5} />
          {/* Orange stove flame ring below */}
          <rect x={-106} y={62} width={212} height={18} rx={9} fill="#1E293B" stroke={INK} strokeWidth={3} />
          {[-60, -20, 20, 60].map((fx, i) => (
            <polygon key={i} points={`${fx - 10},62 ${fx},42 ${fx + 10},62`} fill="#F97316" stroke="none" />
          ))}
        </g>
        <SafePill cx={0} cy={156} leadingIcon="bolt" text="Nóng y hệt ấm nước đang sôi trên bếp!" fontSize={19} height={48} fill="#FEF3C7" stroke="#D97706" textColor="#78350F" minWidth={475} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="flame" text="Nhiệt lượng tỏa ra đẩy tia dung dịch lên đúng 100°C tức thì!" fontSize={21} fill="#450A0A" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 4. BEETLE_500_PULSES (2 steps: LAVENDER_NIGHT -> SKY_BLUE) — Beat 12 & 13
 * ========================================================================== */

export const Beetle500PulsesVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const valveClosed = Math.floor(frame / 10) % 2 === 1;

  if (activeStep === 0) {
    // Beat 12 (LAVENDER_NIGHT): MIT (2015) High-Speed X-Ray Passive Membrane Valve!
    return (
      <g id="beetle-visual-500-pulses-step0">
        <BottomSubtitleContrastBand accent="#38BDF8" />

        <g transform={`translate(960, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-690} y={-222} width={1380} height={446} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
          <rect x={-650} y={-188} width={1300} height={300} rx={24} fill="#061224" stroke="#0284C7" strokeWidth={3} />

          {/* Header Strip Inside X-Ray Scanner */}
          <text x={0} y={-144} textAnchor="middle" fill="#38BDF8" fontSize={25} fontWeight={900} fontFamily={FONT}>
            MÔ PHỎNG TIA X TỐC ĐỘ CAO • MIT & ĐẠI HỌC ARIZONA (2015)
          </text>

          {/* 3-Step Self-Cycling Passive Membrane Valve Schematic */}
          {/* Step 1: Valve Open */}
          <g transform="translate(-410, 6)">
            <rect x={-175} y={-105} width={350} height={206} rx={22} fill="#0B2239" stroke="#38BDF8" strokeWidth={3.5} />
            <text x={0} y={-68} textAnchor="middle" fill="#BAE6FD" fontSize={22} fontWeight={900} fontFamily={FONT}>
              1. NẠP GIỌT MỚI
            </text>
            {/* Open valve channels */}
            <rect x={-110} y={-24} width={76} height={48} rx={10} fill="#0284C7" />
            <path d="M -34,0 L 34,0" stroke="#7DD3FC" strokeWidth={10} strokeDasharray="8 6" />
            <rect x={34} y={-34} width={82} height={68} rx={14} fill="#1E293B" stroke="#38BDF8" strokeWidth={3} />
            <text x={0} y={76} textAnchor="middle" fill="#E0F2FE" fontSize={18} fontWeight={700} fontFamily={FONT}>
              Màng van mở đón hóa chất
            </text>
          </g>

          <polygon points="-216,6 -244,-14 -244,26" fill="#FACC15" transform="translate(30, 0)" />

          {/* Step 2: Micro-Explosion Closes Membrane */}
          <g transform="translate(0, 6)">
            <rect x={-175} y={-105} width={350} height={206} rx={22} fill="#2A120A" stroke="#F97316" strokeWidth={4} />
            <text x={0} y={-68} textAnchor="middle" fill="#FEF08A" fontSize={22} fontWeight={900} fontFamily={FONT}>
              2. NỔ TỰ ÉP VAN ĐÓNG
            </text>
            {/* Animated membrane barrier flexing shut */}
            <rect x={-110} y={-24} width={70} height={48} rx={10} fill="#0284C7" />
            <rect x={-30} y={valveClosed ? -34 : -18} width={16} height={valveClosed ? 68 : 36} rx={8} fill="#FACC15" stroke={INK} strokeWidth={2.5} />
            <circle cx={58} cy={0} r={38} fill="#EA580C" stroke="#FEF08A" strokeWidth={3.5} />
            <text x={58} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={900} fontFamily={FONT}>
              NỔ!
            </text>
            <text x={0} y={76} textAnchor="middle" fill="#FED7AA" fontSize={18} fontWeight={700} fontFamily={FONT}>
              Áp suất nổ tự bịt kín cửa van
            </text>
          </g>

          <polygon points="216,6 188,-14 188,26" fill="#FACC15" transform="translate(0, 0)" />

          {/* Step 3: Eject & Cool Repeat */}
          <g transform="translate(410, 6)">
            <rect x={-175} y={-105} width={350} height={206} rx={22} fill="#062B24" stroke="#34D399" strokeWidth={3.5} />
            <text x={0} y={-68} textAnchor="middle" fill="#A7F3D0" fontSize={22} fontWeight={900} fontFamily={FONT}>
              3. XẢ ÁP & LÀM MÁT
            </text>
            <rect x={-100} y={-32} width={86} height={64} rx={14} fill="#1E293B" stroke="#34D399" strokeWidth={3} />
            <path d="M -14,0 L 96,0" stroke="#FEF08A" strokeWidth={10} strokeLinecap="round" />
            <polygon points="118,0 82,-18 82,18" fill="#F97316" />
            <text x={0} y={76} textAnchor="middle" fill="#D1FAE5" fontSize={18} fontWeight={700} fontFamily={FONT}>
              Hạ áp → Van mở đón nhịp tiếp
            </text>
          </g>

          <SafePill cx={0} cy={166} leadingIcon="bolt" text="Không phun liên tục — Bắn xung ngắt quãng siêu tốc bằng áp suất thụ động!" fontSize={20} height={48} fill="#1E1B4B" stroke="#38BDF8" textColor="#E0F2FE" minWidth={880} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Tạp chí Science (2015) • Giải mã bí ẩn van màng thụ động của bọ pháo thủ" fontSize={21} fill="#082F49" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 13, SKY_BLUE): 500 Pulses/Second Speedometer Gauge + Cooling Waveform!
  const needleDeg = interpolate(frame, [0, 26], [-110, 68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.1)),
  });
  return (
    <g id="beetle-visual-500-pulses-step1">
      <BottomSubtitleContrastBand accent="#0284C7" />

      {/* Left Card: High-Speed Pulse Tachometer (500 XUNG/GIÂY) */}
      <g transform={`translate(565, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5.5} />
        <rect x={-282} y={-176} width={564} height={240} rx={24} fill="#0F172A" />
        {/* Semicircle Speedometer Arc */}
        <g transform="translate(0, 10)">
          <path d="M -150,0 A 150,150 0 0,1 150,0" fill="none" stroke="#334155" strokeWidth={22} strokeLinecap="round" />
          <path d="M -150,0 A 150,150 0 0,1 135,-65" fill="none" stroke="#F97316" strokeWidth={22} strokeLinecap="round" />
          <path d="M 85,-124 A 150,150 0 0,1 150,0" fill="none" stroke="#EF4444" strokeWidth={22} strokeLinecap="round" />
          {/* Needle */}
          <g transform={`rotate(${needleDeg.toFixed(1)})`}>
            <polygon points="-8,12 0,-128 8,12" fill="#FACC15" stroke={INK} strokeWidth={2.5} />
          </g>
          <circle cx={0} cy={0} r={20} fill="#FACC15" stroke={INK} strokeWidth={4} />
        </g>
        <text x={0} y={108} textAnchor="middle" fill="#DC2626" fontSize={40} fontWeight={900} fontFamily={FONT}>
          ~500 XUNG / GIÂY!
        </text>
        <SafePill cx={0} cy={164} leadingIcon="bolt" text="Dao động 368 – 735 xung mỗi giây" fontSize={19} height={46} fill="#FEF3C7" stroke="#EA580C" textColor="#7C2D12" minWidth={420} padEachSide={36} />
      </g>

      {/* Right Card: Pulsed Micro-Burst Waveform (Nổ -> Nghỉ mát -> Nổ) */}
      <g transform={`translate(1355, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5.5} />
        <rect x={-282} y={-176} width={564} height={240} rx={24} fill="#082F49" />
        {/* Crisp Pulse Train Oscilloscope Graph */}
        <g transform="translate(0, -56)">
          <line x1={-240} y1={56} x2={240} y2={56} stroke="#38BDF8" strokeWidth={2.5} opacity={0.45} />
          <path
            d="M -236,56 L -206,56 L -196,-58 L -174,-58 L -164,56 L -116,56 L -106,-58 L -84,-58 L -74,56 L -26,56 L -16,-58 L 6,-58 L 16,56 L 64,56 L 74,-58 L 96,-58 L 106,56 L 154,56 L 164,-58 L 186,-58 L 196,56 L 236,56"
            fill="none"
            stroke="#FACC15"
            strokeWidth={6}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <text x={-185} y={-76} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={FONT}>
            NỔ
          </text>
          <text x={-140} y={88} textAnchor="middle" fill="#6EE7B7" fontSize={18} fontWeight={900} fontFamily={FONT}>
            NGHỈ MÁT
          </text>
          <text x={-95} y={-76} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={FONT}>
            NỔ
          </text>
          <text x={-50} y={88} textAnchor="middle" fill="#6EE7B7" fontSize={18} fontWeight={900} fontFamily={FONT}>
            NGHỈ MÁT
          </text>
          <text x={85} y={-76} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={FONT}>
            NỔ
          </text>
        </g>
        <text x={0} y={108} textAnchor="middle" fill="#0369A1" fontSize={29} fontWeight={900} fontFamily={FONT}>
          NHỊP BẮN TỰ LÀM MÁT
        </text>
        <SafePill cx={0} cy={164} leadingIcon="check" text="Giải nhiệt buồng nổ sau từng phát!" fontSize={19} height={46} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={420} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="check" text="500 xung/giây giúp tăng lực đẩy mà vẫn giữ buồng nổ luôn an toàn!" fontSize={21} fill="#0F172A" stroke="#38BDF8" textColor="#E0F2FE" />
    </g>
  );
};

/* ============================================================================
 * 5. BEETLE_SELF_PROTECT (1 step: MINT_FRESH) — Beat 14
 * ========================================================================== */

export const BeetleSelfProtectVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  return (
    <g id="beetle-visual-self-protect-step0">
      <BottomSubtitleContrastBand accent="#059669" />

      {/* Left Panel: Layered Thermal-Shield Chamber Cross-Section */}
      <g transform={`translate(570, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-324} y={-212} width={648} height={424} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
        <rect x={-286} y={-176} width={572} height={290} rx={24} fill="#06281E" />
        {/* Concentric Cross-Section of Thick Chitin Thermal Armor */}
        <g transform="translate(0, -32)">
          {/* Outer Organ-Safe Cool Zone */}
          <circle cx={0} cy={0} r={126} fill="#059669" opacity={0.32} stroke="#34D399" strokeWidth={4} strokeDasharray="10 8" />
          {/* Thick Insulated Chitin Chamber Wall */}
          <circle cx={0} cy={0} r={96} fill="#1E3A8A" stroke="#60A5FA" strokeWidth={12} />
          {/* Inner 100°C Boiling Core */}
          <circle cx={0} cy={0} r={54} fill="#EA580C" stroke="#FEF08A" strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={900} fontFamily={FONT}>
            100°C
          </text>
          {/* Layer Callout Ticks */}
          <line x1={88} y1={-48} x2={160} y2={-86} stroke="#60A5FA" strokeWidth={3.5} />
          <text x={168} y={-80} textAnchor="start" fill="#BAE6FD" fontSize={19} fontWeight={900} fontFamily={FONT}>
            VÁCH DÀY
          </text>
          <line x1={-88} y1={72} x2={-152} y2={98} stroke="#34D399" strokeWidth={3.5} />
          <text x={-160} y={104} textAnchor="end" fill="#A7F3D0" fontSize={19} fontWeight={900} fontFamily={FONT}>
            NỘI TẠNG
          </text>
        </g>
        <SafePill cx={0} cy={156} leadingIcon="shield" text="Thành buồng kitin dày cách nhiệt tuyệt đối" fontSize={18} height={46} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={490} padEachSide={36} />
      </g>

      {/* Right Panel: 3-Layer Safety Checklist Card */}
      <g transform={`translate(1350, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-324} y={-212} width={648} height={424} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5.5} />
        <text x={0} y={-144} textAnchor="middle" fill="#047857" fontSize={29} fontWeight={900} fontFamily={FONT}>
          3 LỚP GIÁP BẢO VỆ NỘI TẠNG
        </text>
        {[
          [-64, "1. Kho chứa tách biệt HQ và H₂O₂", "#0284C7", "#E0F2FE", "#0C4A6E"],
          [30, "2. Bắn ngắt quãng nghỉ làm mát giữa các phát", "#D97706", "#FEF3C7", "#78350F"],
          [124, "3. Thành buồng phản ứng dày chống nhiệt 100%", "#059669", "#ECFDF5", "#065F46"],
        ].map(([cy, label, st, bg, tc], i) => (
          <SafePill
            key={i}
            cx={0}
            cy={Number(cy)}
            leadingIcon="check"
            text={String(label)}
            fontSize={19}
            height={58}
            fill={String(bg)}
            stroke={String(st)}
            textColor={String(tc)}
            minWidth={560}
            padEachSide={36}
          />
        ))}
      </g>

      <SafePill cx={960} cy={752} leadingIcon="shield" text="An toàn 100% — Bắn xả ga ở 100°C nhưng không bao giờ tự bỏng bụng!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 6. BEETLE_270_TURRET (2 steps: WARM_CREAM -> MINT_FRESH) — Beat 16 & Beat 17
 * ========================================================================== */

export const Beetle270TurretVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const sweepDeg = Math.sin(frame * 0.1) * 115;

  if (activeStep === 0) {
    // Beat 16 (WARM_CREAM): Precision 270° Protractor Firing Arc Around Beetle!
    return (
      <g id="beetle-visual-270-turret-step0">
        <BottomSubtitleContrastBand accent="#EA580C" />

        <g transform={`translate(960, 466) scale(${pop.toFixed(3)})`}>
          <rect x={-670} y={-222} width={1340} height={446} rx={38} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5.5} />
          <rect x={-632} y={-188} width={1264} height={378} rx={24} fill="#0F172A" />

          {/* Left-Center: Interactive 270° Orange Firing Sector Radar */}
          <g transform="translate(-210, 0)">
            {/* Full 360° reference ring */}
            <circle cx={0} cy={0} r={158} fill="none" stroke="#334155" strokeWidth={4} strokeDasharray="10 10" />
            {/* 270° Active Orange Coverage Arc! */}
            <path
              d="M 0,0 L 112,-112 A 158,158 0 1,1 -112,-112 Z"
              fill="#F97316"
              opacity={0.22}
              stroke="#FB923C"
              strokeWidth={4}
            />
            {/* Sweeping Deflector Laser Line */}
            <g transform={`rotate(${sweepDeg.toFixed(1)})`}>
              <line x1={0} y1={0} x2={0} y2={152} stroke="#FACC15" strokeWidth={6} strokeLinecap="round" />
              <circle cx={0} cy={148} r={11} fill="#EF4444" stroke="#FEF08A" strokeWidth={3} />
            </g>
            {/* Clipped Top-Down Beetle Centered Inside Radar */}
            <defs>
              <clipPath id="clip-beetle-b16-radar">
                <circle cx={0} cy={0} r={120} />
              </clipPath>
            </defs>
            <g clipPath="url(#clip-beetle-b16-radar)">
              <CuteBombardierBeetle x={0} y={-4} scale={0.78} frame={frame} pose="top_down_sprint" accessory="none" disableBlink={true} />
            </g>
          </g>

          {/* Right: Bold 270° Stat Readout */}
          <g transform="translate(275, 0)">
            <text x={0} y={-72} textAnchor="middle" fill="#FACC15" fontSize={106} fontWeight={900} fontFamily={FONT}>
              270°
            </text>
            <text x={0} y={-6} textAnchor="middle" fill="#FFFFFF" fontSize={30} fontWeight={900} fontFamily={FONT}>
              GÓC XOAY THÁP PHÁO ĐUÔI
            </text>
            <text x={0} y={40} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={700} fontFamily={FONT}>
              Uốn bụng linh hoạt kết hợp tấm phản xạ
            </text>
            <SafePill cx={0} cy={112} leadingIcon="bolt" text="Khóa gần như toàn bộ không gian xung quanh!" fontSize={19} height={48} fill="#7C2D12" stroke="#FB923C" textColor="#FEF08A" minWidth={510} padEachSide={36} />
          </g>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Tấm phản xạ xoay ở đuôi biến bụng bọ thành tháp pháo 270 độ!" fontSize={21} fill="#431407" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 17, MINT_FRESH): 3 Attack Angles (Front, Side, Rear) ALL Locked On & Hit!
  return (
    <g id="beetle-visual-270-turret-step1">
      <BottomSubtitleContrastBand accent="#059669" />

      {[
        { x: 360, title: "TẤN CÔNG PHÍA TRƯỚC", sub: "Uốn bụng bắn vượt qua lưng", kind: "ant" as const },
        { x: 960, title: "LAO TỪ BÊN HÔNG", sub: "Xoay tấm phản xạ bẻ ngang", kind: "spider" as const },
        { x: 1560, title: "ÁP SÁT PHÍA SAU", sub: "Khai hỏa trực diện cực gắt", kind: "ant_rear" as const },
      ].map((card, i) => (
        <g key={i} transform={`translate(${card.x}, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-268} y={-208} width={536} height={416} rx={34} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
          <rect x={-232} y={-174} width={464} height={206} rx={22} fill="#0F172A" />
          {/* Curved Orange Target Lock Beam Hitting Predator */}
          <path d="M -140,-42 Q 0,-118 118,-56" fill="none" stroke="#F97316" strokeWidth={8} strokeDasharray="12 8" strokeLinecap="round" />
          <polygon points="134,-48 104,-68 108,-38" fill="#FACC15" stroke="none" />
          {/* Tiny Nozzle Origin Dot */}
          <circle cx={-146} cy={-40} r={18} fill="#1D4ED8" stroke="#F59E0B" strokeWidth={4} />
          {/* Target Predator Silhouette */}
          {card.kind === "spider" ? (
            <CuteGiantSpider x={132} y={-58} scale={0.78} frame={frame} />
          ) : (
            <CuteFireAnt x={132} y={-50} scale={1.55} flipX={card.kind === "ant_rear"} />
          )}
          {/* Red Target Crosshair Ring Over Predator */}
          <circle cx={132} cy={-54} r={46} fill="none" stroke="#EF4444" strokeWidth={4} strokeDasharray="8 6" />

          <text x={0} y={88} textAnchor="middle" fill="#047857" fontSize={25} fontWeight={900} fontFamily={FONT}>
            {card.title}
          </text>
          <text x={0} y={124} textAnchor="middle" fill={INK} fontSize={19} fontWeight={700} fontFamily={FONT}>
            {card.sub}
          </text>
          <SafePill cx={0} cy={170} leadingIcon="check" text="Bắn trúng phóc chính xác!" fontSize={18} height={44} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={340} padEachSide={36} />
        </g>
      ))}

      <SafePill cx={960} cy={752} leadingIcon="check" text="Đánh từ hướng nào cũng bị tia hơi nóng 100°C khóa trúng giữa mặt!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 7. BEETLE_TOAD_ESCAPE (3 steps: LAVENDER_NIGHT -> SKY_BLUE -> WARM_CREAM) — Beat 19, 20, 21
 * ========================================================================== */

export const BeetleToadEscapeVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const blastRing = 0.88 + Math.sin(frame * 0.35) * 0.14;

  if (activeStep === 0) {
    // Beat 19 (LAVENDER_NIGHT): Kobe University (2018) — Toad Swallows Beetle Whole!
    return (
      <g id="beetle-visual-toad-escape-step0">
        <BottomSubtitleContrastBand accent="#A855F7" />

        <g transform={`translate(960, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-670} y={-222} width={1340} height={446} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <rect x={-630} y={-186} width={1260} height={304} rx={24} fill="#071B1A" stroke="#10B981" strokeWidth={3} />

          {/* Left-Center: Giant Toad with Translucent X-Ray Stomach Showing Swallowed Beetle! */}
          <g transform="translate(-140, 24)">
            <CuteForestToad x={0} y={-32} scale={2.35} frame={frame} mode="hungry" />
            {/* X-Ray Stomach Window */}
            <ellipse cx={16} cy={22} rx={96} ry={62} fill="#1E293B" stroke="#38BDF8" strokeWidth={4} strokeDasharray="10 8" />
            <defs>
              <clipPath id="clip-beetle-b19-stomach">
                <ellipse cx={16} cy={22} rx={88} ry={54} />
              </clipPath>
            </defs>
            <g clipPath="url(#clip-beetle-b19-stomach)">
              <CuteBombardierBeetle x={16} y={24} scale={0.52} frame={frame} pose="guard_stance" accessory="none" disableBlink={true} />
            </g>
          </g>

          {/* Right Info Column */}
          <g transform="translate(360, -24)">
            <text x={0} y={-74} textAnchor="middle" fill="#FACC15" fontSize={26} fontWeight={900} fontFamily={FONT}>
              ĐẠI HỌC KOBE (2018)
            </text>
            <text x={0} y={-24} textAnchor="middle" fill="#FFFFFF" fontSize={32} fontWeight={900} fontFamily={FONT}>
              BỊ NUỐT TRỌN VÀO BỤNG
            </text>
            <text x={0} y={26} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={700} fontFamily={FONT}>
              Cóc rừng phóng lưỡi quá nhanh,
            </text>
            <text x={0} y={60} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={700} fontFamily={FONT}>
              bọ pháo thủ lọt thẳng vào dạ dày!
            </text>
          </g>

          <SafePill cx={0} cy={166} leadingIcon="spark" text="Sugiura & Sato (2018, Biology Letters) • Ghi hình thực nghiệm trực tiếp" fontSize={20} height={46} fill="#1E1B4B" stroke="#38BDF8" textColor="#E0F2FE" minWidth={780} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="bolt" text="Rơi vào dạ dày đầy axit — Tưởng hết đường thoát, ai ngờ..." fontSize={21} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 20 (SKY_BLUE): Exploding Inside Toad's Stomach for 12–107 Minutes!
    return (
      <g id="beetle-visual-toad-escape-step1">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {/* Left Card: Inside-Stomach Explosion Shockwaves! */}
        <g transform={`translate(620, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-370} y={-212} width={740} height={424} rx={36} fill="#FFFFFF" stroke="#EA580C" strokeWidth={5.5} />
          <rect x={-332} y={-176} width={664} height={294} rx={24} fill="#1C1917" />
          <CuteForestToad x={0} y={-18} scale={2.15} frame={frame} mode="gagging" />
          {/* Glowing Orange-Yellow Internal Blast Rings Inside Toad Stomach */}
          <g transform={`translate(24, 18) scale(${blastRing.toFixed(3)})`}>
            <circle cx={0} cy={0} r={78} fill="#F97316" opacity={0.34} stroke="#FACC15" strokeWidth={4} />
            <polygon
              points="0,-58 14,-22 52,-32 24,-4 54,24 14,16 0,54 -14,16 -54,24 -24,-4 -52,-32 -14,-22"
              fill="#FACC15"
              stroke="#EA580C"
              strokeWidth={3}
            />
            <text x={0} y={8} textAnchor="middle" fill={INK} fontSize={24} fontWeight={900} fontFamily={FONT}>
              BÙM!
            </text>
          </g>
          <SafePill cx={0} cy={156} leadingIcon="flame" text="Khai hỏa ngay trong dạ dày — Nghe rõ tiếng nổ!" fontSize={19} height={46} fill="#7C2D12" stroke="#FB923C" textColor="#FEF08A" minWidth={540} padEachSide={36} />
        </g>

        {/* Right Card: Acid Survival Clock (12 – 107 Minutes!) */}
        <g transform={`translate(1355, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-300} y={-212} width={600} height={424} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5.5} />
          <rect x={-264} y={-176} width={528} height={224} rx={24} fill="#082F49" />
          <text x={0} y={-96} textAnchor="middle" fill="#7DD3FC" fontSize={23} fontWeight={900} fontFamily={FONT}>
            THỜI GIAN TRỤ TRONG DẠ DÀY
          </text>
          <text x={0} y={-8} textAnchor="middle" fill="#FACC15" fontSize={68} fontWeight={900} fontFamily={FONT}>
            12–107 PHÚT
          </text>
          <text x={0} y={32} textAnchor="middle" fill="#E0F2FE" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Chịu dịch vị axit liên tục hơn 1,5 giờ!
          </text>
          <SafePill cx={0} cy={126} leadingIcon="shield" text="Vỏ cánh chống axit cực bền" fontSize={19} height={46} fill="#E0F2FE" stroke="#0284C7" textColor="#0C4A6E" minWidth={380} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="flame" text="Phát nổ hóa học ngay trong bụng khiến con cóc choáng váng tột độ!" fontSize={21} fill="#082F49" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 2 (Beat 21, WARM_CREAM): 43% Toads Vomit + 100% Ejected Beetles Survive Healthy!
  return (
    <g id="beetle-visual-toad-escape-step2">
      <BottomSubtitleContrastBand accent="#059669" />

      {/* Left Card: Gagging Toad Expelling Living Hero Beetle */}
      <g transform={`translate(565, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
        <rect x={-282} y={-176} width={564} height={290} rx={24} fill="#06281E" />
        <defs>
          <clipPath id="clip-beetle-b21-escape">
            <rect x={-282} y={-176} width={564} height={290} rx={24} />
          </clipPath>
        </defs>
        <g clipPath="url(#clip-beetle-b21-escape)">
          <CuteForestToad x={108} y={-24} scale={1.35} frame={frame} mode="gagging" />
          <path d="M 10,-26 Q -56,-62 -118,-26" fill="none" stroke="#34D399" strokeWidth={7} strokeDasharray="10 8" strokeLinecap="round" />
          <polygon points="-132,-18 -102,-38 -104,-8" fill="#34D399" />
          <CuteBombardierBeetle x={-166} y={-24} scale={0.9} frame={frame} pose="toad_escape" accessory="none" disableBlink={true} />
        </g>
        <SafePill cx={0} cy={156} leadingIcon="check" text="Nôn ngược ra ngoài vẫn chạy khỏe re!" fontSize={19} height={46} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={450} padEachSide={36} />
      </g>

      {/* Right Card: Kobe 2018 Exact Statistical Proof Bars (43% & 100%) */}
      <g transform={`translate(1355, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#D97706" strokeWidth={5.5} />
        <text x={0} y={-144} textAnchor="middle" fill="#92400E" fontSize={28} fontWeight={900} fontFamily={FONT}>
          KẾT QUẢ THÍ NGHIỆM KOBE (2018)
        </text>

        {/* Bar 1: 43% Toads Forced to Vomit */}
        <g transform="translate(0, -56)">
          <text x={-260} y={-24} textAnchor="start" fill={INK} fontSize={22} fontWeight={900} fontFamily={FONT}>
            Cóc phải nôn ngược bọ ra ngoài
          </text>
          <text x={260} y={-24} textAnchor="end" fill="#EA580C" fontSize={32} fontWeight={900} fontFamily={FONT}>
            43%
          </text>
          <rect x={-260} y={-6} width={520} height={38} rx={19} fill="#E2E8F0" />
          <rect x={-260} y={-6} width={224} height={38} rx={19} fill="#F97316" />
        </g>

        {/* Bar 2: 100% Ejected Beetles Survived! */}
        <g transform="translate(0, 68)">
          <text x={-260} y={-24} textAnchor="start" fill={INK} fontSize={22} fontWeight={900} fontFamily={FONT}>
            Bọ được nôn ra vẫn sống khỏe
          </text>
          <text x={260} y={-24} textAnchor="end" fill="#059669" fontSize={32} fontWeight={900} fontFamily={FONT}>
            100%
          </text>
          <rect x={-260} y={-6} width={520} height={38} rx={19} fill="#E2E8F0" />
          <rect x={-260} y={-6} width={520} height={38} rx={19} fill="#10B981" />
        </g>

        <SafePill cx={0} cy={160} leadingIcon="check" text="43% cóc nôn ra • 100% bọ sống khỏe" fontSize={19} height={46} fill="#ECFDF5" stroke="#059669" textColor="#065F46" minWidth={450} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="spark" text="Màn tẩu thoát ngoạn mục nhất thế giới tự nhiên!" fontSize={21} fill="#064E3B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 8. BEETLE_MIT_BIOMIMICRY (2 steps: SKY_BLUE -> LAVENDER_NIGHT) — Beat 24 & 25
 * ========================================================================== */

export const BeetleMitBiomimicryVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 24 (SKY_BLUE): Biological Beetle Valve -> MIT Mechanical Zero-Motor Valve!
    return (
      <g id="beetle-visual-mit-biomimicry-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {/* Left Card: Natural Biological Valve */}
        <g transform={`translate(565, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
          <rect x={-282} y={-176} width={564} height={224} rx={24} fill="#06281E" />
          <defs>
            <clipPath id="clip-beetle-b24-bio">
              <rect x={-282} y={-176} width={564} height={224} rx={24} />
            </clipPath>
          </defs>
          <g clipPath="url(#clip-beetle-b24-bio)">
            <CuteBombardierBeetle x={0} y={-56} scale={1.15} frame={frame} pose="closeup_turret" accessory="none" disableBlink={true} />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#047857" fontSize={28} fontWeight={900} fontFamily={FONT}>
            VAN MÀNG SINH HỌC
          </text>
          <SafePill cx={0} cy={156} leadingIcon="bolt" text="Tự đóng mở bằng áp suất — 0 động cơ" fontSize={19} height={46} fill="#ECFDF5" stroke="#059669" textColor="#065F46" minWidth={470} padEachSide={36} />
        </g>

        {/* Center Biomimicry Transfer Arrow (pure flat SVG vector arrow) */}
        <g transform="translate(960, 464)">
          <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <line x1={-22} y1={0} x2={10} y2={0} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <polygon points="26,0 4,-16 4,16" fill={INK} stroke="none" />
        </g>

        {/* Right Card: MIT Mechanical Valve Prototype */}
        <g transform={`translate(1355, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5.5} />
          <rect x={-282} y={-176} width={564} height={224} rx={24} fill="#082F49" />
          {/* Precision Mechanical CAD Valve Diagram */}
          <g transform="translate(0, -64)" stroke="#38BDF8" strokeWidth={4} fill="none">
            <rect x={-170} y={-54} width={110} height={108} rx={14} fill="#0F172A" />
            <rect x={60} y={-54} width={110} height={108} rx={14} fill="#0F172A" stroke="#F97316" />
            <line x1={-60} y1={0} x2={60} y2={0} stroke="#FACC15" strokeWidth={10} />
            <circle cx={0} cy={0} r={26} fill="#FACC15" stroke={INK} strokeWidth={4} />
            <text x={-115} y={8} textAnchor="middle" fill="#BAE6FD" fontSize={20} fontWeight={900} fontFamily={FONT} stroke="none">
              INLET
            </text>
            <text x={115} y={8} textAnchor="middle" fill="#FED7AA" fontSize={20} fontWeight={900} fontFamily={FONT} stroke="none">
              NOZZLE
            </text>
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#0369A1" fontSize={28} fontWeight={900} fontFamily={FONT}>
            THIẾT KẾ VAN CƠ KHÍ MIT
          </text>
          <SafePill cx={0} cy={156} leadingIcon="bolt" text="Siêu bền, không cần điện hay mạch phức tạp" fontSize={18} height={46} fill="#E0F2FE" stroke="#0284C7" textColor="#0C4A6E" minWidth={490} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Mẹ thiên nhiên là kỹ sư cơ khí vĩ đại nhất hành tinh!" fontSize={21} fill="#082F49" stroke="#38BDF8" textColor="#E0F2FE" />
      </g>
    );
  }

  // Step 1 (Beat 25, LAVENDER_NIGHT): 3 Real-World Engineering Applications!
  return (
    <g id="beetle-visual-mit-biomimicry-step1">
      <BottomSubtitleContrastBand accent="#38BDF8" />

      {[
        { x: 360, title: "VÒI PHUN NHIÊN LIỆU", sub: "Tán sương siêu mịn tăng hiệu suất", col: "#F59E0B", bg: "#451A03", kind: "fuel" as const },
        { x: 960, title: "PHUN SƯƠNG DẬP LỬA", sub: "Khống chế đám cháy tức thì & tiết kiệm", col: "#38BDF8", bg: "#082F49", kind: "fire" as const },
        { x: 1560, title: "GIÁP CHỐNG NỔ", sub: "Tản xung áp suất cao bảo vệ cấu trúc", col: "#34D399", bg: "#064E3B", kind: "armor" as const },
      ].map((app, i) => (
        <g key={i} transform={`translate(${app.x}, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-268} y={-208} width={536} height={416} rx={34} fill="#0F172A" stroke={app.col} strokeWidth={5} />
          <rect x={-230} y={-174} width={460} height={212} rx={22} fill={app.bg} />
          {/* Clean Flat Vector Tech Icons (0 emojis!) */}
          <g transform="translate(0, -68)">
            {app.kind === "fuel" && (
              <g stroke={INK} strokeWidth={3.5}>
                <rect x={-110} y={-26} width={120} height={52} rx={12} fill="#CBD5E1" />
                <polygon points="10,-22 52,-12 52,12 10,22" fill="#F59E0B" />
                <path d="M 58,0 L 128,-44 M 58,0 L 136,0 M 58,0 L 128,44" stroke="#FEF08A" strokeWidth={5} strokeLinecap="round" />
              </g>
            )}
            {app.kind === "fire" && (
              <g stroke={INK} strokeWidth={3.5}>
                <path d="M -92,42 C -106,0 -74,-52 -42,-58 C -14,-44 0,-8 -14,42 Z" fill="#EF4444" />
                <path d="M 10,-10 L 106,-44 L 106,44 L 10,10 Z" fill="#38BDF8" opacity={0.78} stroke="none" />
                <circle cx={48} cy={-6} r={9} fill="#E0F2FE" stroke="none" />
                <circle cx={78} cy={14} r={11} fill="#E0F2FE" stroke="none" />
                <circle cx={82} cy={-22} r={8} fill="#E0F2FE" stroke="none" />
              </g>
            )}
            {app.kind === "armor" && (
              <g stroke={INK} strokeWidth={3.5}>
                <path d="M 0,-74 L 78,-42 L 72,14 C 66,54 34,76 0,88 C -34,76 -66,54 -72,14 L -78,-42 Z" fill="#10B981" />
                <path d="M 0,-46 L 46,-26 L 42,10 C 38,34 20,48 0,56 C -20,48 -38,34 -42,10 L -46,-26 Z" fill="#064E3B" stroke="#A7F3D0" strokeWidth={3} />
              </g>
            )}
          </g>
          <text x={0} y={92} textAnchor="middle" fill="#FFFFFF" fontSize={27} fontWeight={900} fontFamily={FONT}>
            {app.title}
          </text>
          <text x={0} y={134} textAnchor="middle" fill="#CBD5E1" fontSize={19} fontWeight={700} fontFamily={FONT}>
            {app.sub}
          </text>
        </g>
      ))}

      <SafePill cx={960} cy={752} leadingIcon="spark" text="3 ứng dụng kỹ thuật đột phá mô phỏng trực tiếp từ bọ pháo thủ!" fontSize={21} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 9. BEETLE_HABITAT_LOSS (2 steps: SOFT_SLATE -> MINT_FRESH) — Beat 28 & 29
 * ========================================================================== */

export const BeetleHabitatLossVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 28 (SOFT_SLATE — EMOTIONAL): 3 Flat-Vector Silent Threats (0 emojis!)
    return (
      <g id="beetle-visual-habitat-loss-step0">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {[
          { x: 360, title: "THUỐC TRỪ SÂU", sub: "Hóa chất độc diệt cả côn trùng có ích", kind: "spray" as const },
          { x: 960, title: "MẤT RỪNG ẨM", sub: "Chặt phá tán cây làm khô cạn đất rừng", kind: "stump" as const },
          { x: 1560, title: "Ô NHIỄM ĐẤT", sub: "Chất thải tích tụ làm suy thoái hệ sinh thái", kind: "soil" as const },
        ].map((threat, i) => (
          <g key={i} transform={`translate(${threat.x}, 464) scale(${pop.toFixed(3)})`}>
            <rect x={-268} y={-208} width={536} height={416} rx={34} fill="#FFFFFF" stroke="#64748B" strokeWidth={5} />
            <rect x={-230} y={-174} width={460} height={212} rx={22} fill="#1E293B" />
            <g transform="translate(0, -68)" stroke={INK} strokeWidth={3.5}>
              {threat.kind === "spray" && (
                <g>
                  <rect x={-44} y={-36} width={88} height={110} rx={14} fill="#EF4444" />
                  <rect x={-26} y={-62} width={52} height={26} rx={6} fill="#CBD5E1" />
                  <rect x={-12} y={-78} width={24} height={16} rx={4} fill="#94A3B8" />
                  <polygon points="0,-16 26,28 -26,28" fill="#FACC15" strokeWidth={2.5} />
                  <path d="M 32,-70 L 92,-88 M 32,-70 L 96,-70 M 32,-70 L 92,-52" stroke="#FCA5A5" strokeWidth={4} strokeLinecap="round" />
                </g>
              )}
              {threat.kind === "stump" && (
                <g>
                  <path d="M -76,58 L -52,-34 L 52,-34 L 76,58 Z" fill="#92400E" />
                  <ellipse cx={0} cy={-34} rx={52} ry={16} fill="#FDE68A" />
                  <ellipse cx={0} cy={-34} rx={30} ry={9} fill="none" stroke="#B45309" strokeWidth={3} />
                  <line x1={-88} y1={58} x2={88} y2={58} stroke="#64748B" strokeWidth={5} />
                </g>
              )}
              {threat.kind === "soil" && (
                <g>
                  <rect x={-126} y={14} width={252} height={58} rx={10} fill="#475569" />
                  <path d="M -68,14 L -48,46 L -62,70 M 22,14 L 38,44 L 18,70" fill="none" stroke="#0F172A" strokeWidth={4} />
                  <path d="M 0,-66 Q 34,-20 34,2 A 34,34 0 1,1 -34,2 Q -34,-20 0,-66 Z" fill="#A855F7" />
                </g>
              )}
            </g>
            <text x={0} y={92} textAnchor="middle" fill="#B91C1C" fontSize={27} fontWeight={900} fontFamily={FONT}>
              {threat.title}
            </text>
            <text x={0} y={134} textAnchor="middle" fill={INK} fontSize={19} fontWeight={700} fontFamily={FONT}>
              {threat.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={752} leadingIcon="cross" text="Mối nguy vô hình từ con người đang đe dọa các loài côn trùng có ích" fontSize={21} fill="#334155" stroke="#F87171" textColor="#F8FAFC" />
      </g>
    );
  }

  // Step 1 (Beat 29, MINT_FRESH): Glowing Green Ecological Shield Protecting Nature & Crops!
  return (
    <g id="beetle-visual-habitat-loss-step1">
      <BottomSubtitleContrastBand accent="#059669" />

      <g transform={`translate(960, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-670} y={-222} width={1340} height={446} rx={38} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
        <rect x={-632} y={-188} width={1264} height={310} rx={24} fill="#06281E" />

        {/* Glowing Ecological Shield & Clipped Proud Beetle */}
        <g transform="translate(-260, -32)">
          <path d="M 0,-130 L 124,-78 L 114,22 C 102,86 52,122 0,142 C -52,122 -102,86 -114,22 L -124,-78 Z" fill="#065F46" stroke="#34D399" strokeWidth={6} />
          <defs>
            <clipPath id="clip-beetle-b29-shield">
              <circle cx={0} cy={-4} r={96} />
            </clipPath>
          </defs>
          <g clipPath="url(#clip-beetle-b29-shield)">
            <CuteBombardierBeetle x={0} y={8} scale={0.78} frame={frame} pose="armor_pride" accessory="none" disableBlink={true} />
          </g>
        </g>

        {/* Right Positive Conservation Copy */}
        <g transform="translate(210, -34)">
          <text x={0} y={-66} textAnchor="middle" fill="#6EE7B7" fontSize={32} fontWeight={900} fontFamily={FONT}>
            BẢO VỆ RỪNG ẨM & MÙA MÀNG
          </text>
          <text x={0} y={-14} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={700} fontFamily={FONT}>
            Bọ pháo thủ là thiên địch săn sâu hại tự nhiên,
          </text>
          <text x={0} y={24} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={700} fontFamily={FONT}>
            giúp hệ sinh thái cân bằng không cần hóa chất!
          </text>
          <SafePill cx={0} cy={92} leadingIcon="shield" text="Chiến binh kiểm soát sâu hại tự nhiên" fontSize={20} height={48} fill="#059669" stroke="#A7F3D0" textColor="#FFFFFF" minWidth={490} padEachSide={36} />
        </g>

        <SafePill cx={0} cy={168} leadingIcon="check" text="Giữ rừng sạch = Bảo vệ những kỹ sư hóa học tí hon của tự nhiên!" fontSize={20} height={46} fill="#ECFDF5" stroke="#059669" textColor="#065F46" minWidth={780} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="shield" text="Thiên nhiên khỏe mạnh nhờ những người gác rừng tí hon!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 10. BEETLE_POWER_SUMMARY (2 steps: SKY_BLUE -> LAVENDER_NIGHT SPLIT_SCREEN) — Beat 31 & 33
 * ========================================================================== */

export const BeetlePowerSummaryVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 31 (SKY_BLUE): 2x2 Arsenal Summary Grid!
    const cards = [
      { x: 560, y: 344, badge: "100°C", title: "PHÁO HÓA HỌC SÔI", sub: "Benzoquinone nóng ngang nước sôi", stroke: "#DC2626", bg: "#450A0A", accent: "#FCA5A5" },
      { x: 1360, y: 344, badge: "500/s", title: "500 XUNG MỖI GIÂY", sub: "Van màng thụ động tự làm mát", stroke: "#EA580C", bg: "#431407", accent: "#FDBA74" },
      { x: 560, y: 582, badge: "270°", title: "THÁP PHÁO XOAY 270°", sub: "Bắn chuẩn mọi hướng trước, ngang, sau", stroke: "#0284C7", bg: "#082F49", accent: "#7DD3FC" },
      { x: 1360, y: 582, badge: "100%", title: "THOÁT CHẾT BỤNG CÓC", sub: "43% cóc nôn ra • 100% bọ sống khỏe", stroke: "#059669", bg: "#064E3B", accent: "#6EE7B7" },
    ];
    return (
      <g id="beetle-visual-power-summary-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {cards.map((c, i) => (
          <g key={i} transform={`translate(${c.x}, ${c.y}) scale(${pop.toFixed(3)})`}>
            <rect x={-340} y={-98} width={680} height={196} rx={30} fill="#FFFFFF" stroke={c.stroke} strokeWidth={5} />
            <rect x={-308} y={-68} width={164} height={136} rx={22} fill={c.bg} stroke={c.stroke} strokeWidth={3.5} />
            <text x={-226} y={14} textAnchor="middle" fill={c.accent} fontSize={40} fontWeight={900} fontFamily={FONT}>
              {c.badge}
            </text>
            <text x={-114} y={-12} textAnchor="start" fill={INK} fontSize={28} fontWeight={900} fontFamily={FONT}>
              {c.title}
            </text>
            <text x={-114} y={32} textAnchor="start" fill="#334155" fontSize={20} fontWeight={700} fontFamily={FONT}>
              {c.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Kho vũ khí phòng thủ đỉnh cao gói gọn trong cơ thể 1,5 cm!" fontSize={21} fill="#082F49" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 33, LAVENDER_NIGHT SPLIT_SCREEN): 270° Turret vs 500 Pulses/s (Clipped + Synced Icons + Vietnamese HOẶC!)
  return (
    <g id="beetle-visual-power-summary-step1">
      <BottomSubtitleContrastBand accent="#FACC15" />

      {/* Left Choice: 270° Swivel Turret */}
      <g transform={`translate(560, 462) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-beetle-b33-left">
            <rect x={-284} y={-174} width={568} height={214} rx={22} />
          </clipPath>
        </defs>
        <rect x={-322} y={-210} width={644} height={422} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
        <rect x={-284} y={-174} width={568} height={214} rx={22} fill="#082F49" />
        <g clipPath="url(#clip-beetle-b33-left)">
          <CuteBombardierBeetle x={-12} y={-60} scale={1.15} frame={frame} pose="closeup_turret" accessory="none" disableBlink={true} />
        </g>
        <text x={0} y={96} textAnchor="middle" fill="#BAE6FD" fontSize={29} fontWeight={900} fontFamily={FONT}>
          THÁP PHÁO XOAY 270°
        </text>
        <SafePill cx={0} cy={156} leadingIcon="bolt" text="Ngắm bắn chuẩn xác mọi góc độ" fontSize={19} height={48} fill="#0284C7" stroke="#BAE6FD" textColor="#FFFFFF" minWidth={430} padEachSide={36} />
      </g>

      {/* Center Vietnamese HOẶC Badge (NEVER English OR!) */}
      <g id="v24-beetle-b33-hoac-badge" transform="translate(960, 462)">
        <circle cx={0} cy={0} r={54} fill="#FACC15" stroke={INK} strokeWidth={5} />
        <text x={0} y={10} textAnchor="middle" fill={INK} fontSize={26} fontWeight={900} fontFamily={FONT}>
          HOẶC
        </text>
      </g>

      {/* Right Choice: 500 Pulses/Second Rapid Fire */}
      <g transform={`translate(1360, 462) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-beetle-b33-right">
            <rect x={-284} y={-174} width={568} height={214} rx={22} />
          </clipPath>
        </defs>
        <rect x={-322} y={-210} width={644} height={422} rx={36} fill="#0F172A" stroke="#F97316" strokeWidth={5.5} />
        <rect x={-284} y={-174} width={568} height={214} rx={22} fill="#431407" />
        <g clipPath="url(#clip-beetle-b33-right)">
          <CuteBombardierBeetle x={-36} y={-58} scale={1.06} frame={frame} pose="cannon_blast" accessory="none" disableBlink={true} />
        </g>
        <text x={0} y={96} textAnchor="middle" fill="#FED7AA" fontSize={29} fontWeight={900} fontFamily={FONT}>
          500 NHỊP NỔ / GIÂY
        </text>
        <SafePill cx={0} cy={156} leadingIcon="flame" text="Liên thanh siêu tốc tự làm mát" fontSize={19} height={48} fill="#EA580C" stroke="#FEF08A" textColor="#FFFFFF" minWidth={430} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="comment" text="Bạn chấm kỹ năng nào ấn tượng hơn? Để lại bình luận nhé!" fontSize={21} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 11. BEETLE_SLUG_TEASER (5 color-alternating steps) — Beat 36..40
 *     Teaser for Episode 20 / Video 8: Sên biển quang hợp (*Elysia chlorotica*)
 * ========================================================================== */

export const BeetleSlugTeaserVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const chargeP = interpolate(frame, [0, 28], [0.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    // Beat 36 (SKY_BLUE): Journey Arrow WITH Arrowhead From Humid Forest -> North American Salt Marsh!
    return (
      <g id="beetle-visual-slug-teaser-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {/* Left Origin: Humid Forest Floor */}
        <g transform={`translate(450, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-260} y={-196} width={520} height={392} rx={34} fill="#FFFFFF" stroke="#D97706" strokeWidth={5} />
          <rect x={-224} y={-162} width={448} height={206} rx={22} fill="#14532D" />
          <defs>
            <clipPath id="clip-beetle-b36-forest">
              <rect x={-224} y={-162} width={448} height={206} rx={22} />
            </clipPath>
          </defs>
          <g clipPath="url(#clip-beetle-b36-forest)">
            <CuteBombardierBeetle x={0} y={-48} scale={0.92} frame={frame} pose="guard_stance" accessory="none" disableBlink={true} />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#92400E" fontSize={27} fontWeight={900} fontFamily={FONT}>
            RỪNG ẨM MẶT ĐẤT
          </text>
          <text x={0} y={138} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Tập 7 • Bọ cánh cứng pháo thủ
          </text>
        </g>

        {/* Bold Dashed Journey Arrow WITH Clear Triangular Arrowhead */}
        <g id="beetle-b36-journey-arrow">
          <path d="M 730,456 Q 960,316 1168,448" fill="none" stroke="#059669" strokeWidth={10} strokeDasharray="16 12" strokeLinecap="round" />
          <polygon points="1192,462 1146,458 1170,424" fill="#059669" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <SafePill cx={960} cy={340} leadingIcon="spark" text="HÀNH TRÌNH TẬP 8" fontSize={20} height={46} fill="#0F172A" stroke="#34D399" textColor="#6EE7B7" minWidth={280} padEachSide={36} />
        </g>

        {/* Right Destination: Sunlit North American Brackish Marsh */}
        <g transform={`translate(1470, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-260} y={-196} width={520} height={392} rx={34} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
          <rect x={-224} y={-162} width={448} height={206} rx={22} fill="#064E3B" />
          {/* Sunlit Marsh Waves + Glowing Sunbeams */}
          <circle cx={142} cy={-110} r={34} fill="#FACC15" stroke="none" />
          <path d="M -200,-12 Q -100,-34 0,-12 T 200,-12 L 200,44 L -200,44 Z" fill="#0D9488" opacity={0.55} stroke="none" />
          <EmeraldSeaSlugHero x={-16} y={-42} scale={1.15} frame={frame} variant="silhouette" disableBlink={true} />
          <text x={0} y={96} textAnchor="middle" fill="#047857" fontSize={27} fontWeight={900} fontFamily={FONT}>
            ĐẦM LẦY NƯỚC LỢ BẮC MỸ
          </text>
          <text x={0} y={138} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Vùng nước nông ngập tràn ánh nắng
          </text>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="sun" text="Từ thảm rừng ẩm đến đầm lầy đầy nắng dọc bờ Đông Bắc Mỹ!" fontSize={21} fill="#082F49" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 37 (LAVENDER_NIGHT): Emerald Leaf Silhouette + Circular r >= 125px Badge (3 Clean Lines)!
    return (
      <g id="beetle-visual-slug-teaser-step1">
        <BottomSubtitleContrastBand accent="#34D399" />

        {/* Left: Glowing Emerald Leaf Sea Slug Silhouette */}
        <g transform={`translate(660, 472) scale(${pop.toFixed(3)})`}>
          <rect x={-350} y={-200} width={700} height={400} rx={38} fill="#06281E" stroke="#34D399" strokeWidth={5} />
          <EmeraldSeaSlugHero x={0} y={-12} scale={2.1} frame={frame} variant="silhouette" disableBlink={true} />
          <text x={0} y={154} textAnchor="middle" fill="#6EE7B7" fontSize={25} fontWeight={900} fontFamily={FONT}>
            CHIẾC LÁ BIẾT BÒ DƯỚI NƯỚC?
          </text>
        </g>

        {/* Right: Circular Episode 8 Emblem (r=138 >= 125px, 3 spacious lines!) */}
        <g id="v24-beetle-b37-ep20-badge" transform={`translate(1340, 472) scale(${pop.toFixed(3)})`}>
          <circle cx={0} cy={0} r={156} fill="#064E3B" opacity={0.35} stroke="#34D399" strokeWidth={3.5} strokeDasharray="14 10" />
          <circle cx={0} cy={0} r={138} fill="#0F172A" stroke="#FACC15" strokeWidth={6} />
          <text x={0} y={-54} textAnchor="middle" fill="#FACC15" fontSize={26} fontWeight={900} fontFamily={FONT}>
            TẬP SAU
          </text>
          <text x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={900} fontFamily={FONT}>
            SÊN BIỂN
          </text>
          <text x={0} y={64} textAnchor="middle" fill="#34D399" fontSize={34} fontWeight={900} fontFamily={FONT}>
            QUANG HỢP
          </text>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Nhìn như chiếc lá xanh lục bảo — nhưng là động vật 100%!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  if (activeStep === 2) {
    // Beat 38 (WARM_CREAM): Kleptoplasty Diagram — Stealing Chloroplasts From Vaucheria Algae!
    return (
      <g id="beetle-visual-slug-teaser-step2">
        <BottomSubtitleContrastBand accent="#059669" />

        {/* Left Card: Vaucheria Algae Strands */}
        <g transform={`translate(510, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-275} y={-206} width={550} height={412} rx={34} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
          <rect x={-240} y={-172} width={480} height={212} rx={22} fill="#06281E" />
          {/* Algae Filaments Packed With Green Chloroplast Disks */}
          <g transform="translate(0, -66)">
            <path d="M -180,-30 Q -60,-78 60,-30 T 190,-30" fill="none" stroke="#10B981" strokeWidth={24} strokeLinecap="round" />
            <path d="M -180,34 Q -60,-14 60,34 T 190,34" fill="none" stroke="#059669" strokeWidth={24} strokeLinecap="round" />
            {[-140, -70, 0, 70, 140].map((cx, i) => (
              <React.Fragment key={i}>
                <ellipse cx={cx} cy={-38 + (i % 2) * 14} rx={14} ry={8} fill="#A7F3D0" stroke="#064E3B" strokeWidth={2} />
                <ellipse cx={cx - 10} cy={28 + (i % 2) * 12} rx={14} ry={8} fill="#6EE7B7" stroke="#064E3B" strokeWidth={2} />
              </React.Fragment>
            ))}
          </g>
          <text x={0} y={92} textAnchor="middle" fill="#047857" fontSize={27} fontWeight={900} fontFamily={FONT}>
            TẢO BIỂN VAUCHERIA
          </text>
          <text x={0} y={134} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Nguồn cung cấp hàng triệu lục lạp xanh
          </text>
        </g>

        {/* Center Kleptoplasty Steal Arrow */}
        <g transform="translate(960, 464)">
          <line x1={-124} y1={0} x2={96} y2={0} stroke="#059669" strokeWidth={12} strokeDasharray="14 10" strokeLinecap="round" />
          <polygon points="128,0 84,-24 84,24" fill="#059669" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <SafePill cx={0} cy={-56} leadingIcon="bolt" text="GIỮ LẠI LỤC LẠP" fontSize={18} height={44} fill="#FACC15" stroke={INK} textColor={INK} minWidth={250} padEachSide={36} />
        </g>

        {/* Right Card: Sea Slug Skin Cells Installing Stolen Chloroplasts */}
        <g transform={`translate(1410, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-275} y={-206} width={550} height={412} rx={34} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-240} y={-172} width={480} height={212} rx={22} fill="#082F49" />
          {/* Hexagonal/Grid Animal Skin Cells Harboring Living Green Chloroplasts */}
          {[-120, 0, 120].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, -66)`}>
              <rect x={-48} y={-58} width={96} height={116} rx={18} fill="#0F172A" stroke="#38BDF8" strokeWidth={3.5} />
              <ellipse cx={-12} cy={-20} rx={16} ry={10} fill="#34D399" stroke="#ECFDF5" strokeWidth={2} />
              <ellipse cx={16} cy={8} rx={16} ry={10} fill="#10B981" stroke="#ECFDF5" strokeWidth={2} />
              <ellipse cx={-6} cy={34} rx={16} ry={10} fill="#6EE7B7" stroke="#ECFDF5" strokeWidth={2} />
            </g>
          ))}
          <text x={0} y={92} textAnchor="middle" fill="#0369A1" fontSize={27} fontWeight={900} fontFamily={FONT}>
            TẾ BÀO DA SÊN BIỂN
          </text>
          <text x={0} y={134} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Cất gọn lục lạp sống khỏe để quang hợp
          </text>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="check" text="Kleptoplasty • Phi vụ đánh cắp lục lạp thực vật độc nhất vô nhị!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  if (activeStep === 3) {
    // Beat 39 (LAVENDER_NIGHT): Solar Battery Full 100% — Fasting 9–10 Months on Sunlight!
    const barW = Math.round(740 * chargeP);
    return (
      <g id="beetle-visual-slug-teaser-step3">
        <BottomSubtitleContrastBand accent="#34D399" />

        <g transform={`translate(960, 464) scale(${pop.toFixed(3)})`}>
          <rect x={-670} y={-222} width={1340} height={446} rx={38} fill="#0F172A" stroke="#34D399" strokeWidth={5.5} />

          {/* Top Sun Icon Charging Battery */}
          <g transform="translate(-455, -24)">
            <circle cx={0} cy={0} r={78} fill="#FACC15" opacity={0.22} stroke="none" />
            <circle cx={0} cy={0} r={54} fill="#FACC15" stroke="#FEF08A" strokeWidth={4} />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1={Math.cos((deg * Math.PI) / 180) * 66}
                y1={Math.sin((deg * Math.PI) / 180) * 66}
                x2={Math.cos((deg * Math.PI) / 180) * 86}
                y2={Math.sin((deg * Math.PI) / 180) * 86}
                stroke="#FACC15"
                strokeWidth={6}
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* Giant Solar Battery Meter */}
          <g transform="translate(95, -42)">
            <text x={0} y={-92} textAnchor="middle" fill="#6EE7B7" fontSize={32} fontWeight={900} fontFamily={FONT}>
              PIN NĂNG LƯỢNG MẶT TRỜI: 100%
            </text>
            <rect x={-390} y={-52} width={780} height={116} rx={26} fill="#1E293B" stroke="#34D399" strokeWidth={5} />
            <rect x={390} y={-20} width={22} height={52} rx={8} fill="#34D399" />
            <rect x={-370} y={-34} width={barW} height={80} rx={16} fill="#10B981" />
            <text x={0} y={18} textAnchor="middle" fill="#FFFFFF" fontSize={34} fontWeight={900} fontFamily={FONT}>
              NHỊN ĂN 9 – 10 THÁNG LIỀN!
            </text>
          </g>

          <SafePill cx={0} cy={142} leadingIcon="sun" text="Chỉ cần phơi nắng dưới mặt nước — Không cần ăn thêm mồi!" fontSize={21} height={52} fill="#064E3B" stroke="#FACC15" textColor="#FEF08A" minWidth={780} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="check" text="Nhịn ăn 9–10 tháng nhờ tự tạo đường năng lượng từ ánh sáng mặt trời!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  // Step 4 (Beat 40, MINT_FRESH SPLIT_SCREEN): Animal Body + Plant Photosynthesis!
  return (
    <g id="beetle-visual-slug-teaser-step4">
      <BottomSubtitleContrastBand accent="#059669" />

      {/* Left Card: 100% Real Animal Body */}
      <g transform={`translate(565, 464) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-beetle-b40-slug">
            <rect x={-284} y={-174} width={568} height={214} rx={22} />
          </clipPath>
        </defs>
        <rect x={-322} y={-210} width={644} height={422} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
        <rect x={-284} y={-174} width={568} height={214} rx={22} fill="#06281E" />
        <g clipPath="url(#clip-beetle-b40-slug)">
          <EmeraldSeaSlugHero x={8} y={-64} scale={1.55} frame={frame} variant="bright" disableBlink={true} />
        </g>
        <text x={0} y={96} textAnchor="middle" fill="#047857" fontSize={29} fontWeight={900} fontFamily={FONT}>
          CƠ THỂ ĐỘNG VẬT 100%
        </text>
        <SafePill cx={0} cy={156} leadingIcon="check" text="Có não, mắt và bò dưới đáy đầm lầy" fontSize={19} height={46} fill="#ECFDF5" stroke="#059669" textColor="#065F46" minWidth={450} padEachSide={36} />
      </g>

      {/* Center Plus Badge */}
      <g transform="translate(960, 464)">
        <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
        <text x={0} y={16} textAnchor="middle" fill={INK} fontSize={48} fontWeight={900} fontFamily={FONT}>
          +
        </text>
      </g>

      {/* Right Card: Plant-Like Solar Photosynthesis */}
      <g transform={`translate(1355, 464) scale(${pop.toFixed(3)})`}>
        <rect x={-322} y={-210} width={644} height={422} rx={36} fill="#FFFFFF" stroke="#D97706" strokeWidth={5.5} />
        <rect x={-284} y={-174} width={568} height={214} rx={22} fill="#082F49" />
        {/* Sunbeams Energizing Emerald Chloroplast Leaf */}
        <g transform="translate(0, -66)">
          <circle cx={-120} cy={-38} r={34} fill="#FACC15" stroke="none" />
          <line x1={-80} y1={-28} x2={-12} y2={-6} stroke="#FEF08A" strokeWidth={6} strokeDasharray="10 8" strokeLinecap="round" />
          <path d="M -8,42 C 2,-36 68,-64 136,-46 C 124,24 58,64 -8,42 Z" fill="#10B981" stroke={INK} strokeWidth={4} />
          <line x1={4} y1={32} x2={122} y2={-34} stroke="#064E3B" strokeWidth={4} />
        </g>
        <text x={0} y={96} textAnchor="middle" fill="#92400E" fontSize={29} fontWeight={900} fontFamily={FONT}>
          QUANG HỢP NHƯ CÂY XANH
        </text>
        <SafePill cx={0} cy={156} leadingIcon="sun" text="Tự chuyển hóa ánh nắng thành năng lượng" fontSize={18} height={46} fill="#FEF3C7" stroke="#D97706" textColor="#78350F" minWidth={485} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="spark" text="Tập 8 • Giải mã Sên biển quang hợp trên kênh Hóa Ra Vậy!" fontSize={21} fill="#064E3B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 12. BEETLE_OUTRO_POLL (2 steps: WARM_CREAM -> SKY_BLUE) — Beat 42 & Beat 43
 *     Candidate #1: ẾCH GỖ ĐÓNG BĂNG vs Candidate #2: THẰN LẰN SỪNG TEXAS
 * ========================================================================== */

export const BeetleOutroPollVisual: React.FC<BeetleVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const activePollSide = activeStep === 1 ? (Math.floor(frame / 28) % 2 === 0 ? 0 : 1) : -1;

  return (
    <g id={`beetle-visual-outro-poll-step${activeStep}`}>
      {/* Beat 43 (step 1): Unmistakable vivid SKY_BLUE full-bleed backdrop distinct from Beat 42 WARM_CREAM (0 blur!) */}
      {activeStep === 1 && (
        <g id="beetle-b43-sky-blue-backdrop" data-palette="SKY_BLUE" stroke="none">
          <defs>
            <linearGradient id="beetle-b43-sky-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#beetle-b43-sky-grad)" />
          <circle cx={190} cy={220} r={110} fill="#E0F2FE" opacity={0.42} />
          <circle cx={1740} cy={240} r={130} fill="#E0F2FE" opacity={0.36} />
          <circle cx={960} cy={175} r={85} fill="#FFFFFF" opacity={0.24} />
        </g>
      )}
      <BottomSubtitleContrastBand accent={activeStep === 0 ? "#D97706" : "#0284C7"} />

      {/* Left Candidate #1: Frozen Wood Frog (strictly clipped!) */}
      <g transform={`translate(565, 458) scale(${(pop * (activePollSide === 0 ? 1.03 : 1)).toFixed(3)})`}>
        <defs>
          <clipPath id={`clip-beetle-poll-frog-${activeStep}`}>
            <rect x={-292} y={-174} width={584} height={210} rx={24} />
          </clipPath>
        </defs>
        <rect
          x={-325}
          y={-205}
          width={650}
          height={410}
          rx={36}
          fill="#FFFFFF"
          stroke={activePollSide === 0 ? "#FACC15" : "#0284C7"}
          strokeWidth={activePollSide === 0 ? 7 : 5}
        />
        <rect x={-292} y={-174} width={584} height={210} rx={24} fill="#082F49" />
        <g clipPath={`url(#clip-beetle-poll-frog-${activeStep})`}>
          <CuteWoodFrog x={0} y={-18} scale={1.52} frame={frame} pose="frozen_flat" freezeState="frozen_solid" accessory="none" />
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#0369A1" fontSize={29} fontWeight={900} fontFamily={FONT}>
          ẾCH GỖ ĐÓNG BĂNG
        </text>
        <text x={0} y={130} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
          Đóng băng 65% cơ thể qua mùa đông
        </text>
      </g>

      {/* Center VS Badge */}
      <g transform="translate(960, 458)">
        <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
          VS
        </text>
      </g>

      {/* Right Candidate #2: Texas Horned Lizard (strictly clipped, disableBlink!) */}
      <g transform={`translate(1355, 458) scale(${(pop * (activePollSide === 1 ? 1.03 : 1)).toFixed(3)})`}>
        <defs>
          <clipPath id={`clip-beetle-poll-lizard-${activeStep}`}>
            <rect x={-292} y={-174} width={584} height={210} rx={24} />
          </clipPath>
        </defs>
        <rect
          x={-325}
          y={-205}
          width={650}
          height={410}
          rx={36}
          fill="#FFFFFF"
          stroke={activePollSide === 1 ? "#FACC15" : "#EA580C"}
          strokeWidth={activePollSide === 1 ? 7 : 5}
        />
        <rect x={-292} y={-174} width={584} height={210} rx={24} fill="#431407" />
        <g clipPath={`url(#clip-beetle-poll-lizard-${activeStep})`}>
          <CuteTexasHornedLizard x={8} y={-68} scale={1.55} frame={frame} disableBlink={true} />
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#C2410C" fontSize={29} fontWeight={900} fontFamily={FONT}>
          THẰN LẰN SỪNG TEXAS
        </text>
        <text x={0} y={130} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
          Bắn tia máu từ mắt xa tới 1,5m
        </text>
      </g>

      {/* Bottom Poll Pills */}
      {activeStep === 0 ? (
        <SafePill
          cx={960}
          cy={746}
          leadingIcon="comment"
          text="Bạn muốn kênh Hóa Ra Vậy khám phá loài vật nào cho Tập 9?"
          fontSize={21}
          fill="#0F172A"
          stroke="#FACC15"
          textColor="#FEF08A"
        />
      ) : (
        <g id="beetle-b43-vote-pills">
          <SafePill
            cx={565}
            cy={746}
            leadingIcon="check"
            text="1. Ếch gỗ đóng băng"
            fontSize={21}
            height={54}
            fill={activePollSide === 0 ? "#0284C7" : "#082F49"}
            stroke="#FACC15"
            textColor="#FFFFFF"
            minWidth={350}
            padEachSide={38}
          />
          <SafePill
            cx={1355}
            cy={746}
            leadingIcon="check"
            text="2. Thằn lằn sừng Texas"
            fontSize={21}
            height={54}
            fill={activePollSide === 1 ? "#EA580C" : "#431407"}
            stroke="#FB923C"
            textColor="#FFFFFF"
            minWidth={370}
            padEachSide={38}
          />
        </g>
      )}
    </g>
  );
};
