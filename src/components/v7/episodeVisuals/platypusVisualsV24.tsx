import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteTardigrade } from "../../TardigradeSpriteKit";
import { CuteMantisShrimp } from "../../MantisShrimpSpriteKit";
import { CuteImmortalJelly } from "../../ImmortalJellySpriteKit";
import { CuteAxolotl } from "../../AxolotlSpriteKit";
import {
  CuteBombardierBeetle,
  CuteCreekShrimp,
  CutePlatypus,
  CuteVampireSquid,
  MoleRatSilhouetteHero,
} from "../../PlatypusSpriteKit";

/**
 * EPISODE 16 / VIDEO 5 KÊNH HÓA RA VẬY (V24.0 — CINEMATIC ANIMAL POV):
 * TÔI CÓ MỎ VỊT, ĐẺ TRỨNG, CỰA ĐỘC, PHÁT SÁNG UV... VÀ TỪNG BỊ TƯỞNG LÀ ĐỒ GIẢ!
 *
 * 11 FULL-BLEED SCIENCE VISUALS (covering 100% of all 29 CLEAN_EXPLAINER beats!):
 *   1. PLATY_1799_HOAX        (2 steps) — Beat 4, 5
 *   2. PLATY_ELECTRO_RADAR    (2 steps) — Beat 9, 10
 *   3. PLATY_VENOM_SPUR       (3 steps) — Beat 12, 13, 14
 *   4. PLATY_EGG_MILK_LAB     (3 steps) — Beat 16, 18, 19
 *   5. PLATY_WEIRD_ANATOMY    (2 steps) — Beat 21, 22
 *   6. PLATY_UV_GLOW          (2 steps) — Beat 26, 27
 *   7. PLATY_CRISIS_MAP       (3 steps) — Beat 30, 31, 34
 *   8. PLATY_POWER_GRID       (2 steps) — Beat 36, 42
 *   9. PLATY_TEAM_5_SHOWCASE  (2 steps) — Beat 38, 39
 *  10. PLATY_MOLE_RAT_TEASER  (6 steps) — Beat 45, 46, 47, 48, 49, 50
 *  11. PLATY_OUTRO_POLL       (2 steps) — Beat 52, 53
 *
 * ZERO-DEFECT RENDER-1 STANDARDS:
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 0 SVG filter URLs, 0 color emojis in <text>
 *   - Every visual includes a sleek dark bottom contrast band (y=818..1080) so white
 *     subtitles are razor-sharp even on light palettes (WARM_CREAM, MINT_FRESH, SKY_BLUE, SOFT_SLATE)
 *   - Every enclosed character uses strict <clipPath> with >= 14px top margin
 *   - Every SafePill auto-sizes with >= 36px horizontal padding & >= 20px icon clearance (never duplicate ticks!)
 */

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface PlatyVisualProps {
  progress: number;
  frame: number;
  fps: number;
  step?: number;
  visualStep?: number;
}

function resolveStep(props: PlatyVisualProps): number {
  return props.step ?? props.visualStep ?? 0;
}

function computeSafePillWidth(
  text: string,
  fontSize: number,
  minW = 250,
  padEachSide = 44
): number {
  const est = Array.from(text).reduce((acc, ch) => {
    if (ch === " ") return acc + fontSize * 0.3;
    if (ch === "—") return acc + fontSize * 1.0;
    if ("iíìỉĩịI1l.,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.4;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.86 : 0.76);
    }
    return acc + fontSize * 0.65;
  }, 0);
  return Math.max(minW, Math.ceil(est) + padEachSide * 2);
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

type PlatyLeadingIcon = "check" | "bolt" | "shield" | "comment" | "cross" | "uv";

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
  leadingIcon?: PlatyLeadingIcon;
  id?: string;
}> = ({
  cx,
  cy,
  text,
  fontSize = 22,
  height = 56,
  fill,
  stroke,
  textColor,
  minWidth = 250,
  padEachSide = 44,
  leadingIcon,
  id,
}) => {
  const safePad = Math.max(36, padEachSide);
  const iconReserve = leadingIcon ? 84 : 0;
  const w = computeSafePillWidth(text, fontSize, minWidth, safePad) + iconReserve;
  const textX = leadingIcon ? 24 : 0;
  const iconGap = 38;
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
          <path
            d="M -5,0 L -1,4 L 6,-4"
            fill="none"
            stroke={fill}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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
          <path
            d="M 0,-11 L 10,-7 L 9,2 C 8,8 4,11 0,13 C -4,11 -8,8 -9,2 L -10,-7 Z"
            fill={textColor}
            stroke="none"
          />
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
      {leadingIcon === "cross" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <path
            d="M -4.5,-4.5 L 4.5,4.5 M 4.5,-4.5 L -4.5,4.5"
            fill="none"
            stroke={fill}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      )}
      {leadingIcon === "uv" && (
        <g transform={`translate(${iconX}, 0)`}>
          <circle cx={0} cy={0} r={12} fill={textColor} stroke="none" />
          <path
            d="M 0,-8 L 2.2,-2.2 L 8,0 L 2.2,2.2 L 0,8 L -2.2,2.2 L -8,0 L -2.2,-2.2 Z"
            fill={fill}
            stroke="none"
          />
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

/**
 * Mandatory dark bottom contrast band (y=818..1080) rendered behind white subtitles
 * on ALL 11 PLATY_* science visuals (especially light palettes: WARM_CREAM, MINT_FRESH,
 * SKY_BLUE, SOFT_SLATE). Uses smooth dark slate curve without any y1="790" studio line!
 */
const BottomSubtitleContrastBand: React.FC<{ accent?: string }> = ({ accent = "#334155" }) => (
  <g id="platy-subtitle-contrast-band" stroke="none">
    <path d="M 0,836 Q 960,814 1920,836 L 1920,1080 L 0,1080 Z" fill="#1E293B" opacity={0.94} />
    <path d="M 0,850 Q 960,830 1920,850 L 1920,1080 L 0,1080 Z" fill="#0F172A" />
    <path d="M 0,836 Q 960,814 1920,836" fill="none" stroke={accent} strokeWidth={3.5} opacity={0.7} />
  </g>
);

/* ============================================================================
 * 1. PLATY_1799_HOAX (2 steps, WARM_CREAM) — Beat 4 & Beat 5
 * ========================================================================== */

export const Platy1799HoaxVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 4: 3 mismatched parts puzzle -> George Shaw 1799 thought it was a hoax!
    const parts = [
      { x: 350, title: "MỎ VỊT", sub: "Mềm như cao su", col: "#0284C7", kind: "bill" },
      { x: 775, title: "ĐUÔI HẢI LY", sub: "Bản dẹt đầy lông", col: "#B45309", kind: "tail" },
      { x: 1200, title: "CHÂN RÁI CÁ", sub: "Màng bơi rộng", col: "#0F766E", kind: "foot" },
    ];
    return (
      <g id="platy-visual-1799-hoax-step0">
        <BottomSubtitleContrastBand accent="#D97706" />

        {[562, 987].map((px) => (
          <g key={px} transform={`translate(${px}, 468)`}>
            <circle cx={0} cy={0} r={28} fill="#FACC15" stroke={INK} strokeWidth={4} />
            <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={36} fontWeight={900} fontFamily={FONT}>
              +
            </text>
          </g>
        ))}

        {/* Arrow into Question Hoax Card */}
        <g transform="translate(1412, 468)">
          <line x1={-32} y1={0} x2={12} y2={0} stroke="#DC2626" strokeWidth={9} strokeLinecap="round" />
          <polygon points="36,0 8,-18 8,18" fill="#DC2626" stroke="none" />
        </g>

        {parts.map((p, idx) => (
          <g key={idx} transform={`translate(${p.x}, 468) scale(${pop.toFixed(3)})`}>
            <rect x={-165} y={-188} width={330} height={376} rx={32} fill="#FFFFFF" stroke={p.col} strokeWidth={5} />
            <circle cx={0} cy={-46} r={82} fill="#0F172A" stroke={p.col} strokeWidth={4} />
            <g transform="translate(0, -46)" stroke="#FFFFFF" strokeWidth={3.5} strokeLinejoin="round">
              {p.kind === "bill" && <path d="M -46,-12 C -16,-30 34,-26 52,0 C 52,22 14,32 -46,18 Z" fill="#64748B" />}
              {p.kind === "tail" && (
                <g>
                  <path d="M -52,0 C -46,-28 16,-30 52,-14 L 52,14 C 16,30 -46,28 -52,0 Z" fill="#92400E" />
                  <path d="M -30,-12 L 32,12 M -30,12 L 32,-12" stroke="#FEF08A" strokeWidth={2.6} opacity={0.75} />
                </g>
              )}
              {p.kind === "foot" && (
                <path d="M -14,-38 L -44,28 L -14,20 L 0,34 L 14,20 L 44,28 L 14,-38 Z" fill="#2DD4BF" />
              )}
            </g>
            <text x={0} y={88} textAnchor="middle" fill={p.col} fontSize={27} fontWeight={900} fontFamily={FONT}>
              {p.title}
            </text>
            <text x={0} y={132} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
              {p.sub}
            </text>
          </g>
        ))}

        {/* Right Result Card: Hoax? */}
        <g transform={`translate(1612, 468) scale(${pop.toFixed(3)})`}>
          <rect x={-148} y={-188} width={296} height={376} rx={32} fill="#450A0A" stroke="#EF4444" strokeWidth={5.5} />
          <circle cx={0} cy={-46} r={76} fill="#7F1D1D" stroke="#FCA5A5" strokeWidth={4} />
          <text x={0} y={-18} textAnchor="middle" fill="#FEF08A" fontSize={82} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
          <text x={0} y={86} textAnchor="middle" fill="#FEF08A" fontSize={27} fontWeight={900} fontFamily={FONT}>
            ĐỒ GIẢ?
          </text>
          <text x={0} y={128} textAnchor="middle" fill="#FECACA" fontSize={20} fontWeight={700} fontFamily={FONT}>
            George Shaw 1799
          </text>
        </g>

        <SafePill
          cx={960}
          cy={752}
          text="1799: Nghi án khâu ghép 3 loài vật để trêu Bảo tàng Anh!"
          fontSize={22}
          fill="#78350F"
          stroke="#FACC15"
          textColor="#FEF08A"
        />
      </g>
    );
  }

  // Step 1 (Beat 5): British Museum inspection scissors + green stamp "0 đường chỉ • Sinh vật thật 100% ✓"
  const snip = Math.sin(frame * 0.14) * 9;
  return (
    <g id="platy-visual-1799-hoax-step1">
      <BottomSubtitleContrastBand accent="#10B981" />

      {/* Left Card: Inspection Scissors */}
      <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-315} y={-205} width={630} height={410} rx={36} fill="#FFFFFF" stroke="#B45309" strokeWidth={5} />
        <text x={0} y={-144} textAnchor="middle" fill="#92400E" fontSize={27} fontWeight={900} fontFamily={FONT}>
          KIỂM ĐỊNH BẢO TÀNG ANH (1799)
        </text>
        {/* Crisp Vector Scissors opening & closing gently */}
        <g transform="translate(0, -18)" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
          <g transform={`rotate(${(-16 - snip).toFixed(1)})`}>
            <path d="M -85,0 L 95,-14 L 84,8 L -85,12 Z" fill="#CBD5E1" />
            <circle cx={-105} cy={12} r={24} fill="none" stroke="#B45309" strokeWidth={9} />
          </g>
          <g transform={`rotate(${(16 + snip).toFixed(1)})`}>
            <path d="M -85,0 L 95,14 L 84,-8 L -85,-12 Z" fill="#94A3B8" />
            <circle cx={-105} cy={-12} r={24} fill="none" stroke="#D97706" strokeWidth={9} />
          </g>
          <circle cx={-18} cy={0} r={8} fill="#FACC15" />
        </g>
        <SafePill
          cx={0}
          cy={138}
          text="Rạch thử quanh mỏ tìm vết chỉ khâu"
          fontSize={21}
          height={52}
          fill="#FEF3C7"
          stroke="#D97706"
          textColor="#92400E"
          minWidth={450}
          padEachSide={38}
        />
      </g>

      {/* Center Bold Green Arrow */}
      <g transform="translate(960, 470)">
        <line x1={-56} y1={0} x2={34} y2={0} stroke="#059669" strokeWidth={11} strokeLinecap="round" />
        <polygon points="62,0 26,-24 26,24" fill="#059669" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>

      {/* Right Card: Official Green Stamp "0 đường chỉ • Sinh vật thật 100%" */}
      <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-315} y={-205} width={630} height={410} rx={36} fill="#0F172A" stroke="#10B981" strokeWidth={5.5} />
        <g transform="translate(0, -34) rotate(-6)">
          <circle cx={0} cy={0} r={104} fill="#064E3B" stroke="#34D399" strokeWidth={6} />
          <circle cx={0} cy={0} r={86} fill="none" stroke="#6EE7B7" strokeWidth={3} strokeDasharray="10 8" />
          <path d="M -38,2 L -10,30 L 42,-28" fill="none" stroke="#4ADE80" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x={0} y={118} textAnchor="middle" fill="#4ADE80" fontSize={30} fontWeight={900} fontFamily={FONT}>
          SINH VẬT THẬT 100%
        </text>
        <text x={0} y={160} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={700} fontFamily={FONT}>
          Hoàn toàn không có đường chỉ khâu
        </text>
      </g>

      <SafePill
        cx={960}
        cy={752}
        leadingIcon="check"
        text="0 đường chỉ khâu • Hàng thật tự nhiên 100%"
        fontSize={22}
        fill="#064E3B"
        stroke="#34D399"
        textColor="#ECFDF5"
      />
    </g>
  );
};

/* ============================================================================
 * 2. PLATY_ELECTRO_RADAR (2 steps, LAVENDER_NIGHT) — Beat 9 & Beat 10
 * ========================================================================== */

export const PlatyElectroRadarVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const pulse = 0.72 + Math.sin(frame * 0.16) * 0.28;

  if (activeStep === 0) {
    // Beat 9: Macro bill sensor grid — 40,000 electroreceptors (cyan) + 60,000 mechanoreceptors (gold)
    return (
      <g id="platy-visual-electro-radar-step0">
        <BottomSubtitleContrastBand accent="#38BDF8" />

        {/* Left: Zoomed Bill Sensor Checkerboard */}
        <g transform={`translate(620, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-340} y={-208} width={680} height={416} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <text x={0} y={-148} textAnchor="middle" fill="#BAE6FD" fontSize={27} fontWeight={900} fontFamily={FONT}>
            BẢN ĐỒ CẢM BIẾN TRÊN CHIẾC MỎ
          </text>
          {/* Large Stylized Duck Bill Silhouette */}
          <path
            d="M -215,-22 C -175,-95 165,-95 225,-12 C 240,26 195,95 0,98 C -185,95 -235,34 -215,-22 Z"
            fill="#334155"
            stroke="#94A3B8"
            strokeWidth={5}
          />
          {/* Alternating Checkerboard Rows of Cyan (Electro) + Gold (Pressure) Sensors */}
          {[-140, -84, -28, 28, 84, 140].map((sx, xi) =>
            [-36, 4, 44].map((sy, yi) => {
              const isElectro = (xi + yi) % 2 === 0;
              return (
                <g key={`${xi}_${yi}`} transform={`translate(${sx}, ${sy})`} opacity={isElectro ? pulse : 0.85}>
                  <circle cx={0} cy={0} r={12} fill={isElectro ? "#38BDF8" : "#FACC15"} opacity={0.26} stroke="none" />
                  <circle cx={0} cy={0} r={6} fill={isElectro ? "#38BDF8" : "#FACC15"} stroke="#0F172A" strokeWidth={2} />
                </g>
              );
            })
          )}
          <text x={0} y={160} textAnchor="middle" fill="#94A3B8" fontSize={21} fontWeight={800} fontFamily={FONT}>
            Sắp xếp dày đặc theo dải dọc toàn bộ bề mặt mỏ
          </text>
        </g>

        {/* Right: Dual Stat Cards (40,000 Electro + 60,000 Pressure) */}
        <g transform={`translate(1355, 362) scale(${pop.toFixed(3)})`}>
          <rect x={-305} y={-94} width={610} height={188} rx={30} fill="#082F49" stroke="#38BDF8" strokeWidth={5} />
          <text x={0} y={-14} textAnchor="middle" fill="#38BDF8" fontSize={54} fontWeight={900} fontFamily={FONT}>
            40.000
          </text>
          <text x={0} y={48} textAnchor="middle" fill="#E0F2FE" fontSize={25} fontWeight={800} fontFamily={FONT}>
            Cảm biến điện (Electroreceptors)
          </text>
        </g>

        <g transform={`translate(1355, 578) scale(${pop.toFixed(3)})`}>
          <rect x={-305} y={-94} width={610} height={188} rx={30} fill="#422006" stroke="#FACC15" strokeWidth={5} />
          <text x={0} y={-14} textAnchor="middle" fill="#FACC15" fontSize={54} fontWeight={900} fontFamily={FONT}>
            60.000
          </text>
          <text x={0} y={48} textAnchor="middle" fill="#FEF9C3" fontSize={25} fontWeight={800} fontFamily={FONT}>
            Cảm biến áp suất (Mechanoreceptors)
          </text>
        </g>

        <SafePill
          cx={960}
          cy={752}
          leadingIcon="bolt"
          text="Tổng ~100.000 cảm biến siêu nhạy — Siêu máy tính ngay trước mặt!"
          fontSize={22}
          fill="#0F172A"
          stroke="#38BDF8"
          textColor="#BAE6FD"
        />
      </g>
    );
  }

  // Step 1 (Beat 10): 3D Electro-Radar Coordinate Grid Locking Onto Buried Shrimp!
  const sweep = (frame * 3) % 140;
  return (
    <g id="platy-visual-electro-radar-step1">
      <BottomSubtitleContrastBand accent="#38BDF8" />

      <g transform="translate(960, 472)">
        <rect x={-710} y={-212} width={1420} height={424} rx={38} fill="#071526" stroke="#38BDF8" strokeWidth={5} />
        {/* Crisp 3D Sonar Coordinate Grid */}
        <g stroke="#0EA5E9" strokeWidth={1.6} opacity={0.22}>
          {[-560, -420, -280, -140, 0, 140, 280, 420, 560].map((gx) => (
            <line key={gx} x1={gx} y1={-195} x2={gx} y2={195} />
          ))}
          {[-120, -40, 40, 120].map((gy) => (
            <line key={gy} x1={-690} y1={gy} x2={690} y2={gy} />
          ))}
        </g>
        {/* Dark Mud Layer at Bottom Inside Radar */}
        <path d="M -706,115 Q -220,86 240,120 T 706,105 L 706,208 L -706,208 Z" fill="#1E293B" stroke="none" />

        {/* Left: Blind-diving Platypus emitting sweeping cyan arcs */}
        <CutePlatypus x={-320} y={-12} scale={1.38} frame={frame} pose="blind_dive" accessory="eucalyptus_leaf_badge" />

        {/* 3D Distance Vector Arc connecting bill to buried shrimp */}
        <line x1={-75} y1={14} x2={360} y2={76} stroke="#38BDF8" strokeWidth={4.5} strokeDasharray="12 10" />
        <SafePill
          cx={145}
          cy={-44}
          text="ĐO TỌA ĐỘ 3D: 12 CM"
          fontSize={20}
          height={46}
          fill="#0C4A6E"
          stroke="#38BDF8"
          textColor="#E0F2FE"
          minWidth={280}
          padEachSide={32}
        />

        {/* Right: Locked Target Reticle Over Hidden Shrimp Under Mud */}
        <g transform="translate(425, 76)">
          <circle cx={0} cy={0} r={44 + (sweep % 48)} fill="none" stroke="#FACC15" strokeWidth={3} opacity={0.45} />
          <circle cx={0} cy={0} r={74} fill="none" stroke="#4ADE80" strokeWidth={4} strokeDasharray="18 12" />
          <line x1={-92} y1={0} x2={-62} y2={0} stroke="#4ADE80" strokeWidth={4.5} />
          <line x1={62} y1={0} x2={92} y2={0} stroke="#4ADE80" strokeWidth={4.5} />
          <line x1={0} y1={-92} x2={0} y2={-62} stroke="#4ADE80" strokeWidth={4.5} />
          <line x1={0} y1={62} x2={0} y2={92} stroke="#4ADE80" strokeWidth={4.5} />
          <CuteCreekShrimp x={0} y={0} scale={0.95} frame={frame} showElectricPulse={false} />
        </g>

        {/* Top-Right Locked Status Badge */}
        <SafePill
          cx={460}
          cy={-136}
          leadingIcon="check"
          text="KHÓA MỤC TIÊU 3D"
          fontSize={20}
          height={48}
          fill="#064E3B"
          stroke="#4ADE80"
          textColor="#A7F3D0"
          minWidth={300}
          padEachSide={32}
        />
      </g>

      <SafePill
        cx={960}
        cy={752}
        leadingIcon="check"
        text="Đóng kín mắt, tai & mũi — Vẫn định vị 3D chính xác từng cú co cơ!"
        fontSize={22}
        fill="#064E3B"
        stroke="#4ADE80"
        textColor="#ECFDF5"
      />
    </g>
  );
};

/* ============================================================================
 * 3. PLATY_VENOM_SPUR (3 steps, LAVENDER_NIGHT / MINT_FRESH) — Beat 12, 13, 14
 * ========================================================================== */

export const PlatyVenomSpurVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 12: Anatomy of Male Hind-Leg Venom Spur (~1.5 cm linked to thigh crural gland, max 4 mL)
    const flow = (frame * 2.5) % 80;
    return (
      <g id="platy-visual-venom-spur-step0">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {/* Left: Detailed Anatomical Diagram of Thigh Venom Gland -> Duct -> 1.5 cm Hollow Spur */}
        <g transform={`translate(620, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-340} y={-208} width={680} height={416} rx={36} fill="#0F172A" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-148} textAnchor="middle" fill="#FECACA" fontSize={27} fontWeight={900} fontFamily={FONT}>
            GIẢI PHẪU CỰA ĐỘC CHÂN SAU (CON ĐỰC)
          </text>
          {/* Stylized Hind Leg Silhouette */}
          <path d="M -210,-75 C -115,-85 -35,-40 15,35 L 145,58 C 175,78 155,115 95,112 L -55,88 C -135,72 -215,15 -210,-75 Z" fill="#4E342E" stroke="#94A3B8" strokeWidth={4} />
          {/* Kidney-Shaped Thigh Crural Venom Gland */}
          <ellipse cx={-118} cy={-16} rx={58} ry={34} transform="rotate(14 -118 -16)" fill="#9333EA" stroke="#F472B6" strokeWidth={4} />
          <text x={-118} y={-10} textAnchor="middle" fill="#FAF5FF" fontSize={18} fontWeight={900} fontFamily={FONT}>
            TUYẾN ĐỘC
          </text>
          {/* Venom Duct Carrying Drops Down To Spur */}
          <path d="M -62,-4 Q 10,14 68,54" fill="none" stroke="#F43F5E" strokeWidth={7} strokeLinecap="round" />
          <circle cx={-55 + flow * 1.45} cy={-2 + flow * 0.68} r={6} fill="#FEF08A" stroke="none" />
          {/* Sharp 1.5 cm Hollow Calcaneus Spur */}
          <path d="M 65,48 L 190,14 L 84,74 Z" fill="#FEF08A" stroke="#EF4444" strokeWidth={4.5} strokeLinejoin="round" />
          <circle cx={194} cy={12} r={8} fill="#EF4444" stroke="none" />
          <SafePill cx={152} cy={-44} text="Cựa rỗng ~1,5 cm" fontSize={19} height={44} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FEF08A" minWidth={230} padEachSide={26} />
        </g>

        {/* Right: Key Seasonal Venom Facts */}
        <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-305} y={-208} width={610} height={416} rx={36} fill="#450A0A" stroke="#F87171" strokeWidth={5} />
          <text x={0} y={-136} textAnchor="middle" fill="#FCA5A5" fontSize={26} fontWeight={900} fontFamily={FONT}>
            VŨ KHÍ MÙA SINH SẢN
          </text>
          <text x={0} y={-20} textAnchor="middle" fill="#FACC15" fontSize={78} fontWeight={900} fontFamily={FONT}>
            Tối đa 4 ml
          </text>
          <text x={0} y={44} textAnchor="middle" fill="#FECACA" fontSize={25} fontWeight={800} fontFamily={FONT}>
            lượng nọc độc tích trữ ở tuyến đùi
          </text>
          <SafePill cx={0} cy={132} text="Chỉ con đực trưởng thành mới có cựa độc!" fontSize={20} height={50} fill="#7F1D1D" stroke="#FACC15" textColor="#FEF08A" minWidth={480} padEachSide={30} />
        </g>

        <SafePill cx={960} cy={752} text="Một trong rất ít loài động vật có vú sở hữu nọc độc tự nhiên!" fontSize={22} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FEF08A" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 13: Intense Pain Gauge + Crossed-out Morphine Syringe ("Kháng Morphine • Đau kéo dài nhiều ngày!")
    const shake = Math.sin(frame * 0.45) * 4;
    return (
      <g id="platy-visual-venom-spur-step1">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {/* Left: Pain Gauge Redlining */}
        <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-315} y={-208} width={630} height={416} rx={36} fill="#0F172A" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-146} textAnchor="middle" fill="#FECACA" fontSize={27} fontWeight={900} fontFamily={FONT}>
            MỨC ĐỘ CƠN ĐAU DO NỌC ĐỘC
          </text>
          {/* Semicircular Pain Meter */}
          <g transform="translate(0, 32)">
            <path d="M -165,0 A 165,165 0 0,1 -82,-143" fill="none" stroke="#4ADE80" strokeWidth={28} />
            <path d="M -82,-143 A 165,165 0 0,1 82,-143" fill="none" stroke="#FACC15" strokeWidth={28} />
            <path d="M 82,-143 A 165,165 0 0,1 165,0" fill="none" stroke="#EF4444" strokeWidth={28} />
            {/* Needle redlining right */}
            <g transform={`rotate(${(74 + shake).toFixed(1)})`}>
              <polygon points="-8,10 8,10 0,-142" fill="#FEF08A" stroke={INK} strokeWidth={3} />
              <circle cx={0} cy={0} r={18} fill="#EF4444" stroke="#FFFFFF" strokeWidth={4} />
            </g>
          </g>
          <SafePill cx={0} cy={138} text="Cơn đau dữ dội kéo dài nhiều ngày!" fontSize={21} height={50} fill="#7F1D1D" stroke="#EF4444" textColor="#FECACA" minWidth={440} padEachSide={32} />
        </g>

        {/* Right: Crossed-Out Morphine Syringe */}
        <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-315} y={-208} width={630} height={416} rx={36} fill="#450A0A" stroke="#FACC15" strokeWidth={5} />
          <text x={0} y={-146} textAnchor="middle" fill="#FEF08A" fontSize={27} fontWeight={900} fontFamily={FONT}>
            THUỐC GIẢM ĐAU MORPHINE
          </text>
          {/* Pure Vector Syringe with Red Prohibition Slash */}
          <g transform="translate(0, -16)">
            <g transform="rotate(-32)" stroke="#FFFFFF" strokeWidth={4} strokeLinejoin="round">
              <rect x={-82} y={-24} width={132} height={48} rx={10} fill="#1E293B" />
              <rect x={-72} y={-16} width={76} height={32} rx={6} fill="#38BDF8" stroke="none" />
              <line x1={-118} y1={0} x2={-82} y2={0} strokeWidth={8} />
              <line x1={-118} y1={-22} x2={-118} y2={22} strokeWidth={8} />
              <line x1={50} y1={0} x2={115} y2={0} strokeWidth={5} />
            </g>
            {/* Red Prohibition Ring */}
            <circle cx={0} cy={0} r={104} fill="none" stroke="#EF4444" strokeWidth={13} />
            <line x1={-72} y1={-72} x2={72} y2={72} stroke="#EF4444" strokeWidth={13} strokeLinecap="round" />
          </g>
          <SafePill cx={0} cy={138} text="KHÁNG MORPHINE — KHÔNG CHẶN NỔI!" fontSize={21} height={50} fill="#7F1D1D" stroke="#FACC15" textColor="#FEF08A" minWidth={470} padEachSide={30} />
        </g>

        <SafePill cx={960} cy={752} text="Không gây tử vong cho người — nhưng đau rát vượt cả thuốc giảm đau mạnh!" fontSize={22} fill="#0F172A" stroke="#EF4444" textColor="#FECACA" />
      </g>
    );
  }

  // Step 2 (Beat 14, MINT_FRESH): Split transform Venom -> Stable GLP-1 Hormone for Diabetes Research ✓
  return (
    <g id="platy-visual-venom-spur-step2">
      <BottomSubtitleContrastBand accent="#10B981" />

      {/* Left: Venom Molecule */}
      <g transform={`translate(545, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-315} y={-208} width={630} height={416} rx={36} fill="#FFFFFF" stroke="#EF4444" strokeWidth={5} />
        <text x={0} y={-146} textAnchor="middle" fill="#B91C1C" fontSize={28} fontWeight={900} fontFamily={FONT}>
          NỌC ĐỘC MÙA SINH SẢN
        </text>
        <circle cx={0} cy={-24} r={96} fill="#FEF2F2" stroke="#EF4444" strokeWidth={4.5} />
        {/* Venom Droplet + Spur Vector */}
        <path d="M 0,-86 C 36,-32 48,-4 48,14 A 48,48 0 1,1 -48,14 C -48,-4 -36,-32 0,-86 Z" fill="#EF4444" stroke={INK} strokeWidth={4} />
        <circle cx={-14} cy={14} r={10} fill="#FECACA" stroke="none" />
        <SafePill cx={0} cy={140} text="Chứa hơn 80 loại độc tố tự nhiên" fontSize={21} height={50} fill="#FEE2E2" stroke="#EF4444" textColor="#991B1B" minWidth={420} padEachSide={36} />
      </g>

      {/* Center Emerald Transformation Arrow */}
      <g transform="translate(960, 470)">
        <line x1={-66} y1={0} x2={36} y2={0} stroke="#059669" strokeWidth={12} strokeLinecap="round" />
        <polygon points="68,0 28,-26 28,26" fill="#059669" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>

      {/* Right: Super-Stable GLP-1 Hormone for Diabetes Medicine */}
      <g transform={`translate(1375, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-315} y={-208} width={630} height={416} rx={36} fill="#0F172A" stroke="#10B981" strokeWidth={5.5} />
        <text x={0} y={-146} textAnchor="middle" fill="#6EE7B7" fontSize={28} fontWeight={900} fontFamily={FONT}>
          HORMONE GLP-1 SIÊU BỀN
        </text>
        <circle cx={0} cy={-24} r={96} fill="#064E3B" stroke="#34D399" strokeWidth={4.5} />
        {/* Crisp Vector Capsule + Molecular Ring */}
        <g transform="translate(0, -24) rotate(-25)" stroke={INK} strokeWidth={4}>
          <rect x={-58} y={-26} width={116} height={52} rx={26} fill="#34D399" />
          <path d="M 0,-26 L 32,-26 A 26,26 0 0,1 32,26 L 0,26 Z" fill="#F8FAFC" />
        </g>
        <SafePill cx={0} cy={140} leadingIcon="check" text="Nghiên cứu trị tiểu đường" fontSize={21} height={50} fill="#065F46" stroke="#34D399" textColor="#ECFDF5" minWidth={410} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="check" text="Độc dược biến thành hy vọng mới cho y học điều trị tiểu đường" fontSize={22} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" />
    </g>
  );
};

/* ============================================================================
 * 4. PLATY_EGG_MILK_LAB (3 steps, MINT_FRESH / SKY_BLUE) — Beat 16, 18, 19
 * ========================================================================== */

export const PlatyEggMilkLabVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 16: Evolutionary Convergence Diagram — Egg-Laying + Milk-Nursing -> Monotremes (64px clean vertical gap!)
    return (
      <g id="platy-visual-egg-milk-step0">
        <BottomSubtitleContrastBand accent="#059669" />

        {/* Top Left Branch: Egg Laying (y in [224, 452]) */}
        <g id="platy-b16-top-left-card" transform={`translate(470, 338) scale(${pop.toFixed(3)})`}>
          <rect x={-255} y={-114} width={510} height={228} rx={30} fill="#FFFFFF" stroke="#D97706" strokeWidth={5} />
          <path d="M 0,-94 C 28,-94 38,-46 33,-18 C 28,6 -28,6 -33,-18 C -38,-46 -28,-94 0,-94 Z" fill="#FEF3C7" stroke={INK} strokeWidth={4} />
          <text x={0} y={52} textAnchor="middle" fill="#92400E" fontSize={26} fontWeight={900} fontFamily={FONT}>
            ĐẺ TRỨNG (NHƯ BÒ SÁT)
          </text>
          <text x={0} y={88} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Giữ nguyên đặc điểm cổ xưa
          </text>
        </g>

        {/* Top Right Branch: Milk Nursing (y in [224, 452]) */}
        <g id="platy-b16-top-right-card" transform={`translate(1450, 338) scale(${pop.toFixed(3)})`}>
          <rect x={-255} y={-114} width={510} height={228} rx={30} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <path d="M 0,-94 C 26,-52 35,-30 35,-16 A 35,35 0 1,1 -35,-16 C -35,-30 -26,-52 0,-94 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth={4} />
          <text x={0} y={52} textAnchor="middle" fill="#0369A1" fontSize={26} fontWeight={900} fontFamily={FONT}>
            NUÔI SỮA (NHƯ THÚ)
          </text>
          <text x={0} y={88} textAnchor="middle" fill={INK} fontSize={20} fontWeight={700} fontFamily={FONT}>
            Lông dày &amp; máu nóng chuẩn thú
          </text>
        </g>

        {/* Clean Converging Dashed Arrows across the 64px gap into Center Monotreme Card */}
        <g id="platy-b16-converging-arrows">
          <path d="M 725,388 Q 828,438 846,502" fill="none" stroke="#D97706" strokeWidth={7} strokeDasharray="12 8" strokeLinecap="round" />
          <polygon points="852,514 832,496 856,490" fill="#D97706" stroke="none" />
          <path d="M 1195,388 Q 1092,438 1074,502" fill="none" stroke="#0284C7" strokeWidth={7} strokeDasharray="12 8" strokeLinecap="round" />
          <polygon points="1068,514 1064,490 1088,496" fill="#0284C7" stroke="none" />
        </g>

        {/* Bottom Center Convergence Card (y in [516, 688] — 64px clear below top cards!) */}
        <g id="platy-b16-center-card" transform={`translate(960, 602) scale(${pop.toFixed(3)})`}>
          <rect x={-360} y={-86} width={720} height={172} rx={32} fill="#0F172A" stroke="#10B981" strokeWidth={5.5} />
          <text x={0} y={-28} textAnchor="middle" fill="#4ADE80" fontSize={31} fontWeight={900} fontFamily={FONT}>
            BỘ THÚ ĐƠN HUYỆT (MONOTREMATA)
          </text>
          <text x={0} y={18} textAnchor="middle" fill="#E2E8F0" fontSize={23} fontWeight={800} fontFamily={FONT}>
            Chỉ còn đúng 5 loài trên hơn 6.000 loài thú!
          </text>
          <text x={0} y={54} textAnchor="middle" fill="#99F6E4" fontSize={20} fontWeight={700} fontFamily={FONT}>
            1 loài Thú mỏ vịt + 4 loài Nhím mỏ (Echidna)
          </text>
        </g>

        <SafePill cx={960} cy={754} text="Hội tụ tiến hóa cực hiếm: Giữa bò sát cổ đại & động vật có vú!" fontSize={22} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 18: Golden Ringlet Protein blocking purple bacteria on belly fur surface!
    const bounce = Math.sin(frame * 0.16) * 8;
    return (
      <g id="platy-visual-egg-milk-step1">
        <BottomSubtitleContrastBand accent="#059669" />

        <g transform="translate(960, 470)">
          <rect x={-700} y={-208} width={1400} height={416} rx={36} fill="#0F172A" stroke="#34D399" strokeWidth={5} />
          <text x={0} y={-148} textAnchor="middle" fill="#A7F3D0" fontSize={27} fontWeight={900} fontFamily={FONT}>
            LÁ CHẮN PROTEIN KHÁNG KHUẨN TRÊN LÔNG BỤNG
          </text>

          {/* Left: Clean Protected Milk Surface */}
          <rect x={-640} y={-88} width={360} height={240} rx={24} fill="#064E3B" stroke="#34D399" strokeWidth={3.5} />
          <text x={-460} y={-34} textAnchor="middle" fill="#A7F3D0" fontSize={24} fontWeight={900} fontFamily={FONT}>
            SỮA SẠCH CHO CON NON
          </text>
          {[-540, -460, -380].map((mx, i) => (
            <path key={i} d={`M ${mx},2 C ${mx + 22},38 ${mx + 28},56 ${mx + 28},68 A 28,28 0 1,1 ${mx - 28},68 C ${mx - 28},56 ${mx - 22},38 ${mx},2 Z`} fill="#E0F2FE" stroke="#38BDF8" strokeWidth={3.5} />
          ))}

          {/* Center: Glowing Golden Helical Ringlet Protein Barrier */}
          <g transform="translate(0, 26)">
            <circle cx={0} cy={0} r={118} fill="#FACC15" opacity={0.14} stroke="none" />
            <path
              d="M -22,-95 C 44,-82 44,-34 -22,-22 C 44,-8 44,40 -22,52 C 44,66 44,104 -18,112"
              fill="none"
              stroke="#FACC15"
              strokeWidth={20}
              strokeLinecap="round"
            />
            <path
              d="M -22,-95 C 44,-82 44,-34 -22,-22 C 44,-8 44,40 -22,52 C 44,66 44,104 -18,112"
              fill="none"
              stroke="#FEF9C3"
              strokeWidth={7}
              strokeLinecap="round"
            />
          </g>

          {/* Right: Purple Bacteria Bouncing Back Blocked! */}
          <g transform={`translate(${(390 + bounce).toFixed(1)}, 24)`}>
            {[
              [-95, -62],
              [42, -74],
              [-40, 12],
              [96, 8],
              [-86, 76],
              [46, 74],
            ].map(([bx, by], i) => (
              <g key={i} transform={`translate(${bx}, ${by})`} stroke="#F5D0FE" strokeWidth={3}>
                <circle cx={0} cy={0} r={24} fill="#9333EA" />
                <circle cx={-6} cy={-4} r={3.5} fill="#FEF08A" stroke="none" />
                <circle cx={6} cy={-4} r={3.5} fill="#FEF08A" stroke="none" />
                <line x1={-12} y1={-12} x2={12} y2={12} stroke="#EF4444" strokeWidth={4} />
              </g>
            ))}
            <text x={0} y={136} textAnchor="middle" fill="#F5D0FE" fontSize={22} fontWeight={900} fontFamily={FONT}>
              VI KHUẨN BỊ CHẶN ĐỨNG!
            </text>
          </g>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="shield" text="Sữa rỉ ngoài lông không cần núm vú — nhưng sạch khuẩn tuyệt đối!" fontSize={22} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  // Step 2 (Beat 19, SKY_BLUE): CSIRO (2018) 3D Ringlet Molecule "Shirley Temple" killing superbugs!
  const spin = Math.sin(frame * 0.08) * 10;
  return (
    <g id="platy-visual-egg-milk-step2">
      <BottomSubtitleContrastBand accent="#0284C7" />

      {/* Left: Glowing 3D Ringlet Helix Molecule */}
      <g transform={`translate(570, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-295} y={-208} width={590} height={416} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
        <g transform={`translate(0, -14) rotate(${spin.toFixed(1)})`}>
          <circle cx={0} cy={0} r={126} fill="#FACC15" opacity={0.14} stroke="none" />
          <path
            d="M -60,-105 C 75,-95 75,-28 -60,-18 C 75,-8 75,58 -60,68 C 52,78 65,112 -25,118"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={26}
            strokeLinecap="round"
          />
          <path
            d="M -60,-105 C 75,-95 75,-28 -60,-18 C 75,-8 75,58 -60,68 C 52,78 65,112 -25,118"
            fill="none"
            stroke="#FEF08A"
            strokeWidth={10}
            strokeLinecap="round"
          />
        </g>
        <SafePill cx={0} cy={148} text='CẤU TRÚC XOẮN LỌN "SHIRLEY TEMPLE"' fontSize={19} height={46} fill="#422006" stroke="#FACC15" textColor="#FEF08A" minWidth={460} padEachSide={30} />
      </g>

      {/* Right: CSIRO (2018) Discovery Publication Card */}
      <g transform={`translate(1320, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-355} y={-208} width={710} height={416} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
        <SafePill cx={0} cy={-136} text="VIỆN KHOA HỌC ÚC • CSIRO (2018)" fontSize={21} height={48} fill="#E0F2FE" stroke="#0284C7" textColor="#0369A1" minWidth={490} padEachSide={34} />
        <text x={0} y={-34} textAnchor="middle" fill="#0F172A" fontSize={36} fontWeight={900} fontFamily={FONT}>
          Protein MLP Kháng Khuẩn
        </text>
        <text x={0} y={18} textAnchor="middle" fill="#334155" fontSize={24} fontWeight={700} fontFamily={FONT}>
          Cấu trúc xoắn 3D độc nhất chưa từng thấy
        </text>
        <SafePill cx={0} cy={112} leadingIcon="check" text="Tiêu diệt siêu vi khuẩn kháng thuốc" fontSize={22} height={54} fill="#064E3B" stroke="#10B981" textColor="#ECFDF5" minWidth={480} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="check" text='CSIRO (2018) • Protein "Shirley Temple" • Khắc tinh siêu vi khuẩn' fontSize={22} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
    </g>
  );
};

/* ============================================================================
 * 5. PLATY_WEIRD_ANATOMY (2 steps, SKY_BLUE) — Beat 21 & Beat 22
 * ========================================================================== */

export const PlatyWeirdAnatomyVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const grow = interpolate(frame, [0, 24], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    // Beat 21: X-Ray Digestive Diagram — Esophagus Connects Straight to Intestine (0 Stomach!) + Fat-Storing Tail
    const foodX = -260 + ((frame * 3.8) % 340);
    return (
      <g id="platy-visual-weird-anatomy-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        <g transform="translate(960, 470)">
          <rect x={-710} y={-208} width={1420} height={416} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <text x={0} y={-146} textAnchor="middle" fill="#BAE6FD" fontSize={28} fontWeight={900} fontFamily={FONT}>
            X-QUANG TIÊU HÓA: THỰC QUẢN NỐI THẲNG XUỐNG RUỘT
          </text>

          {/* Stylized X-Ray Platypus Outline */}
          <path d="M -520,25 C -465,-35 -360,-40 -310,-15 C -230,-88 75,-92 175,-20 C 265,-38 430,-30 475,18 C 430,72 265,78 175,55 C 65,98 -220,96 -310,45 C -380,68 -475,62 -520,25 Z" fill="#1E293B" stroke="#38BDF8" strokeWidth={4} />

          {/* Direct Tube: Esophagus -> Straight Into Intestine (No Stomach Pouch!) */}
          <path d="M -320,12 L -50,12 C 15,12 35,34 85,12 C 125,-6 145,28 185,16" fill="none" stroke="#4ADE80" strokeWidth={18} strokeLinecap="round" />
          <circle cx={Math.min(160, foodX)} cy={12} r={10} fill="#FEF08A" stroke="none" />

          {/* Dashed Missing-Stomach Callout */}
          <circle cx={-125} cy={12} r={42} fill="none" stroke="#EF4444" strokeWidth={4.5} strokeDasharray="10 8" />
          <SafePill cx={-125} cy={-96} text="0 DẠ DÀY!" fontSize={21} height={46} fill="#7F1D1D" stroke="#F87171" textColor="#FEF08A" minWidth={210} padEachSide={30} />

          {/* Tail Fat Reserve Highlight */}
          <ellipse cx={335} cy={18} rx={105} ry={34} fill="#FACC15" fillOpacity={0.35} stroke="#FACC15" strokeWidth={4} />
          <text x={335} y={26} textAnchor="middle" fill="#FEF08A" fontSize={22} fontWeight={900} fontFamily={FONT}>
            KHO MỠ DỰ TRỮ
          </text>
          <SafePill cx={335} cy={-96} text="Ăn 20% cân nặng / ngày" fontSize={20} height={46} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" minWidth={300} padEachSide={30} />
        </g>

        <SafePill cx={960} cy={752} text="Thức ăn đi thẳng xuống ruột — toàn bộ năng lượng dự trữ trong đuôi!" fontSize={22} fill="#082F49" stroke="#38BDF8" textColor="#E0F2FE" />
      </g>
    );
  }

  // Step 1 (Beat 22): Sex Chromosome Comparison Bar Chart — Human 2 (XY) vs Male Platypus 10 (5X + 5Y!)
  const hHuman = Math.round(46 * grow);
  const hPlaty = Math.round(215 * grow);
  return (
    <g id="platy-visual-weird-anatomy-step1">
      <BottomSubtitleContrastBand accent="#0284C7" />

      <g transform="translate(960, 472)">
        <rect x={-660} y={-218} width={1320} height={436} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <text id="platy-b22-chart-title" x={0} y={-166} textAnchor="middle" fill="#0369A1" fontSize={28} fontWeight={900} fontFamily={FONT}>
          SO SÁNH SỐ NHIỄM SẮC THỂ GIỚI TÍNH
        </text>
        <line x1={-540} y1={142} x2={540} y2={142} stroke={INK} strokeWidth={4.5} />

        {/* Left Bar: Human (2 — X • Y) */}
        <g transform="translate(-270, 142)">
          <rect x={-95} y={-hHuman} width={190} height={hHuman} rx={12} fill="#38BDF8" stroke={INK} strokeWidth={4} />
          <text x={0} y={-hHuman - 18} textAnchor="middle" fill="#0369A1" fontSize={32} fontWeight={900} fontFamily={FONT}>
            2 (X • Y)
          </text>
          <text x={0} y={42} textAnchor="middle" fill={INK} fontSize={26} fontWeight={900} fontFamily={FONT}>
            CON NGƯỜI
          </text>
        </g>

        {/* Center ×5 Multiplier */}
        <g transform="translate(0, 18)">
          <circle cx={0} cy={0} r={56} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={40} fontWeight={900} fontFamily={FONT}>
            ×5
          </text>
        </g>

        {/* Right Bar: Male Platypus (10 — 5X + 5Y!) — safely >= 54px clear below title! */}
        <g transform="translate(270, 142)">
          <rect x={-110} y={-hPlaty} width={220} height={hPlaty} rx={14} fill="#EC4899" stroke={INK} strokeWidth={4.5} />
          <text x={0} y={-hPlaty - 18} textAnchor="middle" fill="#BE185D" fontSize={32} fontWeight={900} fontFamily={FONT}>
            10 (5X + 5Y!)
          </text>
          <text x={0} y={42} textAnchor="middle" fill="#BE185D" fontSize={26} fontWeight={900} fontFamily={FONT}>
            THÚ MỎ VỊT ĐỰC
          </text>
        </g>
      </g>

      <SafePill cx={960} cy={752} text="Phá vỡ mọi quy tắc di truyền: Mang tới 10 nhiễm sắc thể giới tính!" fontSize={22} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 6. PLATY_UV_GLOW (2 steps, LAVENDER_NIGHT) — Beat 26 & Beat 27
 * ========================================================================== */

export const PlatyUvGlowVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 26: Split Compare — Normal Daylight Brown vs UV Blue-Green (Mammalia 2020 ✓), both strictly clipped!
    return (
      <g id="platy-visual-uv-glow-step0">
        <BottomSubtitleContrastBand accent="#2DD4BF" />

        {/* Left: Normal Daylight (accessory="none" specimen!) */}
        <g transform={`translate(545, 470) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-platy-b26-normal">
              <rect x={-282} y={-186} width={564} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-218} width={640} height={436} rx={36} fill="#FFFFFF" stroke="#92400E" strokeWidth={5} />
          <rect x={-284} y={-188} width={568} height={236} rx={24} fill="#FEF3C7" stroke="#D97706" strokeWidth={3} />
          <g clipPath="url(#clip-platy-b26-normal)">
            <CutePlatypus x={0} y={-68} scale={1.14} frame={frame} pose="curious_float" accessory="none" />
          </g>
          <text x={0} y={98} textAnchor="middle" fill="#78350F" fontSize={29} fontWeight={900} fontFamily={FONT}>
            ÁNH SÁNG THƯỜNG
          </text>
          <SafePill cx={0} cy={156} text="Bộ lông nâu trầm kín đáo" fontSize={21} height={48} fill="#FEF3C7" stroke="#B45309" textColor="#78350F" minWidth={380} padEachSide={36} />
        </g>

        {/* Center VS / UV Switch */}
        <g transform="translate(960, 470)">
          <circle cx={0} cy={0} r={52} fill="#A855F7" stroke="#FFFFFF" strokeWidth={4.5} />
          <text x={0} y={11} textAnchor="middle" fill="#FFFFFF" fontSize={30} fontWeight={900} fontFamily={FONT}>
            UV
          </text>
        </g>

        {/* Right: UV Light Biofluorescence Museum Specimen (Mammalia 2020 — accessory="none" synced with left!) */}
        <g transform={`translate(1375, 470) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-platy-b26-uv">
              <rect x={-282} y={-186} width={564} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-218} width={640} height={436} rx={36} fill="#0F172A" stroke="#2DD4BF" strokeWidth={5.5} />
          <rect x={-284} y={-188} width={568} height={236} rx={24} fill="#09051A" stroke="#A855F7" strokeWidth={3} />
          <g clipPath="url(#clip-platy-b26-uv)">
            <CutePlatypus x={0} y={-62} scale={1.08} frame={frame} pose="uv_glow" accessory="none" />
          </g>
          <text x={0} y={98} textAnchor="middle" fill="#5EEAD4" fontSize={29} fontWeight={900} fontFamily={FONT}>
            DƯỚI ĐÈN TIA CỰC TÍM UV
          </text>
          <SafePill cx={0} cy={156} leadingIcon="check" text="Xanh lam-lục • Mammalia 2020" fontSize={20} height={48} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" minWidth={420} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} text="Hơn 200 năm không ai hay — mãi đến năm 2020 mới tình cờ phát hiện!" fontSize={22} fill="#1E1B4B" stroke="#2DD4BF" textColor="#CCFBF1" />
      </g>
    );
  }

  // Step 1 (Beat 27): UV Wavelength Absorption & Nocturnal Camouflage Hypothesis
  const waveShift = (frame * 2) % 40;
  return (
    <g id="platy-visual-uv-glow-step1">
      <BottomSubtitleContrastBand accent="#A855F7" />

      <g transform="translate(960, 470)">
        <rect x={-700} y={-208} width={1400} height={416} rx={36} fill="#0F172A" stroke="#A855F7" strokeWidth={5} />
        <text x={0} y={-148} textAnchor="middle" fill="#E9D5FF" fontSize={28} fontWeight={900} fontFamily={FONT}>
          CƠ CHẾ HẤP THỤ TIA UV &amp; GIẢ THUYẾT NGỤY TRANG ĐÊM
        </text>

        {/* Left: Incoming Short-Wave Purple UV Rays */}
        <g transform="translate(-410, 12)">
          <rect x={-195} y={-105} width={390} height={210} rx={26} fill="#2E1065" stroke="#C084FC" strokeWidth={4} />
          <text x={0} y={-58} textAnchor="middle" fill="#E9D5FF" fontSize={24} fontWeight={900} fontFamily={FONT}>
            1. TIA UV CHIẾU XUỐNG
          </text>
          {[-14, 24, 62].map((wy, idx) => (
            <path
              key={idx}
              d={`M -140,${wy} Q -105,${wy - 16} -70,${wy} T 0,${wy} T 70,${wy} T 140,${wy}`}
              fill="none"
              stroke="#C084FC"
              strokeWidth={5}
              strokeDasharray="16 8"
              strokeDashoffset={-waveShift}
            />
          ))}
        </g>

        {/* Arrow 1 -> 2 */}
        <g transform="translate(-165, 12)">
          <line x1={-32} y1={0} x2={14} y2={0} stroke="#C084FC" strokeWidth={8} strokeLinecap="round" />
          <polygon points="36,0 10,-16 10,16" fill="#C084FC" stroke="none" />
        </g>

        {/* Center: Fur Absorbing & Converting UV */}
        <g transform="translate(20, 12)">
          <rect x={-160} y={-105} width={320} height={210} rx={26} fill="#134E4A" stroke="#2DD4BF" strokeWidth={4.5} />
          <text x={0} y={-58} textAnchor="middle" fill="#99F6E4" fontSize={24} fontWeight={900} fontFamily={FONT}>
            2. LỚP LÔNG HẤP THỤ
          </text>
          <path d="M -90,56 Q -45,-25 0,56 Q 45,-25 90,56" fill="none" stroke="#5EEAD4" strokeWidth={9} strokeLinecap="round" />
          <text x={0} y={88} textAnchor="middle" fill="#CCFBF1" fontSize={20} fontWeight={800} fontFamily={FONT}>
            Chuyển đổi bước sóng
          </text>
        </g>

        {/* Arrow 2 -> 3 */}
        <g transform="translate(230, 12)">
          <line x1={-32} y1={0} x2={14} y2={0} stroke="#2DD4BF" strokeWidth={8} strokeLinecap="round" />
          <polygon points="36,0 10,-16 10,16" fill="#2DD4BF" stroke="none" />
        </g>

        {/* Right: Night Camouflage Shield vs UV-Sensitive Predators */}
        <g transform="translate(465, 12)">
          <rect x={-190} y={-105} width={380} height={210} rx={26} fill="#064E3B" stroke="#4ADE80" strokeWidth={4} />
          <text x={0} y={-58} textAnchor="middle" fill="#A7F3D0" fontSize={24} fontWeight={900} fontFamily={FONT}>
            3. GIẢM PHẢN XẠ UV
          </text>
          <text x={0} y={6} textAnchor="middle" fill="#FFFFFF" fontSize={23} fontWeight={800} fontFamily={FONT}>
            Ẩn mình trước kẻ săn mồi
          </text>
          <text x={0} y={44} textAnchor="middle" fill="#6EE7B7" fontSize={22} fontWeight={800} fontFamily={FONT}>
            nhạy tia cực tím ban đêm
          </text>
        </g>
      </g>

      <SafePill cx={960} cy={752} text="Giả thuyết khoa học: Hấp thụ tia UV để ngụy trang lúc săn đêm!" fontSize={22} fill="#1E1B4B" stroke="#C084FC" textColor="#F3E8FF" />
    </g>
  );
};

/* ============================================================================
 * 7. PLATY_CRISIS_MAP (3 steps, SOFT_SLATE / MINT_FRESH) — Beat 30, 31, 34
 * ========================================================================== */

export const PlatyCrisisMapVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 30: Eastern Australia & Tasmania Habitat Loss Map (-22% in 30 years • IUCN Near Threatened)
    return (
      <g id="platy-visual-crisis-map-step0">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {/* Left: Stylized Eastern Australia + Tasmania Map with Shrinking Red-Orange Belt */}
        <g transform={`translate(585, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#0F172A" stroke="#F97316" strokeWidth={5} />
          <text x={0} y={-152} textAnchor="middle" fill="#FED7AA" fontSize={26} fontWeight={900} fontFamily={FONT}>
            BẢN ĐỒ MIỀN ĐÔNG ÚC &amp; TASMANIA
          </text>
          {/* Mainland Australia Silhouette */}
          <g transform="translate(-18, 16)">
            <path
              d="M -185,-35 C -170,-115 -65,-135 15,-110 C 65,-130 135,-120 165,-45 C 185,22 155,92 85,105 C 20,115 -40,80 -115,82 C -175,80 -200,25 -185,-35 Z"
              fill="#334155"
              stroke="#94A3B8"
              strokeWidth={4}
            />
            {/* Red-Orange Highlighted Shrinking Eastern River Belt */}
            <path
              d="M 118,-98 C 155,-58 174,12 146,72 C 122,102 88,104 68,94 C 102,52 118,-18 96,-88 Z"
              fill="#EF4444"
              fillOpacity={0.72}
              stroke="#FEF08A"
              strokeWidth={3.5}
            />
            {/* Tasmania Island */}
            <path d="M 88,125 L 136,125 L 122,158 L 96,158 Z" fill="#F97316" stroke="#FEF08A" strokeWidth={3} />
            <text x={182} y={148} textAnchor="start" fill="#FED7AA" fontSize={19} fontWeight={900} fontFamily={FONT}>
              Tasmania
            </text>
          </g>
        </g>

        {/* Right: UNSW 2020 & IUCN Stat Card */}
        <g transform={`translate(1325, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-350} y={-208} width={700} height={416} rx={36} fill="#450A0A" stroke="#EF4444" strokeWidth={5.5} />
          <SafePill cx={0} cy={-142} text="NGHIÊN CỨU UNSW SYDNEY (2020)" fontSize={20} height={46} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FEF08A" minWidth={450} padEachSide={32} />
          <text x={0} y={-2} textAnchor="middle" fill="#FACC15" fontSize={92} fontWeight={900} fontFamily={FONT}>
            -22%
          </text>
          <text x={0} y={62} textAnchor="middle" fill="#FECACA" fontSize={27} fontWeight={800} fontFamily={FONT}>
            vùng sống thu hẹp chỉ trong 30 năm
          </text>
          <SafePill cx={0} cy={142} text="IUCN: Sắp bị đe dọa (Near Threatened)" fontSize={20} height={48} fill="#0F172A" stroke="#F97316" textColor="#FED7AA" minWidth={480} padEachSide={34} />
        </g>

        <SafePill cx={960} cy={752} text="Hơn 1/5 khu vực sông suối từng có Thú mỏ vịt đang biến mất!" fontSize={22} fill="#0F172A" stroke="#EF4444" textColor="#FECACA" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 31: 3 Flat-Vector Threat Cards (Drought & Bushfires, Dams & Pollution, Enclosed Yabby Traps)
    const threats = [
      { x: 425, title: "1. HẠN HÁN & CHÁY RỪNG", sub: "Đại cháy rừng 2019–2020", col: "#EA580C", kind: "fire" },
      { x: 960, title: "2. ĐẬP NGĂN & Ô NHIỄM", sub: "Cắt đứt dòng chảy tự nhiên", col: "#D97706", kind: "dam" },
      { x: 1495, title: "3. LƯỚI BẪY TÔM KÍN", sub: "Gây ngạt nước khi lặn kiếm ăn", col: "#DC2626", kind: "trap" },
    ];
    return (
      <g id="platy-visual-crisis-map-step1">
        <BottomSubtitleContrastBand accent="#EA580C" />

        {threats.map((t, idx) => (
          <g key={idx} transform={`translate(${t.x}, 470) scale(${pop.toFixed(3)})`}>
            <rect x={-225} y={-205} width={450} height={410} rx={36} fill="#0F172A" stroke={t.col} strokeWidth={5} />
            <circle cx={0} cy={-56} r={92} fill="#1E293B" stroke={t.col} strokeWidth={4} />
            <g transform="translate(0, -56)" stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
              {t.kind === "fire" && (
                <g>
                  <path d="M 0,-56 C 36,-22 46,16 32,42 C 18,56 -18,56 -32,42 C -46,16 -32,-22 0,-56 Z" fill="#F97316" />
                  <path d="M 0,-18 C 18,4 22,26 12,40 C 4,48 -4,48 -12,40 C -22,26 -18,4 0,-18 Z" fill="#FEF08A" stroke="none" />
                </g>
              )}
              {t.kind === "dam" && (
                <g>
                  <polygon points="-54,40 -26,-44 26,-44 54,40" fill="#64748B" />
                  <rect x={-42} y={-12} width={84} height={14} fill="#94A3B8" stroke="none" />
                  <line x1={-52} y1={-46} x2={52} y2={46} stroke="#EF4444" strokeWidth={7} strokeLinecap="round" />
                </g>
              )}
              {t.kind === "trap" && (
                <g fill="none" stroke="#FCA5A5" strokeWidth={4.5}>
                  <rect x={-52} y={-34} width={104} height={68} rx={12} fill="#450A0A" />
                  <line x1={-26} y1={-34} x2={-26} y2={34} />
                  <line x1={0} y1={-34} x2={0} y2={34} />
                  <line x1={26} y1={-34} x2={26} y2={34} />
                  <line x1={-52} y1={0} x2={52} y2={0} />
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

        <SafePill cx={960} cy={752} text="Ba mối đe dọa trực diện bóp nghẹt dòng sông của Thú mỏ vịt!" fontSize={22} fill="#450A0A" stroke="#F97316" textColor="#FED7AA" />
      </g>
    );
  }

  // Step 2 (Beat 34, MINT_FRESH): Two Luminous Medical Treasure Shields!
  return (
    <g id="platy-visual-crisis-map-step2">
      <BottomSubtitleContrastBand accent="#10B981" />

      {/* Left Medical Shield: Antibacterial Milk Protein */}
      <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
        <g transform="translate(0, -56)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={0} r={96} fill="#E0F2FE" stroke="none" />
          <path d="M 0,-64 L 54,-42 L 48,14 C 42,48 20,66 0,74 C -20,66 -42,48 -48,14 L -54,-42 Z" fill="#0284C7" />
          <path d="M -22,-2 L -6,14 L 26,-20" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#0369A1" fontSize={29} fontWeight={900} fontFamily={FONT}>
          PROTEIN SỮA KHÁNG KHUẨN
        </text>
        <SafePill cx={0} cy={148} leadingIcon="check" text="Chống siêu vi khuẩn kháng thuốc" fontSize={20} height={48} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={450} padEachSide={34} />
      </g>

      {/* Right Medical Shield: GLP-1 Diabetes Hormone */}
      <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
        <g transform="translate(0, -56)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={0} r={96} fill="#ECFDF5" stroke="none" />
          <path d="M 0,-64 L 54,-42 L 48,14 C 42,48 20,66 0,74 C -20,66 -42,48 -48,14 L -54,-42 Z" fill="#059669" />
          <rect x={-10} y={-24} width={20} height={48} rx={5} fill="#FFFFFF" stroke="none" />
          <rect x={-24} y={-10} width={48} height={20} rx={5} fill="#FFFFFF" stroke="none" />
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#047857" fontSize={29} fontWeight={900} fontFamily={FONT}>
          HORMONE GLP-1 SIÊU BỀN
        </text>
        <SafePill cx={0} cy={148} leadingIcon="check" text="Tiềm năng điều trị bệnh tiểu đường" fontSize={20} height={48} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" minWidth={460} padEachSide={34} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="shield" text="Bảo vệ Thú mỏ vịt = Giữ lại kho báu y học quý giá cho nhân loại!" fontSize={22} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
    </g>
  );
};

/* ============================================================================
 * 8. PLATY_POWER_GRID (2 steps, SKY_BLUE / LAVENDER_NIGHT) — Beat 36 & Beat 42
 * ========================================================================== */

export const PlatyPowerGridVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 36 (SKY_BLUE): 2x2 Grid of 4 Superpowers with crisp flat vector icons & >= 36px padding
    const cards = [
      { cx: 565, cy: 368, title: "100.000 CẢM BIẾN ĐIỆN", sub: "Định vị con mồi 3D dưới bùn", col: "#0284C7", bg: "#082F49", kind: "radar" },
      { cx: 1355, cy: 368, title: "CỰA ĐỘC CHÂN SAU", sub: "Cơn đau vượt cả Morphine", col: "#EF4444", bg: "#450A0A", kind: "spur" },
      { cx: 565, cy: 590, title: "ĐẺ TRỨNG & SỮA SẠCH", sub: "Protein diệt siêu vi khuẩn", col: "#059669", bg: "#064E3B", kind: "milk" },
      { cx: 1355, cy: 590, title: "PHÁT SÁNG TIA UV", sub: "Rực rỡ xanh lam-lục trong đêm", col: "#2DD4BF", bg: "#134E4A", kind: "uv" },
    ];
    return (
      <g id="platy-visual-power-grid-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        {cards.map((c, i) => (
          <g key={i} transform={`translate(${c.cx}, ${c.cy}) scale(${pop.toFixed(3)})`}>
            <rect x={-355} y={-92} width={710} height={184} rx={30} fill="#FFFFFF" stroke={c.col} strokeWidth={5} />
            <circle cx={-245} cy={0} r={62} fill={c.bg} stroke={c.col} strokeWidth={4} />
            <g transform="translate(-245, 0)" strokeLinecap="round" strokeLinejoin="round">
              {c.kind === "radar" && (
                <g fill="none" stroke="#38BDF8" strokeWidth={4.5}>
                  <circle cx={0} cy={0} r={14} fill="#38BDF8" stroke="none" />
                  <circle cx={0} cy={0} r={28} />
                  <circle cx={0} cy={0} r={42} strokeDasharray="10 8" />
                </g>
              )}
              {c.kind === "spur" && (
                <g>
                  <polygon points="-24,26 24,26 0,-32" fill="#EF4444" stroke="#FEF08A" strokeWidth={4} />
                  <text x={0} y={18} textAnchor="middle" fill="#FEF08A" fontSize={34} fontWeight={900} fontFamily={FONT}>
                    !
                  </text>
                </g>
              )}
              {c.kind === "milk" && (
                <path d="M 0,-36 C 22,-4 28,12 28,22 A 28,28 0 1,1 -28,22 C -28,12 -22,-4 0,-36 Z" fill="#A7F3D0" stroke="#34D399" strokeWidth={3.5} />
              )}
              {c.kind === "uv" && (
                <g stroke="#5EEAD4" strokeWidth={4.5}>
                  <circle cx={0} cy={0} r={18} fill="#2DD4BF" stroke="none" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <line key={deg} x1={0} y1={-26} x2={0} y2={-38} transform={`rotate(${deg})`} />
                  ))}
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

        <SafePill cx={960} cy={752} text="Bộ kỹ năng 'phá luật' có một không hai trong thế giới động vật!" fontSize={22} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 42, LAVENDER_NIGHT): Split Choice — 3D Electro-Radar vs UV Blue-Green Glow (strictly clipped!)
  return (
    <g id="platy-visual-power-grid-step1">
      <BottomSubtitleContrastBand accent="#FACC15" />

      {/* Left Choice: 3D Electro-Radar */}
      <g transform={`translate(545, 470) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-platy-b42-left">
            <rect x={-292} y={-196} width={584} height={272} rx={26} />
          </clipPath>
        </defs>
        <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
        <rect x={-292} y={-196} width={584} height={272} rx={26} fill="#071526" />
        <g clipPath="url(#clip-platy-b42-left)">
          <CutePlatypus x={-35} y={-56} scale={1.18} frame={frame} pose="blind_dive" accessory="eucalyptus_leaf_badge" />
        </g>
        <SafePill cx={0} cy={144} leadingIcon="bolt" text="MỎ DÒ ĐIỆN 3D TRONG BÓNG TỐI" fontSize={19} height={52} fill="#082F49" stroke="#38BDF8" textColor="#BAE6FD" minWidth={440} padEachSide={36} />
      </g>

      {/* Center Vietnamese "HOẶC" Badge */}
      <g id="v24-platy-b42-hoac-badge" transform="translate(960, 470)">
        <circle cx={0} cy={0} r={62} fill="#FACC15" stroke={INK} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={28} fontWeight={900} fontFamily={FONT}>
          HOẶC
        </text>
      </g>

      {/* Right Choice: UV Biofluorescence */}
      <g transform={`translate(1375, 470) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-platy-b42-right">
            <rect x={-292} y={-196} width={584} height={272} rx={26} />
          </clipPath>
        </defs>
        <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#0F172A" stroke="#2DD4BF" strokeWidth={5.5} />
        <rect x={-292} y={-196} width={584} height={272} rx={26} fill="#09051A" />
        <g clipPath="url(#clip-platy-b42-right)">
          <CutePlatypus x={0} y={-56} scale={1.16} frame={frame} pose="uv_glow" accessory="eucalyptus_leaf_badge" />
        </g>
        <SafePill cx={0} cy={144} leadingIcon="uv" text="LÔNG PHÁT QUANG DƯỚI TIA UV" fontSize={19} height={52} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" minWidth={440} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} leadingIcon="comment" text="Bình luận siêu năng lực bạn muốn mượn nhất nhé!" fontSize={22} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 9. PLATY_TEAM_5_SHOWCASE (2 steps, LAVENDER_NIGHT) — Beat 38 & Beat 39
 * ========================================================================== */

export const PlatyTeam5ShowcaseVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 38: Episodes 1–3 Trio Medallions (Tardigrade, Mantis Shrimp, Immortal Jellyfish) — strictly clipped with >= 18px top margin!
    return (
      <g id="platy-visual-team5-step0">
        <BottomSubtitleContrastBand accent="#38BDF8" />

        {/* 1. Tardigrade */}
        <g transform={`translate(435, 455) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-platy-b38-tardi">
              <circle cx={0} cy={0} r={144} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={148} fill="#0F172A" stroke="#FACC15" strokeWidth={5.5} />
          <g clipPath="url(#clip-platy-b38-tardi)">
            <CuteTardigrade x={0} y={32} scale={1.06} frame={frame} tunState="active" accessory="scarf_yellow" />
          </g>
          <SafePill cx={0} cy={176} text="1. GẤU NƯỚC" fontSize={22} height={50} fill="#422006" stroke="#FACC15" textColor="#FEF08A" minWidth={250} padEachSide={36} />
          <text x={0} y={226} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Sống ngoài vũ trụ
          </text>
        </g>

        {/* 2. Mantis Shrimp */}
        <g transform={`translate(960, 455) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-platy-b38-mantis">
              <circle cx={0} cy={0} r={144} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={148} fill="#0F172A" stroke="#F97316" strokeWidth={5.5} />
          <g clipPath="url(#clip-platy-b38-mantis)">
            <CuteMantisShrimp x={-16} y={26} scale={0.74} frame={frame} pose="punch" accessory="headband_red" hideEmotionBadge={true} />
          </g>
          <SafePill cx={0} cy={176} text="2. TÔM TÍCH" fontSize={22} height={50} fill="#431407" stroke="#F97316" textColor="#FED7AA" minWidth={250} padEachSide={36} />
          <text x={0} y={226} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Đấm sôi nước biển
          </text>
        </g>

        {/* 3. Immortal Jellyfish (compact scale 0.52 & raised y=-26 so star_halo + all tentacles stay comfortably inside r=144!) */}
        <g transform={`translate(1485, 455) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-platy-b38-jelly">
              <circle cx={0} cy={0} r={144} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={148} fill="#0F172A" stroke="#C084FC" strokeWidth={5.5} />
          <g clipPath="url(#clip-platy-b38-jelly)">
            <CuteImmortalJelly x={0} y={-26} scale={0.52} frame={frame} pose="front_float" accessory="star_halo" />
          </g>
          <SafePill cx={0} cy={176} text="3. SỨA BẤT TỬ" fontSize={22} height={50} fill="#2E1065" stroke="#C084FC" textColor="#F3E8FF" minWidth={270} padEachSide={36} />
          <text x={0} y={226} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Tua ngược thời gian
          </text>
        </g>

        <SafePill cx={960} cy={756} text="Đội hình phá luật tự nhiên — Kênh Hóa Ra Vậy (Tập 1 ➔ Tập 3)" fontSize={22} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
      </g>
    );
  }

  // Step 1 (Beat 39): Episodes 4 & 5 Two Hero Cards (Axolotl vs UV Platypus — strictly clipped!)
  return (
    <g id="platy-visual-team5-step1">
      <BottomSubtitleContrastBand accent="#2DD4BF" />

      {/* Left Hero: Ep 4 Axolotl */}
      <g transform={`translate(565, 468) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-platy-b39-axo">
            <rect x={-292} y={-188} width={584} height={240} rx={24} />
          </clipPath>
        </defs>
        <rect x={-325} y={-216} width={650} height={432} rx={36} fill="#FFFFFF" stroke="#EC4899" strokeWidth={5.5} />
        <rect x={-292} y={-188} width={584} height={240} rx={24} fill="#1E1B4B" />
        <g clipPath="url(#clip-platy-b39-axo)">
          <CuteAxolotl x={0} y={-62} scale={1.12} frame={frame} pose="blastema_glow" emotion="happy" accessory="lotus_leaf_cap" />
        </g>
        <text x={0} y={102} textAnchor="middle" fill="#BE185D" fontSize={30} fontWeight={900} fontFamily={FONT}>
          4. KỲ GIÔNG AXOLOTL
        </text>
        <SafePill cx={0} cy={158} leadingIcon="check" text="Tái sinh cả tim & não — 0 sẹo" fontSize={19} height={48} fill="#831843" stroke="#F472B6" textColor="#FCE7F3" minWidth={420} padEachSide={36} />
      </g>

      {/* Right Hero: Ep 5 UV Platypus */}
      <g transform={`translate(1355, 468) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-platy-b39-platy">
            <rect x={-292} y={-188} width={584} height={240} rx={24} />
          </clipPath>
        </defs>
        <rect x={-325} y={-216} width={650} height={432} rx={36} fill="#0F172A" stroke="#2DD4BF" strokeWidth={5.5} />
        <rect x={-292} y={-188} width={584} height={240} rx={24} fill="#09051A" />
        <g clipPath="url(#clip-platy-b39-platy)">
          <CutePlatypus x={0} y={-62} scale={1.1} frame={frame} pose="uv_glow" emotion="happy" accessory="eucalyptus_leaf_badge" />
        </g>
        <text x={0} y={102} textAnchor="middle" fill="#5EEAD4" fontSize={30} fontWeight={900} fontFamily={FONT}>
          5. THÚ MỎ VỊT
        </text>
        <SafePill cx={0} cy={158} leadingIcon="check" text="Đẻ trứng • Cựa độc • Phát sáng UV" fontSize={19} height={48} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" minWidth={440} padEachSide={36} />
      </g>

      <SafePill cx={960} cy={752} text="5 mảnh ghép khó tin nhất của sự sống trên Trái Đất!" fontSize={22} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 10. PLATY_MOLE_RAT_TEASER (6 color-alternating steps) — Beat 45..50
 * ========================================================================== */

export const PlatyMoleRatTeaserVisual: React.FC<PlatyVisualProps> = (props) => {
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
    // Beat 45 (SKY_BLUE): Flight Path Map from Australia -> East Africa!
    return (
      <g id="platy-visual-mole-rat-step0">
        <BottomSubtitleContrastBand accent="#0284C7" />

        <g transform="translate(960, 470)">
          <rect x={-720} y={-215} width={1440} height={430} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          {/* Stylized Indian Ocean Continents: East Africa (Left) & Australia (Right) */}
          <g fill="#1E293B" stroke="#475569" strokeWidth={3.5}>
            {/* East Africa */}
            <path d="M -565,-145 C -470,-160 -370,-105 -355,-15 C -345,55 -405,145 -465,165 C -525,155 -590,70 -595,-25 C -600,-85 -590,-130 -565,-145 Z" />
            {/* Australia */}
            <path d="M 325,-15 C 405,-75 540,-62 590,22 C 608,95 545,158 438,154 C 350,148 288,88 325,-15 Z" />
          </g>

          {/* Origin: Australia (Clipped Platypus) */}
          <g transform="translate(455, 42)">
            <defs>
              <clipPath id="clip-platy-b45-aus">
                <circle cx={0} cy={0} r={80} />
              </clipPath>
            </defs>
            <circle cx={0} cy={0} r={84} fill="#09051A" stroke="#2DD4BF" strokeWidth={5} />
            <g clipPath="url(#clip-platy-b45-aus)">
              <CutePlatypus x={0} y={2} scale={0.62} frame={frame} pose="uv_glow" accessory="eucalyptus_leaf_badge" />
            </g>
            <SafePill cx={0} cy={120} text="SÔNG SUỐI ÚC" fontSize={19} height={44} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" minWidth={220} padEachSide={36} />
          </g>

          {/* Destination: East Africa Underground (?) */}
          <g transform="translate(-455, 34)">
            <circle cx={0} cy={0} r={104} fill="#FACC15" opacity={0.14} stroke="none" />
            <circle cx={0} cy={0} r={82} fill="#1C120C" stroke="#FACC15" strokeWidth={5.5} strokeDasharray="14 10" />
            <text x={0} y={26} textAnchor="middle" fill="#FACC15" fontSize={86} fontWeight={900} fontFamily={FONT}>
              ?
            </text>
            <SafePill cx={0} cy={120} text="LÒNG ĐẤT ĐÔNG PHI" fontSize={19} height={44} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" minWidth={250} padEachSide={36} />
          </g>

          {/* Dashed Golden Flight Arc + Crisp Visible Arrowhead Rendered ABOVE Circles Pointing Into East Africa! */}
          <g id="platy-b45-flight-arrow">
            <path d="M 396,-24 Q 0,-195 -356,-26" fill="none" stroke="#FACC15" strokeWidth={7} strokeDasharray="18 14" strokeLinecap="round" />
            <polygon points="-384,-13 -358,-46 -342,-12" fill="#FACC15" stroke="#0F172A" strokeWidth={3} strokeLinejoin="round" />
          </g>
        </g>

        <SafePill cx={960} cy={752} text="Bay thẳng sang thành phố ngầm dưới lòng đất Đông Phi!" fontSize={22} fill="#082F49" stroke="#38BDF8" textColor="#E0F2FE" />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 46 (LAVENDER_NIGHT): Mole-Rat Silhouette in Deep Tunnel + Wide Circular Badge (r=182, 3 clean lines!)
    return (
      <g id="platy-visual-mole-rat-step1">
        <BottomSubtitleContrastBand accent="#FACC15" />

        {/* Left: Deep Underground Tunnel Frame with Golden-Rimmed Mole-Rat Silhouette */}
        <g transform="translate(650, 472)">
          <defs>
            <clipPath id="clip-platy-b46-tunnel">
              <rect x={-370} y={-200} width={740} height={400} rx={36} />
            </clipPath>
          </defs>
          <rect x={-370} y={-200} width={740} height={400} rx={36} fill="#1C120C" stroke="#F59E0B" strokeWidth={5} />
          <g clipPath="url(#clip-platy-b46-tunnel)">
            <path d="M -380,-120 Q 0,-180 380,-120 L 380,-210 L -380,-210 Z" fill="#0F0906" stroke="none" />
            <path d="M -380,115 Q 0,88 380,115 L 380,210 L -380,210 Z" fill="#2B1B12" stroke="#78350F" strokeWidth={4} />
            <MoleRatSilhouetteHero x={-10} y={10} scale={1.72} frame={frame} variant="silhouette" />
          </g>
        </g>

        {/* Right: Enlarged Circular Badge (r=184, inner r=164 -> generous >= 40px chord margin on all 3 lines!) */}
        <g id="v24-platy-b46-ep17-badge" transform={`translate(1375, 472) scale(${pop.toFixed(3)})`}>
          <circle cx={0} cy={0} r={206} fill="#FACC15" opacity={0.12} stroke="none" />
          <circle cx={0} cy={0} r={184} fill="#0F172A" stroke="#FACC15" strokeWidth={6} />
          <circle cx={0} cy={0} r={164} fill="none" stroke="#F59E0B" strokeWidth={3} strokeDasharray="12 10" />
          <text x={0} y={-52} textAnchor="middle" fill="#FACC15" fontSize={26} fontWeight={900} fontFamily={FONT}>
            TẬP SAU
          </text>
          <text x={0} y={12} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={900} fontFamily={FONT}>
            CHUỘT CHŨI
          </text>
          <text x={0} y={66} textAnchor="middle" fill="#FDE047" fontSize={32} fontWeight={900} fontFamily={FONT}>
            TRỤI LÔNG
          </text>
        </g>

        <SafePill cx={960} cy={752} text="Răng cửa thò ngoài môi để đào đất mà không dính bẩn vào miệng!" fontSize={22} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  if (activeStep === 2) {
    // Beat 47 (WARM_CREAM): Lifespan Bar Chart (~3 Years vs >30 Years • Cancer-Resistant ✓) + DNA Shield
    const hMouse = Math.round(32 * grow);
    const hMoleRat = Math.round(212 * grow);
    return (
      <g id="platy-visual-mole-rat-step2">
        <BottomSubtitleContrastBand accent="#D97706" />

        <g transform="translate(960, 472)">
          <rect x={-670} y={-216} width={1340} height={432} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text id="platy-b47-chart-title" x={0} y={-166} textAnchor="middle" fill="#92400E" fontSize={28} fontWeight={900} fontFamily={FONT}>
            SO SÁNH TUỔI THỌ &amp; KHẢ NĂNG KHÁNG UNG THƯ
          </text>
          <line x1={-550} y1={142} x2={550} y2={142} stroke={INK} strokeWidth={4.5} />

          {/* Left Bar: Ordinary Mouse (~3 years) */}
          <g transform="translate(-300, 142)">
            <rect x={-90} y={-hMouse} width={180} height={hMouse} rx={12} fill="#94A3B8" stroke={INK} strokeWidth={4} />
            <text x={0} y={-hMouse - 16} textAnchor="middle" fill="#475569" fontSize={30} fontWeight={900} fontFamily={FONT}>
              ~3 năm
            </text>
            <text x={0} y={42} textAnchor="middle" fill={INK} fontSize={25} fontWeight={900} fontFamily={FONT}>
              CHUỘT THƯỜNG
            </text>
          </g>

          {/* Center ×10 Badge */}
          <g transform="translate(-30, 14)">
            <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
            <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={38} fontWeight={900} fontFamily={FONT}>
              ×10
            </text>
          </g>

          {/* Right Bar: Naked Mole-Rat (>30 years) */}
          <g transform="translate(215, 142)">
            <rect x={-105} y={-hMoleRat} width={210} height={hMoleRat} rx={14} fill="#10B981" stroke={INK} strokeWidth={4.5} />
            <text x={0} y={-hMoleRat - 18} textAnchor="middle" fill="#047857" fontSize={32} fontWeight={900} fontFamily={FONT}>
              &gt;30 năm!
            </text>
            <text x={0} y={42} textAnchor="middle" fill="#047857" fontSize={25} fontWeight={900} fontFamily={FONT}>
              CHUỘT CHŨI TRỤI LÔNG
            </text>
          </g>

          {/* Far Right Widened Cancer-Resistant Shield Emblem (KHÁNG / UNG THƯ cleanly enclosed!) */}
          <g id="platy-b47-cancer-shield" transform="translate(500, -8)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <path d="M 0,-82 L 96,-54 L 88,18 C 78,60 36,84 0,94 C -36,84 -78,60 -88,18 L -96,-54 Z" fill="#064E3B" stroke="#10B981" strokeWidth={5.5} />
            <text x={0} y={-12} textAnchor="middle" fill="#FEF08A" fontSize={26} fontWeight={900} fontFamily={FONT} stroke="none">
              KHÁNG
            </text>
            <text x={0} y={24} textAnchor="middle" fill="#6EE7B7" fontSize={23} fontWeight={900} fontFamily={FONT} stroke="none">
              UNG THƯ
            </text>
          </g>
        </g>

        <SafePill cx={960} cy={752} leadingIcon="shield" text="Gần như miễn nhiễm ung thư & sống thọ gấp 10 lần chuột thường" fontSize={22} fill="#064E3B" stroke="#34D399" textColor="#ECFDF5" />
      </g>
    );
  }

  if (activeStep === 3) {
    // Beat 48 (LAVENDER_NIGHT): 0% Oxygen Countdown — Human ~3 min vs Naked Mole-Rat 18 min ✓
    return (
      <g id="platy-visual-mole-rat-step3">
        <BottomSubtitleContrastBand accent="#EF4444" />

        {/* Left: Human in 0% Oxygen (~3 min danger) */}
        <g transform={`translate(565, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#450A0A" stroke="#EF4444" strokeWidth={5} />
          <SafePill cx={0} cy={-144} text="MÔI TRƯỜNG 0% OXY • CON NGƯỜI" fontSize={20} height={46} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FECACA" minWidth={450} padEachSide={32} />
          <text x={0} y={10} textAnchor="middle" fill="#F87171" fontSize={86} fontWeight={900} fontFamily={FONT}>
            ~3 PHÚT
          </text>
          <text x={0} y={76} textAnchor="middle" fill="#FECACA" fontSize={25} fontWeight={800} fontFamily={FONT}>
            Tế bào não bắt đầu tổn thương nặng
          </text>
          <SafePill cx={0} cy={146} leadingIcon="cross" text="Mức báo động sinh tử" fontSize={20} height={48} fill="#0F172A" stroke="#EF4444" textColor="#FCA5A5" minWidth={340} padEachSide={36} />
        </g>

        {/* Center 0% O2 Gauge */}
        <g transform="translate(960, 470)">
          <circle cx={0} cy={0} r={60} fill="#0F172A" stroke="#38BDF8" strokeWidth={5.5} />
          <text x={0} y={-4} textAnchor="middle" fill="#38BDF8" fontSize={30} fontWeight={900} fontFamily={FONT}>
            0%
          </text>
          <text x={0} y={26} textAnchor="middle" fill="#BAE6FD" fontSize={22} fontWeight={900} fontFamily={FONT}>
            OXY
          </text>
        </g>

        {/* Right: Naked Mole-Rat (18 Minutes!) */}
        <g transform={`translate(1355, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#0F172A" stroke="#2DD4BF" strokeWidth={5.5} />
          <SafePill cx={0} cy={-144} text="0% OXY • CHUỘT CHŨI TRỤI LÔNG" fontSize={20} height={46} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" minWidth={460} padEachSide={36} />
          <text x={0} y={10} textAnchor="middle" fill="#4ADE80" fontSize={86} fontWeight={900} fontFamily={FONT}>
            18 PHÚT
          </text>
          <text x={0} y={76} textAnchor="middle" fill="#A7F3D0" fontSize={25} fontWeight={800} fontFamily={FONT}>
            Sống khỏe &amp; hồi phục hoàn toàn!
          </text>
          <SafePill cx={0} cy={146} leadingIcon="check" text="Không tổn thương não" fontSize={20} height={48} fill="#064E3B" stroke="#4ADE80" textColor="#ECFDF5" minWidth={340} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} text="Kỷ lục sinh tồn không tưởng trong đường hầm cạn sạch oxy!" fontSize={22} fill="#0F172A" stroke="#2DD4BF" textColor="#CCFBF1" />
      </g>
    );
  }

  if (activeStep === 4) {
    // Beat 49 (MINT_FRESH): Split Engine — Normal Mammal (O2 + Glucose) vs Mole-Rat (0% O2 + Fructose like plants!)
    return (
      <g id="platy-visual-mole-rat-step4">
        <BottomSubtitleContrastBand accent="#059669" />

        {/* Left Engine: Normal Mammal */}
        <g transform={`translate(555, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#FFFFFF" stroke="#64748B" strokeWidth={5} />
          <text x={0} y={-144} textAnchor="middle" fill="#334155" fontSize={29} fontWeight={900} fontFamily={FONT}>
            ĐỘNG VẬT CÓ VÚ THƯỜNG
          </text>
          <circle cx={0} cy={-26} r={88} fill="#F1F5F9" stroke="#64748B" strokeWidth={4.5} />
          <text x={0} y={-32} textAnchor="middle" fill="#0F172A" fontSize={28} fontWeight={900} fontFamily={FONT}>
            OXY +
          </text>
          <text x={0} y={8} textAnchor="middle" fill="#0369A1" fontSize={26} fontWeight={900} fontFamily={FONT}>
            GLUCOSE
          </text>
          <SafePill cx={0} cy={138} leadingIcon="cross" text="Hết oxy ➔ Ngừng tạo năng lượng" fontSize={18} height={50} fill="#FEE2E2" stroke="#EF4444" textColor="#991B1B" minWidth={420} padEachSide={36} />
        </g>

        {/* Center Switch Arrow */}
        <g transform="translate(960, 470)">
          <circle cx={0} cy={0} r={52} fill="#10B981" stroke={INK} strokeWidth={4.5} />
          <text x={0} y={11} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>

        {/* Right Engine: Plant-Mode Fructose! */}
        <g transform={`translate(1365, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-325} y={-208} width={650} height={416} rx={36} fill="#0F172A" stroke="#10B981" strokeWidth={5.5} />
          <text x={0} y={-144} textAnchor="middle" fill="#6EE7B7" fontSize={29} fontWeight={900} fontFamily={FONT}>
            CHUỘT CHŨI TRỤI LÔNG
          </text>
          <circle cx={0} cy={-26} r={88} fill="#064E3B" stroke="#34D399" strokeWidth={4.5} />
          <text x={0} y={-32} textAnchor="middle" fill="#FEF08A" fontSize={26} fontWeight={900} fontFamily={FONT}>
            0% OXY +
          </text>
          <text x={0} y={8} textAnchor="middle" fill="#4ADE80" fontSize={26} fontWeight={900} fontFamily={FONT}>
            FRUCTOSE
          </text>
          <SafePill cx={0} cy={138} leadingIcon="check" text="Chuyển hóa như thực vật nuôi tim & não" fontSize={18} height={50} fill="#065F46" stroke="#34D399" textColor="#ECFDF5" minWidth={440} padEachSide={36} />
        </g>

        <SafePill cx={960} cy={752} leadingIcon="bolt" text="Đổi sang động cơ Fructose không cần oxy — Chiêu thức của thực vật!" fontSize={22} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" />
      </g>
    );
  }

  // Step 5 (Beat 50, SKY_BLUE): Acid Drops & Chili Peppers Bouncing Off Glowing Pain-Proof Skin Shield!
  const deflect = Math.sin(frame * 0.16) * 10;
  return (
    <g id="platy-visual-mole-rat-step5">
      <BottomSubtitleContrastBand accent="#0284C7" />

      <g transform="translate(960, 470)">
        <rect x={-700} y={-208} width={1400} height={416} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
        <text x={0} y={-148} textAnchor="middle" fill="#BAE6FD" fontSize={28} fontWeight={900} fontFamily={FONT}>
          LÀN DA MIỄN NHIỄM CẢM GIÁC ĐAU RÁT
        </text>

        {/* Left: Acid Drop & Red Chili Pepper Bouncing Back — Labels Placed Cleanly Underneath Both Icons! */}
        <g transform={`translate(${(-395 - deflect).toFixed(1)}, 0)`}>
          {/* Green Acid Drop + External Bottom Label */}
          <g id="platy-b50-acid-group" transform="translate(-110, -18)">
            <path d="M 0,-50 C 28,-12 36,10 36,24 A 36,36 0 1,1 -36,24 C -36,10 -28,-12 0,-50 Z" fill="#84CC16" stroke={INK} strokeWidth={3.5} />
            <ellipse cx={-12} cy={18} rx={7} ry={12} transform="rotate(-14 -12 18)" fill="#ECFCCB" opacity={0.72} stroke="none" />
            <text id="platy-b50-acid-label" x={0} y={96} textAnchor="middle" fill="#BEF264" fontSize={23} fontWeight={900} fontFamily={FONT}>
              AXIT
            </text>
          </g>
          {/* Red Chili Vector + External Bottom Label (aligned horizontally with AXIT!) */}
          <g id="platy-b50-chili-group" transform="translate(110, -12)">
            <g transform="rotate(-16)">
              <path d="M -46,-10 C -12,-36 38,-22 62,18 C 20,38 -26,26 -46,-10 Z" fill="#EF4444" stroke={INK} strokeWidth={3.5} />
              <path d="M -26,-10 C 0,-22 26,-14 42,6" fill="none" stroke="#FCA5A5" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
              <path d="M -46,-10 Q -62,-22 -70,-8" fill="none" stroke="#22C55E" strokeWidth={7} strokeLinecap="round" />
            </g>
            <text id="platy-b50-chili-label" x={0} y={90} textAnchor="middle" fill="#FCA5A5" fontSize={23} fontWeight={900} fontFamily={FONT}>
              ỚT CAY
            </text>
          </g>
        </g>

        {/* Center Glowing Protective Skin Shield */}
        <g transform="translate(-35, 16)">
          <path d="M -18,-105 Q 48,0 -18,105" fill="none" stroke="#38BDF8" strokeWidth={14} strokeLinecap="round" />
          <path d="M 4,-96 Q 66,0 4,96" fill="none" stroke="#BAE6FD" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
          {/* Deflection spark lines */}
          <line x1={-32} y1={-32} x2={-78} y2={-62} stroke="#FACC15" strokeWidth={5} strokeLinecap="round" />
          <line x1={-32} y1={32} x2={-78} y2={62} stroke="#FACC15" strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* Right: Calm Protected Mole-Rat Behind Shield */}
        <g transform="translate(325, 16)">
          <MoleRatSilhouetteHero x={0} y={0} scale={1.36} flipX={true} frame={frame} variant="silhouette" />
          <SafePill cx={0} cy={126} leadingIcon="shield" text="KHÔNG THẤY ĐAU RÁT" fontSize={20} height={46} fill="#064E3B" stroke="#4ADE80" textColor="#A7F3D0" minWidth={320} padEachSide={30} />
        </g>
      </g>

      <SafePill cx={960} cy={752} text="Tập 6 • Giải mã Chuột chũi trụi lông trên kênh Hóa Ra Vậy" fontSize={22} fill="#082F49" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 11. PLATY_OUTRO_POLL (2 steps, WARM_CREAM) — Beat 52 & Beat 53
 * ========================================================================== */

export const PlatyOutroPollVisual: React.FC<PlatyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const activePollSide = activeStep === 1 ? (Math.floor(frame / 28) % 2 === 0 ? 0 : 1) : -1;

  return (
    <g id={`platy-visual-outro-poll-step${activeStep}`}>
      <BottomSubtitleContrastBand accent="#D97706" />

      {/* Left Candidate: Bombardier Beetle */}
      <g transform={`translate(565, 458) scale(${(pop * (activePollSide === 0 ? 1.03 : 1)).toFixed(3)})`}>
        <rect
          x={-325}
          y={-205}
          width={650}
          height={410}
          rx={36}
          fill="#FFFFFF"
          stroke={activePollSide === 0 ? "#FACC15" : "#EA580C"}
          strokeWidth={activePollSide === 0 ? 7 : 5}
        />
        <rect x={-292} y={-174} width={584} height={210} rx={24} fill="#0F172A" />
        <CuteBombardierBeetle x={20} y={-68} scale={1.38} frame={frame} />
        <text x={0} y={88} textAnchor="middle" fill="#C2410C" fontSize={28} fontWeight={900} fontFamily={FONT}>
          BỌ CÁNH CỨNG PHÁO THỦ
        </text>
        <text x={0} y={128} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
          Phun tia dung dịch sôi 100°C tự vệ
        </text>
      </g>

      {/* Center VS Badge */}
      <g transform="translate(960, 458)">
        <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
          VS
        </text>
      </g>

      {/* Right Candidate: Vampire Squid */}
      <g transform={`translate(1355, 458) scale(${(pop * (activePollSide === 1 ? 1.03 : 1)).toFixed(3)})`}>
        <rect
          x={-325}
          y={-205}
          width={650}
          height={410}
          rx={36}
          fill="#FFFFFF"
          stroke={activePollSide === 1 ? "#FACC15" : "#9F1239"}
          strokeWidth={activePollSide === 1 ? 7 : 5}
        />
        <rect x={-292} y={-174} width={584} height={210} rx={24} fill="#09051A" />
        <CuteVampireSquid x={0} y={-64} scale={1.34} frame={frame} />
        <text x={0} y={88} textAnchor="middle" fill="#9F1239" fontSize={28} fontWeight={900} fontFamily={FONT}>
          MỰC MA CÀ RỒNG
        </text>
        <text x={0} y={128} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
          Phát sáng ma mị nơi đáy biển sâu
        </text>
      </g>

      {/* Bottom Poll Pills */}
      {activeStep === 0 ? (
        <SafePill
          cx={960}
          cy={746}
          leadingIcon="comment"
          text="Bạn muốn kênh Hóa Ra Vậy giải mã nhân vật nào sau Tập 6?"
          fontSize={22}
          fill="#0F172A"
          stroke="#FACC15"
          textColor="#FEF08A"
        />
      ) : (
        <g id="platy-b53-vote-pills">
          <SafePill
            cx={565}
            cy={746}
            text="1. Bọ cánh cứng pháo thủ"
            fontSize={22}
            height={56}
            fill={activePollSide === 0 ? "#EA580C" : "#431407"}
            stroke="#FACC15"
            textColor="#FFFFFF"
            minWidth={390}
            padEachSide={40}
          />
          <SafePill
            cx={1355}
            cy={746}
            text="2. Mực ma cà rồng"
            fontSize={22}
            height={56}
            fill={activePollSide === 1 ? "#9F1239" : "#4C0519"}
            stroke="#38BDF8"
            textColor="#FFFFFF"
            minWidth={360}
            padEachSide={40}
          />
        </g>
      )}
    </g>
  );
};
