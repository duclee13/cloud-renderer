import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteWoodFrog } from "../../AnimalSpriteKit";
import {
  BombardierBeetleSilhouetteHero,
  CuteDeepShark,
  CuteGardenToad,
  CuteLeafSheepSlug,
  CuteOrdinarySquid,
  CuteVampireSquid,
} from "../../VampireSquidSpriteKit";

/**
 * EPISODE 18 / VIDEO 7 KÊNH HÓA RA VẬY (V24.0 — CINEMATIC ANIMAL POV):
 * TÔI MANG TÊN MA CÀ RỒNG ĐỊA NGỤC... NHƯNG LẠI LÀ NGƯỜI DỌN VỆ SINH HIỀN LÀNH NHẤT ĐÁY BIỂN!
 *
 * 12 FULL-BLEED SCIENCE VISUALS (covering 100% of all 28 CLEAN_EXPLAINER beats!):
 *   1. VAMP_NAME_MYTH         (2 steps) — Beat 4, 5
 *   2. VAMP_EYE_RECORD        (2 steps) — Beat 7, 8
 *   3. VAMP_OMZ_BREATH        (3 steps) — Beat 11, 12, 13
 *   4. VAMP_MARINE_SNOW       (2 steps) — Beat 16, 17
 *   5. VAMP_PINEAPPLE_DEFENSE (2 steps) — Beat 20, 21
 *   6. VAMP_NEON_MUCUS        (2 steps) — Beat 23, 24
 *   7. VAMP_COUNTER_ILLUM     (2 steps) — Beat 26, 27
 *   8. VAMP_REPRO_CYCLE       (2 steps) — Beat 29, 30
 *   9. VAMP_CLIMATE_THREAT    (2 steps) — Beat 33, 35
 *  10. VAMP_TEAM_7_SHOWCASE   (2 steps) — Beat 37, 39
 *  11. VAMP_BEETLE_TEASER     (5 steps) — Beat 42, 43, 44, 45, 46
 *  12. VAMP_OUTRO_POLL        (2 steps) — Beat 48, 49
 *
 * ZERO-DEFECT RENDER-1 STANDARDS:
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 0 SVG filter URLs, 0 color emojis in <text>
 *   - Every visual includes a dark bottom contrast band (y=818..1080) for white subtitles
 *   - Every enclosed character uses strict <clipPath> with >= 14px top margin
 *   - Every SafePill enforces padEachSide >= 36px & iconGap >= 14px (actual 26px), synced leading icons!
 */

const INK = "#0F172A";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface VampVisualProps {
  progress: number;
  frame: number;
  fps: number;
  step?: number;
  visualStep?: number;
}

function resolveStep(props: VampVisualProps): number {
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
    if ("iíìỉĩịI1l.,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.4;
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
    if ("iíìỉĩịI1l.,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.38;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.84 : 0.74);
    }
    return acc + fontSize * 0.63;
  }, 0);
}

type VampLeadingIcon = "check" | "cross" | "bolt" | "shield" | "comment" | "spark" | "flame";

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
  leadingIcon?: VampLeadingIcon;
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

/** Mandatory dark bottom contrast band (y=818..1080) behind white subtitles on ALL 12 VAMP_* visuals! */
const BottomSubtitleContrastBand: React.FC<{ accent?: string }> = ({ accent = "#38BDF8" }) => (
  <g id="vamp-subtitle-contrast-band" stroke="none">
    <path d="M 0,836 Q 960,814 1920,836 L 1920,1080 L 0,1080 Z" fill="#0F172A" opacity={0.95} />
    <path d="M 0,850 Q 960,830 1920,850 L 1920,1080 L 0,1080 Z" fill="#020617" />
    <path d="M 0,836 Q 960,814 1920,836" fill="none" stroke={accent} strokeWidth={3.5} opacity={0.72} />
  </g>
);

/* ============================================================================
 * 1. VAMP_NAME_MYTH (2 steps: WARM_CREAM -> LAVENDER_NIGHT) — Beat 4 & Beat 5
 * ========================================================================== */

export const VampNameMythVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 4 (WARM_CREAM): 1903 Carl Chun Valdivia Dossier vs Real Rugby-Ball Size (~30 cm!)
    return (
      <g id="vamp-visual-name-myth-step0">
        <BottomSubtitleContrastBand accent="#D97706" />

        {/* Left Card: 1903 Carl Chun Specimen Dossier (strictly clipped, accessory="none"!) */}
        <g transform={`translate(565, 468) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-vamp-b04-specimen">
              <rect x={-282} y={-174} width={564} height={216} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#FFFFFF" stroke="#B45309" strokeWidth={5} />
          <rect x={-282} y={-174} width={564} height={216} rx={22} fill="#1E1B4B" />
          <g clipPath="url(#clip-vamp-b04-specimen)">
            <CuteVampireSquid x={0} y={-62} scale={0.96} frame={frame} pose="velvet_hover" accessory="none" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#92400E" fontSize={27} fontWeight={900} fontFamily={FONT}>
            CARL CHUN • THÁM HIỂM VALDIVIA (1903)
          </text>
          <SafePill cx={0} cy={154} text="Vampyroteuthis infernalis" fontSize={20} height={48} fill="#FEF3C7" stroke="#D97706" textColor="#78350F" minWidth={380} padEachSide={36} />
        </g>

        {/* Center Equals Badge */}
        <g transform="translate(960, 468)">
          <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={44} fontWeight={900} fontFamily={FONT}>
            ≈
          </text>
        </g>

        {/* Right Card: Real Size ~30 cm (Size of a Rugby Ball!) */}
        <g transform={`translate(1355, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
          <text x={0} y={-146} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
            KÍCH THƯỚC THẬT SỰ
          </text>
          {/* Rugby Football Vector + 30 cm Ruler */}
          <g transform="translate(0, -18)" stroke={INK} strokeWidth={4}>
            <ellipse cx={0} cy={0} rx={128} ry={70} fill="#B45309" stroke="#FDE68A" strokeWidth={4.5} />
            <path d="M -86,-48 Q -64,0 -86,48 M 86,-48 Q 64,0 86,48" fill="none" stroke="#FEF3C7" strokeWidth={6} />
            <line x1={-44} y1={0} x2={44} y2={0} stroke="#FFFFFF" strokeWidth={5} />
            {[-28, -10, 10, 28].map((lx) => (
              <line key={lx} x1={lx} y1={-14} x2={lx} y2={14} stroke="#FFFFFF" strokeWidth={4.5} />
            ))}
          </g>
          {/* Crisp 30 cm Dimension Bar */}
          <g transform="translate(0, 82)" stroke="#38BDF8" strokeWidth={4}>
            <line x1={-128} y1={0} x2={128} y2={0} />
            <line x1={-128} y1={-12} x2={-128} y2={12} />
            <line x1={128} y1={-12} x2={128} y2={12} />
          </g>
          <SafePill cx={0} cy={150} leadingIcon="check" text="Chỉ dài ~30 cm • Quả bóng bầu dục!" fontSize={19} height={48} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={430} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} text="Tên nghe như quái vật địa ngục — nhưng thực tế bé xíu & hiền khô!" fontSize={21} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 5, LAVENDER_NIGHT): 3-Branch Phylogenetic Tree (64px clear gap between top & bottom!)
  return (
    <g id="vamp-visual-name-myth-step1">
      <BottomSubtitleContrastBand accent="#38BDF8" />

      {/* Top Left Card: Not a Squid (y in [224, 452]) */}
      <g id="vamp-b05-top-left" transform={`translate(495, 338) scale(${pop.toFixed(3)})`}>
        <rect x={-265} y={-114} width={530} height={228} rx={30} fill="#1E293B" stroke="#EF4444" strokeWidth={5} />
        <text x={0} y={-44} textAnchor="middle" fill="#FECACA" fontSize={30} fontWeight={900} fontFamily={FONT}>
          MỰC THƯỜNG (SQUID)
        </text>
        <text x={0} y={2} textAnchor="middle" fill="#94A3B8" fontSize={21} fontWeight={700} fontFamily={FONT}>
          10 xúc tu • Có túi mực đen
        </text>
        <SafePill cx={0} cy={62} leadingIcon="cross" text="Không phải Mực" fontSize={20} height={46} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={270} padEachSide={36} />
      </g>

      {/* Top Right Card: Not an Octopus (y in [224, 452]) */}
      <g id="vamp-b05-top-right" transform={`translate(1425, 338) scale(${pop.toFixed(3)})`}>
        <rect x={-265} y={-114} width={530} height={228} rx={30} fill="#1E293B" stroke="#EF4444" strokeWidth={5} />
        <text x={0} y={-44} textAnchor="middle" fill="#FECACA" fontSize={30} fontWeight={900} fontFamily={FONT}>
          BẠCH TUỘC (OCTOPUS)
        </text>
        <text x={0} y={2} textAnchor="middle" fill="#94A3B8" fontSize={21} fontWeight={700} fontFamily={FONT}>
          8 tay săn mồi sống • Không sợi râu
        </text>
        <SafePill cx={0} cy={62} leadingIcon="cross" text="Không phải Bạch tuộc" fontSize={20} height={46} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={300} padEachSide={36} />
      </g>

      {/* Clean Converging Dashed Arrows Across 64px Vertical Gap */}
      <g>
        <path d="M 760,388 Q 842,442 856,502" fill="none" stroke="#94A3B8" strokeWidth={6} strokeDasharray="12 8" strokeLinecap="round" />
        <polygon points="862,514 842,496 866,490" fill="#94A3B8" stroke="none" />
        <path d="M 1160,388 Q 1078,442 1064,502" fill="none" stroke="#94A3B8" strokeWidth={6} strokeDasharray="12 8" strokeLinecap="round" />
        <polygon points="1058,514 1054,490 1078,496" fill="#94A3B8" stroke="none" />
      </g>

      {/* Bottom Center Unique Order Card (y in [516, 688]) */}
      <g id="vamp-b05-center-order" transform={`translate(960, 602) scale(${pop.toFixed(3)})`}>
        <rect x={-390} y={-86} width={780} height={172} rx={32} fill="#064E3B" stroke="#34D399" strokeWidth={5.5} />
        <text x={0} y={-28} textAnchor="middle" fill="#FEF08A" fontSize={30} fontWeight={900} fontFamily={FONT}>
          BỘ RIÊNG: VAMPYROMORPHIDA
        </text>
        <text x={0} y={18} textAnchor="middle" fill="#ECFDF5" fontSize={24} fontWeight={800} fontFamily={FONT}>
          Hóa thạch sống tách nhánh riêng suốt 165 triệu năm!
        </text>
        <text x={0} y={54} textAnchor="middle" fill="#A7F3D0" fontSize={20} fontWeight={700} fontFamily={FONT}>
          Đại diện duy nhất còn sót lại của cả một bộ cổ đại
        </text>
      </g>

      <SafePill cx={960} cy={754} leadingIcon="check" text="Không phải mực, chẳng phải bạch tuộc — Nhánh riêng 165 triệu năm!" fontSize={21} fill="#0F172A" stroke="#34D399" textColor="#A7F3D0" />
    </g>
  );
};

/* ============================================================================
 * 2. VAMP_EYE_RECORD (2 steps: SKY_BLUE -> LAVENDER_NIGHT) — Beat 7 & Beat 8
 * ========================================================================== */

export const VampEyeRecordVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 7 (SKY_BLUE, SPLIT_SCREEN): Eye-to-Body Ratio Record (30 cm : 2.5 cm == Human : Basketball!)
    return (
      <g id="vamp-visual-eye-record-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {/* Left Card: Vampire Squid 30 cm / Eye 2.5 cm (strictly clipped, accessory="none"!) */}
        <g transform={`translate(555, 468) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-vamp-b07-squid">
              <rect x={-288} y={-186} width={576} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-325} y={-214} width={650} height={428} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5.5} />
          <rect x={-288} y={-186} width={576} height={232} rx={22} fill="#0F172A" />
          <g clipPath="url(#clip-vamp-b07-squid)">
            <CuteVampireSquid x={0} y={-64} scale={0.96} frame={frame} pose="closeup_eyes" accessory="none" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#0369A1" fontSize={28} fontWeight={900} fontFamily={FONT}>
            THÂN 30 CM • MẮT 2,5 CM
          </text>
          <SafePill cx={0} cy={156} leadingIcon="check" text="Tỷ lệ mắt lớn nhất động vật" fontSize={19} height={48} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={420} padEachSide={36} />
        </g>

        {/* Center Ratio Equals Badge */}
        <g transform="translate(960, 468)">
          <circle cx={0} cy={0} r={54} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={42} fontWeight={900} fontFamily={FONT}>
            ≈
          </text>
        </g>

        {/* Right Card: Equivalent to a Human with Basketball-Sized Eyes! */}
        <g transform={`translate(1365, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-214} width={650} height={428} rx={36} fill="#0F172A" stroke="#F97316" strokeWidth={5.5} />
          <rect x={-288} y={-186} width={576} height={232} rx={22} fill="#1E293B" />
          {/* Clean Flat Vector Basketball vs Human Head Scale */}
          <g transform="translate(0, -70)">
            {/* Stylized Human Head Silhouette */}
            <circle cx={-105} cy={-8} r={52} fill="#475569" stroke="#94A3B8" strokeWidth={4} />
            <path d="M -165,86 C -160,44 -50,44 -45,86 Z" fill="#475569" stroke="#94A3B8" strokeWidth={4} />
            {/* Giant Basketball Vector */}
            <g transform="translate(78, -2)">
              <circle cx={0} cy={0} r={74} fill="#EA580C" stroke="#FEF08A" strokeWidth={4.5} />
              <line x1={-74} y1={0} x2={74} y2={0} stroke={INK} strokeWidth={4} />
              <line x1={0} y1={-74} x2={0} y2={74} stroke={INK} strokeWidth={4} />
              <path d="M -46,-56 Q -10,0 -46,56 M 46,-56 Q 10,0 46,56" fill="none" stroke={INK} strokeWidth={4} />
            </g>
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#FED7AA" fontSize={28} fontWeight={900} fontFamily={FONT}>
            QUY ĐỔI SANG CON NGƯỜI
          </text>
          <SafePill cx={0} cy={156} leadingIcon="check" text="Mắt to bằng quả bóng rổ!" fontSize={19} height={48} fill="#7C2D12" stroke="#FB923C" textColor="#FEF08A" minWidth={410} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Kỷ lục sinh học: Tỷ lệ mắt trên cơ thể lớn nhất toàn giới động vật!" fontSize={21} fill="#082F49" stroke="#38BDF8" textColor="#E0F2FE" />
      </g>
    );
  }

  // Step 1 (Beat 8, LAVENDER_NIGHT): Optical Light Angle Shift (Sapphire Cyan vs Deep Crimson!)
  return (
    <g id="vamp-visual-eye-record-step1">
      <BottomSubtitleContrastBand accent="#38BDF8" />

      {/* Left Lens: Deep Dim Ocean Light -> Luminous Sapphire Cyan */}
      <g transform={`translate(565, 464) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-vamp-b08-cyan">
            <circle cx={0} cy={-44} r={146} />
          </clipPath>
        </defs>
        <rect x={-320} y={-214} width={640} height={430} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
        <circle cx={0} cy={-44} r={150} fill="#071526" stroke="#38BDF8" strokeWidth={5} />
        <g clipPath="url(#clip-vamp-b08-cyan)">
          <CuteVampireSquid x={0} y={-34} scale={1.12} frame={frame} pose="closeup_eyes" eyeColorMode="cyan" accessory="none" disableBlink={true} />
        </g>
        <SafePill cx={0} cy={156} leadingIcon="spark" text="Ánh sáng yếu: XANH NGỌC BÍCH" fontSize={19} height={50} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={450} padEachSide={36} />
      </g>

      {/* Center Prism Icon */}
      <g transform="translate(960, 464)">
        <circle cx={0} cy={0} r={54} fill="#1E1B4B" stroke="#FACC15" strokeWidth={5} />
        <polygon points="0,-28 28,20 -28,20" fill="#FACC15" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      </g>

      {/* Right Lens: Direct Dive Spotlight -> Deep Crimson Glow */}
      <g transform={`translate(1355, 464) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-vamp-b08-red">
            <circle cx={0} cy={-44} r={146} />
          </clipPath>
        </defs>
        <rect x={-320} y={-214} width={640} height={430} rx={36} fill="#0F172A" stroke="#EF4444" strokeWidth={5.5} />
        <circle cx={0} cy={-44} r={150} fill="#2A080C" stroke="#EF4444" strokeWidth={5} />
        <g clipPath="url(#clip-vamp-b08-red)">
          <CuteVampireSquid x={0} y={-34} scale={1.12} frame={frame} pose="closeup_eyes" eyeColorMode="crimson" accessory="none" disableBlink={true} />
        </g>
        <SafePill cx={0} cy={156} leadingIcon="spark" text="Đèn chiếu thẳng: ĐỎ THẪM RỰC" fontSize={19} height={50} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={450} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} text="Đường kính mắt 2,5 cm • Bắt sáng cực đỉnh & đổi sắc theo góc đèn!" fontSize={21} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 3. VAMP_OMZ_BREATH (3 steps: MINT_FRESH -> LAVENDER_NIGHT -> WARM_CREAM) — Beat 11, 12, 13
 * ========================================================================== */

export const VampOmzBreathVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const grow = interpolate(frame, [0, 24], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    // Beat 11 (MINT_FRESH): Depth Meter 600–900m + Oxygen Drop Bar Chart (100% -> 3–5%)
    const hSurface = Math.round(205 * grow);
    const hOmz = Math.round(28 * grow);
    return (
      <g id="vamp-visual-omz-breath-step0">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {/* Left: Ocean Depth Cross-Section Meter */}
        <g transform={`translate(510, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-260} y={-212} width={520} height={424} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <text x={0} y={-154} textAnchor="middle" fill="#BAE6FD" fontSize={25} fontWeight={900} fontFamily={FONT}>
            THƯỚC ĐO ĐỘ SÂU ĐẠI DƯƠNG
          </text>
          {/* Depth Column Bands */}
          <rect x={-165} y={-118} width={330} height={74} rx={12} fill="#0284C7" />
          <text x={0} y={-74} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={900} fontFamily={FONT}>
            0 – 200 m • Tầng sáng
          </text>
          <rect x={-165} y={-34} width={330} height={76} rx={12} fill="#1E3A8A" />
          <text x={0} y={10} textAnchor="middle" fill="#BAE6FD" fontSize={22} fontWeight={900} fontFamily={FONT}>
            200 – 600 m • Chạng vạng
          </text>
          <rect x={-165} y={52} width={330} height={112} rx={14} fill="#7F1D1D" stroke="#EF4444" strokeWidth={4.5} />
          <text x={0} y={102} textAnchor="middle" fill="#FEF08A" fontSize={26} fontWeight={900} fontFamily={FONT}>
            600 – 900 m (OMZ)
          </text>
          <text x={0} y={138} textAnchor="middle" fill="#FECACA" fontSize={20} fontWeight={800} fontFamily={FONT}>
            Vùng tối thiểu Oxy: 3–5%
          </text>
        </g>

        {/* Right: Oxygen Saturation Bar Chart (generous >= 48px clearance below title!) */}
        <g transform={`translate(1265, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-415} y={-212} width={830} height={424} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text x={0} y={-158} textAnchor="middle" fill="#0F172A" fontSize={26} fontWeight={900} fontFamily={FONT}>
            LƯỢNG OXY HÒA TAN TRONG NƯỚC BIỂN
          </text>
          <line x1={-340} y1={134} x2={340} y2={134} stroke={INK} strokeWidth={4.5} />

          {/* Bar 1: Surface 100% */}
          <g transform="translate(-175, 134)">
            <rect x={-82} y={-hSurface} width={164} height={hSurface} rx={12} fill="#38BDF8" stroke={INK} strokeWidth={4} />
            <text x={0} y={-hSurface - 16} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
              ~100%
            </text>
            <text x={0} y={40} textAnchor="middle" fill={INK} fontSize={23} fontWeight={900} fontFamily={FONT}>
              TẦNG MẶT
            </text>
          </g>

          {/* Bar 2: OMZ 3–5% */}
          <g transform="translate(175, 134)">
            <rect x={-82} y={-hOmz} width={164} height={hOmz} rx={8} fill="#EF4444" stroke={INK} strokeWidth={4} />
            <text x={0} y={-hOmz - 18} textAnchor="middle" fill="#DC2626" fontSize={34} fontWeight={900} fontFamily={FONT}>
              3 – 5%!
            </text>
            <text x={0} y={40} textAnchor="middle" fill="#B91C1C" fontSize={23} fontWeight={900} fontFamily={FONT}>
              VÙNG CHẾT OMZ
            </text>
          </g>
        </g>

        <SafePill cx={960} cy={752} text="Ở độ sâu 600–900m, oxy tụt xuống 3–5% khiến hầu hết cá lớn chết ngạt!" fontSize={21} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FEF08A" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 12 (LAVENDER_NIGHT): Blue Blood Hemocyanin Binding Tightly to O2 Molecules + Giant Gills!
    const orbit = frame * 0.06;
    return (
      <g id="vamp-visual-omz-breath-step1">
        <BottomSubtitleContrastBand accent="#38BDF8" />

        {/* Left: Glowing Blue Hemocyanin Molecule Catching O2 */}
        <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-210} width={650} height={420} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
          <text x={0} y={-150} textAnchor="middle" fill="#BAE6FD" fontSize={27} fontWeight={900} fontFamily={FONT}>
            PHÂN TỬ MÁU XANH HEMOCYANIN
          </text>
          <g transform="translate(0, -10)">
            <circle cx={0} cy={0} r={108} fill="#0284C7" opacity={0.18} stroke="none" />
            <circle cx={0} cy={0} r={68} fill="#0EA5E9" stroke="#E0F2FE" strokeWidth={4.5} />
            <text x={0} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={32} fontWeight={900} fontFamily={FONT}>
              Cu²⁺
            </text>
            {/* 6 Tiny Oxygen Molecules Locked Tightly Around Copper Core */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const ang = orbit + (i * Math.PI) / 3;
              const ox = Math.cos(ang) * 94;
              const oy = Math.sin(ang) * 94;
              return (
                <g key={i} transform={`translate(${ox.toFixed(1)}, ${oy.toFixed(1)})`}>
                  <line x1={0} y1={0} x2={(-ox * 0.35).toFixed(1)} y2={(-oy * 0.35).toFixed(1)} stroke="#FACC15" strokeWidth={3.5} />
                  <circle cx={0} cy={0} r={19} fill="#FACC15" stroke={INK} strokeWidth={3} />
                  <text x={0} y={6} textAnchor="middle" fill={INK} fontSize={17} fontWeight={900} fontFamily={FONT}>
                    O₂
                  </text>
                </g>
              );
            })}
          </g>
          <SafePill cx={0} cy={148} leadingIcon="check" text="Hút chặt từng phân tử oxy hiếm hoi" fontSize={19} height={48} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={450} padEachSide={36} />
        </g>

        {/* Right: Oversized Gill Surface Area Card */}
        <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-210} width={650} height={420} rx={36} fill="#082F49" stroke="#34D399" strokeWidth={5.5} />
          <text x={0} y={-150} textAnchor="middle" fill="#A7F3D0" fontSize={27} fontWeight={900} fontFamily={FONT}>
            BỘ MANG DIỆN TÍCH SIÊU RỘNG
          </text>
          {/* Stylized Feathered Gill Filaments */}
          <g transform="translate(0, -14)" stroke="#34D399" strokeWidth={7} strokeLinecap="round">
            <line x1={0} y1={-95} x2={0} y2={88} stroke="#6EE7B7" strokeWidth={11} />
            {[-72, -44, -16, 12, 40, 68].map((gy, idx) => (
              <g key={idx}>
                <path d={`M 0,${gy} Q -68,${gy - 16} -132,${gy + 4}`} fill="none" />
                <path d={`M 0,${gy} Q 68,${gy - 16} 132,${gy + 4}`} fill="none" />
              </g>
            ))}
          </g>
          <SafePill cx={0} cy={148} leadingIcon="check" text="Hiệu suất hấp thụ oxy cực đỉnh" fontSize={19} height={48} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={430} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="check" text="Máu xanh Hemocyanin + Mang siêu rộng ➔ Sống khỏe ở vùng 3% oxy!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" />
      </g>
    );
  }

  // Step 2 (Beat 13, WARM_CREAM): Ultra-Low Metabolism Eco-Saver Gauge!
  const needleWobble = Math.sin(frame * 0.1) * 3;
  return (
    <g id="vamp-visual-omz-breath-step2">
      <BottomSubtitleContrastBand accent="#059669" />

      {/* Left: Semicircular Metabolic Rate Gauge Pinned In Emerald Low-Zone */}
      <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
        <text x={0} y={-148} textAnchor="middle" fill="#065F46" fontSize={27} fontWeight={900} fontFamily={FONT}>
          TỐC ĐỘ TRAO ĐỔI CHẤT HỌ CHÂN ĐẦU
        </text>
        <g transform="translate(0, 34)">
          <path d="M -165,0 A 165,165 0 0,1 -82,-143" fill="none" stroke="#10B981" strokeWidth={30} />
          <path d="M -82,-143 A 165,165 0 0,1 82,-143" fill="none" stroke="#FACC15" strokeWidth={30} />
          <path d="M 82,-143 A 165,165 0 0,1 165,0" fill="none" stroke="#EF4444" strokeWidth={30} />
          {/* Needle resting deep in emerald ultra-low left zone! */}
          <g transform={`rotate(${(-74 + needleWobble).toFixed(1)})`}>
            <polygon points="-8,10 8,10 0,-138" fill="#059669" stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={0} r={18} fill="#10B981" stroke={INK} strokeWidth={4} />
          </g>
        </g>
        <SafePill cx={0} cy={146} leadingIcon="check" text="Chậm kỷ lục — Tiết kiệm oxy tối đa" fontSize={19} height={48} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={450} padEachSide={36} />
      </g>

      {/* Right: Eco Battery Reserve Card */}
      <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#0F172A" stroke="#34D399" strokeWidth={5.5} />
        <text x={0} y={-148} textAnchor="middle" fill="#A7F3D0" fontSize={27} fontWeight={900} fontFamily={FONT}>
          CHẾ ĐỘ SIÊU TIẾT KIỆM PIN
        </text>
        {/* Crisp Vector Eco Battery */}
        <g transform="translate(0, -14)">
          <rect x={-136} y={-56} width={254} height={112} rx={20} fill="#1E293B" stroke="#34D399" strokeWidth={5} />
          <rect x={118} y={-24} width={22} height={48} rx={8} fill="#34D399" stroke="none" />
          {[0, 1, 2, 3].map((bi) => (
            <rect key={bi} x={-118 + bi * 56} y={-38} width={44} height={76} rx={9} fill="#10B981" stroke="none" />
          ))}
        </g>
        <SafePill cx={0} cy={146} leadingIcon="check" text="Tiêu thụ năng lượng tối thiểu" fontSize={20} height={48} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={410} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="check" text="Trao đổi chất chậm nhất họ chân đầu — chỉ cần xíu oxy là đủ trôi cả ngày!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 4. VAMP_MARINE_SNOW (2 steps: SKY_BLUE -> MINT_FRESH) — Beat 16 & Beat 17
 * ========================================================================== */

export const VampMarineSnowVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 16 (SKY_BLUE): 2.4m Twin Filaments (8× Body Length!) Catching Falling Marine Snow
    const sway = Math.sin(frame * 0.09) * 14;
    return (
      <g id="vamp-visual-marine-snow-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        <g transform={`translate(960, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-710} y={-212} width={1420} height={424} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <text x={0} y={-152} textAnchor="middle" fill="#BAE6FD" fontSize={28} fontWeight={900} fontFamily={FONT}>
            TỶ LỆ CƠ THỂ 30 CM VS HAI SỢI RÂU DÀI 2,4 MÉT (GẤP 8 LẦN!)
          </text>

          {/* Falling Marine Snow Particles across the dark ocean box */}
          <g fill="#FFFBEB" stroke="none" opacity={0.7}>
            {[-440, -280, -120, 40, 200, 360, 520, 620].map((sx, idx) => {
              const sy = -105 + ((frame * 1.4 + idx * 42) % 240);
              return <circle key={idx} cx={sx} cy={sy} r={4.5 + (idx % 2) * 2} />;
            })}
          </g>

          {/* Left: Vampire Squid (accessory="none" anatomical scale diagram!) */}
          <CuteVampireSquid x={-520} y={10} scale={1.12} frame={frame} pose="velvet_hover" accessory="none" />

          {/* Twin Sweeping 2.4m Ivory Sensory Filaments Stretching Across Full Width! */}
          <path
            d={`M -440,8 C -220,${(-48 + sway).toFixed(1)} 140,${(52 - sway).toFixed(1)} 635,${(-18 + sway).toFixed(1)}`}
            fill="none"
            stroke="#FDE68A"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d={`M -445,34 C -200,${(76 - sway).toFixed(1)} 160,${(-16 + sway).toFixed(1)} 625,${(54 - sway).toFixed(1)}`}
            fill="none"
            stroke="#FEF3C7"
            strokeWidth={5.5}
            strokeLinecap="round"
          />

          {/* Measurement Brackets */}
          <g stroke="#38BDF8" strokeWidth={3.5}>
            <line x1={-605} y1={134} x2={-435} y2={134} />
            <line x1={-605} y1={122} x2={-605} y2={146} />
            <line x1={-435} y1={122} x2={-435} y2={146} />
          </g>
          <text x={-520} y={172} textAnchor="middle" fill="#BAE6FD" fontSize={22} fontWeight={900} fontFamily={FONT}>
            THÂN 30 CM
          </text>

          <g stroke="#FACC15" strokeWidth={4}>
            <line x1={-420} y1={134} x2={635} y2={134} />
            <line x1={-420} y1={122} x2={-420} y2={146} />
            <line x1={635} y1={122} x2={635} y2={146} />
          </g>
          <text x={110} y={172} textAnchor="middle" fill="#FEF08A" fontSize={24} fontWeight={900} fontFamily={FONT}>
            HAI SỢI RÂU DÀI 2,4 MÉT (GẤP 8 LẦN CƠ THỂ!)
          </text>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Giăng dây câu dài 2,4m hứng trọn mưa tuyết biển rơi từ tầng mặt!" fontSize={21} fill="#082F49" stroke="#38BDF8" textColor="#E0F2FE" />
      </g>
    );
  }

  // Step 1 (Beat 17, MINT_FRESH): 3-Step Marine Snow Feeding Pipeline (0 emojis!)
  const steps = [
    { x: 405, num: "1", title: "HỨNG TUYẾT BIỂN", sub: "Xác phù du & tảo hữu cơ", col: "#0284C7", kind: "snow" },
    { x: 960, num: "2", title: "VO VIÊN CHẤT NHẦY", sub: "Gom hạt trắng trên sợi râu", col: "#059669", kind: "roll" },
    { x: 1515, num: "3", title: "BỮA ĂN SẠCH", sub: "Không giết mồi sống", col: "#10B981", kind: "clean" },
  ];
  return (
    <g id="vamp-visual-marine-snow-step1">
      <BottomSubtitleContrastBand accent="#10B981" />

      {/* Crisp Green Connecting Arrows */}
      {[682, 1237].map((ax) => (
        <g key={ax} transform={`translate(${ax}, 470)`}>
          <line x1={-36} y1={0} x2={14} y2={0} stroke="#059669" strokeWidth={10} strokeLinecap="round" />
          <polygon points="38,0 8,-20 8,20" fill="#059669" stroke="none" />
        </g>
      ))}

      {steps.map((s, idx) => (
        <g key={idx} transform={`translate(${s.x}, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-225} y={-205} width={450} height={410} rx={36} fill="#FFFFFF" stroke={s.col} strokeWidth={5} />
          <circle cx={0} cy={-56} r={92} fill="#0F172A" stroke={s.col} strokeWidth={4.5} />
          <g transform="translate(0, -56)">
            {s.kind === "snow" && (
              <g fill="#FFFBEB" stroke="#38BDF8" strokeWidth={2}>
                <circle cx={-34} cy={-26} r={10} />
                <circle cx={26} cy={-32} r={8} />
                <circle cx={-8} cy={8} r={12} />
                <circle cx={38} cy={18} r={9} />
                <circle cx={-38} cy={30} r={8} />
              </g>
            )}
            {s.kind === "roll" && (
              <g>
                <circle cx={0} cy={0} r={42} fill="#FEF3C7" stroke="#F59E0B" strokeWidth={4.5} />
                <circle cx={-12} cy={-10} r={8} fill="#FFFFFF" stroke="none" />
                <circle cx={14} cy={12} r={7} fill="#FDE68A" stroke="none" />
                <circle cx={-6} cy={18} r={6} fill="#FDE68A" stroke="none" />
              </g>
            )}
            {s.kind === "clean" && (
              <path d="M -34,2 L -8,28 L 38,-24" fill="none" stroke="#4ADE80" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
          <text x={0} y={96} textAnchor="middle" fill={s.col} fontSize={26} fontWeight={900} fontFamily={FONT}>
            {s.num}. {s.title}
          </text>
          <text x={0} y={142} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
            {s.sub}
          </text>
        </g>
      ))}

      <SafePill cx={960} cy={752} leadingIcon="check" text="Không săn mồi sống • Người dọn vệ sinh độc nhất của họ chân đầu!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 5. VAMP_PINEAPPLE_DEFENSE (2 steps: LAVENDER_NIGHT -> WARM_CREAM) — Beat 20 & Beat 21
 * ========================================================================== */

export const VampPineappleDefenseVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 20 (LAVENDER_NIGHT): Cloak Inversion Transformation (Normal -> Pineapple Posture!)
    return (
      <g id="vamp-visual-pineapple-step0">
        <BottomSubtitleContrastBand accent="#FACC15" />

        {/* Left: Normal Velvet Posture (strictly clipped, accessory="none") */}
        <g transform={`translate(545, 468) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-vamp-b20-normal">
              <rect x={-288} y={-186} width={576} height={240} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-214} width={640} height={428} rx={36} fill="#0F172A" stroke="#60A5FA" strokeWidth={5} />
          <rect x={-288} y={-186} width={576} height={240} rx={22} fill="#1E1B4B" />
          <g clipPath="url(#clip-vamp-b20-normal)">
            <CuteVampireSquid x={0} y={-60} scale={1.06} frame={frame} pose="velvet_hover" accessory="none" />
          </g>
          <SafePill cx={0} cy={136} leadingIcon="spark" text="Trạng thái lơ lửng bình thường" fontSize={19} height={50} fill="#1E293B" stroke="#60A5FA" textColor="#BAE6FD" minWidth={430} padEachSide={36} />
        </g>

        {/* Center Golden Transformation Arrow */}
        <g transform="translate(960, 468)">
          <line x1={-66} y1={0} x2={34} y2={0} stroke="#FACC15" strokeWidth={12} strokeLinecap="round" />
          <polygon points="68,0 26,-26 26,26" fill="#FACC15" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>

        {/* Right: Defensive Pineapple Cloak Posture (strictly clipped, accessory="none") */}
        <g transform={`translate(1375, 468) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-vamp-b20-pine">
              <rect x={-288} y={-186} width={576} height={240} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-214} width={640} height={428} rx={36} fill="#0F172A" stroke="#FACC15" strokeWidth={5.5} />
          <rect x={-288} y={-186} width={576} height={240} rx={22} fill="#2A0A18" />
          <g clipPath="url(#clip-vamp-b20-pine)">
            <CuteVampireSquid x={0} y={-56} scale={0.96} frame={frame} pose="pineapple_cloak" accessory="none" />
          </g>
          <SafePill cx={0} cy={136} leadingIcon="shield" text="Lộn ngược áo choàng: Quả dứa gai!" fontSize={19} height={50} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" minWidth={450} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="shield" text="Biến hình chớp nhoáng che kín đầu & bật sáng rực rỡ các đầu xúc tu!" fontSize={21} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 21, WARM_CREAM): Zoomed Soft Rubber-Like Fleshy Cirrus Spine — 100% Harmless Bluff!
  const bend = Math.sin(frame * 0.16) * 26;
  return (
    <g id="vamp-visual-pineapple-step1">
      <BottomSubtitleContrastBand accent="#D97706" />

      {/* Left: Zoomed Bending Fleshy Cirrus Inside Magnifying Lens */}
      <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#0F172A" stroke="#F59E0B" strokeWidth={5} />
        <text x={0} y={-148} textAnchor="middle" fill="#FEF08A" fontSize={27} fontWeight={900} fontFamily={FONT}>
          CẬN CẢNH GAI THỊT (CIRRI)
        </text>
        <circle cx={0} cy={-8} r={116} fill="#450A0A" stroke="#FDE68A" strokeWidth={5} />
        {/* Soft Fleshy Cream Spine Bending Playfully Like Rubber! */}
        <path
          d={`M -26,92 Q ${(-6 + bend * 0.5).toFixed(1)},12 ${bend.toFixed(1)},-84 Q ${(16 + bend * 0.5).toFixed(1)},12 26,92 Z`}
          fill="#FDE68A"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* Flexible Motion Arcs */}
        <path d="M -72,-54 Q -86,-20 -70,12 M 72,-54 Q 86,-20 70,12" fill="none" stroke="#38BDF8" strokeWidth={4} strokeDasharray="8 8" strokeLinecap="round" />
        <SafePill cx={0} cy={148} leadingIcon="check" text="Uốn dẻo đàn hồi như cao su mềm" fontSize={19} height={48} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" minWidth={430} padEachSide={36} />
      </g>

      {/* Right: Harmless Bluff Fact Card */}
      <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
        <SafePill cx={0} cy={-136} text="CÚ LỪA THỊ GIÁC ĐÁY BIỂN" fontSize={20} height={46} fill="#FEF3C7" stroke="#D97706" textColor="#92400E" minWidth={380} padEachSide={36} />
        <text x={0} y={-22} textAnchor="middle" fill="#059669" fontSize={68} fontWeight={900} fontFamily={FONT}>
          VÔ HẠI 100%
        </text>
        <text x={0} y={44} textAnchor="middle" fill={INK} fontSize={25} fontWeight={800} fontFamily={FONT}>
          Không hề cứng nhọn hay có nọc độc!
        </text>
        <SafePill cx={0} cy={138} leadingIcon="check" text="Gai thịt mềm • Chỉ dùng dọa địch" fontSize={20} height={50} fill="#064E3B" stroke="#10B981" textColor="#ECFDF5" minWidth={430} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="check" text="Hầm hố chỉ để hù dọa — thực chất đám gai mềm oặt hoàn toàn vô hại!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" />
    </g>
  );
};

/* ============================================================================
 * 6. VAMP_NEON_MUCUS (2 steps: LAVENDER_NIGHT SPLIT_SCREEN -> SKY_BLUE) — Beat 23 & Beat 24
 * ========================================================================== */

export const VampNeonMucusVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 23 (LAVENDER_NIGHT, SPLIT_SCREEN): Clipped Comparison with Synced Leading Icons ("cross" vs "check")!
    return (
      <g id="vamp-visual-neon-mucus-step0">
        <BottomSubtitleContrastBand accent="#22D3EE" />

        {/* Left Card: Ordinary Squid Black Ink (clipped, accessory="none", leadingIcon="cross") */}
        <g transform={`translate(555, 468) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-vamp-b23-ordinary">
              <rect x={-288} y={-186} width={576} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-325} y={-214} width={650} height={428} rx={36} fill="#1E293B" stroke="#EF4444" strokeWidth={5} />
          <rect x={-288} y={-186} width={576} height={232} rx={22} fill="#020617" />
          <g clipPath="url(#clip-vamp-b23-ordinary)">
            <CuteOrdinarySquid x={-45} y={-68} scale={1.08} frame={frame} showBlackInk={true} />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#FCA5A5" fontSize={28} fontWeight={900} fontFamily={FONT}>
            MỰC THƯỜNG (MỰC ĐEN)
          </text>
          <SafePill cx={0} cy={156} leadingIcon="cross" text="Mực đen vô dụng trong bóng tối" fontSize={19} height={48} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={430} padEachSide={36} />
        </g>

        {/* Center VS Badge */}
        <g transform="translate(960, 468)">
          <circle cx={0} cy={0} r={54} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>

        {/* Right Card: Vampire Squid Neon Mucus Cloud (clipped, accessory="none", leadingIcon="check") */}
        <g transform={`translate(1365, 468) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-vamp-b23-neon">
              <rect x={-288} y={-186} width={576} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-325} y={-214} width={650} height={428} rx={36} fill="#0F172A" stroke="#22D3EE" strokeWidth={5.5} />
          <rect x={-288} y={-186} width={576} height={232} rx={22} fill="#041526" />
          <g clipPath="url(#clip-vamp-b23-neon)">
            <CuteVampireSquid x={-55} y={-64} scale={0.96} frame={frame} pose="mucus_flash" accessory="none" />
          </g>
          <text x={0} y={96} textAnchor="middle" fill="#67E8F9" fontSize={28} fontWeight={900} fontFamily={FONT}>
            MỰC MA CÀ RỒNG (NEON)
          </text>
          <SafePill cx={0} cy={156} leadingIcon="check" text="Mây neon sáng gần 10 phút!" fontSize={19} height={48} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={420} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="spark" text="Đáy biển tối đen cần ánh sáng lóa mắt — không cần mực đen!" fontSize={21} fill="#082F49" stroke="#22D3EE" textColor="#CFFAFE" />
      </g>
    );
  }

  // Step 1 (Beat 24, SKY_BLUE): Tactical Dazzle & Escape Diagram!
  return (
    <g id="vamp-visual-neon-mucus-step1">
      <BottomSubtitleContrastBand accent="#0284C7" />

      <g transform={`translate(960, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-710} y={-212} width={1420} height={424} rx={38} fill="#0F172A" stroke="#22D3EE" strokeWidth={5} />
        <text x={0} y={-152} textAnchor="middle" fill="#A5F3FC" fontSize={28} fontWeight={900} fontFamily={FONT}>
          CHIẾN THUẬT GÂY CHOÁNG &amp; TẨU THOÁT BẰNG PHÁO HOA NEON
        </text>

        {/* Left: Dazzled Deep Shark Covered in Glowing Cyan Specks */}
        <g transform="translate(-355, 22)">
          <circle cx={0} cy={0} r={138} fill="#06B6D4" opacity={0.18} stroke="none" />
          <CuteDeepShark x={-10} y={0} scale={1.12} frame={frame} dazzled={true} />
          {[
            [45, -48],
            [82, -16],
            [68, 28],
            [24, 42],
            [98, 12],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={7.5} fill="#A5F3FC" stroke="#06B6D4" strokeWidth={2} />
          ))}
          <SafePill cx={0} cy={138} text="Kẻ thù bị lóa mắt & choáng váng!" fontSize={19} height={46} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={380} padEachSide={36} />
        </g>

        {/* Center Curved Emerald Escape Arrow With Crisp Arrowhead */}
        <g id="vamp-b24-escape-arrow">
          <path d="M -95,-14 Q 110,-118 260,-22" fill="none" stroke="#4ADE80" strokeWidth={10} strokeDasharray="16 12" strokeLinecap="round" />
          <polygon points="290,-6 244,-40 264,14" fill="#4ADE80" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>

        {/* Right: Safely Escaping Vampire Squid */}
        <g transform="translate(425, 16)">
          <CuteVampireSquid x={0} y={-14} scale={1.12} frame={frame} pose="velvet_hover" accessory="none" />
          <SafePill cx={0} cy={144} leadingIcon="check" text="Lặn êm vào bóng tối an toàn" fontSize={19} height={46} fill="#064E3B" stroke="#4ADE80" textColor="#ECFDF5" minWidth={370} padEachSide={36} />
        </g>
      </g>

      <SafePill cx={960} cy={752} leadingIcon="check" text="Đám mây sáng bám chặt lên mặt kẻ săn mồi — đủ thời gian chuồn êm!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 7. VAMP_COUNTER_ILLUM (2 steps: MINT_FRESH -> LAVENDER_NIGHT) — Beat 26 & Beat 27
 * ========================================================================== */

export const VampCounterIllumVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 26 (MINT_FRESH): Bottom-Up Counter-Illumination Stealth Comparison (Synced Leading Icons!)
    return (
      <g id="vamp-visual-counter-illum-step0">
        <BottomSubtitleContrastBand accent="#059669" />

        {/* Left: Lights OFF -> Exposed Dark Silhouette From Below */}
        <g transform={`translate(565, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#FFFFFF" stroke="#EF4444" strokeWidth={5} />
          <rect x={-284} y={-180} width={568} height={224} rx={22} fill="#1E3A8A" />
          {/* Overhead Pale Blue Surface Light */}
          <rect x={-284} y={-180} width={568} height={54} rx={18} fill="#7DD3FC" opacity={0.35} stroke="none" />
          {/* Pitch-Dark Exposed Shadow Silhouette */}
          <ellipse cx={0} cy={-64} rx={118} ry={46} fill="#020617" stroke="#EF4444" strokeWidth={4} strokeDasharray="10 8" />
          <text x={0} y={96} textAnchor="middle" fill="#B91C1C" fontSize={27} fontWeight={900} fontFamily={FONT}>
            KHÔNG BẬT ĐÈN BỤNG
          </text>
          <SafePill cx={0} cy={154} leadingIcon="cross" text="Lộ bóng đen dưới nền sáng" fontSize={19} height={48} fill="#FEE2E2" stroke="#EF4444" textColor="#991B1B" minWidth={410} padEachSide={36} />
        </g>

        {/* Right: Lights ON -> Counter-Illumination Erases Shadow 100%! */}
        <g transform={`translate(1355, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#0F172A" stroke="#34D399" strokeWidth={5.5} />
          <rect x={-284} y={-180} width={568} height={224} rx={22} fill="#1E3A8A" />
          <rect x={-284} y={-180} width={568} height={54} rx={18} fill="#7DD3FC" opacity={0.35} stroke="none" />
          {/* Soft Blended Translucent Silhouette + Ventral Blue Photophore Array */}
          <ellipse cx={0} cy={-64} rx={118} ry={46} fill="#38BDF8" fillOpacity={0.22} stroke="#7DD3FC" strokeWidth={3} strokeDasharray="8 8" />
          {[-72, -36, 0, 36, 72].map((px, i) => (
            <circle key={i} cx={px} cy={-50} r={8.5} fill="#BAE6FD" stroke="#38BDF8" strokeWidth={2.5} />
          ))}
          <text x={0} y={96} textAnchor="middle" fill="#6EE7B7" fontSize={27} fontWeight={900} fontFamily={FONT}>
            BẬT PHÁT QUANG NGƯỢC SÁNG
          </text>
          <SafePill cx={0} cy={154} leadingIcon="check" text="Xóa sạch bóng đen • Tàng hình 100%" fontSize={19} height={48} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={440} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="check" text="Ngụy trang ngược sáng (Counter-Illumination) — Biến mất trước kẻ nhìn từ dưới lên!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  // Step 1 (Beat 27, LAVENDER_NIGHT, SPLIT_SCREEN): Two Propulsion Modes (Synced Leading Icons!)
  const flap = Math.sin(frame * 0.14) * 14;
  return (
    <g id="vamp-visual-counter-illum-step1">
      <BottomSubtitleContrastBand accent="#38BDF8" />

      {/* Left: Ear-Fin Gliding Mode (Oxygen Saver) */}
      <g transform={`translate(565, 468) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#0F172A" stroke="#34D399" strokeWidth={5.5} />
        <text x={0} y={-148} textAnchor="middle" fill="#6EE7B7" fontSize={28} fontWeight={900} fontFamily={FONT}>
          1. BƠI BẰNG HAI VÂY TAI
        </text>
        <g transform="translate(0, -14)">
          <circle cx={0} cy={0} r={104} fill="#064E3B" stroke="#34D399" strokeWidth={4} />
          <ellipse cx={-56} cy={0} rx={44} ry={22} transform={`rotate(${(-18 + flap).toFixed(1)} -56 0)`} fill="#B91C1C" stroke="#FEF08A" strokeWidth={3.5} />
          <ellipse cx={56} cy={0} rx={44} ry={22} transform={`rotate(${(18 - flap).toFixed(1)} 56 0)`} fill="#B91C1C" stroke="#FEF08A" strokeWidth={3.5} />
          <circle cx={0} cy={0} r={26} fill="#991B1B" stroke="#FEF08A" strokeWidth={3.5} />
        </g>
        <SafePill cx={0} cy={148} leadingIcon="check" text="Lướt êm • Tiết kiệm tối đa oxy" fontSize={19} height={50} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={430} padEachSide={36} />
      </g>

      {/* Right: Emergency Water-Jet Sprint */}
      <g transform={`translate(1355, 468) scale(${pop.toFixed(3)})`}>
        <rect x={-320} y={-212} width={640} height={424} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
        <text x={0} y={-148} textAnchor="middle" fill="#BAE6FD" fontSize={28} fontWeight={900} fontFamily={FONT}>
          2. PHẢN LỰC NƯỚC KHẨN CẤP
        </text>
        <g transform="translate(0, -14)">
          <circle cx={0} cy={0} r={104} fill="#082F49" stroke="#38BDF8" strokeWidth={4} />
          {/* High-Speed Jet Propulsion Streamlines */}
          <polygon points="-76,-28 -18,-10 -18,10 -76,28" fill="#38BDF8" opacity={0.6} stroke="none" />
          <path d="M -18,-26 L 68,0 L -18,26 Z" fill="#FACC15" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <line x1={-66} y1={0} x2={-26} y2={0} stroke="#E0F2FE" strokeWidth={6} strokeLinecap="round" />
        </g>
        <SafePill cx={0} cy={148} leadingIcon="bolt" text="Vọt đi chớp nhoáng khi gặp nguy" fontSize={19} height={50} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={430} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="check" text="Hai chế độ di chuyển thông minh thích nghi hoàn hảo với biển sâu!" fontSize={21} fill="#1E1B4B" stroke="#38BDF8" textColor="#BAE6FD" />
    </g>
  );
};

/* ============================================================================
 * 8. VAMP_REPRO_CYCLE (2 steps: WARM_CREAM SPLIT_SCREEN -> LAVENDER_NIGHT) — Beat 29 & Beat 30
 * ========================================================================== */

export const VampReproCycleVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 29 (WARM_CREAM, SPLIT_SCREEN): Single Spawn vs Multi-Batch Lifespan (MBARI 2015 — Synced Icons!)
    return (
      <g id="vamp-visual-repro-cycle-step0">
        <BottomSubtitleContrastBand accent="#D97706" />

        {/* Left: Ordinary Squid / Octopus (1x Semelparous — leadingIcon="cross") */}
        <g transform={`translate(555, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-212} width={650} height={424} rx={36} fill="#FFFFFF" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-148} textAnchor="middle" fill="#B91C1C" fontSize={28} fontWeight={900} fontFamily={FONT}>
            MỰC &amp; BẠCH TUỘC THƯỜNG
          </text>
          <text x={0} y={-10} textAnchor="middle" fill="#EF4444" fontSize={92} fontWeight={900} fontFamily={FONT}>
            1 ĐỢT
          </text>
          <text x={0} y={56} textAnchor="middle" fill={INK} fontSize={24} fontWeight={800} fontFamily={FONT}>
            Đẻ trứng 1 lần duy nhất rồi kiệt sức
          </text>
          <SafePill cx={0} cy={146} leadingIcon="cross" text="Vòng đời ngắn • Đẻ 1 lần rồi chết" fontSize={19} height={50} fill="#FEE2E2" stroke="#EF4444" textColor="#991B1B" minWidth={440} padEachSide={36} />
        </g>

        {/* Center VS Badge */}
        <g transform="translate(960, 468)">
          <circle cx={0} cy={0} r={54} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>

        {/* Right: Vampire Squid (Multi-Batch MBARI 2015 — leadingIcon="check") */}
        <g transform={`translate(1365, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-212} width={650} height={424} rx={36} fill="#0F172A" stroke="#10B981" strokeWidth={5.5} />
          <SafePill cx={0} cy={-146} text="PHÁT HIỆN MBARI (2015)" fontSize={19} height={44} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" minWidth={340} padEachSide={36} />
          <text x={0} y={-10} textAnchor="middle" fill="#4ADE80" fontSize={78} fontWeight={900} fontFamily={FONT}>
            NHIỀU ĐỢT
          </text>
          <text x={0} y={56} textAnchor="middle" fill="#E2E8F0" fontSize={24} fontWeight={800} fontFamily={FONT}>
            Đẻ ngắt quãng bền vững suốt nhiều năm!
          </text>
          <SafePill cx={0} cy={146} leadingIcon="check" text="Phá vỡ quy tắc họ chân đầu" fontSize={19} height={50} fill="#065F46" stroke="#34D399" textColor="#ECFDF5" minWidth={420} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="check" text="MBARI (2015): Mực ma cà rồng sinh sản nhiều đợt suốt đời!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  // Step 1 (Beat 30, LAVENDER_NIGHT): 3-Stage Sustainable Energy Recharge Cycle!
  const nodes = [
    { x: 405, title: "1. ĂN TUYẾT BIỂN", sub: "Tích góp từng hạt hữu cơ", col: "#38BDF8" },
    { x: 960, title: "2. NGHỈ DƯỠNG DÀI NGÀY", sub: "Nạp lại năng lượng chậm rãi", col: "#FACC15" },
    { x: 1515, title: "3. ĐẺ TRỨNG ĐỢT MỚI", sub: "Lặp lại bền vững suốt đời", col: "#4ADE80" },
  ];
  return (
    <g id="vamp-visual-repro-cycle-step1">
      <BottomSubtitleContrastBand accent="#38BDF8" />

      {/* Connecting Forward Arrows */}
      {[682, 1237].map((ax) => (
        <g key={ax} transform={`translate(${ax}, 445)`}>
          <line x1={-36} y1={0} x2={14} y2={0} stroke="#38BDF8" strokeWidth={10} strokeLinecap="round" />
          <polygon points="38,0 8,-20 8,20" fill="#38BDF8" stroke="none" />
        </g>
      ))}
      {/* Smooth Return Loop Arc Underneath From Node 3 Back To Node 1 */}
      <path d="M 1515,612 Q 960,690 422,618" fill="none" stroke="#4ADE80" strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
      <polygon points="405,612 438,604 428,634" fill="#4ADE80" stroke="none" />

      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x}, 445) scale(${pop.toFixed(3)})`}>
          <rect x={-225} y={-152} width={450} height={304} rx={34} fill="#0F172A" stroke={n.col} strokeWidth={5} />
          <circle cx={0} cy={-62} r={46} fill="#1E293B" stroke={n.col} strokeWidth={4.5} />
          <text x={0} y={-48} textAnchor="middle" fill={n.col} fontSize={40} fontWeight={900} fontFamily={FONT}>
            {i + 1}
          </text>
          <text x={0} y={36} textAnchor="middle" fill={n.col} fontSize={25} fontWeight={900} fontFamily={FONT}>
            {n.title}
          </text>
          <text x={0} y={84} textAnchor="middle" fill="#E2E8F0" fontSize={21} fontWeight={700} fontFamily={FONT}>
            {n.sub}
          </text>
        </g>
      ))}

      <SafePill cx={960} cy={752} leadingIcon="check" text="Chu kỳ nghỉ dưỡng & nạp năng lượng thông minh từ những bữa tuyết biển!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 9. VAMP_CLIMATE_THREAT (2 steps: SOFT_SLATE -> MINT_FRESH) — Beat 33 & Beat 35
 * ========================================================================== */

export const VampClimateThreatVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 33 (SOFT_SLATE): 3 Flat-Vector Deep-Sea Threats (0 emojis!)
    const threats = [
      { x: 425, title: "1. BIẾN ĐỔI KHÍ HẬU", sub: "Nước biển nóng lên & xáo trộn", col: "#EA580C", kind: "climate" },
      { x: 960, title: "2. RÁC VI NHỰA ĐÁY SÂU", sub: "Chìm lẫn vào mưa tuyết biển", col: "#EC4899", kind: "plastic" },
      { x: 1495, title: "3. KHAI THÁC KHOÁNG SẢN", sub: "Khuấy đục tầng đáy đại dương", col: "#EF4444", kind: "mining" },
    ];
    return (
      <g id="vamp-visual-climate-threat-step0">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {threats.map((t, idx) => (
          <g key={idx} transform={`translate(${t.x}, 470) scale(${pop.toFixed(3)})`}>
            <rect x={-225} y={-205} width={450} height={410} rx={36} fill="#0F172A" stroke={t.col} strokeWidth={5} />
            <circle cx={0} cy={-56} r={92} fill="#1E293B" stroke={t.col} strokeWidth={4} />
            <g transform="translate(0, -56)" stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
              {t.kind === "climate" && (
                <g>
                  <rect x={-14} y={-54} width={28} height={80} rx={14} fill="#334155" stroke="#FCA5A5" strokeWidth={3.5} />
                  <circle cx={0} cy={32} r={24} fill="#EF4444" stroke="#FCA5A5" strokeWidth={3.5} />
                  <rect x={-7} y={-34} width={14} height={60} rx={7} fill="#EF4444" stroke="none" />
                </g>
              )}
              {t.kind === "plastic" && (
                <g>
                  <polygon points="-44,-22 -8,-34 10,-6 -26,10" fill="#F472B6" />
                  <polygon points="10,-32 48,-16 34,18 2,6" fill="#38BDF8" />
                  <polygon points="-24,18 20,14 34,42 -12,48" fill="#FACC15" />
                </g>
              )}
              {t.kind === "mining" && (
                <g>
                  <rect x={-46} y={-46} width={92} height={36} rx={8} fill="#64748B" stroke="#E2E8F0" strokeWidth={3} />
                  <polygon points="-24,-10 24,-10 0,54" fill="#F97316" stroke="#FEF08A" strokeWidth={3.5} />
                  <line x1={-16} y1={10} x2={16} y2={10} stroke={INK} strokeWidth={3.5} />
                  <line x1={-10} y1={28} x2={10} y2={28} stroke={INK} strokeWidth={3.5} />
                </g>
              )}
            </g>
            <text x={0} y={96} textAnchor="middle" fill={t.col} fontSize={25} fontWeight={900} fontFamily={FONT}>
              {t.title}
            </text>
            <text x={0} y={142} textAnchor="middle" fill="#E2E8F0" fontSize={21} fontWeight={700} fontFamily={FONT}>
              {t.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={752} text="Ngay cả đáy biển sâu gần 1 km cũng không thoát khỏi tác động từ mặt đất!" fontSize={21} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" />
      </g>
    );
  }

  // Step 1 (Beat 35, MINT_FRESH): Ocean Ecological Shield — Keeping Earth's Carbon Cycle Balanced!
  return (
    <g id="vamp-visual-climate-threat-step1">
      <BottomSubtitleContrastBand accent="#10B981" />

      {/* Left Shield Card: Ocean Carbon Cycle */}
      <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
        <g transform="translate(0, -56)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={0} r={96} fill="#E0F2FE" stroke="none" />
          <path d="M 0,-68 L 62,-44 L 54,16 C 46,52 22,70 0,78 C -22,70 -46,52 -54,16 L -62,-44 Z" fill="#0284C7" />
          <text x={0} y={14} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={900} fontFamily={FONT} stroke="none">
            CO₂
          </text>
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#0369A1" fontSize={29} fontWeight={900} fontFamily={FONT}>
          CHU TRÌNH CARBON ĐẠI DƯƠNG
        </text>
        <SafePill cx={0} cy={148} leadingIcon="check" text="Giữ cân bằng khí hậu Trái Đất" fontSize={19} height={48} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={430} padEachSide={36} />
      </g>

      {/* Right Shield Card: Deep-Sea Cleaner Protection */}
      <g id="vamp-b35-eco-shield" transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#0F172A" stroke="#10B981" strokeWidth={5.5} />
        <g transform="translate(0, -56)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={0} r={96} fill="#064E3B" stroke="none" />
          <path d="M 0,-68 L 62,-44 L 54,16 C 46,52 22,70 0,78 C -22,70 -46,52 -54,16 L -62,-44 Z" fill="#10B981" />
          <path d="M -24,-2 L -6,16 L 28,-22" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#6EE7B7" fontSize={29} fontWeight={900} fontFamily={FONT}>
          NGƯỜI DỌN VỆ SINH ĐÁY BIỂN
        </text>
        <SafePill cx={0} cy={148} leadingIcon="shield" text="Giảm rác nhựa • Bảo vệ đại dương" fontSize={19} height={48} fill="#065F46" stroke="#34D399" textColor="#ECFDF5" minWidth={440} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="shield" text="Giữ sạch đại dương = Giữ cân bằng carbon & khí hậu cho cả Trái Đất!" fontSize={21} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 10. VAMP_TEAM_7_SHOWCASE (2 steps: SKY_BLUE -> LAVENDER_NIGHT SPLIT_SCREEN) — Beat 37 & Beat 39
 * ========================================================================== */

export const VampTeam7ShowcaseVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 37 (SKY_BLUE): 2x2 Summary Grid of Vampire Squid's 4 Signature Superpowers
    const cards = [
      { cx: 565, cy: 368, title: "MẮT KỶ LỤC 2,5 CM", sub: "Tỷ lệ lớn nhất giới động vật", col: "#0284C7", bg: "#082F49", kind: "eye" },
      { cx: 1355, cy: 368, title: "SỐNG KHỎE 3% OXY", sub: "Máu xanh Hemocyanin siêu hút", col: "#10B981", bg: "#064E3B", kind: "o2" },
      { cx: 565, cy: 590, title: "ĂN TUYẾT BIỂN SẠCH", sub: "Hai sợi râu dài 2,4 mét", col: "#D97706", bg: "#422006", kind: "snow" },
      { cx: 1355, cy: 590, title: "PHÁO HOA NEON", sub: "Mây sáng rực rỡ gần 10 phút", col: "#06B6D4", bg: "#083344", kind: "neon" },
    ];
    return (
      <g id="vamp-visual-team7-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {cards.map((c, i) => (
          <g key={i} transform={`translate(${c.cx}, ${c.cy}) scale(${pop.toFixed(3)})`}>
            <rect x={-355} y={-92} width={710} height={184} rx={30} fill="#FFFFFF" stroke={c.col} strokeWidth={5} />
            <circle cx={-245} cy={0} r={62} fill={c.bg} stroke={c.col} strokeWidth={4} />
            <g transform="translate(-245, 0)">
              {c.kind === "eye" && (
                <g>
                  <circle cx={0} cy={0} r={34} fill="#38BDF8" stroke={INK} strokeWidth={3.5} />
                  <circle cx={0} cy={0} r={16} fill={INK} stroke="none" />
                  <circle cx={-10} cy={-10} r={7} fill="#FFFFFF" stroke="none" />
                </g>
              )}
              {c.kind === "o2" && (
                <text x={0} y={12} textAnchor="middle" fill="#6EE7B7" fontSize={36} fontWeight={900} fontFamily={FONT}>
                  O₂
                </text>
              )}
              {c.kind === "snow" && (
                <g fill="#FEF08A" stroke="none">
                  <circle cx={-16} cy={-14} r={8} />
                  <circle cx={18} cy={-10} r={7} />
                  <circle cx={-4} cy={14} r={9} />
                  <circle cx={20} cy={18} r={6} />
                </g>
              )}
              {c.kind === "neon" && (
                <g fill="#67E8F9" stroke="none">
                  <path d="M 0,-34 L 9,-9 L 34,0 L 9,9 L 0,34 L -9,9 L -34,0 L -9,-9 Z" />
                </g>
              )}
            </g>
            <text x={-148} y={-10} textAnchor="start" fill={c.col} fontSize={27} fontWeight={900} fontFamily={FONT}>
              {c.title}
            </text>
            <text x={-148} y={32} textAnchor="start" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
              {c.sub}
            </text>
          </g>
        ))}

        <SafePill cx={960} cy={752} leadingIcon="check" text="Bộ kỹ năng phá luật có một không hai của Siêu nhân thứ 7!" fontSize={21} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 39, LAVENDER_NIGHT, SPLIT_SCREEN): Clipped Viewer Power Choice (Synced Leading Icons!)
  return (
    <g id="vamp-visual-team7-step1">
      <BottomSubtitleContrastBand accent="#FACC15" />

      {/* Left Choice: Pineapple Cloak Defense */}
      <g transform={`translate(545, 470) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-vamp-b39-left">
            <rect x={-292} y={-196} width={584} height={272} rx={26} />
          </clipPath>
        </defs>
        <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#0F172A" stroke="#FACC15" strokeWidth={5.5} />
        <rect x={-292} y={-196} width={584} height={272} rx={26} fill="#2A0A18" />
        <g clipPath="url(#clip-vamp-b39-left)">
          <CuteVampireSquid x={0} y={-56} scale={1.06} frame={frame} pose="pineapple_cloak" accessory="biolum_pearl_pin" />
        </g>
        <SafePill cx={0} cy={144} leadingIcon="shield" text="ÁO CHOÀNG QUẢ DỨA GAI" fontSize={19} height={52} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" minWidth={420} padEachSide={36} />
      </g>

      {/* Center Vietnamese "HOẶC" Badge */}
      <g id="v24-vamp-b39-hoac-badge" transform="translate(960, 470)">
        <circle cx={0} cy={0} r={62} fill="#FACC15" stroke={INK} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={28} fontWeight={900} fontFamily={FONT}>
          HOẶC
        </text>
      </g>

      {/* Right Choice: Neon Bioluminescent Mucus Fireworks */}
      <g transform={`translate(1375, 470) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-vamp-b39-right">
            <rect x={-292} y={-196} width={584} height={272} rx={26} />
          </clipPath>
        </defs>
        <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#0F172A" stroke="#22D3EE" strokeWidth={5.5} />
        <rect x={-292} y={-196} width={584} height={272} rx={26} fill="#041526" />
        <g clipPath="url(#clip-vamp-b39-right)">
          <CuteVampireSquid x={-52} y={-56} scale={1.04} frame={frame} pose="mucus_flash" accessory="biolum_pearl_pin" />
        </g>
        <SafePill cx={0} cy={144} leadingIcon="spark" text="MÂY CHẤT NHẦY NEON" fontSize={19} height={52} fill="#083344" stroke="#22D3EE" textColor="#CFFAFE" minWidth={420} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="comment" text="Bình luận tuyệt kỹ bạn muốn mượn nhất từ Mực ma cà rồng nhé!" fontSize={21} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 11. VAMP_BEETLE_TEASER (5 color-alternating steps) — Beat 42..46
 *     SKY_BLUE -> LAVENDER_NIGHT -> WARM_CREAM -> LAVENDER_NIGHT -> MINT_FRESH
 * ========================================================================== */

export const VampBeetleTeaserVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 42 (SKY_BLUE): Ascent Journey From Deep Ocean 900m Up To Hot Land Surface (Visible Arrowhead ABOVE circles!)
    return (
      <g id="vamp-visual-beetle-teaser-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        <g transform="translate(960, 470)">
          <rect x={-720} y={-215} width={1440} height={430} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          {/* Background Split: Deep Ocean Blue Bottom-Left -> Warm Land Amber Top-Right */}
          <path d="M -716,60 Q 0,18 716,-70 L 716,211 L -716,211 Z" fill="#082F49" opacity={0.55} stroke="none" />
          <path d="M 120,-211 L 716,-211 L 716,-65 Q 360,-40 120,-211 Z" fill="#7C2D12" opacity={0.38} stroke="none" />

          {/* Origin: Deep Abyss 900m (Left, Clipped Vampire Squid) */}
          <g transform="translate(-445, 36)">
            <defs>
              <clipPath id="clip-vamp-b42-abyss">
                <circle cx={0} cy={0} r={82} />
              </clipPath>
            </defs>
            <circle cx={0} cy={0} r={86} fill="#090D22" stroke="#38BDF8" strokeWidth={5} />
            <g clipPath="url(#clip-vamp-b42-abyss)">
              <CuteVampireSquid x={0} y={8} scale={0.68} frame={frame} pose="velvet_hover" accessory="biolum_pearl_pin" />
            </g>
            <SafePill cx={0} cy={124} text="ĐÁY BIỂN 900M" fontSize={19} height={44} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={230} padEachSide={36} />
          </g>

          {/* Destination: Fiery Land Surface (?) on Right */}
          <g transform="translate(445, -24)">
            <circle cx={0} cy={0} r={108} fill="#F97316" opacity={0.18} stroke="none" />
            <circle cx={0} cy={0} r={86} fill="#431407" stroke="#FACC15" strokeWidth={5.5} strokeDasharray="14 10" />
            <text x={0} y={26} textAnchor="middle" fill="#FEF08A" fontSize={86} fontWeight={900} fontFamily={FONT}>
              ?
            </text>
            <SafePill cx={0} cy={126} text="MẶT ĐẤT NÓNG" fontSize={19} height={44} fill="#7C2D12" stroke="#FB923C" textColor="#FEF08A" minWidth={230} padEachSide={36} />
          </g>

          {/* Dashed Golden Ascent Arc + Prominent Visible Arrowhead Rendered ABOVE Circles Pointing Into Land! */}
          <g id="vamp-b42-flight-arrow">
            <path d="M -364,-12 Q 20,-176 340,-66" fill="none" stroke="#FACC15" strokeWidth={7.5} strokeDasharray="18 14" strokeLinecap="round" />
            <polygon points="366,-54 334,-86 322,-48" fill="#FACC15" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          </g>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="flame" text="Rời đáy biển 900m lạnh giá lên mặt đất gặp khẩu pháo 6 chân!" fontSize={21} fill="#082F49" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 43 (LAVENDER_NIGHT): Fiery Beetle Silhouette + Wide Circular Badge (r=184 >= 125px, 3 clean lines!)
    return (
      <g id="vamp-visual-beetle-teaser-step1">
        <BottomSubtitleContrastBand accent="#F97316" />

        {/* Left: Fiery Orange-Rimmed Bombardier Beetle Silhouette */}
        <g transform={`translate(585, 472) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-vamp-b43-beetle">
              <rect x={-335} y={-206} width={670} height={412} rx={32} />
            </clipPath>
          </defs>
          <rect x={-340} y={-212} width={680} height={424} rx={36} fill="#0F172A" stroke="#FB923C" strokeWidth={5.5} />
          <g clipPath="url(#clip-vamp-b43-beetle)">
            <BombardierBeetleSilhouetteHero x={24} y={6} scale={1.72} frame={frame} variant="silhouette" showJet={true} />
          </g>
        </g>

        {/* Right: Enlarged Circular Badge (r=184, inner r=164 — 3 clean non-touching lines!) */}
        <g id="v24-vamp-b43-ep19-badge" transform={`translate(1375, 472) scale(${pop.toFixed(3)})`}>
          <circle cx={0} cy={0} r={206} fill="#F97316" opacity={0.14} stroke="none" />
          <circle cx={0} cy={0} r={184} fill="#0F172A" stroke="#FACC15" strokeWidth={6} />
          <circle cx={0} cy={0} r={164} fill="none" stroke="#FB923C" strokeWidth={3} strokeDasharray="12 10" />
          <text x={0} y={-56} textAnchor="middle" fill="#FACC15" fontSize={26} fontWeight={900} fontFamily={FONT}>
            TẬP SAU
          </text>
          <text x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={32} fontWeight={900} fontFamily={FONT}>
            BỌ CÁNH CỨNG
          </text>
          <text x={0} y={64} textAnchor="middle" fill="#FB923C" fontSize={34} fontWeight={900} fontFamily={FONT}>
            PHÁO THỦ
          </text>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="flame" text="Nhỏ bằng đốt ngón tay — nhưng mang cả nhà máy chế tạo chất nổ!" fontSize={21} fill="#431407" stroke="#FB923C" textColor="#FEF08A" />
      </g>
    );
  }

  if (activeStep === 2) {
    // Beat 44 (WARM_CREAM): Twin Chemical Tanks (Hydroquinone + Hydrogen Peroxide) -> Reaction Chamber!
    return (
      <g id="vamp-visual-beetle-teaser-step2">
        <BottomSubtitleContrastBand accent="#EA580C" />

        {/* Top Left Tank: Hydroquinone (y in [224, 444]) */}
        <g transform={`translate(495, 334) scale(${pop.toFixed(3)})`}>
          <rect x={-265} y={-110} width={530} height={220} rx={30} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <circle cx={-172} cy={0} r={54} fill="#082F49" stroke="#38BDF8" strokeWidth={4} />
          <text x={-172} y={10} textAnchor="middle" fill="#38BDF8" fontSize={28} fontWeight={900} fontFamily={FONT}>
            HQ
          </text>
          <text x={-90} y={-14} textAnchor="start" fill="#0369A1" fontSize={28} fontWeight={900} fontFamily={FONT}>
            HYDROQUINONE
          </text>
          <text x={-90} y={28} textAnchor="start" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
            Ngăn chứa hóa chất số 1
          </text>
        </g>

        {/* Top Right Tank: Hydrogen Peroxide (y in [224, 444]) */}
        <g transform={`translate(1425, 334) scale(${pop.toFixed(3)})`}>
          <rect x={-265} y={-110} width={530} height={220} rx={30} fill="#FFFFFF" stroke="#9333EA" strokeWidth={5} />
          <circle cx={-172} cy={0} r={54} fill="#2E1065" stroke="#C084FC" strokeWidth={4} />
          <text x={-172} y={10} textAnchor="middle" fill="#E9D5FF" fontSize={25} fontWeight={900} fontFamily={FONT}>
            H₂O₂
          </text>
          <text x={-90} y={-14} textAnchor="start" fill="#7E22CE" fontSize={28} fontWeight={900} fontFamily={FONT}>
            OXY GIÀ (H₂O₂)
          </text>
          <text x={-90} y={28} textAnchor="start" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
            Ngăn chứa hóa chất số 2
          </text>
        </g>

        {/* Converging Mixing Valves Across 68px Vertical Gap */}
        <g>
          <path d="M 760,384 Q 842,438 858,500" fill="none" stroke="#0284C7" strokeWidth={8} strokeDasharray="12 8" strokeLinecap="round" />
          <polygon points="864,512 842,494 868,488" fill="#0284C7" stroke="none" />
          <path d="M 1160,384 Q 1078,438 1062,500" fill="none" stroke="#9333EA" strokeWidth={8} strokeDasharray="12 8" strokeLinecap="round" />
          <polygon points="1056,512 1052,488 1078,494" fill="#9333EA" stroke="none" />
        </g>

        {/* Bottom Center Fiery Reaction Chamber (y in [514, 686]) */}
        <g transform={`translate(960, 600) scale(${pop.toFixed(3)})`}>
          <rect x={-390} y={-86} width={780} height={172} rx={32} fill="#431407" stroke="#F97316" strokeWidth={5.5} />
          <text x={0} y={-24} textAnchor="middle" fill="#FEF08A" fontSize={31} fontWeight={900} fontFamily={FONT}>
            BUỒNG PHẢN ỨNG HÓA HỌC BÙNG NỔ!
          </text>
          <text x={0} y={24} textAnchor="middle" fill="#FED7AA" fontSize={23} fontWeight={800} fontFamily={FONT}>
            Mở van trộn thẳng 2 ngăn + Enzyme xúc tác tức thì
          </text>
          <text x={0} y={58} textAnchor="middle" fill="#FB923C" fontSize={20} fontWeight={700} fontFamily={FONT}>
            Sinh nhiệt dữ dội bắn vọt tia hơi sôi ra ngoài!
          </text>
        </g>

        <SafePill cx={960} cy={754} leadingIcon="flame" text="Hai buồng chứa tách biệt — chỉ trộn nổ đúng khoảnh khắc tự vệ!" fontSize={21} fill="#7C2D12" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  if (activeStep === 3) {
    // Beat 45 (LAVENDER_NIGHT): Boiling 100°C Thermometer + 500 Pulses/Sec Speed Gauge!
    const pulseBar = 0.85 + Math.sin(frame * 0.45) * 0.15;
    return (
      <g id="vamp-visual-beetle-teaser-step3">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {/* Left: Boiling 100°C Thermometer */}
        <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#450A0A" stroke="#EF4444" strokeWidth={5.5} />
          <text x={0} y={-148} textAnchor="middle" fill="#FECACA" fontSize={27} fontWeight={900} fontFamily={FONT}>
            NHIỆT ĐỘ TIA DUNG DỊCH ĐỘC
          </text>
          <text x={0} y={4} textAnchor="middle" fill="#FACC15" fontSize={96} fontWeight={900} fontFamily={FONT}>
            100°C
          </text>
          <text x={0} y={66} textAnchor="middle" fill="#FECACA" fontSize={25} fontWeight={800} fontFamily={FONT}>
            Sôi sùng sục ngay khi vừa phun ra!
          </text>
          <SafePill cx={0} cy={146} leadingIcon="flame" text="Nóng ngang nước đang đun sôi" fontSize={19} height={48} fill="#7F1D1D" stroke="#FACC15" textColor="#FEF08A" minWidth={420} padEachSide={36} />
        </g>

        {/* Right: 500 Pulses/Second Rapid-Fire Valve */}
        <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-320} y={-210} width={640} height={420} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
          <text x={0} y={-148} textAnchor="middle" fill="#BAE6FD" fontSize={27} fontWeight={900} fontFamily={FONT}>
            TỐC ĐỘ KHAI HỎA LIÊN THANH
          </text>
          <text x={0} y={4} textAnchor="middle" fill="#4ADE80" fontSize={78} fontWeight={900} fontFamily={FONT} opacity={pulseBar.toFixed(2)}>
            500 XUNG/S
          </text>
          <text x={0} y={66} textAnchor="middle" fill="#A7F3D0" fontSize={25} fontWeight={800} fontFamily={FONT}>
            Đóng mở van liên tục để làm mát bụng
          </text>
          <SafePill cx={0} cy={146} leadingIcon="check" text="Không tự làm bỏng bụng mình" fontSize={19} height={48} fill="#064E3B" stroke="#4ADE80" textColor="#ECFDF5" minWidth={420} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="bolt" text="Sôi 100°C ở nhịp 500 xung/giây — Khẩu pháo sinh học đỉnh cao!" fontSize={21} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 4 (Beat 46, MINT_FRESH): Humorous Toad Spitting Out Bombardier Beetle Alive!
  return (
    <g id="vamp-visual-beetle-teaser-step4">
      <BottomSubtitleContrastBand accent="#10B981" />

      <g transform={`translate(960, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-700} y={-210} width={1400} height={420} rx={38} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
        <text x={0} y={-150} textAnchor="middle" fill="#065F46" fontSize={28} fontWeight={900} fontFamily={FONT}>
          THOÁT HIỂM KHÓ TIN NGAY TỪ TRONG BỤNG CÓC!
        </text>

        {/* Left: Startled Green Garden Toad */}
        <g transform="translate(-310, 18)">
          <CuteGardenToad x={0} y={0} scale={1.65} frame={frame} />
        </g>

        {/* Center Fiery Blast Escape Arrow */}
        <g transform="translate(-20, 14)">
          <line x1={-85} y1={0} x2={52} y2={0} stroke="#F97316" strokeWidth={12} strokeDasharray="16 12" strokeLinecap="round" />
          <polygon points="84,0 44,-24 44,24" fill="#F97316" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>

        {/* Right: Triumphant Bombardier Beetle Escaping Unharmed! */}
        <g transform="translate(340, 14)">
          <BombardierBeetleSilhouetteHero x={0} y={-16} scale={1.5} frame={frame} variant="bright" showJet={true} />
          <SafePill cx={0} cy={132} leadingIcon="check" text="Nôn ngược ra ngoài sống nguyên!" fontSize={19} height={46} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" minWidth={410} padEachSide={36} />
        </g>
      </g>

      <SafePill cx={960} cy={752} leadingIcon="spark" text="Tập 8 • Giải mã Bọ cánh cứng pháo thủ trên kênh Hóa Ra Vậy!" fontSize={21} fill="#064E3B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 12. VAMP_OUTRO_POLL (2 steps: WARM_CREAM -> SKY_BLUE) — Beat 48 & Beat 49
 * ========================================================================== */

export const VampOutroPollVisual: React.FC<VampVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const activePollSide = activeStep === 1 ? (Math.floor(frame / 28) % 2 === 0 ? 0 : 1) : -1;

  return (
    <g id={`vamp-visual-outro-poll-step${activeStep}`}>
      {/* Beat 49 (step 1): Unmistakable vivid SKY_BLUE full-bleed backdrop (distinct from Beat 48 WARM_CREAM, 0 blur!) */}
      {activeStep === 1 && (
        <g id="vamp-b49-sky-blue-backdrop" data-palette="SKY_BLUE" stroke="none">
          <defs>
            <linearGradient id="vamp-b49-sky-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#vamp-b49-sky-grad)" />
          <circle cx={190} cy={220} r={110} fill="#E0F2FE" opacity={0.42} />
          <circle cx={1740} cy={240} r={130} fill="#E0F2FE" opacity={0.36} />
          <circle cx={960} cy={175} r={85} fill="#FFFFFF" opacity={0.24} />
        </g>
      )}
      <BottomSubtitleContrastBand accent={activeStep === 0 ? "#D97706" : "#0284C7"} />

      {/* Left Candidate #1: Frozen Wood Frog (strictly clipped!) */}
      <g transform={`translate(565, 458) scale(${(pop * (activePollSide === 0 ? 1.03 : 1)).toFixed(3)})`}>
        <defs>
          <clipPath id={`clip-vamp-poll-frog-${activeStep}`}>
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
        <g clipPath={`url(#clip-vamp-poll-frog-${activeStep})`}>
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

      {/* Right Candidate #2: Photosynthetic Sea Slug (strictly clipped!) */}
      <g transform={`translate(1355, 458) scale(${(pop * (activePollSide === 1 ? 1.03 : 1)).toFixed(3)})`}>
        <defs>
          <clipPath id={`clip-vamp-poll-slug-${activeStep}`}>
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
          stroke={activePollSide === 1 ? "#FACC15" : "#059669"}
          strokeWidth={activePollSide === 1 ? 7 : 5}
        />
        <rect x={-292} y={-174} width={584} height={210} rx={24} fill="#064E3B" />
        <g clipPath={`url(#clip-vamp-poll-slug-${activeStep})`}>
          <CuteLeafSheepSlug x={-6} y={-56} scale={1.55} frame={frame} />
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#047857" fontSize={29} fontWeight={900} fontFamily={FONT}>
          SÊN BIỂN QUANG HỢP
        </text>
        <text x={0} y={130} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
          Ăn cắp lục lạp để tự quang hợp
        </text>
      </g>

      {/* Bottom Poll Pills */}
      {activeStep === 0 ? (
        <SafePill
          cx={960}
          cy={746}
          leadingIcon="comment"
          text="Bạn muốn kênh Hóa Ra Vậy khám phá nhân vật nào cho Tập 9?"
          fontSize={21}
          fill="#0F172A"
          stroke="#FACC15"
          textColor="#FEF08A"
        />
      ) : (
        <g id="vamp-b49-vote-pills">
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
            text="2. Sên biển quang hợp"
            fontSize={21}
            height={54}
            fill={activePollSide === 1 ? "#059669" : "#064E3B"}
            stroke="#34D399"
            textColor="#FFFFFF"
            minWidth={360}
            padEachSide={38}
          />
        </g>
      )}
    </g>
  );
};
