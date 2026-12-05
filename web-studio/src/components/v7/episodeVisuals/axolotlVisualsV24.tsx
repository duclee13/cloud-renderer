import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteAxolotl, PlatypusSilhouetteHero } from "../../AxolotlSpriteKit";
import { CuteImmortalJelly } from "../../ImmortalJellySpriteKit";

/**
 * EPISODE 15 / VIDEO 5 KÊNH GÓC (V24.0 — CINEMATIC ANIMAL POV):
 * TÔI BỊ ĐỨT CHÂN, HỎNG TIM LẪN NÃO... VẪN TỰ MỌC LẠI KHÔNG MỘT VẾT SẸO!
 *
 * 8 FULL-BLEED SCIENCE VISUALS (Transparent Canvas over CleanExplainerStage with hideHorizon=true!):
 *   1. AXO_REGROW_MAP        (2 steps, MINT_FRESH)     — Beat 4, 5
 *   2. AXO_SCAR_VS_BLASTEMA  (3 steps, LAVENDER_NIGHT) — Beat 7, 8, 10
 *   3. AXO_MACROPHAGE_SWITCH (2 steps, SKY_BLUE)       — Beat 11, 12
 *   4. AXO_GENOME_32B        (2 steps, WARM_CREAM)     — Beat 15, 16
 *   5. AXO_WILD_VS_PET       (2 steps, SOFT_SLATE)     — Beat 23, 25
 *   6. AXO_XOCHIMILCO_CRASH  (2 steps, LAVENDER_NIGHT) — Beat 26, 27
 *   7. AXO_JELLY_VS_AXO      (2 steps, SKY_BLUE)       — Beat 34, 35
 *   8. AXO_PLATYPUS_TEASER   (2 steps, LAVENDER_NIGHT) — Beat 46, 52
 *
 * ZERO-DEFECT RENDER-1 STANDARDS (from Episode 14 lessons):
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 0 SVG filter URLs, 0 color emojis in <text>
 *   - Every character inside a rounded card/circle/frame MUST be wrapped in matching <clipPath>
 *     with >= 14px top margin so lotus_leaf_cap / star_halo is NEVER clipped!
 *   - Every pill auto-sized via SafePill (>= 44px padding each side!), safe zone y=220..820
 */

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface AxoVisualProps {
  progress: number;
  frame: number;
  fps: number;
  step?: number;
  visualStep?: number;
}

function resolveStep(props: AxoVisualProps): number {
  return props.step ?? props.visualStep ?? 0;
}

function computeSafePillWidth(text: string, fontSize: number, minW = 260, padEachSide = 48): number {
  const est = Array.from(text).reduce((acc, ch) => {
    if (ch === " ") return acc + fontSize * 0.30;
    if ("iíìỉĩịI1l.,:;-•!✓✕➔()~<>".includes(ch)) return acc + fontSize * 0.40;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO&".includes(ch) ? 0.86 : 0.76);
    }
    return acc + fontSize * 0.64;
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
  padEachSide?: number;
  id?: string;
}> = ({ cx, cy, text, fontSize = 23, height = 58, fill, stroke, textColor, minWidth = 260, padEachSide = 48, id }) => {
  const w = computeSafePillWidth(text, fontSize, minWidth, padEachSide);
  return (
    <g id={id} transform={`translate(${cx}, ${cy})`}>
      <rect x={-w / 2} y={-height / 2} width={w} height={height} rx={height / 2} fill={fill} stroke={stroke} strokeWidth={3.8} />
      <text x={0} y={Math.round(fontSize * 0.35)} textAnchor="middle" fill={textColor} fontSize={fontSize} fontWeight={900} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
};

/* ============================================================================
 * 1. AXO_REGROW_MAP (2 steps, MINT_FRESH) — Beat 4 & Beat 5
 * ========================================================================== */

export const AxoRegrowMapVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const pulse = 1 + Math.sin(frame * 0.14) * 0.12;

  if (activeStep === 0) {
    // Beat 4: Anatomy Regeneration Map highlighting 4 glowing spots (Limb, Tail, Heart, Spine & Brain)
    const callouts = [
      { bx: 395, by: 365, tx: 875, ty: 445, title: "TỦY SỐNG & NÃO", sub: "Tự nối lại dây thần kinh", col: "#7C3AED", bg: "#F5F3FF" },
      { bx: 1525, by: 365, tx: 1020, ty: 470, title: "TRÁI TIM", sub: "Lấp đầy mô cơ tim hỏng", col: "#E11D48", bg: "#FFF1F2" },
      { bx: 395, by: 615, tx: 805, ty: 565, title: "ĐUÔI DÀI", sub: "Mọc đủ cả vây & đốt sống", col: "#0284C7", bg: "#F0F9FF" },
      { bx: 1525, by: 615, tx: 1055, ty: 575, title: "CHÂN & NGÓN", sub: "Đủ xương, cơ & 4 ngón", col: "#059669", bg: "#ECFDF5" },
    ];
    return (
      <g id="axo-visual-regrow-map-step0">
        {/* Center Dark Optical Bio-Map Medallion with Clipped Axolotl */}
        <g transform={`translate(960, 492) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-regrow-s0-center">
              <circle cx={0} cy={0} r={220} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={236} fill="#0F172A" stroke="#10B981" strokeWidth={6} />
          <circle cx={0} cy={0} r={222} fill="#064E3B" fillOpacity={0.35} stroke="#34D399" strokeWidth={2.5} strokeDasharray="12 10" />
          <g clipPath="url(#clip-axo-regrow-s0-center)">
            <CuteAxolotl x={18} y={14} scale={1.26} frame={frame} pose="swim_side" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
        </g>

        {/* 4 Clean Glowing Callout Cards + Pointer Lines */}
        {callouts.map((c, idx) => (
          <g key={idx}>
            <line
              x1={c.bx < 960 ? c.bx + 210 : c.bx - 210}
              y1={c.by}
              x2={c.tx}
              y2={c.ty}
              stroke={c.col}
              strokeWidth={4.5}
              strokeDasharray="10 8"
            />
            <g transform={`translate(${c.tx}, ${c.ty}) scale(${pulse.toFixed(3)})`}>
              <circle cx={0} cy={0} r={18} fill={c.col} opacity={0.28} stroke="none" />
              <circle cx={0} cy={0} r={9} fill="#FEF08A" stroke={c.col} strokeWidth={3.5} />
            </g>
            <g transform={`translate(${c.bx}, ${c.by}) scale(${pop.toFixed(3)})`}>
              <rect x={-210} y={-68} width={420} height={136} rx={28} fill={c.bg} stroke={c.col} strokeWidth={4.5} />
              <text x={0} y={-10} textAnchor="middle" fill={c.col} fontSize={27} fontWeight={900} fontFamily={FONT}>
                {c.title}
              </text>
              <text x={0} y={32} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
                {c.sub}
              </text>
            </g>
          </g>
        ))}

        <SafePill
          cx={960}
          cy={774}
          text="Bản đồ tái sinh toàn diện nhất giới động vật có xương sống!"
          fontSize={23}
          height={58}
          fill="#064E3B"
          stroke="#34D399"
          textColor="#A7F3D0"
        />
      </g>
    );
  }

  // Step 1 (Beat 5): 4-stage Limb Regrowth Timeline — Zero Scarring ✓
  const stages = [
    { x: 330, label: "1. VẾT ĐỨT", sub: "Không đóng sẹo", stage: 0, col: "#EF4444" },
    { x: 750, label: "2. CHỒI MẦM", sub: "Tạo khối Blastema", stage: 1, col: "#F59E0B" },
    { x: 1170, label: "3. PHÂN HÓA", sub: "Mọc xương & cơ", stage: 2, col: "#0284C7" },
    { x: 1590, label: "4. HOÀN HẢO ✓", sub: "Đủ 4 ngón • 0 sẹo", stage: 3, col: "#059669" },
  ];
  return (
    <g id="axo-visual-regrow-map-step1">
      {[540, 960, 1380].map((ax) => (
        <g key={ax} transform={`translate(${ax}, 470)`}>
          <line x1={-42} y1={0} x2={22} y2={0} stroke="#059669" strokeWidth={8} strokeLinecap="round" />
          <polygon points="46,0 16,-18 16,18" fill="#059669" stroke="none" />
        </g>
      ))}

      {stages.map((s, idx) => (
        <g key={idx} transform={`translate(${s.x}, 470) scale(${pop.toFixed(3)})`}>
          <rect x={-168} y={-200} width={336} height={400} rx={32} fill="#FFFFFF" stroke={s.col} strokeWidth={5} />
          <rect x={-142} y={-172} width={284} height={210} rx={22} fill="#0F172A" stroke={s.col} strokeWidth={3} />
          {/* Vector Limb Progression */}
          <g transform="translate(-54, -68)" strokeLinecap="round" strokeLinejoin="round">
            <path d="M -38,0 L 22,0" stroke="#FBCFE8" strokeWidth={24} />
            {s.stage === 0 && (
              <path d="M 28,-18 L 38,-6 L 28,6 L 38,18" fill="none" stroke="#EF4444" strokeWidth={5} />
            )}
            {s.stage === 1 && (
              <>
                <circle cx={42} cy={0} r={24} fill="#34D399" opacity={0.28} stroke="none" />
                <path d="M 20,-12 C 44,-14 62,-8 62,0 C 62,8 44,14 20,12 Z" fill="#F472B6" stroke="#FEF08A" strokeWidth={3.5} />
              </>
            )}
            {s.stage === 2 && (
              <>
                <path d="M 22,0 L 84,0" stroke="#38BDF8" strokeWidth={18} />
                <line x1={32} y1={0} x2={76} y2={0} stroke="#E0F2FE" strokeWidth={6} strokeDasharray="10 6" />
                <circle cx={92} cy={0} r={14} fill="#34D399" stroke="#FFFFFF" strokeWidth={3} />
              </>
            )}
            {s.stage === 3 && (
              <>
                <path d="M 22,0 L 96,0" stroke="#4ADE80" strokeWidth={22} />
                <line x1={96} y1={0} x2={126} y2={-22} stroke="#4ADE80" strokeWidth={9} />
                <line x1={96} y1={0} x2={132} y2={-6} stroke="#4ADE80" strokeWidth={9} />
                <line x1={96} y1={0} x2={130} y2={12} stroke="#4ADE80" strokeWidth={9} />
                <line x1={96} y1={0} x2={118} y2={26} stroke="#4ADE80" strokeWidth={9} />
              </>
            )}
          </g>
          <text x={0} y={102} textAnchor="middle" fill={s.col} fontSize={26} fontWeight={900} fontFamily={FONT}>
            {s.label}
          </text>
          <text x={0} y={146} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
            {s.sub}
          </text>
        </g>
      ))}

      <SafePill
        cx={960}
        cy={764}
        text="Chỉ vài tuần: Đủ xương, cơ, dây thần kinh & võng mạc • 0 sẹo ✓"
        fontSize={23}
        height={58}
        fill="#064E3B"
        stroke="#34D399"
        textColor="#ECFDF5"
      />
    </g>
  );
};

/* ============================================================================
 * 2. AXO_SCAR_VS_BLASTEMA (3 steps, LAVENDER_NIGHT) — Beat 7, 8, 10
 * ========================================================================== */

export const AxoScarVsBlastemaVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 7: Human rapid clotting -> Scar tissue barrier blocks regrowth
    return (
      <g id="axo-visual-scar-vs-blastema-step0">
        <g transform={`translate(465, 480) scale(${pop.toFixed(3)})`}>
          <rect x={-235} y={-205} width={470} height={410} rx={36} fill="#0F172A" stroke="#F87171" strokeWidth={5} />
          <text x={0} y={-144} textAnchor="middle" fill="#FECACA" fontSize={28} fontWeight={900} fontFamily={FONT}>
            1. VẾT THƯƠNG Ở NGƯỜI
          </text>
          {/* Skin tissue layer cut */}
          <g transform="translate(0, -18)" stroke={INK} strokeWidth={4}>
            <rect x={-160} y={-40} width={135} height={110} rx={14} fill="#FED7AA" />
            <rect x={25} y={-40} width={135} height={110} rx={14} fill="#FED7AA" />
            <path d="M -25,-40 L 0,15 L 25,-40 Z" fill="#EF4444" />
          </g>
          <SafePill cx={0} cy={138} text="Cầm máu khẩn cấp" fontSize={22} height={52} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" minWidth={300} padEachSide={32} />
        </g>

        {/* Center Arrow */}
        <g transform="translate(960, 480)">
          <line x1={-195} y1={0} x2={155} y2={0} stroke="#EF4444" strokeWidth={11} strokeLinecap="round" />
          <polygon points="195,0 148,-26 148,26" fill="#EF4444" stroke="none" />
          <SafePill cx={0} cy={-66} text="ĐÓNG MÔ SẸO CỨNG" fontSize={22} height={52} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FFFFFF" minWidth={290} padEachSide={30} />
        </g>

        <g transform={`translate(1455, 480) scale(${pop.toFixed(3)})`}>
          <rect x={-235} y={-205} width={470} height={410} rx={36} fill="#0F172A" stroke="#94A3B8" strokeWidth={5} />
          <text x={0} y={-144} textAnchor="middle" fill="#E2E8F0" fontSize={28} fontWeight={900} fontFamily={FONT}>
            2. BÍT KÍN ĐƯỜNG MỌC
          </text>
          {/* Thick gray fibrous scar wall blocking growth */}
          <g transform="translate(0, -18)" stroke={INK} strokeWidth={4}>
            <rect x={-160} y={-40} width={320} height={110} rx={14} fill="#FED7AA" />
            <rect x={-36} y={-46} width={72} height={122} rx={10} fill="#64748B" />
            <path d="M -20,-28 L 20,-12 M -20,-4 L 20,12 M -20,20 L 20,36" stroke="#CBD5E1" strokeWidth={4.5} />
          </g>
          <SafePill cx={0} cy={138} text="Đóng sẹo ➔ Không thể mọc mới ✕" fontSize={21} height={52} fill="#1E293B" stroke="#F87171" textColor="#FECACA" minWidth={380} padEachSide={26} />
        </g>

        <SafePill
          cx={960}
          cy={764}
          text="Hệ miễn dịch người vá nhanh để sống sót — nhưng khóa luôn đường tái tạo ✕"
          fontSize={23}
          height={58}
          fill="#450A0A"
          stroke="#EF4444"
          textColor="#FECACA"
        />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 8: Axolotl forms luminous conical Blastema regeneration factory!
    const glow = 1 + Math.sin(frame * 0.14) * 0.08;
    return (
      <g id="axo-visual-scar-vs-blastema-step1">
        {/* Left: Clipped Calm Blastema Axolotl Card */}
        <g transform={`translate(570, 480) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-scar-s1-left">
              <rect x={-268} y={-208} width={536} height={310} rx={32} />
            </clipPath>
          </defs>
          <rect x={-272} y={-212} width={544} height={424} rx={36} fill="#0F172A" stroke="#34D399" strokeWidth={5} />
          <g clipPath="url(#clip-axo-scar-s1-left)">
            <CuteAxolotl x={-16} y={-44} scale={1.36} frame={frame} pose="blastema_glow" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <SafePill cx={0} cy={154} text="NÓI KHÔNG VỚI MÔ SẸO ✓" fontSize={22} height={52} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" minWidth={360} padEachSide={32} />
        </g>

        {/* Center Arrow */}
        <g transform="translate(955, 480)">
          <line x1={-70} y1={0} x2={42} y2={0} stroke="#34D399" strokeWidth={11} strokeLinecap="round" />
          <polygon points="72,0 34,-24 34,24" fill="#34D399" stroke="none" />
        </g>

        {/* Right: Zoomed Conical Blastema Cell Factory */}
        <g transform={`translate(1350, 480) scale(${pop.toFixed(3)})`}>
          <rect x={-295} y={-212} width={590} height={424} rx={36} fill="#0F172A" stroke="#F472B6" strokeWidth={5} />
          <text x={0} y={-152} textAnchor="middle" fill="#FBCFE8" fontSize={29} fontWeight={900} fontFamily={FONT}>
            KHỐI MẦM BLASTEMA
          </text>
          {/* Conical glowing stem-like cell cluster */}
          <g transform={`translate(0, -14) scale(${glow.toFixed(3)})`}>
            <circle cx={0} cy={0} r={108} fill="#34D399" opacity={0.14} stroke="none" />
            <path d="M -115,60 C -95,-35 -42,-92 0,-96 C 42,-92 95,-35 115,60 Z" fill="#065F46" stroke="#34D399" strokeWidth={5} />
            {[
              [-48, 22],
              [0, 26],
              [48, 22],
              [-28, -22],
              [28, -22],
              [0, -56],
            ].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle cx={0} cy={0} r={20} fill={i % 2 === 0 ? "#F472B6" : "#38BDF8"} stroke="#FFFFFF" strokeWidth={3} />
                <circle cx={0} cy={0} r={7} fill="#FEF08A" stroke="none" />
              </g>
            ))}
          </g>
          <text x={0} y={122} textAnchor="middle" fill="#A7F3D0" fontSize={24} fontWeight={800} fontFamily={FONT}>
            Tế bào quay về trạng thái phôi mềm dẻo
          </text>
          <text x={0} y={162} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Sẵn sàng xây mới toàn bộ cơ quan
          </text>
        </g>

        <SafePill
          cx={960}
          cy={764}
          text="Blastema: Nhà máy tế bào gốc mini bật lên ngay tại mép vết thương!"
          fontSize={23}
          height={58}
          fill="#1E1B4B"
          stroke="#F472B6"
          textColor="#FBCFE8"
        />
      </g>
    );
  }

  // Step 2 (Beat 10): Blastema prints Bones, Blood Vessels, Muscles & 4 Fingers
  const layers = [
    { x: 430, title: "1. KHUNG XƯƠNG", sub: "Định hình từng đốt khớp", col: "#F8FAFC", accent: "#38BDF8", kind: "bone" },
    { x: 960, title: "2. MẠCH MÁU & CƠ", sub: "Nối dây thần kinh & bắp cơ", col: "#FB7185", accent: "#EC4899", kind: "muscle" },
    { x: 1490, title: "3. ĐỦ 4 NGÓN CHÂN ✓", sub: "Hoạt động như chưa từng mất", col: "#4ADE80", accent: "#10B981", kind: "hand" },
  ];
  return (
    <g id="axo-visual-scar-vs-blastema-step2">
      {[695, 1225].map((ax) => (
        <g key={ax} transform={`translate(${ax}, 475)`}>
          <line x1={-46} y1={0} x2={24} y2={0} stroke="#34D399" strokeWidth={9} strokeLinecap="round" />
          <polygon points="50,0 18,-20 18,20" fill="#34D399" stroke="none" />
        </g>
      ))}

      {layers.map((l, idx) => (
        <g key={idx} transform={`translate(${l.x}, 475) scale(${pop.toFixed(3)})`}>
          <rect x={-215} y={-205} width={430} height={410} rx={36} fill="#0F172A" stroke={l.accent} strokeWidth={5} />
          <circle cx={0} cy={-48} r={96} fill="#1E293B" stroke={l.accent} strokeWidth={4} />
          <g transform="translate(0, -48)" strokeLinecap="round" strokeLinejoin="round">
            {l.kind === "bone" && (
              <g fill="#F8FAFC" stroke={INK} strokeWidth={3.5}>
                <rect x={-52} y={-12} width={104} height={24} rx={10} />
                <circle cx={-52} cy={-12} r={14} />
                <circle cx={-52} cy={12} r={14} />
                <circle cx={52} cy={-12} r={14} />
                <circle cx={52} cy={12} r={14} />
              </g>
            )}
            {l.kind === "muscle" && (
              <g fill="none">
                <path d="M -58,0 Q 0,-46 58,0 Q 0,46 -58,0 Z" fill="#FB7185" stroke={INK} strokeWidth={4} />
                <path d="M -42,-6 Q 0,-22 42,-6 M -42,8 Q 0,24 42,8" stroke="#9F1239" strokeWidth={4} />
                <path d="M -54,0 L 54,0" stroke="#FACC15" strokeWidth={4.5} strokeDasharray="8 6" />
              </g>
            )}
            {l.kind === "hand" && (
              <g stroke={INK} strokeWidth={3.5}>
                <path d="M -56,12 L 6,12 L 42,-26 M 6,12 L 54,-6 M 6,12 L 52,18 M 6,12 L 38,38" fill="none" stroke="#4ADE80" strokeWidth={15} />
                <circle cx={6} cy={12} r={22} fill="#4ADE80" />
              </g>
            )}
          </g>
          <text x={0} y={102} textAnchor="middle" fill={l.col} fontSize={27} fontWeight={900} fontFamily={FONT}>
            {l.title}
          </text>
          <text x={0} y={146} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={700} fontFamily={FONT}>
            {l.sub}
          </text>
        </g>
      ))}

      <SafePill
        cx={960}
        cy={764}
        text="Tự phân chia như trong phôi trứng: Xương, mạch máu, cơ bắp & từng ngón!"
        fontSize={23}
        height={58}
        fill="#064E3B"
        stroke="#4ADE80"
        textColor="#A7F3D0"
      />
    </g>
  );
};

/* ============================================================================
 * 3. AXO_MACROPHAGE_SWITCH (2 steps, SKY_BLUE) — Beat 11 & Beat 12
 * ========================================================================== */

export const AxoMacrophageSwitchVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 11: Macrophage cleanup squad arriving in first 24 hours
    const march = Math.sin(frame * 0.14) * 10;
    return (
      <g id="axo-visual-macrophage-step0">
        {/* Left: 3 Blue Shield Macrophages */}
        <g transform={`translate(565, 480) scale(${pop.toFixed(3)})`}>
          <rect x={-315} y={-212} width={630} height={424} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <text x={0} y={-150} textAnchor="middle" fill="#0369A1" fontSize={28} fontWeight={900} fontFamily={FONT}>
            ĐỘI QUÂN ĐẠI THỰC BÀO (24 GIỜ ĐẦU)
          </text>
          {/* 3 Clean Shield Cells (0 emojis!) */}
          {[-165, 0, 165].map((mx, i) => (
            <g key={i} transform={`translate(${mx}, ${(-24 + (i === 1 ? -march : march)).toFixed(1)})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
              <path d="M 0,-64 L 54,-42 L 48,14 C 42,48 20,66 0,76 C -20,66 -42,48 -48,14 L -54,-42 Z" fill={i === 1 ? "#0EA5E9" : "#38BDF8"} />
              <circle cx={0} cy={-4} r={18} fill="#E0F2FE" />
              <circle cx={-5} cy={-6} r={3.5} fill={INK} stroke="none" />
              <circle cx={5} cy={-6} r={3.5} fill={INK} stroke="none" />
              <path d="M -6,4 Q 0,9 6,4" fill="none" stroke={INK} strokeWidth={2.5} />
            </g>
          ))}
          <SafePill cx={0} cy={142} text="Dọn sạch mảnh vụn • Không gây viêm sẹo ✓" fontSize={21} height={52} fill="#E0F2FE" stroke="#0284C7" textColor="#075985" minWidth={480} padEachSide={28} />
        </g>

        {/* Bold Green Unlock Arrow */}
        <g transform="translate(960, 480)">
          <line x1={-66} y1={0} x2={38} y2={0} stroke="#059669" strokeWidth={11} strokeLinecap="round" />
          <polygon points="70,0 32,-24 32,24" fill="#059669" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>

        {/* Right: Green Signal Unlocking Blastema Growth */}
        <g transform={`translate(1355, 480) scale(${pop.toFixed(3)})`}>
          <rect x={-315} y={-212} width={630} height={424} rx={36} fill="#0F172A" stroke="#34D399" strokeWidth={5} />
          <circle cx={0} cy={-38} r={104} fill="#064E3B" stroke="#34D399" strokeWidth={6} />
          {/* Pure Vector Unlocked Green Light Checkmark */}
          <path d="M -42,-36 L -12,-6 L 46,-68" fill="none" stroke="#4ADE80" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <text x={0} y={114} textAnchor="middle" fill="#A7F3D0" fontSize={29} fontWeight={900} fontFamily={FONT}>
            BẬT ĐÈN XANH TÁI TẠO
          </text>
          <text x={0} y={158} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={700} fontFamily={FONT}>
            Kích hoạt mọc chi hoàn chỉnh
          </text>
        </g>

        <SafePill cx={960} cy={764} text="Đại thực bào: Chìa khóa quyết định vết thương hóa sẹo hay mọc lại!" fontSize={23} height={58} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
      </g>
    );
  }

  // Step 1 (Beat 12): Godwin 2013 PNAS Experiment — ON vs OFF switch!
  return (
    <g id="axo-visual-macrophage-step1">
      {/* Left: Switch ON — Normal Macrophages -> Regrows Limb ✓ */}
      <g transform={`translate(545, 485) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-218} width={650} height={436} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5.5} />
        <SafePill cx={0} cy={-152} text="BẬT ĐẠI THỰC BÀO (BÌNH THƯỜNG)" fontSize={21} height={50} fill="#ECFDF5" stroke="#059669" textColor="#047857" minWidth={440} padEachSide={28} />
        {/* Crisp Vector Toggle Switch ON */}
        <g transform="translate(0, -40)">
          <rect x={-82} y={-36} width={164} height={72} rx={36} fill="#10B981" stroke={INK} strokeWidth={4.5} />
          <circle cx={42} cy={0} r={26} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <text x={-30} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily={FONT}>
            BẬT
          </text>
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#047857" fontSize={32} fontWeight={900} fontFamily={FONT}>
          MỌC CHÂN MỚI HOÀN HẢO ✓
        </text>
        <text x={0} y={136} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
          Không để lại bất kỳ mô sẹo nào
        </text>
      </g>

      {/* Right: Switch OFF — Depleted Macrophages -> Scars Like Mammal ✕ */}
      <g transform={`translate(1375, 485) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-218} width={650} height={436} rx={36} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5.5} />
        <SafePill cx={0} cy={-152} text="TẮT ĐẠI THỰC BÀO (THÍ NGHIỆM 2013)" fontSize={21} height={50} fill="#FEE2E2" stroke="#EF4444" textColor="#991B1B" minWidth={460} padEachSide={28} />
        {/* Crisp Vector Toggle Switch OFF */}
        <g transform="translate(0, -40)">
          <rect x={-82} y={-36} width={164} height={72} rx={36} fill="#64748B" stroke={INK} strokeWidth={4.5} />
          <circle cx={-42} cy={0} r={26} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <text x={28} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily={FONT}>
            TẮT
          </text>
        </g>
        <text x={0} y={88} textAnchor="middle" fill="#B91C1C" fontSize={32} fontWeight={900} fontFamily={FONT}>
          TẠO SẸO &amp; NGỪNG MỌC ✕
        </text>
        <text x={0} y={136} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
          Đóng mô sẹo hệt như động vật có vú!
        </text>
      </g>

      <SafePill cx={960} cy={768} text="Nghiên cứu Godwin (PNAS 2013): Tắt đại thực bào là mất siêu năng lực!" fontSize={23} height={56} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 4. AXO_GENOME_32B (2 steps, WARM_CREAM) — Beat 15 & Beat 16
 * ========================================================================== */

export const AxoGenome32bVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const grow = interpolate(frame, [0, 26], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    // Beat 15: Dramatic 10× Genome Bar Chart (3.2B vs 32B) with generous >= 44px clearance below title!
    const hHuman = Math.round(28 * grow);
    const hAxo = Math.round(232 * grow);
    return (
      <g id="axo-visual-genome-32b-step0">
        <g transform="translate(960, 488)">
          <rect x={-660} y={-230} width={1320} height={455} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text id="axo-b15-chart-title" x={0} y={-184} textAnchor="middle" fill="#92400E" fontSize={28} fontWeight={900} fontFamily={FONT}>
            SO SÁNH KÍCH THƯỚC BỘ GEN (CẶP BAZƠ ADN)
          </text>
          {/* Baseline */}
          <line x1={-540} y1={146} x2={540} y2={146} stroke={INK} strokeWidth={4.5} />

          {/* Left Bar: Human (3.2 Billion) */}
          <g transform="translate(-265, 146)">
            <rect x={-95} y={-hHuman} width={190} height={hHuman} rx={12} fill="#38BDF8" stroke={INK} strokeWidth={4} />
            <text x={0} y={-hHuman - 18} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
              3,2 tỷ
            </text>
            <text x={0} y={44} textAnchor="middle" fill={INK} fontSize={26} fontWeight={900} fontFamily={FONT}>
              CON NGƯỜI
            </text>
          </g>

          {/* Center ×10 Multiplier Badge */}
          <g transform="translate(0, 12)">
            <circle cx={0} cy={0} r={58} fill="#FACC15" stroke={INK} strokeWidth={5} />
            <text x={0} y={13} textAnchor="middle" fill={INK} fontSize={40} fontWeight={900} fontFamily={FONT}>
              ×10
            </text>
          </g>

          {/* Right Bar: Axolotl (32 Billion) — safely >= 44px below title! */}
          <g transform="translate(265, 146)">
            <rect x={-110} y={-hAxo} width={220} height={hAxo} rx={14} fill="#EC4899" stroke={INK} strokeWidth={4.5} />
            <text x={0} y={-hAxo - 18} textAnchor="middle" fill="#BE185D" fontSize={32} fontWeight={900} fontFamily={FONT}>
              32 tỷ!
            </text>
            <text x={0} y={44} textAnchor="middle" fill="#BE185D" fontSize={26} fontWeight={900} fontFamily={FONT}>
              KỲ GIÔNG AXOLOTL
            </text>
          </g>
        </g>

        <SafePill cx={960} cy={768} text="32 tỷ cặp bazơ — Bộ gen lớn gấp 10 lần con người!" fontSize={24} height={58} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 16): Nature 2018 Giant DNA Book Unlocked!
  return (
    <g id="axo-visual-genome-32b-step1">
      {/* Left: Animated Glowing Giant DNA Helix */}
      <g transform="translate(570, 480)">
        <rect x={-275} y={-215} width={550} height={430} rx={36} fill="#0F172A" stroke="#F59E0B" strokeWidth={5} />
        <g transform="translate(0, -20)">
          {[-135, -96, -57, -18, 21, 60, 99, 138].map((dy, idx) => {
            const w = Math.sin(dy * 0.028 + frame * 0.08) * 72;
            return (
              <g key={idx}>
                <line x1={-w} y1={dy} x2={w} y2={dy} stroke="#FACC15" strokeWidth={5} opacity={0.85} />
                <circle cx={-w} cy={dy} r={10} fill="#EC4899" stroke="#FFFFFF" strokeWidth={2} />
                <circle cx={w} cy={dy} r={10} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
              </g>
            );
          })}
        </g>
        <SafePill cx={0} cy={162} text="32.000.000.000 CẶP BAZƠ" fontSize={21} height={50} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" minWidth={380} padEachSide={30} />
      </g>

      {/* Right: Nature 2018 Science Publication Card */}
      <g transform="translate(1315, 480)">
        <rect x={-350} y={-215} width={700} height={430} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <SafePill cx={0} cy={-144} text="CÔNG BỐ TRÊN TẠP CHÍ NATURE (2018)" fontSize={21} height={50} fill="#FEF3C7" stroke="#D97706" textColor="#92400E" minWidth={500} padEachSide={30} />
        {/* Clean Open Book Vector Icon (0 emoji!) */}
        <g transform="translate(0, -24)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M 0,-42 C -32,-56 -88,-52 -118,-36 L -118,52 C -88,36 -32,32 0,48 Z" fill="#FFFBEB" />
          <path d="M 0,-42 C 32,-56 88,-52 118,-36 L 118,52 C 88,36 32,32 0,48 Z" fill="#FEF3C7" />
          <line x1={-90} y1={-16} x2={-26} y2={-16} stroke="#D97706" strokeWidth={4} />
          <line x1={-90} y1={6} x2={-26} y2={6} stroke="#D97706" strokeWidth={4} />
          <line x1={26} y1={-16} x2={90} y2={-16} stroke="#EC4899" strokeWidth={4} />
          <line x1={26} y1={6} x2={90} y2={6} stroke="#EC4899" strokeWidth={4} />
        </g>
        <text x={0} y={96} textAnchor="middle" fill="#92400E" fontSize={30} fontWeight={900} fontFamily={FONT}>
          Mở khóa cuốn sách ADN khổng lồ
        </text>
        <text x={0} y={142} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
          Một trong những bộ gen lớn nhất từng giải mã ✓
        </text>
      </g>

      <SafePill cx={960} cy={768} text="Giải mã 2018: Hé lộ bản thiết kế sinh học của siêu năng lực tái tạo!" fontSize={23} height={56} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 5. AXO_WILD_VS_PET (2 steps, SOFT_SLATE) — Beat 23 & Beat 25
 * ========================================================================== */

export const AxoWildVsPetVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 23: Pink Aquarium Mutant vs Wild Camouflaged Brown (STRICTLY accessory="none" on wild!)
    return (
      <g id="axo-visual-wild-vs-pet-step0">
        {/* Left: Pink Aquarium Axolotl */}
        <g transform={`translate(545, 485) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-wild-s0-pink">
              <rect x={-282} y={-186} width={564} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-222} width={640} height={444} rx={36} fill="#FFFFFF" stroke="#EC4899" strokeWidth={5} />
          <rect x={-284} y={-188} width={568} height={236} rx={24} fill="#E0F2FE" stroke="#38BDF8" strokeWidth={3} />
          <g clipPath="url(#clip-axo-wild-s0-pink)">
            <CuteAxolotl x={0} y={-68} scale={1.12} frame={frame} pose="smile_float" emotion="happy" colorMorph="pink" accessory="lotus_leaf_cap" />
          </g>
          <text x={0} y={102} textAnchor="middle" fill="#BE185D" fontSize={29} fontWeight={900} fontFamily={FONT}>
            TRONG BỂ KÍNH &amp; TRÒ CHƠI
          </text>
          <SafePill cx={0} cy={164} text="Hồng phấn (Đột biến hiếm)" fontSize={22} height={50} fill="#FCE7F3" stroke="#EC4899" textColor="#9D174D" minWidth={380} padEachSide={32} />
        </g>

        {/* Center VS Badge */}
        <g transform="translate(960, 485)">
          <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>

        {/* Right: Wild Brown Camouflaged Axolotl (accessory="none"!) */}
        <g transform={`translate(1375, 485) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-wild-s0-brown">
              <rect x={-282} y={-186} width={564} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-222} width={640} height={444} rx={36} fill="#FFFFFF" stroke="#57534E" strokeWidth={5} />
          <rect x={-284} y={-188} width={568} height={236} rx={24} fill="#1E3A2F" stroke="#4D7C0F" strokeWidth={3} />
          <g clipPath="url(#clip-axo-wild-s0-brown)">
            <CuteAxolotl x={0} y={-68} scale={1.12} flipX={true} frame={frame} pose="smile_float" emotion="happy" colorMorph="wild_brown" accessory="none" />
          </g>
          <text x={0} y={102} textAnchor="middle" fill="#44403C" fontSize={29} fontWeight={900} fontFamily={FONT}>
            NGOÀI HỒ TỰ NHIÊN MEXICO
          </text>
          <SafePill cx={0} cy={164} text="Nâu sẫm đốm rêu ngụy trang" fontSize={22} height={50} fill="#F5F5F4" stroke="#57534E" textColor="#44403C" minWidth={390} padEachSide={32} />
        </g>

        <SafePill cx={960} cy={768} text="Sự thật bất ngờ: Phần lớn Axolotl hoang dã có màu nâu đốm để ẩn mình!" fontSize={23} height={56} fill="#0F172A" stroke="#94A3B8" textColor="#F8FAFC" />
      </g>
    );
  }

  // Step 1 (Beat 25): Shocking Paradox — ~1,000,000 Captive vs 50–1,000 Wild!
  return (
    <g id="axo-visual-wild-vs-pet-step1">
      {/* Left: ~1,000,000 Captive & Labs */}
      <g transform={`translate(545, 485) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-215} width={650} height={430} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
        <SafePill cx={0} cy={-146} text="NUÔI CẢNH & PHÒNG THÍ NGHIỆM" fontSize={21} height={50} fill="#E0F2FE" stroke="#0284C7" textColor="#0369A1" minWidth={450} padEachSide={30} />
        <text x={0} y={24} textAnchor="middle" fill="#0369A1" fontSize={86} fontWeight={900} fontFamily={FONT}>
          ~1.000.000
        </text>
        <text x={0} y={96} textAnchor="middle" fill={INK} fontSize={26} fontWeight={800} fontFamily={FONT}>
          cá thể trên khắp thế giới
        </text>
        <text x={0} y={142} textAnchor="middle" fill="#059669" fontSize={22} fontWeight={700} fontFamily={FONT}>
          Xuất hiện khắp bể kính &amp; viện nghiên cứu
        </text>
      </g>

      {/* Center Paradox Emblem */}
      <g transform="translate(960, 485)">
        <circle cx={0} cy={0} r={54} fill="#EF4444" stroke={INK} strokeWidth={5} />
        <text x={0} y={12} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={900} fontFamily={FONT}>
          VS
        </text>
      </g>

      {/* Right: 50–1,000 Wild in Xochimilco */}
      <g transform={`translate(1375, 485) scale(${pop.toFixed(3)})`}>
        <rect x={-325} y={-215} width={650} height={430} rx={36} fill="#450A0A" stroke="#EF4444" strokeWidth={5.5} />
        <SafePill cx={0} cy={-146} text="HOANG DÃ TẠI HỒ XOCHIMILCO" fontSize={21} height={50} fill="#7F1D1D" stroke="#FCA5A5" textColor="#FEF08A" minWidth={450} padEachSide={30} />
        <text x={0} y={24} textAnchor="middle" fill="#FACC15" fontSize={86} fontWeight={900} fontFamily={FONT}>
          50 – 1.000
        </text>
        <text x={0} y={96} textAnchor="middle" fill="#FECACA" fontSize={26} fontWeight={800} fontFamily={FONT}>
          cá thể trưởng thành còn sót lại!
        </text>
        <text x={0} y={142} textAnchor="middle" fill="#FCA5A5" fontSize={22} fontWeight={700} fontFamily={FONT}>
          Sách Đỏ: Cực kỳ nguy cấp (CR)
        </text>
      </g>

      <SafePill cx={960} cy={768} text="Nghịch lý xót xa: Nổi tiếng toàn cầu nhưng sắp biến mất ngoài tự nhiên!" fontSize={23} height={56} fill="#0F172A" stroke="#EF4444" textColor="#FECACA" />
    </g>
  );
};

/* ============================================================================
 * 6. AXO_XOCHIMILCO_CRASH (2 steps, LAVENDER_NIGHT) — Beat 26 & Beat 27
 * ========================================================================== */

export const AxoXochimilcoCrashVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 26: Steep Density Crash Chart (1998: 6,000/km² -> 2020: 35/km²)
    const bars = [
      { x: -390, h: 255, yr: "1998", val: "6.000/km²", col: "#38BDF8" },
      { x: -130, h: 120, yr: "2004", val: "1.000/km²", col: "#FACC15" },
      { x: 130, h: 48, yr: "2008", val: "100/km²", col: "#F97316" },
      { x: 390, h: 18, yr: "2020", val: "35/km²!", col: "#EF4444" },
    ];
    return (
      <g id="axo-visual-xochimilco-crash-step0">
        <g transform="translate(960, 488)">
          <rect x={-670} y={-230} width={1340} height={455} rx={38} fill="#0F172A" stroke="#EF4444" strokeWidth={5} />
          <text id="axo-b26-chart-title" x={0} y={-172} textAnchor="middle" fill="#FECACA" fontSize={28} fontWeight={900} fontFamily={FONT}>
            MẬT ĐỘ AXOLOTL TẠI HỒ XOCHIMILCO (CON / KM²)
          </text>
          <line x1={-560} y1={146} x2={560} y2={146} stroke="#64748B" strokeWidth={4} />
          {/* Red crash trend arrow cleanly stopped >= 32px above & left of "35/km²!" */}
          <path d="M -292,-104 Q 16,-40 318,46" fill="none" stroke="#EF4444" strokeWidth={6} strokeDasharray="14 10" />
          <polygon points="342,56 320,30 308,60" fill="#EF4444" stroke="none" />

          {bars.map((b, i) => (
            <g key={i} transform={`translate(${b.x}, 146)`}>
              <rect x={-64} y={-b.h} width={128} height={b.h} rx={10} fill={b.col} stroke="#FFFFFF" strokeWidth={2.8} />
              <text x={0} y={-b.h - 14} textAnchor="middle" fill={b.col} fontSize={24} fontWeight={900} fontFamily={FONT}>
                {b.val}
              </text>
              <text x={0} y={42} textAnchor="middle" fill="#CBD5E1" fontSize={25} fontWeight={800} fontFamily={FONT}>
                {b.yr}
              </text>
            </g>
          ))}
        </g>

        <SafePill cx={960} cy={768} text="Chỉ hơn 20 năm: Mật độ giảm hơn 99% ngoài tự nhiên!" fontSize={23} height={56} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" />
      </g>
    );
  }

  // Step 1 (Beat 27): 3 Main Culprits Destroying Xochimilco (pure flat vector icons, 0 emojis!)
  const threats = [
    { x: 430, title: "1. ĐÔ THỊ & Ô NHIỄM", sub: "Nước thải đổ ra kênh cổ", col: "#F97316", kind: "city" },
    { x: 960, title: "2. CÁ XÂM LẤN (1970s)", sub: "Cá chép & rô phi ăn sạch trứng", col: "#EF4444", kind: "fish" },
    { x: 1490, title: "3. MẤT HỒ TỰ NHIÊN", sub: "Thu hẹp nơi trú ẩn & đẻ trứng", col: "#A855F7", kind: "dry" },
  ];
  return (
    <g id="axo-visual-xochimilco-crash-step1">
      {threats.map((t, idx) => (
        <g key={idx} transform={`translate(${t.x}, 485) scale(${pop.toFixed(3)})`}>
          <rect x={-225} y={-215} width={450} height={430} rx={36} fill="#0F172A" stroke={t.col} strokeWidth={5} />
          <circle cx={0} cy={-54} r={96} fill="#1E293B" stroke={t.col} strokeWidth={4} />
          <g transform="translate(0, -54)" stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
            {t.kind === "city" && (
              <g>
                <rect x={-52} y={-22} width={34} height={62} fill="#64748B" />
                <rect x={-12} y={-44} width={40} height={84} fill="#475569" />
                <rect x={32} y={-10} width={28} height={50} fill="#64748B" />
                <path d="M -64,40 Q 0,24 64,40" fill="none" stroke="#F97316" strokeWidth={6} />
              </g>
            )}
            {t.kind === "fish" && (
              <g>
                <path d="M -46,0 C -30,-34 18,-36 52,-12 L 26,2 L 54,16 C 18,38 -28,34 -46,0 Z" fill="#EF4444" />
                <path d="M -46,0 L -68,-22 L -62,0 L -68,22 Z" fill="#991B1B" />
                <circle cx={24} cy={-8} r={6} fill="#FEF08A" />
              </g>
            )}
            {t.kind === "dry" && (
              <g fill="none" stroke="#C084FC" strokeWidth={5.5} strokeLinecap="round">
                <path d="M -52,-12 L -14,16 L 16,-18 L 54,10" />
                <path d="M -38,34 L 0,10 L 42,38" />
                <line x1={-56} y1={-46} x2={56} y2={46} stroke="#EF4444" strokeWidth={7} />
              </g>
            )}
          </g>
          <text x={0} y={102} textAnchor="middle" fill={t.col} fontSize={27} fontWeight={900} fontFamily={FONT}>
            {t.title}
          </text>
          <text x={0} y={148} textAnchor="middle" fill="#E2E8F0" fontSize={21} fontWeight={700} fontFamily={FONT}>
            {t.sub}
          </text>
        </g>
      ))}

      <SafePill cx={960} cy={768} text="Ba mũi công phá đẩy quê hương cổ Xochimilco tới bờ vực cạn kiệt!" fontSize={23} height={56} fill="#450A0A" stroke="#F97316" textColor="#FED7AA" />
    </g>
  );
};

/* ============================================================================
 * 7. AXO_JELLY_VS_AXO (2 steps, SKY_BLUE) — Beat 34 & Beat 35
 * ========================================================================== */

export const AxoJellyVsAxoVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 34: Direct Crossover — Ep14 CuteImmortalJelly vs Ep15 CuteAxolotl (both strictly clipped!)
    return (
      <g id="axo-visual-jelly-vs-axo-step0">
        {/* Left: Ep14 Immortal Jellyfish (top margin >= 24px inside dark box!) */}
        <g transform={`translate(545, 485) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b34-jelly">
              <rect x={-280} y={-188} width={560} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-225} width={640} height={450} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-282} y={-190} width={564} height={236} rx={24} fill="#0F172A" />
          <g clipPath="url(#clip-axo-b34-jelly)">
            <CuteImmortalJelly x={0} y={-72} scale={0.58} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
          <text x={0} y={100} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ (TẬP 14)
          </text>
          <SafePill cx={0} cy={164} text="Xóa cả cơ thể • Quên ký ức" fontSize={22} height={52} fill="#E0F2FE" stroke="#0284C7" textColor="#075985" minWidth={380} padEachSide={32} />
        </g>

        {/* Center VS Badge */}
        <g transform="translate(960, 485)">
          <circle cx={0} cy={0} r={52} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>

        {/* Right: Ep15 Axolotl (top margin >= 24px inside dark box!) */}
        <g transform={`translate(1375, 485) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-axo-b34-axo">
              <rect x={-280} y={-188} width={560} height={232} rx={22} />
            </clipPath>
          </defs>
          <rect x={-320} y={-225} width={640} height={450} rx={36} fill="#FFFFFF" stroke="#EC4899" strokeWidth={5} />
          <rect x={-282} y={-190} width={564} height={236} rx={24} fill="#1E1B4B" />
          <g clipPath="url(#clip-axo-b34-axo)">
            <CuteAxolotl x={0} y={-68} scale={1.08} frame={frame} pose="blastema_glow" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
          <text x={0} y={100} textAnchor="middle" fill="#BE185D" fontSize={30} fontWeight={900} fontFamily={FONT}>
            KỲ GIÔNG AXOLOTL (TẬP 15)
          </text>
          <SafePill cx={0} cy={164} text="Giữ nguyên mình • Mọc từng phần ✓" fontSize={22} height={52} fill="#FCE7F3" stroke="#EC4899" textColor="#9D174D" minWidth={420} padEachSide={30} />
        </g>

        <SafePill cx={960} cy={768} text="Hai trường phái chữa lành đối lập nhưng đều tuyệt diệu của tự nhiên!" fontSize={23} height={56} fill="#0F172A" stroke="#38BDF8" textColor="#BAE6FD" />
      </g>
    );
  }

  // Step 1 (Beat 35): Realistic Human Medicine Applications — Heart, Lungs/Kidney, Burns!
  const apps = [
    { x: 430, title: "SAU NHỒI MÁU CƠ TIM ✓", sub: "Hồi phục mô tim không xơ sẹo", col: "#E11D48", kind: "heart" },
    { x: 960, title: "GIẢM XƠ PHỔI & THẬN ✓", sub: "Ngăn mô sẹo làm cứng nội tạng", col: "#0284C7", kind: "lung" },
    { x: 1490, title: "LIỀN VẾT BỎNG 0 SẸO ✓", sub: "Tái tạo làn da mịn tự nhiên", col: "#059669", kind: "shield" },
  ];
  return (
    <g id="axo-visual-jelly-vs-axo-step1">
      {apps.map((a, idx) => (
        <g key={idx} transform={`translate(${a.x}, 485) scale(${pop.toFixed(3)})`}>
          <rect x={-225} y={-215} width={450} height={430} rx={36} fill="#FFFFFF" stroke={a.col} strokeWidth={5} />
          <circle cx={0} cy={-58} r={92} fill="#F8FAFC" stroke={a.col} strokeWidth={4.5} />
          <g transform="translate(0, -58)" stroke={INK} strokeWidth={3.8} strokeLinejoin="round">
            {a.kind === "heart" && (
              <path d="M 0,40 C -56,4 -56,-46 -22,-46 C -6,-46 0,-28 0,-22 C 0,-28 6,-46 22,-46 C 56,-46 56,4 0,40 Z" fill="#FB7185" />
            )}
            {a.kind === "lung" && (
              <g>
                <line x1={0} y1={-46} x2={0} y2={-6} stroke="#0369A1" strokeWidth={8} />
                <path d="M -8,-16 C -46,-30 -56,36 -20,42 C -6,42 -4,14 -8,-16 Z" fill="#38BDF8" />
                <path d="M 8,-16 C 46,-30 56,36 20,42 C 6,42 4,14 8,-16 Z" fill="#38BDF8" />
              </g>
            )}
            {a.kind === "shield" && (
              <g>
                <path d="M 0,-54 L 48,-36 L 44,12 C 38,40 18,54 0,62 C -18,54 -38,40 -44,12 L -48,-36 Z" fill="#10B981" />
                <rect x={-10} y={-22} width={20} height={50} rx={5} fill="#FFFFFF" stroke="none" />
                <rect x={-25} y={-7} width={50} height={20} rx={5} fill="#FFFFFF" stroke="none" />
              </g>
            )}
          </g>
          <text x={0} y={96} textAnchor="middle" fill={a.col} fontSize={25} fontWeight={900} fontFamily={FONT}>
            {a.title}
          </text>
          <text x={0} y={142} textAnchor="middle" fill={INK} fontSize={21} fontWeight={700} fontFamily={FONT}>
            {a.sub}
          </text>
        </g>
      ))}

      <SafePill cx={960} cy={768} text="Y học tái tạo thực tế: Chữa lành nội tạng & làn da mà không để sẹo ✓" fontSize={23} height={56} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" />
    </g>
  );
};

/* ============================================================================
 * 8. AXO_PLATYPUS_TEASER (2 steps, LAVENDER_NIGHT) — Beat 46 & Beat 52
 * ========================================================================== */

export const AxoPlatypusTeaserVisual: React.FC<AxoVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 46: Flight Path from Lake Xochimilco (Mexico) across Pacific to Australia Rivers!
    return (
      <g id="axo-visual-platypus-teaser-step0">
        <g transform="translate(960, 480)">
          <rect x={-720} y={-230} width={1440} height={455} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          {/* Simplified Clean Stylized Pacific Map (Americas on Left, Australia on Right) */}
          <g fill="#1E293B" stroke="#475569" strokeWidth={3.5}>
            {/* Mexico / Americas */}
            <path d="M -580,-155 C -470,-175 -370,-125 -345,-35 C -335,20 -385,75 -355,145 C -415,175 -515,135 -565,45 C -605,-25 -615,-110 -580,-155 Z" />
            {/* Australia */}
            <path d="M 310,-15 C 390,-75 535,-65 590,20 C 610,95 545,165 435,160 C 345,155 275,90 310,-15 Z" />
          </g>

          {/* Dashed Golden Pacific Flight Arc */}
          <path d="M -425,18 Q 10,-165 445,48" fill="none" stroke="#FACC15" strokeWidth={7} strokeDasharray="18 14" strokeLinecap="round" />
          <polygon points="468,60 426,56 446,24" fill="#FACC15" stroke="none" />

          {/* Origin: Mexico (Axolotl Badge, strictly clipped!) */}
          <g transform="translate(-445, 22)">
            <defs>
              <clipPath id="clip-axo-b46-mexico">
                <circle cx={0} cy={0} r={82} />
              </clipPath>
            </defs>
            <circle cx={0} cy={0} r={86} fill="#1E1B4B" stroke="#F472B6" strokeWidth={5} />
            <g clipPath="url(#clip-axo-b46-mexico)">
              <CuteAxolotl x={0} y={4} scale={0.62} frame={frame} pose="smile_float" accessory="lotus_leaf_cap" />
            </g>
            <SafePill cx={0} cy={126} text="HỒ CỔ MEXICO" fontSize={20} height={46} fill="#831843" stroke="#F472B6" textColor="#FBCFE8" minWidth={230} padEachSide={24} />
          </g>

          {/* Destination: Australia Rivers (Glowing Cyan-Teal Mystery ?) */}
          <g transform="translate(465, 52)">
            <circle cx={0} cy={0} r={104} fill="#2DD4BF" opacity={0.14} stroke="none" />
            <circle cx={0} cy={0} r={84} fill="#0F172A" stroke="#2DD4BF" strokeWidth={5.5} strokeDasharray="14 10" />
            <text x={0} y={26} textAnchor="middle" fill="#2DD4BF" fontSize={88} fontWeight={900} fontFamily={FONT}>
              ?
            </text>
            <SafePill cx={0} cy={126} text="SÔNG NƯỚC ÚC" fontSize={20} height={46} fill="#134E4A" stroke="#2DD4BF" textColor="#99F6E4" minWidth={230} padEachSide={24} />
          </g>
        </g>

        <SafePill cx={960} cy={768} text="Bay sang dòng sông nước Úc: Sinh vật từng bị tưởng là đồ giả!" fontSize={23} height={56} fill="#134E4A" stroke="#2DD4BF" textColor="#CCFBF1" />
      </g>
    );
  }

  // Step 1 (Beat 52): Grand Ep16 / Video 6 Platypus UV-Glow Silhouette + Circular Badge!
  return (
    <g id="axo-visual-platypus-teaser-step1">
      {/* Left Hero: UV-Glowing Cyan-Teal Platypus Silhouette */}
      <PlatypusSilhouetteHero x={675} y={505} scale={1.82} frame={frame} variant="uv_glow" showUvBeam={true} showElectroWaves={true} />

      {/* Right: Enlarged Circular Ep16 Teaser Badge (Zero text overflow inside inner ring!) */}
      <g id="v24-axo-b52-ep16-badge" transform={`translate(1365, 505) scale(${pop.toFixed(3)})`}>
        <circle cx={0} cy={0} r={224} fill="#2DD4BF" opacity={0.14} stroke="none" />
        <circle cx={0} cy={0} r={202} fill="#0F172A" stroke="#2DD4BF" strokeWidth={6.5} />
        <circle cx={0} cy={0} r={182} fill="none" stroke="#FACC15" strokeWidth={3} strokeDasharray="12 10" />
        <text x={0} y={-68} textAnchor="middle" fill="#FACC15" fontSize={22} fontWeight={900} fontFamily={FONT}>
          TẬP SAU • KÊNH GÓC
        </text>
        <text x={0} y={-6} textAnchor="middle" fill="#FFFFFF" fontSize={38} fontWeight={900} fontFamily={FONT}>
          THÚ MỎ VỊT
        </text>
        <text x={0} y={46} textAnchor="middle" fill="#2DD4BF" fontSize={21} fontWeight={900} fontFamily={FONT}>
          PHÁT SÁNG DƯỚI TIA UV
        </text>
        <text x={0} y={86} textAnchor="middle" fill="#BAE6FD" fontSize={17} fontWeight={800} fontFamily={FONT}>
          Đẻ trứng • Dò điện • Cựa độc!
        </text>
      </g>
    </g>
  );
};
