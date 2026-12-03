import React from "react";
import { Easing, interpolate } from "remotion";
import {
  AxolotlSilhouetteHero,
  CuteImmortalJelly,
  CuteMarineSnail,
  CutePredatorFish,
  CuteSeaTurtle,
} from "../../ImmortalJellySpriteKit";

/**
 * EPISODE 14 (V24.0 — CINEMATIC ANIMAL POV): TÔI BIẾT BẤM NÚT TUA NGƯỢC THỜI GIAN... BIẾN LẠI THÀNH EM BÉ!
 * 8 FULL-BLEED SCIENCE VISUALS (Transparent Canvas over CleanExplainerStage with hideHorizon=true!):
 *   1. JELLY_TINY_SCALE        (2 steps, SKY_BLUE)       — Beat 3, 4
 *   2. JELLY_LIFE_CYCLE        (3 steps, LAVENDER_NIGHT) — Beat 6, 7, 13
 *   3. JELLY_TRANSDIFF         (3 steps, MINT_FRESH)     — Beat 10, 11, 14
 *   4. JELLY_LAB_KUBOTA        (2 steps, WARM_CREAM)     — Beat 15, 17
 *   5. JELLY_PREDATOR_WEB      (2 steps, SOFT_SLATE)     — Beat 20, 22
 *   6. JELLY_NO_BRAIN_PARADOX  (2 steps, LAVENDER_NIGHT) — Beat 25, 27
 *   7. JELLY_HUMAN_LIMIT       (2 steps, SOFT_SLATE)     — Beat 29, 30
 *   8. JELLY_AXOLOTL_TEASER    (2 steps, LAVENDER_NIGHT) — Beat 56, 58
 *
 * STRICT STANDARDS:
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 0 SVG filter URLs, pure flat SVG over transparent canvas
 *   - Safe vertical zone y=220..820; every pill auto-sized via SafePill (>= 52px padding each side!)
 *   - Every arrow has a bold triangular arrowhead; zero overlap between geometry & text labels!
 *   - Exclusive star_halo ONLY on single protagonist; ALL clones use accessory="none"!
 */

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface JellyVisualProps {
  progress: number;
  frame: number;
  fps: number;
  step?: number;
  visualStep?: number;
}

function resolveStep(props: JellyVisualProps): number {
  return props.step ?? props.visualStep ?? 0;
}

function computeSafePillWidth(text: string, fontSize: number, minW = 260, padEachSide = 54): number {
  const est = Array.from(text).reduce((acc, ch) => {
    if ("I1l .,:;-•!✓✕➔()~".includes(ch)) return acc + fontSize * 0.44;
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return acc + fontSize * ("MWÔƠƯĂÂĐGHNQO".includes(ch) ? 0.86 : 0.76);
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
}> = ({ cx, cy, text, fontSize = 23, height = 60, fill, stroke, textColor, minWidth = 260, padEachSide = 54, id }) => {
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
 * 1. JELLY_TINY_SCALE (2 steps, SKY_BLUE) — Beat 3 & Beat 4
 * ========================================================================== */

export const JellyTinyScaleVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });

  if (activeStep === 0) {
    return (
      <g id="jelly-visual-tiny-scale-step0">
        {/* Left: Stylized Human Hand highlighting Pinky Fingernail */}
        <g transform="translate(530, 500)" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
          <rect x={-230} y={-220} width={460} height={415} rx={36} fill="#FFFFFF" fillOpacity={0.92} />
          {/* Palm & 5 Clean Cartoon Fingers (Pinky on right highlighted!) */}
          <g transform="translate(0, 48)">
            {/* Palm */}
            <path d="M -88,120 L -88,10 C -88,-34 88,-34 88,10 L 88,120 Z" fill="#FED7AA" />
            {/* Thumb */}
            <path d="M -88,42 C -132,26 -144,-22 -112,-34 C -94,-40 -82,-16 -84,8" fill="#FED7AA" />
            {/* Index, Middle, Ring Fingers */}
            <rect x={-78} y={-124} width={36} height={140} rx={18} fill="#FED7AA" />
            <rect x={-36} y={-148} width={38} height={164} rx={19} fill="#FED7AA" />
            <rect x={8} y={-130} width={36} height={146} rx={18} fill="#FED7AA" />
            {/* Pinky Finger Highlighted with Crisp Fingernail */}
            <rect x={50} y={-92} width={34} height={108} rx={17} fill="#FDBA74" />
            <rect x={57} y={-85} width={20} height={24} rx={8} fill="#FFF7ED" stroke="#EA580C" strokeWidth={3} />
            {/* Glowing Magnifier Target Ring on Pinky Nail */}
            <circle cx={67} cy={-73} r={34} fill="none" stroke="#EF4444" strokeWidth={4.5} strokeDasharray="8 6" />
          </g>
          <text x={0} y={-172} textAnchor="middle" fill="#0369A1" fontSize={26} fontWeight={900} fontFamily={FONT} stroke="none">
            MÓNG TAY ÚT NGƯỜI (~8–10 MM)
          </text>
        </g>

        {/* Crisp Zoom Projection Cone with Arrowhead from Pinky Nail to Magnifying Lens */}
        <g stroke="#0284C7" strokeWidth={4.5} strokeDasharray="12 10" fill="none">
          <line x1={630} y1={445} x2={1045} y2={335} />
          <line x1={630} y1={500} x2={1045} y2={655} />
        </g>
        <polygon points="1032,485 1002,468 1002,502" fill="#0284C7" stroke="none" />

        {/* Right: Optical Magnifying Lens showing ~4.5 mm Immortal Jellyfish */}
        <g transform={`translate(1285, 495) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-tiny-s0-lens">
              <circle cx={0} cy={0} r={181} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={202} fill="#0F172A" stroke="#0284C7" strokeWidth={8} />
          <circle cx={0} cy={0} r={184} fill="#082F49" stroke="#38BDF8" strokeWidth={3} />
          <g clipPath="url(#clip-jelly-tiny-s0-lens)">
            <CuteImmortalJelly x={0} y={32} scale={0.75} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
          {/* Precision 4.5 mm Ruler ABOVE Bell Crown inside Dark Pill (0% tentacle overlap & wide gap above star_halo!) */}
          <g id="jelly-b03-top-ruler" transform="translate(0, -120)">
            <rect x={-72} y={-42} width={144} height={36} rx={18} fill="#0F172A" stroke="#FACC15" strokeWidth={3} />
            <text x={0} y={-16} textAnchor="middle" fill="#FEF08A" fontSize={23} fontWeight={900} fontFamily={FONT}>
              ~4,5 MM
            </text>
            <line x1={-60} y1={2} x2={60} y2={2} stroke="#FACC15" strokeWidth={4} />
            <line x1={-60} y1={-6} x2={-60} y2={10} stroke="#FACC15" strokeWidth={4} />
            <line x1={60} y1={-6} x2={60} y2={10} stroke="#FACC15" strokeWidth={4} />
          </g>
        </g>

        <SafePill
          cx={960}
          cy={764}
          text="Trưởng thành chỉ ~4,5 mm • Nhỏ hơn móng tay út của bạn!"
          fontSize={24}
          height={62}
          fill="#FFFFFF"
          stroke={INK}
          textColor="#0369A1"
        />
      </g>
    );
  }

  // Step 1 (Beat 4): Baby Medusa (1 mm • 8 tentacles) vs Adult (4,5 mm • 80–90 tentacles)
  return (
    <g id="jelly-visual-tiny-scale-step1">
      {/* Left Card: Newborn Baby Medusa */}
      <g transform={`translate(565, 478) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-jelly-tiny-s1-left">
            <rect x={-243} y={-186} width={486} height={241} rx={22} />
          </clipPath>
        </defs>
        <rect x={-285} y={-225} width={570} height={440} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
        <rect x={-245} y={-188} width={490} height={245} rx={24} fill="#0F172A" stroke="#38BDF8" strokeWidth={3.5} />
        <g clipPath="url(#clip-jelly-tiny-s1-left)">
          <CuteImmortalJelly x={0} y={-72} scale={1.32} frame={frame} pose="baby_medusa" emotion="happy" accessory="none" />
        </g>
        <text x={0} y={108} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
          Sứa non mới nở
        </text>
        <SafePill cx={0} cy={166} text="1 mm • 8 xúc tu" fontSize={23} height={52} fill="#E0F2FE" stroke="#0284C7" textColor="#0369A1" minWidth={260} padEachSide={38} />
      </g>

      {/* Center Bold Growth Arrow with Triangular Head */}
      <g transform="translate(960, 478)">
        <line x1={-66} y1={0} x2={38} y2={0} stroke="#0284C7" strokeWidth={11} strokeLinecap="round" />
        <polygon points="68,0 28,-24 28,24" fill="#0284C7" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>

      {/* Right Card: Adult Turritopsis dohrnii */}
      <g transform={`translate(1355, 478) scale(${pop.toFixed(3)})`}>
        <defs>
          <clipPath id="clip-jelly-tiny-s1-right">
            <rect x={-243} y={-186} width={486} height={241} rx={22} />
          </clipPath>
        </defs>
        <rect x={-285} y={-225} width={570} height={440} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
        <rect x={-245} y={-188} width={490} height={245} rx={24} fill="#0F172A" stroke="#818CF8" strokeWidth={3.5} />
        <g clipPath="url(#clip-jelly-tiny-s1-right)">
          <CuteImmortalJelly x={0} y={-80} scale={0.70} frame={frame} pose="front_float" emotion="proud" accessory="star_halo" />
        </g>
        <text x={0} y={108} textAnchor="middle" fill="#4338CA" fontSize={30} fontWeight={900} fontFamily={FONT}>
          Sứa trưởng thành
        </text>
        <SafePill cx={0} cy={166} text="4,5 mm • 80–90 xúc tu" fontSize={23} height={52} fill="#EEF2FF" stroke="#4F46E5" textColor="#3730A3" minWidth={300} padEachSide={38} />
      </g>

      <SafePill
        cx={960}
        cy={764}
        text="Lớn dần từ 8 sợi lên 80–90 sợi xúc tu mỏng như tơ"
        fontSize={24}
        height={60}
        fill="#0F172A"
        stroke="#38BDF8"
        textColor="#BAE6FD"
      />
    </g>
  );
};

/* ============================================================================
 * 2. JELLY_LIFE_CYCLE (3 steps, LAVENDER_NIGHT) — Beat 6, Beat 7, Beat 13
 * ========================================================================== */

export const JellyLifeCycleVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  if (activeStep === 0) {
    // Beat 6: One-way animal lifecycle track with red padlock blocking return
    const nodes = [
      { x: 345, label: "1. SƠ SINH", sub: "Trứng / Ấu trùng", col: "#38BDF8" },
      { x: 755, label: "2. TRƯỞNG THÀNH", sub: "Khỏe mạnh", col: "#4ADE80" },
      { x: 1165, label: "3. GIÀ ĐI", sub: "Lão hóa", col: "#FACC15" },
      { x: 1575, label: "4. KẾT THÚC", sub: "Dấu chấm hết", col: "#F87171" },
    ];
    return (
      <g id="jelly-visual-life-cycle-step0">
        {/* Straight 1-Way Connecting Arrows */}
        {[550, 960, 1370].map((ax) => (
          <g key={ax} transform={`translate(${ax}, 420)`}>
            <line x1={-60} y1={0} x2={34} y2={0} stroke="#94A3B8" strokeWidth={8} strokeLinecap="round" />
            <polygon points="56,0 24,-18 24,18" fill="#94A3B8" stroke="none" />
          </g>
        ))}

        {/* 4 Clean Stage Nodes */}
        {nodes.map((n, idx) => (
          <g key={idx} transform={`translate(${n.x}, 420) scale(${pop.toFixed(3)})`}>
            <rect x={-148} y={-92} width={296} height={184} rx={30} fill="#0F172A" stroke={n.col} strokeWidth={4.5} />
            <text x={0} y={-14} textAnchor="middle" fill={n.col} fontSize={26} fontWeight={900} fontFamily={FONT}>
              {n.label}
            </text>
            <text x={0} y={34} textAnchor="middle" fill="#E2E8F0" fontSize={22} fontWeight={700} fontFamily={FONT}>
              {n.sub}
            </text>
          </g>
        ))}

        {/* Blocked Return Arc Below with Bold Red Padlock */}
        <path
          d="M 1575,530 C 1575,650 345,650 345,530"
          fill="none"
          stroke="#EF4444"
          strokeWidth={5.5}
          strokeDasharray="16 12"
          opacity={0.78}
        />
        <g transform="translate(960, 620)">
          <circle cx={0} cy={0} r={42} fill="#450A0A" stroke="#EF4444" strokeWidth={4.5} />
          <path d="M -13,-4 L -13,-16 A 13,13 0 0,1 13,-16 L 13,-4" fill="none" stroke="#FECACA" strokeWidth={5} />
          <rect x={-18} y={-4} width={36} height={26} rx={6} fill="#EF4444" stroke="#FFFFFF" strokeWidth={2.5} />
          <circle cx={0} cy={9} r={4} fill="#FFFFFF" stroke="none" />
        </g>

        <SafePill
          cx={960}
          cy={754}
          text="Đa số động vật: Thời gian bị khóa một chiều — Không thể quay đầu ✕"
          fontSize={23}
          height={60}
          fill="#450A0A"
          stroke="#EF4444"
          textColor="#FECACA"
        />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 7: Dramatic Biological U-Turn! Adult -> Stress/Injury -> Rewind U-Turn -> Cyst -> Polyp
    return (
      <g id="jelly-visual-life-cycle-step1">
        {/* Top Row: Mature Jellyfish encountering Stress Trigger */}
        <g transform="translate(550, 345)">
          <defs>
            <clipPath id="clip-jelly-lifecycle-s1-adult">
              <rect x={-223} y={-90} width={446} height={180} rx={28} />
            </clipPath>
          </defs>
          <rect x={-225} y={-92} width={450} height={184} rx={30} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
          <g clipPath="url(#clip-jelly-lifecycle-s1-adult)">
            <CuteImmortalJelly x={-148} y={-8} scale={0.50} frame={frame} pose="front_float" accessory="star_halo" />
          </g>
          <text x={72} y={-8} textAnchor="middle" fill="#BAE6FD" fontSize={25} fontWeight={900} fontFamily={FONT}>
            SỨA TRƯỞNG THÀNH
          </text>
          <text x={72} y={32} textAnchor="middle" fill="#94A3B8" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Gặp nguy hiểm / Già
          </text>
        </g>

        {/* Arrow to Stress Trigger */}
        <line x1={785} y1={345} x2={935} y2={345} stroke="#F87171" strokeWidth={9} strokeLinecap="round" />
        <polygon points="962,345 928,325 928,365" fill="#F87171" stroke="none" />

        <g transform="translate(1240, 345)">
          <rect x={-255} y={-92} width={510} height={184} rx={30} fill="#450A0A" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-14} textAnchor="middle" fill="#FECACA" fontSize={28} fontWeight={900} fontFamily={FONT}>
            BỊ THƯƠNG • BỎ ĐÓI • SỐC NHIỆT
          </text>
          <text x={0} y={34} textAnchor="middle" fill="#FACC15" fontSize={24} fontWeight={800} fontFamily={FONT}>
            ➔ KÍCH HOẠT TUA NGƯỢC!
          </text>
        </g>

        {/* Sweeping Glowing Cyan-Violet U-Turn Curve with Bold Arrowhead */}
        <path
          d="M 1505,355 C 1665,375 1665,610 1445,610 L 1225,610"
          fill="none"
          stroke="#C084FC"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <polygon points="1195,610 1235,588 1235,632" fill="#C084FC" stroke="none" />

        {/* Bottom Return Stages: Cyst -> Polyp */}
        <g transform="translate(970, 610)">
          <defs>
            <clipPath id="clip-jelly-lifecycle-s1-cyst">
              <rect x={-203} y={-86} width={406} height={172} rx={28} />
            </clipPath>
          </defs>
          <rect x={-205} y={-88} width={410} height={176} rx={30} fill="#1E1B4B" stroke="#818CF8" strokeWidth={4.5} />
          <g clipPath="url(#clip-jelly-lifecycle-s1-cyst)">
            <CuteImmortalJelly x={-118} y={4} scale={0.76} frame={frame} pose="cyst_glow" accessory="none" />
          </g>
          <text x={52} y={-8} textAnchor="middle" fill="#C4B5FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
            CO THÀNH KÉN
          </text>
          <text x={52} y={30} textAnchor="middle" fill="#E2E8F0" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Chìm xuống đáy biển
          </text>
        </g>

        <line x1={748} y1={610} x2={652} y2={610} stroke="#38BDF8" strokeWidth={9} strokeLinecap="round" />
        <polygon points="625,610 660,590 660,630" fill="#38BDF8" stroke="none" />

        <g transform="translate(415, 610)">
          <defs>
            <clipPath id="clip-jelly-lifecycle-s1-polyp">
              <rect x={-198} y={-86} width={396} height={172} rx={28} />
            </clipPath>
          </defs>
          <rect x={-200} y={-88} width={400} height={176} rx={30} fill="#082F49" stroke="#38BDF8" strokeWidth={4.5} />
          <g clipPath="url(#clip-jelly-lifecycle-s1-polyp)">
            <CuteImmortalJelly x={-112} y={54} scale={0.58} frame={frame} pose="polyp_sprout" accessory="none" />
          </g>
          <text x={52} y={-8} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
            MỌC CHỒI NON
          </text>
          <text x={52} y={30} textAnchor="middle" fill="#A7F3D0" fontSize={21} fontWeight={700} fontFamily={FONT}>
            Tái sinh thành em bé!
          </text>
        </g>

        <SafePill
          cx={960}
          cy={764}
          text="Cú bẻ lái đảo ngược vòng đời độc nhất vô nhị ngoài đại dương!"
          fontSize={23}
          height={58}
          fill="#0F172A"
          stroke="#C084FC"
          textColor="#F3E8FF"
        />
      </g>
    );
  }

  // Step 2 (Beat 13): Closed Glowing Rejuvenation Loop + Baby Medusae Detaching!
  const dashShift = -(frame * 2.5) % 44;
  return (
    <g id="jelly-visual-life-cycle-step2">
      {/* Luminous Cyan-Violet Closed Loop Orbit */}
      <ellipse
        cx={960}
        cy={466}
        rx={460}
        ry={186}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={10}
        strokeDasharray="26 18"
        strokeDashoffset={dashShift}
      />
      {/* 4 Directional Arrowheads on Loop */}
      <polygon points="1005,280 968,262 968,298" fill="#38BDF8" stroke="none" />
      <polygon points="1420,503 1402,466 1438,466" fill="#C084FC" stroke="none" />
      <polygon points="915,652 952,634 952,670" fill="#4ADE80" stroke="none" />
      <polygon points="500,430 482,466 518,466" fill="#FACC15" stroke="none" />

      {/* Center Luminous Infinity Symbol */}
      <text x={960} y={496} textAnchor="middle" fill="#FACC15" fontSize={110} fontWeight={900} fontFamily={FONT} opacity={0.92}>
        ∞
      </text>

      {/* Top Node: Adult Jellyfish (lifted + scaled + circular clipPath!) */}
      <g transform="translate(960, 282)">
        <defs>
          <clipPath id="clip-jelly-lifecycle-s2-top">
            <circle cx={0} cy={0} r={63} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={66} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
        <g clipPath="url(#clip-jelly-lifecycle-s2-top)">
          <CuteImmortalJelly x={0} y={-14} scale={0.37} frame={frame} pose="front_float" accessory="none" />
        </g>
      </g>
      {/* Right Node: Glowing Cyst */}
      <g transform="translate(1420, 466)">
        <defs>
          <clipPath id="clip-jelly-lifecycle-s2-right">
            <circle cx={0} cy={0} r={63} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={66} fill="#1E1B4B" stroke="#C084FC" strokeWidth={4.5} />
        <g clipPath="url(#clip-jelly-lifecycle-s2-right)">
          <CuteImmortalJelly x={0} y={0} scale={0.76} frame={frame} pose="cyst_glow" accessory="none" />
        </g>
      </g>
      {/* Bottom Node: Seabed Polyp Sprout */}
      <g transform="translate(960, 652)">
        <defs>
          <clipPath id="clip-jelly-lifecycle-s2-bottom">
            <circle cx={0} cy={0} r={63} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={66} fill="#082F49" stroke="#4ADE80" strokeWidth={4.5} />
        <g clipPath="url(#clip-jelly-lifecycle-s2-bottom)">
          <CuteImmortalJelly x={0} y={40} scale={0.44} frame={frame} pose="polyp_sprout" accessory="none" />
        </g>
      </g>
      {/* Left Hero Node: Newly Detached Baby Medusae (1 star_halo + 2 siblings none!) */}
      <g transform="translate(500, 466)">
        <defs>
          <clipPath id="clip-jelly-lifecycle-s2-left">
            <circle cx={0} cy={0} r={89} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={92} fill="#0F172A" stroke="#FACC15" strokeWidth={5.5} />
        <g clipPath="url(#clip-jelly-lifecycle-s2-left)">
          <CuteImmortalJelly x={-36} y={14} scale={0.52} frame={frame + 12} pose="baby_medusa" accessory="none" />
          <CuteImmortalJelly x={38} y={14} scale={0.52} frame={frame + 24} pose="baby_medusa" accessory="none" />
          <CuteImmortalJelly x={0} y={-24} scale={0.72} frame={frame} pose="baby_medusa" accessory="star_halo" />
        </g>
      </g>

      <SafePill id="jelly-b13-bottom-pill" cx={960} cy={816} text="Nụ chồi tách ra thành các chú sứa em bé — Bắt đầu vòng đời mới!" fontSize={23} height={56} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 3. JELLY_TRANSDIFF (3 steps, MINT_FRESH) — Beat 10, Beat 11, Beat 14
 * ========================================================================== */

export const JellyTransdiffVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });

  if (activeStep === 0) {
    // Beat 10: Locked Human Cells (Muscle, Skin, Neuron)
    const cells = [
      { x: 460, title: "Tế bào cơ", fill: "#FEE2E2", border: "#EF4444", col: "#B91C1C", kind: "muscle" },
      { x: 960, title: "Tế bào da", fill: "#FEF3C7", border: "#D97706", col: "#B45309", kind: "skin" },
      { x: 1460, title: "Tế bào thần kinh", fill: "#E0F2FE", border: "#0284C7", col: "#0369A1", kind: "neuron" },
    ];
    return (
      <g id="jelly-visual-transdiff-step0">
        {cells.map((c, idx) => (
          <g key={idx} transform={`translate(${c.x}, 475) scale(${pop.toFixed(3)})`}>
            <rect x={-215} y={-205} width={430} height={410} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
            <rect x={-180} y={-170} width={360} height={210} rx={24} fill={c.fill} stroke={c.border} strokeWidth={3.5} />
            {/* Distinct Flat Cell Shape */}
            {c.kind === "muscle" && (
              <g transform="translate(0, -64)" stroke={INK} strokeWidth={3.5}>
                <path d="M -110,0 Q 0,-46 110,0 Q 0,46 -110,0 Z" fill="#F87171" />
                <ellipse cx={0} cy={0} rx={24} ry={12} fill="#991B1B" />
              </g>
            )}
            {c.kind === "skin" && (
              <g transform="translate(0, -64)" stroke={INK} strokeWidth={3.5}>
                <polygon points="-78,-38 78,-38 96,0 78,38 -78,38 -96,0" fill="#FBBF24" />
                <circle cx={0} cy={0} r={20} fill="#B45309" />
              </g>
            )}
            {c.kind === "neuron" && (
              <g transform="translate(0, -64)" stroke={INK} strokeWidth={3.5}>
                <path d="M -105,0 L -32,0 M 32,0 L 105,0 M 0,-64 L 0,-32 M 0,32 L 0,64 M -54,-46 L -22,-22 M 54,46 L 22,22" stroke="#0284C7" strokeWidth={6} strokeLinecap="round" />
                <circle cx={0} cy={0} r={34} fill="#38BDF8" />
                <circle cx={0} cy={0} r={14} fill="#0369A1" />
              </g>
            )}
            {/* Closed Padlock Emblem pinned neatly top-right of cell panel */}
            <g transform="translate(132, -124)">
              <circle cx={0} cy={0} r={28} fill="#1E293B" stroke="#FFFFFF" strokeWidth={3} />
              <path d="M -8,-3 L -8,-11 A 8,8 0 0,1 8,-11 L 8,-3" fill="none" stroke="#F87171" strokeWidth={3.8} />
              <rect x={-12} y={-3} width={24} height={17} rx={4} fill="#EF4444" stroke="none" />
            </g>
            <text x={0} y={102} textAnchor="middle" fill={c.col} fontSize={29} fontWeight={900} fontFamily={FONT}>
              {c.title}
            </text>
            <text x={0} y={146} textAnchor="middle" fill="#475569" fontSize={22} fontWeight={800} fontFamily={FONT}>
              Khóa cố định chức năng
            </text>
          </g>
        ))}

        <SafePill
          cx={960}
          cy={764}
          text="Ở cơ thể người: Tế bào đã định hình gần như không thể tự đổi nghề"
          fontSize={23}
          height={60}
          fill="#FFFFFF"
          stroke={INK}
          textColor="#0F172A"
        />
      </g>
    );
  }

  if (activeStep === 1) {
    // Beat 11: Transdifferentiation Unlocked! Old Cell -> Erase Label -> Brand New Cell!
    return (
      <g id="jelly-visual-transdiff-step1">
        {/* Left Card: Specialized Cell Unlocking */}
        <g transform={`translate(445, 480) scale(${pop.toFixed(3)})`}>
          <rect x={-230} y={-195} width={460} height={390} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <circle cx={0} cy={-48} r={78} fill="#FEE2E2" stroke="#EF4444" strokeWidth={5} />
          <path d="M -52,-48 Q 0,-80 52,-48 Q 0,-16 -52,-48 Z" fill="#F87171" stroke={INK} strokeWidth={3.5} />
          {/* Unlocked Gold Padlock */}
          <g transform="translate(88, -124)">
            <circle cx={0} cy={0} r={30} fill="#FEF08A" stroke={INK} strokeWidth={3.5} />
            <path d="M -8,-3 L -8,-14 A 9,9 0 0,1 12,-14" fill="none" stroke="#15803D" strokeWidth={4} strokeLinecap="round" />
            <rect x={-12} y={-3} width={24} height={18} rx={4} fill="#22C55E" stroke={INK} strokeWidth={2.2} />
          </g>
          <text x={0} y={84} textAnchor="middle" fill="#B91C1C" fontSize={28} fontWeight={900} fontFamily={FONT}>
            Tế bào cũ (Cơ / Thần kinh)
          </text>
          <text x={0} y={128} textAnchor="middle" fill="#475569" fontSize={22} fontWeight={700} fontFamily={FONT}>
            Bật mở khóa bên trong kén
          </text>
        </g>

        {/* Center Transition Arrow + Badge */}
        <g transform="translate(960, 480)">
          <line x1={-220} y1={0} x2={185} y2={0} stroke="#059669" strokeWidth={11} strokeLinecap="round" />
          <polygon points="222,0 176,-26 176,26" fill="#059669" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <SafePill cx={0} cy={-72} text="XÓA NHÃN CŨ" fontSize={23} height={56} fill="#FEF08A" stroke={INK} textColor={INK} minWidth={230} padEachSide={38} />
          <SafePill cx={0} cy={78} text="CHUYỂN BIỆT HÓA ✓" fontSize={22} height={56} fill="#065F46" stroke="#34D399" textColor="#ECFDF5" minWidth={270} padEachSide={38} />
        </g>

        {/* Right Card: Reprogrammed Brand-New Stem / Polyp Cell */}
        <g transform={`translate(1475, 480) scale(${pop.toFixed(3)})`}>
          <rect x={-230} y={-195} width={460} height={390} rx={36} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
          <circle cx={0} cy={-48} r={88} fill="#A7F3D0" opacity={0.45} stroke="none" />
          <circle cx={0} cy={-48} r={66} fill="#10B981" stroke={INK} strokeWidth={4.5} />
          <circle cx={0} cy={-48} r={26} fill="#FEF08A" stroke={INK} strokeWidth={3} />
          <text x={0} y={84} textAnchor="middle" fill="#047857" fontSize={28} fontWeight={900} fontFamily={FONT}>
            Tế bào mầm mới hoàn toàn
          </text>
          <text x={0} y={128} textAnchor="middle" fill="#065F46" fontSize={22} fontWeight={800} fontFamily={FONT}>
            Tạo cơ thể chồi non mới ✓
          </text>
        </g>

        <SafePill
          cx={960}
          cy={764}
          text="Chuyển biệt hóa: Tế bào trưởng thành hóa trực tiếp thành loại tế bào mới!"
          fontSize={23}
          height={60}
          fill="#064E3B"
          stroke="#34D399"
          textColor="#A7F3D0"
        />
      </g>
    );
  }

  // Step 2 (Beat 14): PNAS 2022 Genomics — DNA Helix + 2 Glowing Gene Shields
  return (
    <g id="jelly-visual-transdiff-step2">
      {/* Left: Crisp Flat Vector DNA Double Helix Card */}
      <g transform={`translate(565, 480) scale(${pop.toFixed(3)})`}>
        <rect x={-275} y={-220} width={550} height={435} rx={36} fill="#0F172A" stroke="#059669" strokeWidth={5} />
        <g transform="translate(0, -16)">
          {[-140, -100, -60, -20, 20, 60, 100, 140].map((dy, idx) => {
            const wave = Math.sin(dy * 0.028 + frame * 0.08) * 68;
            return (
              <g key={idx}>
                <line x1={-wave} y1={dy} x2={wave} y2={dy} stroke="#34D399" strokeWidth={5.5} strokeLinecap="round" opacity={0.8} />
                <circle cx={-wave} cy={dy} r={10} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
                <circle cx={wave} cy={dy} r={10} fill="#FACC15" stroke="#FFFFFF" strokeWidth={2} />
              </g>
            );
          })}
        </g>
        <SafePill cx={0} cy={166} text="BỘ GEN SỨA BẤT TỬ (PNAS 2022)" fontSize={21} height={50} fill="#064E3B" stroke="#34D399" textColor="#A7F3D0" minWidth={420} padEachSide={36} />
      </g>

      {/* Right: 2 High-Contrast Gene Defense Shields (Zero Collision!) */}
      <g transform={`translate(1315, 365) scale(${pop.toFixed(3)})`}>
        <rect x={-350} y={-95} width={700} height={190} rx={30} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
        {/* Emerald Shield Icon Left */}
        <g transform="translate(-250, 0)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M 0,-56 L 48,-36 L 44,12 C 40,42 18,58 0,66 C -18,58 -40,42 -44,12 L -48,-36 Z" fill="#10B981" />
          <text x={0} y={14} textAnchor="middle" fill="#FFFFFF" fontSize={32} fontWeight={900} fontFamily={FONT} stroke="none">
            ×2
          </text>
        </g>
        <text x={48} y={-12} textAnchor="middle" fill="#047857" fontSize={30} fontWeight={900} fontFamily={FONT}>
          Lá chắn Sửa chữa ADN ×2
        </text>
        <text x={48} y={36} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
          Nhiều bản sao gen tự vá lỗi sao chép
        </text>
      </g>

      <g transform={`translate(1315, 595) scale(${pop.toFixed(3)})`}>
        <rect x={-350} y={-95} width={700} height={190} rx={30} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
        {/* Cyan Telomere Shield Icon Left */}
        <g transform="translate(-250, 0)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M 0,-56 L 48,-36 L 44,12 C 40,42 18,58 0,66 C -18,58 -40,42 -44,12 L -48,-36 Z" fill="#0284C7" />
          <text x={0} y={14} textAnchor="middle" fill="#FEF08A" fontSize={32} fontWeight={900} fontFamily={FONT} stroke="none">
            ✓
          </text>
        </g>
        <text x={48} y={-12} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
          Bảo vệ đầu mút gen (Telomere)
        </text>
        <text x={48} y={36} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
          Hạn chế mài mòn tế bào khi tái lập trình
        </text>
      </g>

      <SafePill
        cx={960}
        cy={768}
        text="Nghiên cứu 2022: Sở hữu kho gen sửa chữa & bảo vệ tế bào vượt trội"
        fontSize={23}
        height={58}
        fill="#0F172A"
        stroke="#34D399"
        textColor="#A7F3D0"
      />
    </g>
  );
};

/* ============================================================================
 * 4. JELLY_LAB_KUBOTA (2 steps, WARM_CREAM) — Beat 15 & Beat 17
 * ========================================================================== */

export const JellyLabKubotaVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const countVal = Math.min(10, Math.max(1, Math.round(interpolate(frame, [0, 32], [1, 10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))));

  if (activeStep === 0) {
    // Beat 15: Shin Kubota's Lab Dish + Counter ticking up to 10× / 2 Years
    return (
      <g id="jelly-visual-lab-kubota-step0">
        {/* Left: Lab Microscope Petri Dish with Rejuvenating Jellyfish */}
        <g transform="translate(615, 480)">
          <defs>
            <clipPath id="clip-jelly-lab-s0-petri">
              <circle cx={0} cy={0} r={183} />
            </clipPath>
          </defs>
          <circle cx={0} cy={0} r={212} fill="#FFFFFF" stroke={INK} strokeWidth={5.5} />
          <circle cx={0} cy={0} r={186} fill="#E0F2FE" stroke="#0284C7" strokeWidth={4} />
          {/* Revolving circular rejuvenation arrows inside petri rim */}
          <path d="M -148,-40 A 152,152 0 0,1 148,-40" fill="none" stroke="#0284C7" strokeWidth={6} strokeDasharray="18 12" />
          <polygon points="154,-24 134,-54 166,-54" fill="#0284C7" stroke="none" />
          <path d="M 148,40 A 152,152 0 0,1 -148,40" fill="none" stroke="#059669" strokeWidth={6} strokeDasharray="18 12" />
          <polygon points="-154,24 -134,54 -166,54" fill="#059669" stroke="none" />
          <g clipPath="url(#clip-jelly-lab-s0-petri)">
            <CuteImmortalJelly x={0} y={-16} scale={0.90} frame={frame} pose="front_float" emotion="happy" accessory="star_halo" />
          </g>
        </g>

        {/* Right: Digital Laboratory Cycle Counter Card */}
        <g transform="translate(1285, 480)">
          <rect x={-325} y={-205} width={650} height={410} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <SafePill cx={0} cy={-136} text="THÍ NGHIỆM PHÒNG LAB (NHẬT BẢN)" fontSize={21} height={50} fill="#FEF3C7" stroke="#D97706" textColor="#92400E" minWidth={470} padEachSide={34} />
          <rect x={-230} y={-84} width={460} height={158} rx={24} fill="#0F172A" stroke="#F59E0B" strokeWidth={5} />
          <text x={0} y={16} textAnchor="middle" fill="#FACC15" fontSize={78} fontWeight={900} fontFamily={FONT}>
            {countVal} LẦN
          </text>
          <text x={0} y={56} textAnchor="middle" fill="#BAE6FD" fontSize={24} fontWeight={800} fontFamily={FONT}>
            TRẺ HÓA LIÊN TIẾP / 2 NĂM
          </text>
          <text x={0} y={134} textAnchor="middle" fill={INK} fontSize={24} fontWeight={800} fontFamily={FONT}>
            Ghi nhận bởi TS. Shin Kubota
          </text>
        </g>

        <SafePill cx={960} cy={764} text="Trẻ hóa thành công tới 10 lần liên tiếp chỉ trong 2 năm!" fontSize={24} height={60} fill="#78350F" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 17): Simplified World Ocean Map — Mediterranean (1883) spreading worldwide via ship ballast routes
  return (
    <g id="jelly-visual-lab-kubota-step1">
      <g transform="translate(960, 480)">
        <rect x={-720} y={-232} width={1440} height={460} rx={38} fill="#0C4A6E" stroke={INK} strokeWidth={5.5} />
        {/* Simplified Clean Flat Continents */}
        <g fill="#FEF3C7" stroke={INK} strokeWidth={3.5} opacity={0.92}>
          {/* Americas */}
          <path d="M -620,-150 C -550,-180 -440,-160 -420,-80 C -400,-10 -460,20 -440,80 C -410,140 -470,185 -520,160 C -550,90 -610,10 -635,-70 Z" />
          {/* Europe & Africa */}
          <path d="M -140,-165 C -40,-185 80,-160 110,-90 C 60,-40 120,25 75,135 C 20,185 -65,145 -80,55 C -125,20 -160,-65 -140,-165 Z" />
          {/* Asia & Australia */}
          <path d="M 110,-155 C 240,-185 450,-165 530,-80 C 560,-10 470,40 370,30 C 260,35 160,-10 110,-90 Z" />
          <path d="M 415,75 C 485,62 565,92 555,148 C 525,180 435,172 410,132 Z" />
        </g>

        {/* Crisp Curved Global Shipping Routes with Bold Arrowheads from Mediterranean (0, -70) */}
        <g fill="none" stroke="#FACC15" strokeWidth={5.5} strokeDasharray="16 10" strokeLinecap="round">
          {/* West to Atlantic & Americas */}
          <path d="M -15,-72 Q -235,-120 -395,-35" />
          {/* South-West to South Atlantic */}
          <path d="M -15,-72 Q -210,75 -375,95" />
          {/* East through Suez to Indian & Pacific */}
          <path d="M 10,-68 Q 225,55 375,112" />
          <path d="M 10,-68 Q 340,-35 615,-20" />
        </g>
        {/* Arrowheads at global destinations */}
        <polygon points="-412,-26 -376,-22 -390,-54" fill="#FACC15" stroke="none" />
        <polygon points="-392,98 -356,82 -360,114" fill="#FACC15" stroke="none" />
        <polygon points="394,120 358,124 374,94" fill="#FACC15" stroke="none" />
        <polygon points="635,-18 598,-36 600,0" fill="#FACC15" stroke="none" />

        {/* Origin Glowing Pin: Mediterranean Sea (1883) */}
        <g transform="translate(-8, -72)">
          <circle cx={0} cy={0} r={34} fill="#EF4444" opacity={0.28} stroke="none" />
          <circle cx={0} cy={0} r={16} fill="#EF4444" stroke="#FFFFFF" strokeWidth={4} />
        </g>
        <SafePill cx={-8} cy={-144} text="ĐỊA TRUNG HẢI (1883)" fontSize={21} height={48} fill="#7F1D1D" stroke="#FACC15" textColor="#FEF08A" minWidth={300} padEachSide={32} />

        {/* Tiny Crisp Cargo Ship Icon cruising along East route */}
        <g transform="translate(245, 22)" stroke={INK} strokeWidth={3} strokeLinejoin="round">
          <path d="M -42,6 L 42,6 L 32,24 L -34,24 Z" fill="#EF4444" />
          <rect x={-26} y={-10} width={22} height={16} fill="#38BDF8" />
          <rect x={0} y={-10} width={22} height={16} fill="#FACC15" />
          <rect x={24} y={-22} width={12} height={28} fill="#FFFFFF" />
        </g>
      </g>

      <SafePill cx={960} cy={768} text="Từ Địa Trung Hải (1883) ➔ Đi nhờ tàu hàng lan khắp các đại dương!" fontSize={23} height={58} fill="#0F172A" stroke="#FACC15" textColor="#FEF08A" />
    </g>
  );
};

/* ============================================================================
 * 5. JELLY_PREDATOR_WEB (2 steps, SOFT_SLATE) — Beat 20 & Beat 22
 * ========================================================================== */

export const JellyPredatorWebVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    // Beat 20: 4 Predators pointing arrows straight down onto tiny 4.5 mm Jellyfish
    const preds = [
      { x: 390, label: "Cá nhỏ", kind: "fish" },
      { x: 770, label: "Rùa biển", kind: "turtle" },
      { x: 1150, label: "Sứa lớn", kind: "bigjelly" },
      { x: 1530, label: "Ốc sên biển", kind: "snail" },
    ];
    return (
      <g id="jelly-visual-predator-web-step0">
        {preds.map((p, idx) => (
          <g key={idx}>
            <g transform={`translate(${p.x}, 350)`}>
              <rect x={-162} y={-108} width={324} height={212} rx={28} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
              {p.kind === "fish" && <CutePredatorFish x={0} y={-18} scale={0.72} frame={frame} />}
              {p.kind === "turtle" && <CuteSeaTurtle x={-6} y={-16} scale={0.68} frame={frame} />}
              {p.kind === "bigjelly" && (
                <>
                  <defs>
                    <clipPath id="clip-jelly-predator-s0-bigjelly">
                      <rect x={-156} y={-102} width={312} height={152} rx={22} />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#clip-jelly-predator-s0-bigjelly)">
                    <g transform="translate(0, -42) scale(0.84)" stroke={INK} strokeWidth={3.5}>
                      <path d="M -44,6 C -44,-36 44,-36 44,6 Z" fill="#C084FC" />
                      <path d="M -28,8 L -32,38 M -10,8 L -8,42 M 10,8 L 12,42 M 28,8 L 32,38" stroke="#9333EA" strokeWidth={3.5} />
                    </g>
                  </g>
                </>
              )}
              {p.kind === "snail" && <CuteMarineSnail x={0} y={0} scale={0.86} frame={frame} />}
              <text x={0} y={82} textAnchor="middle" fill="#B91C1C" fontSize={26} fontWeight={900} fontFamily={FONT}>
                {p.label}
              </text>
            </g>
            {/* Red Arrow pointing cleanly down toward tiny bottom prey */}
            <line x1={p.x} y1={462} x2={960 + (idx - 1.5) * 95} y2={562} stroke="#EF4444" strokeWidth={6} strokeLinecap="round" />
            <polygon
              points={`${960 + (idx - 1.5) * 95},${578} ${960 + (idx - 1.5) * 95 - 14},${548} ${960 + (idx - 1.5) * 95 + 14},${548}`}
              fill="#EF4444"
              stroke="none"
            />
          </g>
        ))}

        {/* Bottom Prey Card: Widened with zero overlap between panic_shrink & text! */}
        <g id="jelly-b20-prey-card" transform="translate(960, 675)">
          <defs>
            <clipPath id="clip-jelly-predator-s0-prey">
              <rect x={-426} y={-84} width={852} height={168} rx={34} />
            </clipPath>
          </defs>
          <rect x={-430} y={-88} width={860} height={176} rx={36} fill="#0F172A" stroke="#EF4444" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-predator-s0-prey)">
            <CuteImmortalJelly x={-330} y={14} scale={0.60} frame={frame} pose="panic_shrink" emotion="scared" accessory="star_halo" hideEmotionBadge={true} />
          </g>
          <text x={82} y={-10} textAnchor="middle" fill="#FEF08A" fontSize={28} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ (4,5 MM)
          </text>
          <text x={82} y={36} textAnchor="middle" fill="#FECACA" fontSize={22} fontWeight={800} fontFamily={FONT}>
            Không giáp • Không nọc mạnh • Đáy chuỗi thức ăn
          </text>
        </g>
      </g>
    );
  }

  // Step 1 (Beat 22): Slow multi-day metamorphosis progress bar BLOCKED by Red X!
  const barW = Math.round(interpolate(frame, [0, 36], [120, 340], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <g id="jelly-visual-predator-web-step1">
      {/* Top Progress Bar: Needs Days of Safety */}
      <g transform="translate(960, 365)">
        <rect x={-620} y={-115} width={1240} height={220} rx={34} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
        <text x={0} y={-50} textAnchor="middle" fill="#0369A1" fontSize={28} fontWeight={900} fontFamily={FONT}>
          QUY TRÌNH TUA NGƯỢC (CẦN NHIỀU NGÀY YÊN ỔN DƯỚI ĐÁY BIỂN)
        </text>
        <rect x={-520} y={-12} width={1040} height={54} rx={27} fill="#E2E8F0" stroke={INK} strokeWidth={3.5} />
        <rect x={-520} y={-12} width={barW} height={54} rx={27} fill="#38BDF8" />
        <text x={-520 + barW + 24} y={24} fill="#0369A1" fontSize={24} fontWeight={900} fontFamily={FONT}>
          Đang hóa kén...
        </text>
      </g>

      {/* Bottom Crimson Blocked Rewind Button */}
      <g transform="translate(960, 620)">
        <rect x={-590} y={-105} width={1180} height={210} rx={34} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5.5} />
        {/* Rewind Icon Slashed with Bold Red X */}
        <g transform="translate(-415, 0)">
          <circle cx={0} cy={0} r={66} fill="#FEE2E2" stroke="#DC2626" strokeWidth={5} />
          <polygon points="-28,0 4,-24 4,24" fill="#94A3B8" stroke="none" />
          <polygon points="0,0 32,-24 32,24" fill="#94A3B8" stroke="none" />
          <line x1={-46} y1={-46} x2={46} y2={46} stroke="#DC2626" strokeWidth={11} strokeLinecap="round" />
          <line x1={46} y1={-46} x2={-46} y2={46} stroke="#DC2626" strokeWidth={11} strokeLinecap="round" />
        </g>
        <text x={85} y={-16} textAnchor="middle" fill="#991B1B" fontSize={32} fontWeight={900} fontFamily={FONT}>
          BỊ ĂN THỊT HOẶC BỆNH TẬT: HẾT CƠ HỘI ✕
        </text>
        <text x={85} y={36} textAnchor="middle" fill={INK} fontSize={24} fontWeight={700} fontFamily={FONT}>
          Đã lọt vào bụng cá, nút tua ngược bị xóa sổ hoàn toàn!
        </text>
      </g>
    </g>
  );
};

/* ============================================================================
 * 6. JELLY_NO_BRAIN_PARADOX (2 steps, LAVENDER_NIGHT) — Beat 25 & Beat 27
 * ========================================================================== */

export const JellyNoBrainParadoxVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    // Beat 25: Transparent X-ray Anatomy — 0 Brain, 0 Heart, 0 Bones + Nerve Net only
    const rows = [
      { y: 318, text: "0 NÃO BỘ", sub: "Không suy nghĩ, không lưu ký ức", ok: false },
      { y: 446, text: "0 TRÁI TIM", sub: "Hấp thụ oxy trực tiếp qua da mỏng", ok: false },
      { y: 574, text: "0 XƯƠNG CỐT", sub: "95% là nước, mềm như giọt thạch", ok: false },
      { y: 702, text: "CHỈ CÓ MẠNG THẦN KINH MỎNG", sub: "Cảm nhận ánh sáng & dòng nước", ok: true },
    ];
    return (
      <g id="jelly-visual-no-brain-step0">
        {/* Left: X-ray Translucent Jellyfish Card (lifted + scaled + rounded clipPath!) */}
        <g transform="translate(545, 505)">
          <defs>
            <clipPath id="clip-jelly-nobrain-s0-xray">
              <rect x={-257} y={-232} width={514} height={464} rx={35} />
            </clipPath>
          </defs>
          <rect x={-260} y={-235} width={520} height={470} rx={38} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-nobrain-s0-xray)">
            <CuteImmortalJelly x={0} y={-10} scale={1.34} frame={frame} pose="closeup_bell" emotion="curious" accessory="star_halo" showNerveNet={true} hideEmotionBadge={true} />
          </g>
        </g>

        {/* Right: 4 Crisp Anatomy Cards */}
        {rows.map((r, idx) => (
          <g key={idx} transform={`translate(1285, ${r.y})`}>
            <rect
              x={-375}
              y={-52}
              width={750}
              height={104}
              rx={24}
              fill={r.ok ? "#064E3B" : "#1E1B4B"}
              stroke={r.ok ? "#34D399" : "#F87171"}
              strokeWidth={4}
            />
            <circle cx={-315} cy={0} r={28} fill={r.ok ? "#10B981" : "#EF4444"} stroke="none" />
            <text x={-315} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={30} fontWeight={900} fontFamily={FONT}>
              {r.ok ? "✓" : "✕"}
            </text>
            <text x={-262} y={-8} fill={r.ok ? "#A7F3D0" : "#FECACA"} fontSize={27} fontWeight={900} fontFamily={FONT}>
              {r.text}
            </text>
            <text x={-262} y={28} fill="#E2E8F0" fontSize={20} fontWeight={700} fontFamily={FONT}>
              {r.sub}
            </text>
          </g>
        ))}
      </g>
    );
  }

  // Step 1 (Beat 27): 1 Old Jellyfish (star_halo) -> 1 Polyp Cluster -> 5 Identical Baby Clones (ALL accessory="none"!)
  return (
    <g id="jelly-visual-no-brain-step1">
      {/* Stage 1: 1 Old Protagonist (ONLY star_halo here!) */}
      <g transform="translate(360, 480)">
        <defs>
          <clipPath id="clip-jelly-nobrain-s1-old">
            <rect x={-162} y={-187} width={324} height={295} rx={29} />
          </clipPath>
        </defs>
        <rect x={-165} y={-190} width={330} height={380} rx={32} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
        <g clipPath="url(#clip-jelly-nobrain-s1-old)">
          <CuteImmortalJelly x={0} y={-46} scale={0.82} frame={frame} pose="front_float" accessory="star_halo" />
        </g>
        <text x={0} y={144} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
          1 CON CŨ
        </text>
      </g>

      {/* Arrow 1 */}
      <line x1={542} y1={480} x2={655} y2={480} stroke="#38BDF8" strokeWidth={9} strokeLinecap="round" />
      <polygon points="682,480 646,460 646,500" fill="#38BDF8" stroke="none" />

      {/* Stage 2: 1 Polyp Cluster */}
      <g transform="translate(860, 480)">
        <defs>
          <clipPath id="clip-jelly-nobrain-s1-polyp">
            <rect x={-162} y={-187} width={324} height={295} rx={29} />
          </clipPath>
        </defs>
        <rect x={-165} y={-190} width={330} height={380} rx={32} fill="#0F172A" stroke="#C084FC" strokeWidth={4.5} />
        <g clipPath="url(#clip-jelly-nobrain-s1-polyp)">
          <CuteImmortalJelly x={0} y={58} scale={1.06} frame={frame} pose="polyp_sprout" accessory="none" />
        </g>
        <text x={0} y={144} textAnchor="middle" fill="#E9D5FF" fontSize={26} fontWeight={900} fontFamily={FONT}>
          1 CỤM CHỒI NON
        </text>
      </g>

      {/* Arrow 2 */}
      <line x1={1042} y1={480} x2={1152} y2={480} stroke="#FACC15" strokeWidth={9} strokeLinecap="round" />
      <polygon points="1178,480 1142,460 1142,500" fill="#FACC15" stroke="none" />

      {/* Stage 3: Ring of 5 Identical Clone Baby Medusae — STRICTLY accessory="none"! */}
      <g id="jelly-b27-clone-cluster" transform="translate(1475, 480)">
        <defs>
          <clipPath id="clip-jelly-nobrain-s1-clones">
            <rect x={-277} y={-202} width={554} height={340} rx={33} />
          </clipPath>
        </defs>
        <rect x={-280} y={-205} width={560} height={410} rx={36} fill="#0F172A" stroke="#FACC15" strokeWidth={5} />
        <g clipPath="url(#clip-jelly-nobrain-s1-clones)">
          {[
            [0, -114],
            [-132, -34],
            [132, -34],
            [-80, 56],
            [80, 56],
          ].map(([cx, cy], idx) => (
            <CuteImmortalJelly
              key={idx}
              x={cx}
              y={cy}
              scale={0.72}
              frame={frame + idx * 9}
              pose="baby_medusa"
              emotion="curious"
              accessory="none"
            />
          ))}
        </g>
        <text x={0} y={176} textAnchor="middle" fill="#FEF08A" fontSize={26} fontWeight={900} fontFamily={FONT}>
          NHIỀU BẢN SAO MỚI — ĐÂU LÀ TÔI?
        </text>
      </g>

      <SafePill
        cx={960}
        cy={764}
        text="1 cơ thể tách thành hàng chục bản sao y hệt nhau về gen!"
        fontSize={23}
        height={58}
        fill="#1E1B4B"
        stroke="#FACC15"
        textColor="#FEF08A"
      />
    </g>
  );
};

/* ============================================================================
 * 7. JELLY_HUMAN_LIMIT (2 steps, SOFT_SLATE) — Beat 29 & Beat 30
 * ========================================================================== */

export const JellyHumanLimitVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    // Beat 29: Simple Jellyfish vs Complex Human (>200 Cell Types + Memory Brain)
    return (
      <g id="jelly-visual-human-limit-step0">
        {/* Left Card: Immortal Jellyfish Simplicity (lifted + scaled + dark-box clipPath!) */}
        <g transform="translate(555, 480)">
          <defs>
            <clipPath id="clip-jelly-human-s0-left">
              <rect x={-265} y={-178} width={530} height={224} rx={24} />
            </clipPath>
          </defs>
          <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <rect x={-265} y={-178} width={530} height={224} rx={24} fill="#0F172A" />
          <g clipPath="url(#clip-jelly-human-s0-left)">
            <CuteImmortalJelly x={0} y={-70} scale={0.56} frame={frame} pose="front_float" accessory="star_halo" />
          </g>
          <text x={0} y={92} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ
          </text>
          <text x={0} y={138} textAnchor="middle" fill={INK} fontSize={23} fontWeight={700} fontFamily={FONT}>
            Cấu tạo siêu đơn giản • Không não
          </text>
          <text x={0} y={176} textAnchor="middle" fill="#059669" fontSize={22} fontWeight={800} fontFamily={FONT}>
            Dễ xóa &amp; tái lập trình toàn bộ
          </text>
        </g>

        {/* Center VS Badge */}
        <g transform="translate(960, 480)">
          <circle cx={0} cy={0} r={54} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={32} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>

        {/* Right Card: Complex Human Body */}
        <g transform="translate(1365, 480)">
          <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#FFFFFF" stroke="#4F46E5" strokeWidth={5} />
          <rect x={-265} y={-178} width={530} height={224} rx={24} fill="#EEF2FF" stroke="#818CF8" strokeWidth={3} />
          {/* Clean Human Head & Glowing Memory Brain Silhouette */}
          <g transform="translate(0, -68)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <circle cx={0} cy={-10} r={74} fill="#FED7AA" />
            <path d="M -52,-22 C -54,-66 54,-66 52,-22 C 52,10 28,22 0,22 C -28,22 -52,10 -52,-22 Z" fill="#F472B6" />
            <path d="M 0,-56 L 0,20 M -34,-34 Q -14,-18 -26,2 M 34,-34 Q 14,-18 26,2" fill="none" stroke="#9D174D" strokeWidth={4} />
          </g>
          <text x={0} y={92} textAnchor="middle" fill="#3730A3" fontSize={30} fontWeight={900} fontFamily={FONT}>
            CƠ THỂ CON NGƯỜI
          </text>
          <text x={0} y={138} textAnchor="middle" fill={INK} fontSize={23} fontWeight={800} fontFamily={FONT}>
            &gt; 200 loại tế bào chuyên biệt
          </text>
          <text x={0} y={176} textAnchor="middle" fill="#B91C1C" fontSize={22} fontWeight={800} fontFamily={FONT}>
            + Bộ não phức tạp lưu giữ ký ức
          </text>
        </g>

        <SafePill cx={960} cy={764} text="Cơ thể người quá phức tạp để tự xóa và làm lại từ đầu" fontSize={23} height={58} fill="#0F172A" stroke="#94A3B8" textColor="#F8FAFC" />
      </g>
    );
  }

  // Step 1 (Beat 30): Uncontrolled Cell Reprogramming (Tumor Risk X) vs Safe Medical Application (✓)
  return (
    <g id="jelly-visual-human-limit-step1">
      {/* Left Crimson Card: Uncontrolled Risk */}
      <g transform="translate(555, 480)">
        <rect x={-325} y={-215} width={650} height={430} rx={36} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5.5} />
        {/* Chaotic Over-dividing Cells Illustration */}
        <g transform="translate(0, -68)" stroke={INK} strokeWidth={3.5}>
          <circle cx={-48} cy={-16} r={34} fill="#FCA5A5" />
          <circle cx={10} cy={-30} r={40} fill="#EF4444" />
          <circle cx={58} cy={6} r={32} fill="#F87171" />
          <circle cx={-12} cy={28} r={36} fill="#DC2626" />
          <circle cx={-56} cy={30} r={24} fill="#F87171" />
        </g>
        <SafePill cx={0} cy={72} text="ĐỔI TẾ BÀO MẤT KIỂM SOÁT" fontSize={23} height={54} fill="#991B1B" stroke="#FCA5A5" textColor="#FFFFFF" minWidth={420} padEachSide={36} />
        <text x={0} y={154} textAnchor="middle" fill="#B91C1C" fontSize={28} fontWeight={900} fontFamily={FONT}>
          Rủi ro hình thành khối u ✕
        </text>
      </g>

      {/* Right Emerald Card: Real Medical Goal */}
      <g transform="translate(1365, 480)">
        <rect x={-325} y={-215} width={650} height={430} rx={36} fill="#ECFDF5" stroke="#059669" strokeWidth={5.5} />
        {/* Clean Safe Medical Shield + Cross */}
        <g transform="translate(0, -68)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M 0,-74 L 66,-48 L 60,18 C 54,56 26,76 0,86 C -26,76 -54,56 -60,18 L -66,-48 Z" fill="#10B981" />
          <rect x={-14} y={-32} width={28} height={72} rx={6} fill="#FFFFFF" stroke="none" />
          <rect x={-36} y={-10} width={72} height={28} rx={6} fill="#FFFFFF" stroke="none" />
        </g>
        <SafePill cx={0} cy={72} text="HỌC CÁCH SỬA TẾ BÀO AN TOÀN" fontSize={23} height={54} fill="#065F46" stroke="#6EE7B7" textColor="#ECFDF5" minWidth={460} padEachSide={36} />
        <text x={0} y={154} textAnchor="middle" fill="#047857" fontSize={28} fontWeight={900} fontFamily={FONT}>
          Làm chậm lão hóa • Y học tương lai ✓
        </text>
      </g>

      <SafePill cx={960} cy={764} text="Khoa học không sao chép mù quáng — mà học cơ chế tự chữa lành an toàn ✓" fontSize={23} height={58} fill="#0F172A" stroke="#34D399" textColor="#A7F3D0" />
    </g>
  );
};

/* ============================================================================
 * 8. JELLY_AXOLOTL_TEASER (2 steps, LAVENDER_NIGHT) — Beat 56 & Beat 58
 * ========================================================================== */

export const JellyAxolotlTeaserVisual: React.FC<JellyVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 18], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });

  if (activeStep === 0) {
    // Beat 56: Immortal Jellyfish (Erase all to restart) VS Mystery Axolotl (Keep self, regrow parts!)
    return (
      <g id="jelly-visual-axolotl-teaser-step0">
        {/* Left: Immortal Jellyfish (lifted + scaled + clipPath strictly above title!) */}
        <g transform={`translate(545, 480) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-teaser-s0-left">
              <rect x={-312} y={-212} width={624} height={298} rx={33} />
            </clipPath>
          </defs>
          <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-teaser-s0-left)">
            <CuteImmortalJelly x={0} y={-68} scale={0.84} frame={frame} pose="front_float" accessory="star_halo" />
          </g>
          <text x={0} y={122} textAnchor="middle" fill="#38BDF8" fontSize={30} fontWeight={900} fontFamily={FONT}>
            SỨA BẤT TỬ
          </text>
          <text x={0} y={166} textAnchor="middle" fill="#E2E8F0" fontSize={23} fontWeight={700} fontFamily={FONT}>
            Xóa cả người làm lại từ chồi non
          </text>
        </g>

        {/* Center VS Medallion */}
        <g transform="translate(960, 480)">
          <circle cx={0} cy={0} r={54} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <text x={0} y={11} textAnchor="middle" fill={INK} fontSize={32} fontWeight={900} fontFamily={FONT}>
            VS
          </text>
        </g>

        {/* Right: Mystery Glowing Pink Axolotl (centered + clipPath inside card!) */}
        <g transform={`translate(1375, 480) scale(${pop.toFixed(3)})`}>
          <defs>
            <clipPath id="clip-jelly-teaser-s0-right">
              <rect x={-312} y={-212} width={624} height={298} rx={33} />
            </clipPath>
          </defs>
          <rect x={-315} y={-215} width={630} height={430} rx={36} fill="#0F172A" stroke="#F472B6" strokeWidth={5} />
          <g clipPath="url(#clip-jelly-teaser-s0-right)">
            <AxolotlSilhouetteHero x={24} y={-40} scale={0.92} frame={frame} variant="silhouette" />
          </g>
          <text x={0} y={122} textAnchor="middle" fill="#F472B6" fontSize={30} fontWeight={900} fontFamily={FONT}>
            KỲ GIÔNG AXOLOTL
          </text>
          <text x={0} y={166} textAnchor="middle" fill="#FBCFE8" fontSize={23} fontWeight={700} fontFamily={FONT}>
            Giữ nguyên mình • Tự mọc lại từng phần
          </text>
        </g>

        <SafePill cx={960} cy={764} text="Hai chiến lược bất tử đối lập đầy kỳ diệu của tự nhiên!" fontSize={23} height={58} fill="#1E1B4B" stroke="#FACC15" textColor="#FEF08A" />
      </g>
    );
  }

  // Step 1 (Beat 58): Grand Ep15 Axolotl Teaser Hero + Enlarged Circular Badge!
  return (
    <g id="jelly-visual-axolotl-teaser-step1">
      {/* Left Hero: Glowing Pink Axolotl Silhouette */}
      <AxolotlSilhouetteHero x={690} y={510} scale={1.58} frame={frame} variant="silhouette" />

      {/* Right: Enlarged Circular Ep15 Teaser Badge (Zero text overflow!) */}
      <g id="v24-jelly-b58-ep15-badge" transform={`translate(1335, 505) scale(${pop.toFixed(3)})`}>
        <circle cx={0} cy={0} r={204} fill="#F472B6" opacity={0.14} stroke="none" />
        <circle cx={0} cy={0} r={182} fill="#0F172A" stroke="#F472B6" strokeWidth={6.5} />
        <circle cx={0} cy={0} r={162} fill="none" stroke="#FACC15" strokeWidth={3} strokeDasharray="12 10" />
        <text x={0} y={-52} textAnchor="middle" fill="#FACC15" fontSize={24} fontWeight={900} fontFamily={FONT}>
          TẬP SAU • KÊNH GÓC
        </text>
        <text x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={900} fontFamily={FONT}>
          KỲ GIÔNG
        </text>
        <text x={0} y={54} textAnchor="middle" fill="#F472B6" fontSize={36} fontWeight={900} fontFamily={FONT}>
          AXOLOTL
        </text>
        <text x={0} y={104} textAnchor="middle" fill="#BAE6FD" fontSize={20} fontWeight={800} fontFamily={FONT}>
          Tự mọc lại tim &amp; não!
        </text>
      </g>
    </g>
  );
};
