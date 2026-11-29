import React from "react";
import { Easing, interpolate } from "remotion";
import {
  CuteMantisShrimp,
  CuteReefCrab,
  ImmortalJellyfishSilhouetteHero,
} from "../../MantisShrimpSpriteKit";

/**
 * EPISODE 13 (V24.0 — STORY-FIRST ANIMAL POV): TÔI ĐẤM NHANH NGANG VIÊN ĐẠN... LÀM SÔI CẢ NƯỚC BIỂN!
 * 8 FULL-BLEED SCIENCE VISUALS (Transparent Canvas over CleanExplainerStage with hideHorizon=true!):
 *   1. MANTIS_PUNCH_SPEED    (2 steps, LAVENDER_NIGHT) — Beat 3, 4
 *   2. MANTIS_GLASS_BREAK    (2 steps, SOFT_SLATE)     — Beat 6, 7
 *   3. MANTIS_CAVITATION     (3 steps, LAVENDER_NIGHT) — Beat 9, 10, 11
 *   4. MANTIS_SADDLE_SPRING  (3 steps, WARM_CREAM)     — Beat 12, 13, 14
 *   5. MANTIS_ARMOR_SHIELD   (3 steps, MINT_FRESH)     — Beat 17, 18, 19
 *   6. MANTIS_EYE_TWIST      (3 steps, SKY_BLUE)       — Beat 23, 26, 28
 *   7. MANTIS_MOLT_CYCLE     (2 steps, LAVENDER_NIGHT) — Beat 32, 34
 *   8. MANTIS_JELLY_TEASER   (2 steps, LAVENDER_NIGHT) — Beat 56, 60
 *
 * STRICT STANDARDS (Ep12 QA Final baked in from v1!):
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 100% crisp flat SVG over transparent canvas
 *   - Safe vertical zone y=220..820; every pill auto-sized via SafePill (>= 38px horizontal padding each side!)
 *   - Every arrow has a bold triangular head; zero rays/droplets/characters overlapping any label!
 */

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface MantisVisualProps {
  progress: number;
  frame: number;
  fps: number;
  step?: number;
  visualStep?: number;
}

function resolveStep(props: MantisVisualProps): number {
  return props.step ?? props.visualStep ?? 0;
}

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
}> = ({ cx, cy, text, fontSize = 23, height = 62, fill, stroke, textColor, minWidth = 240 }) => {
  const w = computeSafePillWidth(text, fontSize, minWidth, 38);
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <rect x={-w / 2} y={-height / 2} width={w} height={height} rx={height / 2} fill={fill} stroke={stroke} strokeWidth={4} />
      <text x={0} y={Math.round(fontSize * 0.35)} textAnchor="middle" fill={textColor} fontSize={fontSize} fontWeight={900} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
};

/* ============================================================================
 * 1. MANTIS_PUNCH_SPEED (2 steps, LAVENDER_NIGHT) — Beat 3 & Beat 4
 *    - Step 0: ~80 km/h speed bar vs human blink ("Nhanh gấp 50× cái chớp mắt")
 *    - Step 1: Impact force dial ~1.500 N (>100× body weight) + cracking crab shell
 * ========================================================================== */

export const MantisPunchSpeedVisual: React.FC<MantisVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const grow = interpolate(frame, [0, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    const barW = Math.round(900 * grow);
    return (
      <g id="mantis-visual-punch-speed-step0">
        <g transform="translate(960, 470)">
          <rect x={-590} y={-215} width={1180} height={415} rx={40} fill="#0F172A" fillOpacity={0.86} stroke="#38BDF8" strokeWidth={4.5} />
          {/* Row 1: Human Blink (1x) */}
          <g transform="translate(-450, -108)">
            <text x={0} y={-20} fill="#CBD5E1" fontSize={26} fontWeight={900} fontFamily={FONT}>
              Tốc độ cái chớp mắt người (1×)
            </text>
            <rect x={0} y={0} width={900} height={46} rx={23} fill="#1E293B" stroke="#475569" strokeWidth={3.5} />
            <rect x={0} y={0} width={38} height={46} rx={20} fill="#94A3B8" />
          </g>
          {/* Row 2: Mantis Shrimp Punch (~80 km/h, 50x faster!) */}
          <g transform="translate(-450, 48)">
            <text x={0} y={-20} fill="#FACC15" fontSize={28} fontWeight={900} fontFamily={FONT}>
              Cú đấm Tôm tích (~80 km/h • Gia tốc ngang viên đạn!)
            </text>
            <rect x={0} y={0} width={900} height={64} rx={32} fill="#1E293B" stroke="#F97316" strokeWidth={4} />
            <rect x={0} y={0} width={barW} height={64} rx={32} fill="#F97316" />
            <text x={Math.max(150, barW - 26)} y={42} textAnchor="end" fill="#FFFFFF" fontSize={28} fontWeight={900} fontFamily={FONT}>
              ~80 km/h
            </text>
          </g>
        </g>
        <SafePill
          cx={960}
          cy={748}
          text="Nhanh gấp 50× cái chớp mắt"
          fontSize={25}
          height={64}
          fill="#7C2D12"
          stroke="#FACC15"
          textColor="#FEF08A"
        />
      </g>
    );
  }

  // Step 1: Impact Force Gauge (~1.500 N) + Cracking Crab Shell
  const needleDeg = -115 + grow * 210;
  return (
    <g id="mantis-visual-punch-speed-step1">
      {/* Left: Crisp Semi-Circular Force Meter (~1.500 N) */}
      <g transform="translate(650, 520)">
        <circle cx={0} cy={0} r={206} fill="#0F172A" stroke="#F97316" strokeWidth={6} />
        <path d="M -154,54 A 164,164 0 1,1 154,54" fill="none" stroke="#334155" strokeWidth={24} strokeLinecap="round" />
        <path d="M -154,54 A 164,164 0 1,1 154,54" fill="none" stroke="#EF4444" strokeWidth={24} strokeLinecap="round" strokeDasharray={`${Math.round(580 * grow)} 600`} />
        {/* Rotating Gauge Needle */}
        <g transform={`rotate(${needleDeg.toFixed(1)})`}>
          <line x1={0} y1={16} x2={0} y2={-136} stroke="#FACC15" strokeWidth={10} strokeLinecap="round" />
        </g>
        <circle cx={0} cy={0} r={20} fill="#FACC15" stroke={INK} strokeWidth={4} />
        <text x={0} y={88} textAnchor="middle" fill="#FACC15" fontSize={44} fontWeight={900} fontFamily={FONT}>
          ~1.500 N
        </text>
        <text x={0} y={132} textAnchor="middle" fill="#BAE6FD" fontSize={23} fontWeight={800} fontFamily={FONT}>
          Gấp &gt;100× trọng lượng
        </text>
      </g>

      {/* Right: Hard Crab Shell Cracking in Half */}
      <g transform="translate(1320, 540)">
        <circle cx={0} cy={-24} r={178} fill="#1E293B" stroke="#EF4444" strokeWidth={5} />
        <CuteReefCrab x={0} y={38} scale={1.38} frame={frame} stunned={true} />
        {/* Crisp white-yellow impact crack across crab shell */}
        <polyline points="-18,-66 8,-28 -16,0 14,34" fill="none" stroke="#FEF08A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <SafePill
        cx={960}
        cy={772}
        text="Lực va đập ~1.500 N • Đập nát vỏ cua cứng"
        fontSize={24}
        height={62}
        fill="#450A0A"
        stroke="#EF4444"
        textColor="#FECACA"
      />
    </g>
  );
};

/* ============================================================================
 * 2. MANTIS_CAVITATION (3 steps, LAVENDER_NIGHT) — Beat 9, 10, 11
 *    - Step 0: High-speed club tears water -> low-pressure cavitation bubble forms
 *    - Step 1: Bubble implodes -> white-gold flash & ~4.400°C instant heat!
 *    - Step 2: Double-Hit Shockwave (Hit 1: Club + Hit 2: Implosion) knocking out crab
 * ========================================================================== */

export const MantisCavitationVisual: React.FC<MantisVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    const bubbleR = interpolate(frame, [0, 32], [28, 108], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g id="mantis-visual-cavitation-step0">
        <CuteMantisShrimp x={560} y={580} scale={1.36} frame={frame} pose="punch" accessory="headband_red" />
        {/* Low-Pressure Zone & Growing Cavitation Vacuum Bubble */}
        <g transform="translate(1190, 470)">
          <circle cx={0} cy={0} r={bubbleR + 36} fill="#38BDF8" opacity={0.14} />
          <circle cx={0} cy={0} r={bubbleR} fill="#0EA5E9" fillOpacity={0.32} stroke="#BAE6FD" strokeWidth={6} />
          <circle cx={-bubbleR * 0.34} cy={-bubbleR * 0.34} r={bubbleR * 0.22} fill="#FFFFFF" opacity={0.75} />
          <text x={0} y={bubbleR + 48} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
            VÙNG ÁP SUẤT THẤP • BONG BÓNG CHÂN KHÔNG
          </text>
        </g>
        <SafePill
          cx={960}
          cy={754}
          text="Vung càng xé nước ➔ Sinh bong bóng xâm thực"
          fontSize={24}
          height={64}
          fill="#0F172A"
          stroke="#38BDF8"
          textColor="#BAE6FD"
        />
      </g>
    );
  }

  if (activeStep === 1) {
    const flashScale = interpolate(frame, [0, 22], [0.45, 1.1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.3)),
    });
    return (
      <g id="mantis-visual-cavitation-step1">
        <g transform={`translate(960, 470) scale(${flashScale.toFixed(3)})`}>
          <circle cx={0} cy={0} r={215} fill="#F97316" opacity={0.18} />
          <circle cx={0} cy={0} r={150} fill="#FACC15" opacity={0.32} stroke="#FEF08A" strokeWidth={5} />
          {/* 8-Point White-Gold Cavitation Implosion Flash */}
          <polygon
            points="0,-152 28,-38 142,-64 52,12 124,104 16,48 -32,148 -42,38 -148,46 -52,-18 -118,-112 -18,-48"
            fill="#FFFFFF"
            stroke="#FACC15"
            strokeWidth={5}
          />
          <circle cx={0} cy={0} r={46} fill="#FEF08A" />
        </g>
        <SafePill
          cx={960}
          cy={750}
          text="Nhiệt độ tức thời ~4.400°C (Gần bằng Mặt Trời!)"
          fontSize={24}
          height={64}
          fill="#7C2D12"
          stroke="#FACC15"
          textColor="#FEF08A"
        />
      </g>
    );
  }

  // Step 2: Double-Hit Shockwave (Đòn 1: Càng đập + Đòn 2: Sóng nổ) knocking out crab!
  return (
    <g id="mantis-visual-cavitation-step2">
      <CuteMantisShrimp x={500} y={595} scale={1.24} frame={frame} pose="punch" accessory="headband_red" />
      {/* Dual Shockwave Arcs cleanly labeled above! */}
      <g transform="translate(880, 500)" fill="none" strokeLinecap="round">
        <path d="M 0,-95 Q 68,0 0,95" stroke="#FACC15" strokeWidth={11} />
        <path d="M 88,-132 Q 168,0 88,132" stroke="#38BDF8" strokeWidth={11} />
      </g>
      <SafePill cx={760} cy={315} text="Đòn 1: Càng đập" fontSize={22} height={56} fill="#7C2D12" stroke="#FACC15" textColor="#FEF08A" />
      <SafePill cx={1145} cy={315} text="Đòn 2: Sóng nổ" fontSize={22} height={56} fill="#0C4A6E" stroke="#38BDF8" textColor="#BAE6FD" />
      <CuteReefCrab x={1380} y={595} scale={1.34} flipX={true} frame={frame} stunned={true} />
      <SafePill
        cx={960}
        cy={758}
        text="Kể cả đấm trượt ➔ Sóng nổ vẫn hạ gục con mồi!"
        fontSize={24}
        height={64}
        fill="#450A0A"
        stroke="#EF4444"
        textColor="#FECACA"
      />
    </g>
  );
};

/* ============================================================================
 * 3. MANTIS_SADDLE_SPRING (3 steps, WARM_CREAM) — Beat 12, 13, 14
 *    - Step 0: Direct muscle pull alone -> too slow (Red X)
 *    - Step 1: Saddle-shaped spring compressed & latch locked tight
 *    - Step 2: Latch released -> spring snaps club forward with lightning streak (Green ✓)
 * ========================================================================== */

export const MantisSaddleSpringVisual: React.FC<MantisVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    return (
      <g id="mantis-visual-saddle-step0">
        <g transform="translate(960, 480)">
          <rect x={-520} y={-200} width={1040} height={375} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          {/* Simple Slow Muscle Band */}
          <path d="M -360,-20 C -260,-78 -110,-78 -10,-20 C -110,38 -260,38 -360,-20 Z" fill="#FCA5A5" stroke="#DC2626" strokeWidth={5} />
          <text x={-185} y={-10} textAnchor="middle" fill="#991B1B" fontSize={26} fontWeight={900} fontFamily={FONT}>
            CƠ BẮP THƯỜNG
          </text>
          {/* Slow Weak Arrow */}
          <line x1={35} y1={-20} x2={165} y2={-20} stroke="#94A3B8" strokeWidth={10} strokeLinecap="round" strokeDasharray="12 10" />
          <polygon points="196,-20 156,-42 156,2" fill="#94A3B8" />
          {/* Slow Meter Readout + Red X */}
          <g transform="translate(335, -20)">
            <circle cx={0} cy={0} r={76} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5} />
            <path d="M -26,-26 L 26,26 M 26,-26 L -26,26" stroke="#EF4444" strokeWidth={10} strokeLinecap="round" />
          </g>
        </g>
        <SafePill
          cx={960}
          cy={746}
          text="Chỉ dùng cơ bắp: Quá chậm dưới nước ✕"
          fontSize={24}
          height={64}
          fill="#FEF2F2"
          stroke="#DC2626"
          textColor="#B91C1C"
        />
      </g>
    );
  }

  if (activeStep === 1) {
    const squeeze = Math.sin(frame * 0.14) * 5;
    return (
      <g id="mantis-visual-saddle-step1">
        <g transform="translate(960, 480)">
          <rect x={-550} y={-205} width={1100} height={385} rx={38} fill="#FFFFFF" stroke="#D97706" strokeWidth={5} />
          {/* Hyperbolic Paraboloid Saddle Spring Compressed Glowing Gold */}
          <path
            d={`M -250,${(-70 - squeeze).toFixed(1)} Q 0,${(45 + squeeze * 1.4).toFixed(1)} 250,${(-70 - squeeze).toFixed(1)} L 250,${(10 - squeeze).toFixed(1)} Q 0,${(120 + squeeze * 1.4).toFixed(1)} -250,${(10 - squeeze).toFixed(1)} Z`}
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          {/* Twin Inward Compression Arrows WITH Bold Triangular Heads */}
          <g stroke="#EA580C" fill="#EA580C" strokeWidth={9} strokeLinecap="round">
            <line x1={-410} y1={-30} x2={-305} y2={-30} />
            <polygon points="-275,-30 -315,-52 -315,-8" strokeWidth={3} />
            <line x1={410} y1={-30} x2={305} y2={-30} />
            <polygon points="275,-30 315,-52 315,-8" strokeWidth={3} />
          </g>
          {/* Red Mechanical Latch Pin Locking Spring Tight */}
          <g transform="translate(0, -108)">
            <rect x={-135} y={-34} width={270} height={60} rx={30} fill="#DC2626" stroke={INK} strokeWidth={4} />
            <text x={0} y={4} textAnchor="middle" fill="#FFFFFF" fontSize={23} fontWeight={900} fontFamily={FONT}>
              CHỐT KHÓA GÀI CHẶT
            </text>
          </g>
        </g>
        <SafePill
          cx={960}
          cy={746}
          text="Khớp lò xo hình YÊN NGỰA tích năng lượng"
          fontSize={24}
          height={64}
          fill="#FEF3C7"
          stroke="#D97706"
          textColor="#92400E"
        />
      </g>
    );
  }

  // Step 2: Latch Released -> Explosive Snap Launch!
  const snapX = interpolate(frame, [4, 18], [0, 145], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  return (
    <g id="mantis-visual-saddle-step2">
      <g transform="translate(960, 480)">
        <rect x={-560} y={-205} width={1120} height={385} rx={38} fill="#FFFFFF" stroke="#10B981" strokeWidth={5} />
        {/* Uncoiled Saddle Spring */}
        <path d="M -390,-20 Q -170,-42 40,-20 L 40,26 Q -170,6 -390,26 Z" fill="#4ADE80" stroke="#047857" strokeWidth={5} />
        {/* Released Latch Pin Popping Upward */}
        <g transform="translate(-160, -126)">
          <rect x={-110} y={-28} width={220} height={52} rx={26} fill="#10B981" stroke={INK} strokeWidth={3.5} />
          <text x={0} y={6} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={900} fontFamily={FONT}>
            NHẢ CHỐT! ✓
          </text>
        </g>
        {/* Club Launching Right with Lightning Speed Arrow */}
        <g transform={`translate(${(110 + snapX).toFixed(1)}, 0)`}>
          <line x1={-150} y1={0} x2={-18} y2={0} stroke="#FACC15" strokeWidth={12} strokeLinecap="round" />
          <polygon points="18,0 -28,-28 -28,28" fill="#FACC15" stroke="#B45309" strokeWidth={3} />
          <circle cx={96} cy={0} r={54} fill="#F97316" stroke={INK} strokeWidth={5} />
          <circle cx={82} cy={-16} r={14} fill="#FEF08A" stroke="none" />
        </g>
      </g>
      <SafePill
        cx={960}
        cy={746}
        text="Buông chốt ➔ Bung nổ năng lượng tức thì ✓"
        fontSize={24}
        height={64}
        fill="#ECFDF5"
        stroke="#059669"
        textColor="#047857"
      />
    </g>
  );
};

/* ============================================================================
 * 4. MANTIS_ARMOR_SHIELD (3 steps, MINT_FRESH) — Beat 17, 18, 19
 *    - Step 0: Outer Super-Hard Mineral Layer blocking first impact
 *    - Step 1: Bouligand Helicoidal Fiber Stack deflecting red crack so it stops!
 *    - Step 2: 2025 Phononic Shockwave Filter blocking high-freq vibration from soft tissue ✓
 * ========================================================================== */

export const MantisArmorShieldVisual: React.FC<MantisVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    return (
      <g id="mantis-visual-armor-step0">
        <g transform="translate(960, 480)">
          <rect x={-550} y={-200} width={1100} height={370} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          {/* 3-Layer Club Cross-Section */}
          <rect x={-160} y={-150} width={110} height={270} rx={16} fill="#F59E0B" stroke={INK} strokeWidth={4.5} />
          <rect x={-35} y={-150} width={220} height={270} rx={16} fill="#34D399" stroke={INK} strokeWidth={4} opacity={0.7} />
          <rect x={200} y={-150} width={260} height={270} rx={16} fill="#BAE6FD" stroke={INK} strokeWidth={4} opacity={0.7} />
          <text x={-105} y={150} textAnchor="middle" fill="#B45309" fontSize={22} fontWeight={900} fontFamily={FONT}>KHOÁNG CỨNG</text>
          <text x={75} y={150} textAnchor="middle" fill="#047857" fontSize={22} fontWeight={800} fontFamily={FONT}>Sợi xoắn ốc</text>
          <text x={330} y={150} textAnchor="middle" fill="#0369A1" fontSize={22} fontWeight={800} fontFamily={FONT}>Mô mềm bên trong</text>
          {/* Impact Force Arrow bouncing cleanly off outer mineral layer */}
          <g stroke="#EF4444" fill="#EF4444" strokeWidth={11} strokeLinecap="round">
            <line x1={-460} y1={-15} x2={-225} y2={-15} />
            <polygon points="-182,-15 -235,-42 -235,12" strokeWidth={3} />
          </g>
          <circle cx={-160} cy={-15} r={24} fill="#FEF08A" stroke="#D97706" strokeWidth={4} />
        </g>
        <SafePill
          cx={960}
          cy={748}
          text="Lớp khoáng ngoài siêu cứng chịu va chạm đầu tiên"
          fontSize={24}
          height={64}
          fill="#FEF3C7"
          stroke="#D97706"
          textColor="#92400E"
        />
      </g>
    );
  }

  if (activeStep === 1) {
    return (
      <g id="mantis-visual-armor-step1">
        <g transform="translate(960, 480)">
          <rect x={-560} y={-205} width={1120} height={380} rx={38} fill="#FFFFFF" stroke="#059669" strokeWidth={5} />
          {/* Stacked Rotated Helicoidal Fiber Sheets ("Bouligand") */}
          {[-110, -52, 6, 64, 122].map((ly, idx) => (
            <g key={idx} transform={`translate(-120, ${ly})`}>
              <rect x={-320} y={-22} width={640} height={42} rx={12} fill={idx % 2 === 0 ? "#A7F3D0" : "#6EE7B7"} stroke="#047857" strokeWidth={3.5} />
              {/* Angled fiber orientation ticks showing progressive spiral twist */}
              {[-250, -150, -50, 50, 150, 250].map((fx, fi) => (
                <line
                  key={fi}
                  x1={fx - 18 + idx * 6}
                  y1={-14}
                  x2={fx + 18 - idx * 6}
                  y2={14}
                  stroke="#065F46"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              ))}
            </g>
          ))}
          {/* Red Crack forced to twist & terminate early! */}
          <polyline
            points="-180,-152 -150,-108 -196,-52 -132,6 -166,58"
            fill="none"
            stroke="#EF4444"
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={-166} cy={58} r={16} fill="#10B981" stroke="#FFFFFF" strokeWidth={4} />
          {/* Right Bouligand Callout Card (100% clear of crack!) */}
          <g transform="translate(365, -10)">
            <rect x={-165} y={-110} width={330} height={220} rx={28} fill="#ECFDF5" stroke="#10B981" strokeWidth={4} />
            <text x={0} y={-36} textAnchor="middle" fill="#047857" fontSize={26} fontWeight={900} fontFamily={FONT}>
              CẤU TRÚC
            </text>
            <text x={0} y={10} textAnchor="middle" fill="#0F766E" fontSize={34} fontWeight={900} fontFamily={FONT}>
              Bouligand
            </text>
            <text x={0} y={62} textAnchor="middle" fill={INK} fontSize={22} fontWeight={800} fontFamily={FONT}>
              Bẻ cong &amp; chặn nứt ✓
            </text>
          </g>
        </g>
        <SafePill
          cx={960}
          cy={752}
          text="Các lớp sợi xếp xoắn ốc bẻ gãy hướng vết nứt ✓"
          fontSize={24}
          height={64}
          fill="#ECFDF5"
          stroke="#059669"
          textColor="#047857"
        />
      </g>
    );
  }

  // Step 2: 2025 Phononic Shockwave Filter blocking high-freq red vibration before soft tissue!
  const waveShift = (frame * 5) % 48;
  return (
    <g id="mantis-visual-armor-step2">
      <g transform="translate(960, 480)">
        <rect x={-560} y={-205} width={1120} height={380} rx={38} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
        {/* Left: High-Frequency Red Shock Vibration */}
        <path
          d={`M -480,0 Q ${-455 + waveShift * 0.2},-82 -430,0 T -380,0 T -330,0 T -280,0 T -230,0 T -180,0`}
          fill="none"
          stroke="#EF4444"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <text x={-330} y={122} textAnchor="middle" fill="#DC2626" fontSize={24} fontWeight={900} fontFamily={FONT}>
          Sóng rung tần số cao
        </text>

        {/* Center: Bouligand Acoustic Filter Wall */}
        <rect x={-145} y={-152} width={290} height={294} rx={26} fill="#0F766E" stroke={INK} strokeWidth={4.5} />
        <text x={0} y={-36} textAnchor="middle" fill="#FEF08A" fontSize={24} fontWeight={900} fontFamily={FONT}>
          NGHIÊN CỨU 2025
        </text>
        <text x={0} y={12} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={900} fontFamily={FONT}>
          BỘ LỌC SÓNG
        </text>
        <text x={0} y={54} textAnchor="middle" fill="#A7F3D0" fontSize={24} fontWeight={800} fontFamily={FONT}>
          Chặn đứng rung chấn
        </text>

        {/* Right: Calm Flat Safe Blue Line inside Soft Tissue */}
        <line x1={180} y1={0} x2={480} y2={0} stroke="#10B981" strokeWidth={8} strokeLinecap="round" />
        <circle cx={330} cy={-74} r={34} fill="#10B981" stroke="#FFFFFF" strokeWidth={4} />
        <path d="M 316,-74 L 327,-62 L 346,-86" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <text x={330} y={122} textAnchor="middle" fill="#047857" fontSize={24} fontWeight={900} fontFamily={FONT}>
          Mô mềm an toàn ✓
        </text>
      </g>
      <SafePill
        cx={960}
        cy={752}
        text="Lọc sóng chấn động bảo vệ mô mềm bên trong ✓"
        fontSize={24}
        height={64}
        fill="#ECFDF5"
        stroke="#059669"
        textColor="#047857"
      />
    </g>
  );
};

/* ============================================================================
 * 5. MANTIS_EYE_TWIST (3 steps, SKY_BLUE) — Beat 23, 26, 28
 *    - Step 0: Human (3 color channels) vs Mantis Shrimp (12–16 color channels!)
 *    - Step 1: 2014 Experiment Twist — close orange shades: Human ✓ vs Mantis ✕!
 *    - Step 2: Barcode-Scanner Brain Shortcut (12–16 channels -> Instant Scan -> Strike!)
 * ========================================================================== */

export const MantisEyeTwistVisual: React.FC<MantisVisualProps> = (props) => {
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    const mantisColors = [
      "#7C3AED", "#6366F1", "#3B82F6", "#0EA5E9",
      "#06B6D4", "#14B8A6", "#10B981", "#22C55E",
      "#84CC16", "#EAB308", "#F59E0B", "#F97316",
      "#EF4444", "#EC4899", "#D946EF", "#A855F7",
    ];
    return (
      <g id="mantis-visual-eye-twist-step0">
        {/* Top Card: Human 3 Channels */}
        <g transform="translate(960, 355)">
          <rect x={-540} y={-95} width={1080} height={190} rx={34} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <text x={-480} y={-24} textAnchor="start" fill={INK} fontSize={28} fontWeight={900} fontFamily={FONT}>
            MẮT NGƯỜI
          </text>
          <text x={-480} y={24} textAnchor="start" fill="#475569" fontSize={24} fontWeight={800} fontFamily={FONT}>
            3 kênh màu (Đỏ • Lục • Lam)
          </text>
          {[
            { cx: 140, col: "#EF4444" },
            { cx: 260, col: "#22C55E" },
            { cx: 380, col: "#3B82F6" },
          ].map((c, i) => (
            <circle key={i} cx={c.cx} cy={0} r={42} fill={c.col} stroke={INK} strokeWidth={4} />
          ))}
        </g>

        {/* Bottom Card: Mantis Shrimp 12-16 Color Channels */}
        <g transform="translate(960, 625)">
          <rect x={-540} y={-125} width={1080} height={250} rx={34} fill="#FFFFFF" stroke="#0284C7" strokeWidth={5} />
          <text x={0} y={-64} textAnchor="middle" fill="#0369A1" fontSize={30} fontWeight={900} fontFamily={FONT}>
            MẮT TÔM TÍCH: 12–16 KÊNH NHẬN MÀU!
          </text>
          {mantisColors.map((col, idx) => (
            <rect
              key={idx}
              x={-478 + idx * 60}
              y={-22}
              width={50}
              height={96}
              rx={12}
              fill={col}
              stroke={INK}
              strokeWidth={3}
            />
          ))}
        </g>
      </g>
    );
  }

  if (activeStep === 1) {
    return (
      <g id="mantis-visual-eye-twist-step1">
        {/* Top Test Swatches: Two Very Close Orange Shades */}
        <g transform="translate(960, 315)">
          <rect x={-260} y={-58} width={240} height={116} rx={24} fill="#F97316" stroke={INK} strokeWidth={4.5} />
          <rect x={20} y={-58} width={240} height={116} rx={24} fill="#EA580C" stroke={INK} strokeWidth={4.5} />
          <text x={-140} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily={FONT}>CAM NHẠT</text>
          <text x={140} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily={FONT}>CAM ĐẬM</text>
        </g>

        {/* Left Result: Human WINS */}
        <g transform="translate(560, 600)">
          <rect x={-310} y={-145} width={620} height={290} rx={36} fill="#ECFDF5" stroke="#10B981" strokeWidth={5} />
          <text x={0} y={-64} textAnchor="middle" fill={INK} fontSize={32} fontWeight={900} fontFamily={FONT}>
            CON NGƯỜI (3 kênh)
          </text>
          <SafePill cx={0} cy={46} text="Phân biệt sắc độ rõ ràng ✓" fontSize={24} height={64} fill="#10B981" stroke="#FFFFFF" textColor="#FFFFFF" />
        </g>

        {/* Right Result: Mantis Shrimp CONFUSED! */}
        <g transform="translate(1360, 600)">
          <rect x={-310} y={-145} width={620} height={290} rx={36} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-64} textAnchor="middle" fill={INK} fontSize={32} fontWeight={900} fontFamily={FONT}>
            TÔM TÍCH (12–16 kênh)
          </text>
          <SafePill cx={0} cy={46} text="Dễ nhầm lẫn sắc độ ✕" fontSize={24} height={64} fill="#EF4444" stroke="#FFFFFF" textColor="#FFFFFF" />
        </g>
      </g>
    );
  }

  // Step 2: Barcode-Scanner Speed Flowchart (3 crisp horizontal boxes + bold arrows!)
  const steps = [
    { x: 400, title: "12–16 kênh màu", sub: "Mỗi kênh 1 dải riêng", bg: "#E0F2FE", stroke: "#0284C7", col: "#0369A1" },
    { x: 960, title: "Quét như mã vạch", sub: "Không cần não pha màu", bg: "#FEF3C7", stroke: "#D97706", col: "#B45309" },
    { x: 1520, title: "Ra đòn tức thì!", sub: "Nhanh hơn đối thủ ✓", bg: "#ECFDF5", stroke: "#059669", col: "#047857" },
  ];
  return (
    <g id="mantis-visual-eye-twist-step2">
      {/* Bold Connector Arrows cleanly between boxes */}
      <g stroke={INK} fill={INK} strokeWidth={9} strokeLinecap="round">
        <line x1={622} y1={495} x2={710} y2={495} />
        <polygon points="736,495 700,473 700,517" strokeWidth={3} />
        <line x1={1182} y1={495} x2={1270} y2={495} />
        <polygon points="1296,495 1260,473 1260,517" strokeWidth={3} />
      </g>
      {steps.map((st, idx) => (
        <g key={idx} transform={`translate(${st.x}, 495)`}>
          <rect x={-212} y={-155} width={424} height={310} rx={34} fill="#FFFFFF" stroke={st.stroke} strokeWidth={5} />
          <rect x={-180} y={-122} width={360} height={116} rx={22} fill={st.bg} stroke={st.stroke} strokeWidth={3} />
          {/* Stylized barcode bars inside step 2 */}
          {idx === 1 ? (
            <g transform="translate(0, -64)" fill={INK}>
              {[-110, -84, -64, -36, -12, 18, 42, 74, 96].map((bx, bi) => (
                <rect key={bi} x={bx} y={-34} width={bi % 3 === 0 ? 14 : 7} height={68} rx={2} />
              ))}
              <line x1={-136} y1={0} x2={136} y2={0} stroke="#EF4444" strokeWidth={5} />
            </g>
          ) : (
            <text x={0} y={-50} textAnchor="middle" fill={st.col} fontSize={44} fontWeight={900} fontFamily={FONT}>
              {idx === 0 ? "16×" : "⚡"}
            </text>
          )}
          <text x={0} y={48} textAnchor="middle" fill={st.col} fontSize={28} fontWeight={900} fontFamily={FONT}>
            {st.title}
          </text>
          <text x={0} y={92} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
            {st.sub}
          </text>
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
 * 6. MANTIS_GLASS_BREAK (2 steps, SOFT_SLATE) — Beat 6 & Beat 7
 *    - Step 0: Regular glass aquarium wall cracking cleanly under Mantis punch (Red ✕)
 *    - Step 1: Thick Acrylic Tank Wall holding firm against punch (Green ✓)
 * ========================================================================== */

export const MantisGlassBreakVisual: React.FC<MantisVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    return (
      <g id="mantis-visual-glass-break-step0">
        <CuteMantisShrimp x={640} y={595} scale={1.38} frame={frame} pose="punch" accessory="headband_red" />
        {/* Regular Thin Aquarium Glass Wall Shattering */}
        <g transform="translate(1285, 490)">
          <rect x={-96} y={-205} width={192} height={380} rx={20} fill="#BAE6FD" fillOpacity={0.55} stroke="#0284C7" strokeWidth={5} />
          <g stroke={INK} strokeWidth={5} strokeLinecap="round">
            <line x1={-76} y1={-15} x2={68} y2={-135} />
            <line x1={-76} y1={-15} x2={82} y2={-24} />
            <line x1={-76} y1={-15} x2={64} y2={110} />
            <line x1={-76} y1={-15} x2={-10} y2={145} />
            <line x1={-76} y1={-15} x2={-18} y2={-148} />
          </g>
          <circle cx={-76} cy={-15} r={22} fill="#FEF08A" stroke="#EF4444" strokeWidth={5} />
        </g>
        <SafePill
          cx={960}
          cy={754}
          text="Kính bể cá thường: Dễ nứt vỡ ✕"
          fontSize={24}
          height={64}
          fill="#FEF2F2"
          stroke="#DC2626"
          textColor="#B91C1C"
        />
      </g>
    );
  }

  // Step 1: Thick Acrylic Tank Wall Blocking Punch Safely!
  return (
    <g id="mantis-visual-glass-break-step1">
      <CuteMantisShrimp x={640} y={595} scale={1.38} frame={frame} pose="punch" accessory="headband_red" />
      <g transform="translate(1295, 490)">
        {/* Extra-Thick Acrylic Layered Wall */}
        <rect x={-135} y={-205} width={270} height={380} rx={26} fill="#E0F2FE" stroke="#059669" strokeWidth={7} />
        <rect x={-105} y={-180} width={210} height={330} rx={16} fill="#BAE6FD" fillOpacity={0.45} stroke="#34D399" strokeWidth={3.5} />
        <circle cx={0} cy={-14} r={54} fill="#10B981" stroke="#FFFFFF" strokeWidth={5} />
        <path d="M -22,-14 L -6,4 L 24,-28" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <SafePill
        cx={960}
        cy={754}
        text="Bể nhựa dày chịu lực: An toàn tuyệt đối ✓"
        fontSize={24}
        height={64}
        fill="#ECFDF5"
        stroke="#059669"
        textColor="#047857"
      />
    </g>
  );
};

/* ============================================================================
 * 7. MANTIS_MOLT_CYCLE (2 steps, LAVENDER_NIGHT) — Beat 32 & Beat 34
 *    - Step 0: Zoomed worn & scratched club after thousands of strikes
 *    - Step 1: Old shed exoskeleton aside + soft pale defenseless mantis shrimp!
 * ========================================================================== */

export const MantisMoltCycleVisual: React.FC<MantisVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    return (
      <g id="mantis-visual-molt-step0">
        <g transform="translate(960, 480)">
          <circle cx={0} cy={-10} r={215} fill="#0F172A" stroke="#EF4444" strokeWidth={6} />
          {/* Zoomed Club Head with Visible Red Scratches & Micro-Cracks */}
          <path d="M -148,54 L -18,-26 C 46,-62 118,-10 92,58 L -64,122 Z" fill="#EA580C" stroke={INK} strokeWidth={5} />
          <circle cx={34} cy={12} r={88} fill="#D97706" stroke={INK} strokeWidth={5} />
          {/* Scratches & Wear Marks */}
          <g stroke="#FCA5A5" strokeWidth={6} strokeLinecap="round">
            <line x1={-12} y1={-46} x2={38} y2={-18} />
            <line x1={26} y1={-56} x2={72} y2={-16} />
            <polyline points="-4,18 32,36 18,64" fill="none" stroke="#EF4444" strokeWidth={7} />
          </g>
        </g>
        <SafePill
          cx={960}
          cy={754}
          text="Sau hàng nghìn cú đấm: Càng bị mòn & nứt mẻ"
          fontSize={24}
          height={64}
          fill="#450A0A"
          stroke="#EF4444"
          textColor="#FECACA"
        />
      </g>
    );
  }

  // Step 1: Shed Empty Old Shell (left) + Soft Vulnerable Post-Molt Hero (right)
  return (
    <g id="mantis-visual-molt-step1">
      {/* Left: Empty Old Shed Shell */}
      <g transform="translate(610, 520)" opacity={0.58}>
        <ellipse cx={0} cy={-26} rx={155} ry={96} fill="none" stroke="#94A3B8" strokeWidth={5} strokeDasharray="14 10" />
        <CuteMantisShrimp x={0} y={32} scale={1.14} frame={0} pose="idle" hideEmotionBadge={true} accessory="none" />
        <SafePill cx={0} cy={138} text="Lớp vỏ cũ bị bỏ lại" fontSize={22} height={56} fill="#1E293B" stroke="#64748B" textColor="#CBD5E1" />
      </g>
      {/* Center Arrow */}
      <g transform="translate(960, 500)">
        <line x1={-110} y1={0} x2={76} y2={0} stroke="#F87171" strokeWidth={10} strokeLinecap="round" />
        <polygon points="110,0 64,-26 64,26" fill="#F87171" />
      </g>
      {/* Right: Pale Soft Vulnerable Hero */}
      <g transform="translate(1320, 520)">
        <ellipse cx={0} cy={-26} rx={165} ry={108} fill="#EF4444" fillOpacity={0.14} stroke="#EF4444" strokeWidth={4.5} />
        <CuteMantisShrimp x={0} y={32} scale={1.2} frame={frame} pose="soft" hideEmotionBadge={true} accessory="headband_red" />
        <SafePill cx={0} cy={138} text="Mất giáp • Không thể tự vệ" fontSize={22} height={56} fill="#450A0A" stroke="#EF4444" textColor="#FECACA" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 8. MANTIS_JELLY_TEASER (2 steps, LAVENDER_NIGHT) — Beat 56 & Beat 60
 *    - Step 0: Mantis (Punch to Live) vs Mystery Creature (Rewind Time to Live)
 *    - Step 1: Glowing Neon Immortal Jellyfish Silhouette + Enlarged Circular Ep14 Badge!
 * ========================================================================== */

export const MantisJellyTeaserVisual: React.FC<MantisVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 16], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });

  if (activeStep === 0) {
    return (
      <g id="mantis-visual-jelly-teaser-step0">
        {/* Left: Mantis Shrimp — Fight to Survive */}
        <g transform="translate(535, 505)">
          <rect x={-340} y={-225} width={680} height={450} rx={38} fill="#0F172A" fillOpacity={0.86} stroke="#F97316" strokeWidth={5} />
          <CuteMantisShrimp x={-10} y={56} scale={1.26} frame={frame} pose="punch" hideEmotionBadge={true} accessory="headband_red" />
          <SafePill cx={0} cy={156} text="Tôm tích: Đấm để sống" fontSize={24} height={62} fill="#EA580C" stroke="#FED7AA" textColor="#FFFFFF" />
        </g>

        {/* Right: Mystery Immortal Jellyfish — Rewind Time to Survive */}
        <g transform="translate(1385, 505)">
          <rect x={-340} y={-225} width={680} height={450} rx={38} fill="#0F172A" fillOpacity={0.86} stroke="#C084FC" strokeWidth={5} />
          <ImmortalJellyfishSilhouetteHero x={0} y={-32} scale={0.96} frame={frame} />
          <SafePill cx={0} cy={156} text="Kẻ bí ẩn: Tua ngược thời gian" fontSize={24} height={62} fill="#6D28D9" stroke="#E9D5FF" textColor="#FFFFFF" />
        </g>
      </g>
    );
  }

  // Step 1: Enlarged Circular Badge (r=188, inner ring r=170 -> "TẬP SAU • KÊNH GÓC" fits 100% cleanly inside!)
  return (
    <g id="mantis-visual-jelly-teaser-step1">
      <ImmortalJellyfishSilhouetteHero x={660} y={510} scale={1.36} frame={frame} />
      <g id="v24-mantis-b60-ep14-badge" transform={`translate(1320, 505) scale(${pop.toFixed(3)})`}>
        <circle cx={0} cy={0} r={220} fill="#818CF8" opacity={0.14} stroke="none" />
        <circle cx={0} cy={0} r={188} fill="#0F172A" stroke="#38BDF8" strokeWidth={7} />
        <circle cx={0} cy={0} r={170} fill="none" stroke="#C084FC" strokeWidth={3.5} strokeDasharray="12 8" />
        <text x={0} y={-50} textAnchor="middle" fill="#38BDF8" fontSize={21} fontWeight={900} fontFamily={FONT}>
          TẬP SAU • KÊNH GÓC
        </text>
        <text x={0} y={16} textAnchor="middle" fill="#FACC15" fontSize={44} fontWeight={900} fontFamily={FONT}>
          SỨA BẤT TỬ
        </text>
        <text x={0} y={66} textAnchor="middle" fill="#E9D5FF" fontSize={21} fontWeight={800} fontFamily={FONT}>
          IMMORTAL JELLYFISH
        </text>
      </g>
    </g>
  );
};
