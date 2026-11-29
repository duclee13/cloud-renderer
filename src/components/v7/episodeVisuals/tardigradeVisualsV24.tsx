import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteTardigrade } from "../../TardigradeSpriteKit";

/**
 * EPISODE 12 (V24.0 — STORY-FIRST ANIMAL POV): TÔI NHỎ HƠN HẠT CÁT... NHƯNG NÉM RA VŨ TRỤ VẪN SỐNG
 * 8 FULL-BLEED SCIENCE VISUALS (Transparent Canvas over CleanExplainerStage with hideHorizon=true!):
 *   1. TARDI_SIZE_SCALE      (2 steps, SKY_BLUE)       — Beat 6, 7
 *   2. TARDI_TUN_TRANSFORM   (3 steps, WARM_CREAM)     — Beat 13, 14, 15
 *   3. TARDI_GLASS_CELL      (2 steps, MINT_FRESH)     — Beat 17, 18
 *   4. TARDI_EXTREME_LIMITS  (3 steps, LAVENDER_NIGHT) — Beat 21, 22, 23
 *   5. TARDI_DSUP_SHIELD     (2 steps, LAVENDER_NIGHT) — Beat 24, 25
 *   6. TARDI_SPACE_FOTON     (2 steps, LAVENDER_NIGHT) — Beat 3, 4
 *   7. TARDI_30_YEARS_ICE    (2 steps, SKY_BLUE)       — Beat 28, 29 (Beat 29 accessory="none"!)
 *   8. TARDI_FRAGILE_TRUTH   (3 steps, SOFT_SLATE / LAVENDER_NIGHT) — Beat 32, 33, 41
 *
 * STRICT STANDARDS:
 *   - ZERO opaque full-screen background rect (transparent canvas over CleanExplainerStage hideHorizon=true)
 *   - ZERO blur/shadow/HTML tags (strictly 0 prohibited SVG effects)
 *   - Safe vertical zone: y=220..820 (never touches KineticHeadline at y=138 or bottom subtitles)
 *   - Standard scientific labels on SVG (ADN, Dsup, CAHS, FOTON-M3, Tun, -200°C, +150°C)
 */

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface TardiVisualProps {
  progress: number;
  frame: number;
  fps: number;
  step?: number;
  visualStep?: number;
}

function resolveStep(props: TardiVisualProps): number {
  return props.step ?? props.visualStep ?? 0;
}

/* ============================================================================
 * 1. TARDI_SIZE_SCALE (2 steps, SKY_BLUE) — Beat 6 & Beat 7
 *    - Step 0: 1 grain of sand (~1 mm) vs CuteTardigrade (~0,5 mm) cleanly separated inside lens
 *    - Step 1: 4 clean habitat badges glowing everywhere (Moss, Snow Peak, Hot Spring, Deep Sea)
 * ========================================================================== */

export const TardiSizeScaleVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const pop = interpolate(frame, [0, 16], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-size-scale-step0">
        {/* Giant Crisp Magnifier Circle in Safe Zone y=225..785 */}
        <g transform={`translate(960, 505) scale(${pop.toFixed(3)})`}>
          <circle cx={0} cy={0} r={278} fill="#FFFFFF" fillOpacity={0.88} stroke={INK} strokeWidth={8} />
          <circle cx={0} cy={0} r={256} fill="none" stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 10" />
          {/* Magnifier handle extending cleanly bottom-right inside y<=810 */}
          <path d="M 198,194 L 288,278" stroke="#334155" strokeWidth={34} strokeLinecap="round" />
          <path d="M 198,194 L 288,278" stroke="#64748B" strokeWidth={18} strokeLinecap="round" />

          {/* Left: 1 Grain of Sand (~1 mm) with label cleanly ABOVE the grain (100% inside lens!) */}
          <g id="tardi-b06-sand-group" transform="translate(-104, 38)">
            {/* Dimension bar & label ABOVE sand grain */}
            <text x={4} y={-132} textAnchor="middle" fill="#92400E" fontSize={23} fontWeight={900} fontFamily={FONT}>
              Hạt cát (~1 mm)
            </text>
            <line x1={-66} y1={-106} x2={72} y2={-106} stroke={INK} strokeWidth={3.5} />
            <line x1={-66} y1={-116} x2={-66} y2={-96} stroke={INK} strokeWidth={3.5} />
            <line x1={72} y1={-116} x2={72} y2={-96} stroke={INK} strokeWidth={3.5} />
            <path
              d="M -64,14 C -72,-34 -32,-70 14,-64 C 62,-58 78,-14 68,26 C 58,64 -2,70 -42,54 C -58,46 -60,30 -64,14 Z"
              fill="#F59E0B"
              stroke={INK}
              strokeWidth={4.5}
            />
            <ellipse cx={-16} cy={-24} rx={20} ry={11} fill="#FDE68A" opacity={0.65} stroke="none" />
          </g>

          {/* Right: Tiny CuteTardigrade (~0,5 mm) with label cleanly BELOW it (>= 180px clear from sand label & 100% inside lens!) */}
          <g id="tardi-b06-tardi-group" transform="translate(102, 16)">
            <CuteTardigrade x={0} y={0} scale={0.7} frame={frame} pose="wave" tunState="active" emotion="happy" accessory="scarf_yellow" />
            <line x1={-44} y1={42} x2={44} y2={42} stroke="#0284C7" strokeWidth={3.5} />
            <line x1={-44} y1={32} x2={-44} y2={52} stroke="#0284C7" strokeWidth={3.5} />
            <line x1={44} y1={32} x2={44} y2={52} stroke="#0284C7" strokeWidth={3.5} />
            <text x={-18} y={84} textAnchor="middle" fill="#0369A1" fontSize={22} fontWeight={900} fontFamily={FONT}>
              Gấu nước (~0,5 mm)
            </text>
          </g>
        </g>
      </g>
    );
  }

  // Step 1: 4 Habitat Cards lighting up around the planet!
  const habitats = [
    { x: 350, title: "Rêu sân nhà", sub: "Gần ngay chân bạn", bg: "#DCFCE7", accent: "#16A34A", icon: "moss" },
    { x: 755, title: "Đỉnh núi tuyết", sub: "Cao > 6.000 m", bg: "#E0F2FE", accent: "#0284C7", icon: "peak" },
    { x: 1165, title: "Suối nước nóng", sub: "Nhiệt độ cực cao", bg: "#FFEDD5", accent: "#EA580C", icon: "hot" },
    { x: 1570, title: "Đáy đại dương", sub: "Sâu hàng km", bg: "#EDE9FE", accent: "#7C3AED", icon: "sea" },
  ];
  return (
    <g id="tardi-visual-size-scale-step1">
      {habitats.map((h, i) => {
        const pulseR = 14 + Math.sin(frame * 0.14 + i) * 4;
        return (
          <g key={i} transform={`translate(${h.x}, 500) scale(${pop.toFixed(3)})`}>
            <rect x={-172} y={-200} width={344} height={400} rx={34} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
            <rect x={-144} y={-170} width={288} height={198} rx={24} fill={h.bg} stroke={h.accent} strokeWidth={3.5} />
            {h.icon === "moss" && (
              <g transform="translate(0, -68)">
                <ellipse cx={0} cy={38} rx={96} ry={34} fill="#22C55E" stroke={INK} strokeWidth={3.5} />
                <ellipse cx={-34} cy={20} rx={48} ry={22} fill="#4ADE80" stroke={INK} strokeWidth={3} />
                <circle cx={42} cy={-10} r={14} fill="#7DD3FC" stroke="#0284C7" strokeWidth={2.5} />
              </g>
            )}
            {h.icon === "peak" && (
              <g transform="translate(0, -68)">
                <polygon points="-96,62 -22,-58 58,62" fill="#64748B" stroke={INK} strokeWidth={3.5} />
                <polygon points="-46,-18 -22,-58 6,-16 -12,-6 -26,-20" fill="#FFFFFF" stroke="none" />
                <polygon points="8,62 56,-22 106,62" fill="#94A3B8" stroke={INK} strokeWidth={3.5} />
              </g>
            )}
            {h.icon === "hot" && (
              <g transform="translate(0, -68)">
                <ellipse cx={0} cy={38} rx={98} ry={30} fill="#38BDF8" stroke={INK} strokeWidth={3.5} />
                <path d="M -38,6 Q -52,-24 -34,-54 M 0,4 Q -14,-28 4,-58 M 38,6 Q 24,-24 42,-54" fill="none" stroke="#F97316" strokeWidth={6} strokeLinecap="round" />
              </g>
            )}
            {h.icon === "sea" && (
              <g transform="translate(0, -68)">
                <rect x={-104} y={-52} width={208} height={116} rx={16} fill="#1E3A8A" stroke={INK} strokeWidth={3.5} />
                <path d="M -92,-10 Q -46,-28 0,-10 T 92,-10 M -92,28 Q -46,10 0,28 T 92,28" fill="none" stroke="#38BDF8" strokeWidth={5} strokeLinecap="round" />
              </g>
            )}
            {/* Glowing Ping Dot */}
            <circle cx={96} cy={-122} r={pulseR} fill={h.accent} opacity={0.28} />
            <circle cx={96} cy={-122} r={9} fill={h.accent} stroke="#FFFFFF" strokeWidth={3} />
            <text x={0} y={88} textAnchor="middle" fill={h.accent} fontSize={30} fontWeight={900} fontFamily={FONT}>
              {h.title}
            </text>
            <text x={0} y={132} textAnchor="middle" fill={INK} fontSize={23} fontWeight={700} fontFamily={FONT}>
              {h.sub}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 2. TARDI_TUN_TRANSFORM (3 steps, WARM_CREAM) — Beat 13, 14, 15
 *    - Step 0: Retracting 8 legs inward with crisp arrowheads pointing toward center!
 *    - Step 1: Expelling 97% water outward -> Dry Barrel "Tun" (zero pill collision!)
 *    - Step 2: Metabolism bar plunging 100% -> < 0,01%
 * ========================================================================== */

export const TardiTunTransformVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    const arrowPulse = Math.sin(frame * 0.16) * 6;
    return (
      <g id="tardi-visual-tun-step0">
        <g transform="translate(960, 545)">
          {/* 4 Bold Inward-Pointing Orange Arrows (shaft + crisp triangular arrowheads!) */}
          <g id="tardi-b13-inward-arrows" stroke="#D97706" fill="#D97706" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
            {/* Left arrow pointing RIGHT into body */}
            <g transform={`translate(${arrowPulse.toFixed(1)}, 0)`}>
              <line x1={-278} y1={-36} x2={-186} y2={-36} />
              <polygon points="-158,-36 -196,-54 -196,-18" strokeWidth={3} />
            </g>
            {/* Right arrow pointing LEFT into body */}
            <g transform={`translate(${(-arrowPulse).toFixed(1)}, 0)`}>
              <line x1={278} y1={-36} x2={186} y2={-36} />
              <polygon points="158,-36 196,-54 196,-18" strokeWidth={3} />
            </g>
            {/* Bottom-left arrow pointing UP-RIGHT into legs */}
            <g transform={`translate(${(arrowPulse * 0.6).toFixed(1)}, ${(-arrowPulse * 0.7).toFixed(1)})`}>
              <line x1={-146} y1={110} x2={-98} y2={58} />
              <polygon points="-78,38 -116,52 -90,76" strokeWidth={3} />
            </g>
            {/* Bottom-right arrow pointing UP-LEFT into legs */}
            <g transform={`translate(${(-arrowPulse * 0.6).toFixed(1)}, ${(-arrowPulse * 0.7).toFixed(1)})`}>
              <line x1={146} y1={110} x2={98} y2={58} />
              <polygon points="78,38 90,76 116,52" strokeWidth={3} />
            </g>
          </g>

          <CuteTardigrade x={0} y={32} scale={1.5} frame={frame} tunState="shrinking" emotion="curious" accessory="scarf_yellow" />
          {/* Generously widened bottom orange pill (>= 60px padding each side!) */}
          <rect x={-400} y={152} width={800} height={64} rx={32} fill="#FFFFFF" stroke="#D97706" strokeWidth={4} />
          <text x={0} y={193} textAnchor="middle" fill="#92400E" fontSize={24} fontWeight={900} fontFamily={FONT}>
            BƯỚC 1: THU GỌN ĐẦU & 8 CHÂN VÀO TRONG
          </text>
        </g>
      </g>
    );
  }

  if (activeStep === 1) {
    // Tightened radial orbit (max dist=180, lowest 6-o'clock droplet tip at y=486+180+14=680 -> 36px clear above pill at y=716!)
    const outDrift = (frame * 2.0) % 44;
    return (
      <g id="tardi-visual-tun-step1">
        {/* Lifted Tun + circle + 8 outward water droplets (y=486, up ~34px from old 520!) */}
        <g transform="translate(960, 486)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const dist = 136 + outDrift;
            const dx = Math.cos(rad) * dist;
            const dy = Math.sin(rad) * dist;
            return (
              <g key={idx} transform={`translate(${dx.toFixed(1)}, ${dy.toFixed(1)})`}>
                <path d="M 0,-14 C 9,-3 10,9 0,14 C -10,9 -9,-3 0,-14 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth={2.5} />
              </g>
            );
          })}
          <circle cx={0} cy={-10} r={126} fill="#FEF3C7" stroke="#D97706" strokeWidth={5} strokeDasharray="14 8" />
          <CuteTardigrade x={0} y={48} scale={1.52} frame={frame} tunState="tun" accessory="none" />
          {/* Lowered & widened bottom red pill (absolute y=716..780 -> >= 36px clearance below 6-o'clock droplet!) */}
          <rect x={-380} y={230} width={760} height={64} rx={32} fill="#FEF2F2" stroke="#EF4444" strokeWidth={4} />
          <text x={0} y={271} textAnchor="middle" fill="#B91C1C" fontSize={24} fontWeight={900} fontFamily={FONT}>
            BƯỚC 2: ÉP 97% NƯỚC ➔ VIÊN KHÔ TUN
          </text>
        </g>
      </g>
    );
  }

  // Step 2: Metabolism Meter dropping from 100% straight to < 0,01%!
  const meterRatio = interpolate(frame, [4, 38], [1, 0.015], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const barW = Math.max(12, Math.round(meterRatio * 880));
  const isStopped = frame >= 36;

  return (
    <g id="tardi-visual-tun-step2">
      <g transform="translate(960, 495)">
        <rect x={-520} y={-205} width={1040} height={410} rx={38} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <text x={0} y={-125} textAnchor="middle" fill={INK} fontSize={32} fontWeight={900} fontFamily={FONT}>
          MỨC ĐỘ TRAO ĐỔI CHẤT (METABOLISM)
        </text>
        {/* Meter Track */}
        <rect x={-440} y={-55} width={880} height={84} rx={42} fill="#E2E8F0" stroke={INK} strokeWidth={4.5} />
        <rect x={-440} y={-55} width={barW} height={84} rx={42} fill={isStopped ? "#64748B" : "#10B981"} />
        <text x={-430} y={68} textAnchor="start" fill="#475569" fontSize={24} fontWeight={800} fontFamily={FONT}>
          0% (Tắt máy)
        </text>
        <text x={430} y={68} textAnchor="end" fill="#475569" fontSize={24} fontWeight={800} fontFamily={FONT}>
          100% (Hoạt động)
        </text>
        {/* Big Readout Pill */}
        <rect x={-290} y={96} width={580} height={74} rx={37} fill={isStopped ? "#0F172A" : "#ECFDF5"} stroke={isStopped ? "#38BDF8" : "#10B981"} strokeWidth={4} />
        <text x={0} y={144} textAnchor="middle" fill={isStopped ? "#38BDF8" : "#047857"} fontSize={30} fontWeight={900} fontFamily={FONT}>
          {isStopped ? "< 0,01% • DỪNG HẲN!" : "ĐANG HẠ TỐC..."}
        </text>
      </g>
    </g>
  );
};

/* ============================================================================
 * 3. TARDI_GLASS_CELL (2 steps, MINT_FRESH) — Beat 17 & Beat 18
 *    - Step 0: Normal cell shriveling & collapsing into shards (Red X)
 *    - Step 1: THỦY TINH CAHS locking nucleus & organelles safely (Green Check)
 * ========================================================================== */

export const TardiGlassCellVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    const shatter = interpolate(frame, [0, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g id="tardi-visual-glass-cell-step0">
        <g transform="translate(960, 500)">
          <path
            d="M -185,-90 L -74,-168 L 44,-128 L 165,-152 L 210,-32 L 136,88 L 182,158 L 28,128 L -84,178 L -196,92 L -142,-8 Z"
            fill="#FECACA"
            stroke="#DC2626"
            strokeWidth={6}
            strokeLinejoin="round"
          />
          {/* Shattered cell debris */}
          <polygon points={`${-240 - shatter * 26},-130 ${-200 - shatter * 26},-152 ${-210 - shatter * 26},-102`} fill="#EF4444" />
          <polygon points={`${225 + shatter * 28},112 ${262 + shatter * 28},86 ${252 + shatter * 28},142`} fill="#EF4444" />
          {/* Broken nucleus */}
          <path d="M -55,-35 L 48,-24 L 32,48 L -48,38 Z" fill="#991B1B" opacity={0.7} />
          <path d="M -78,-62 L 68,54 M 72,-54 L -66,62" stroke="#7F1D1D" strokeWidth={5.5} strokeLinecap="round" />
          {/* Red X */}
          <g transform="translate(188, -148)">
            <circle cx={0} cy={0} r={44} fill="#EF4444" stroke="#FFFFFF" strokeWidth={4.5} />
            <path d="M -18,-18 L 18,18 M 18,-18 L -18,18" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
          </g>
          <rect x={-390} y={208} width={780} height={64} rx={32} fill="#FEF2F2" stroke="#DC2626" strokeWidth={4} />
          <text x={0} y={249} textAnchor="middle" fill="#B91C1C" fontSize={24} fontWeight={900} fontFamily={FONT}>
            TẾ BÀO THƯỜNG: SỤP VỠ KHI MẤT NƯỚC ✕
          </text>
        </g>
      </g>
    );
  }

  // Step 1: THỦY TINH CAHS Biological Glass Matrix locking everything intact!
  const latticeOp = interpolate(frame, [0, 26], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g id="tardi-visual-glass-cell-step1">
      <g transform="translate(960, 495)">
        {/* Outer translucent crystal bioglass shell */}
        <circle cx={0} cy={0} r={210} fill="#CCFBF1" stroke="#0D9488" strokeWidth={6} />
        {/* Crisp CAHS geometric glass mesh */}
        <g stroke="#14B8A6" strokeWidth={4} opacity={latticeOp}>
          <polygon points="0,-194 168,-97 168,97 0,194 -168,97 -168,-97" fill="#99F6E4" fillOpacity={0.38} />
          <line x1={0} y1={-194} x2={0} y2={194} />
          <line x1={-168} y1={-97} x2={168} y2={97} />
          <line x1={168} y1={-97} x2={-168} y2={97} />
        </g>
        {/* Intact protected nucleus + organelles locked safely */}
        <circle cx={0} cy={0} r={66} fill="#0F766E" stroke={INK} strokeWidth={4.5} />
        <text x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily={FONT}>
          NHÂN
        </text>
        <ellipse cx={-105} cy={-55} rx={26} ry={16} fill="#0284C7" stroke={INK} strokeWidth={3} />
        <ellipse cx={108} cy={52} rx={28} ry={16} fill="#0284C7" stroke={INK} strokeWidth={3} />
        <circle cx={96} cy={-74} r={18} fill="#10B981" stroke={INK} strokeWidth={3} />

        {/* Vietnamese-synced CAHS Badge ("THỦY TINH CAHS") with generous padding */}
        <g transform="translate(-310, -142)">
          <rect x={-160} y={-34} width={320} height={68} rx={34} fill="#0F766E" stroke="#FFFFFF" strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" fill="#FEF08A" fontSize={24} fontWeight={900} fontFamily={FONT}>
            THỦY TINH CAHS
          </text>
        </g>
        <g transform="translate(198, -148)">
          <circle cx={0} cy={0} r={44} fill="#10B981" stroke="#FFFFFF" strokeWidth={4.5} />
          <path d="M -18,0 L -4,16 L 20,-16" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <rect x={-450} y={224} width={900} height={64} rx={32} fill="#ECFDF5" stroke="#059669" strokeWidth={4} />
        <text x={0} y={265} textAnchor="middle" fill="#047857" fontSize={24} fontWeight={900} fontFamily={FONT}>
          MẠNG THỦY TINH SINH HỌC CAHS • NGUYÊN VẸN ✓
        </text>
      </g>
    </g>
  );
};

/* ============================================================================
 * 4. TARDI_EXTREME_LIMITS (3 steps, LAVENDER_NIGHT) — Beat 21, 22, 23
 *    - Step 0: Temperature spectrum -200°C to +150°C with Tun green check
 *    - Step 1: Pressure bars — Mariana Trench (1x) vs Tardigrade (6x!)
 *    - Step 2: Radiation gauge — Human lethal (1x) vs Tardigrade (~1.000x!)
 * ========================================================================== */

export const TardiExtremeLimitsVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const grow = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-extreme-step0">
        <g transform="translate(960, 505)">
          {/* Two-Pole Thermal Bar */}
          <rect x={-620} y={-44} width={620} height={88} rx={44} fill="#0284C7" stroke="#BAE6FD" strokeWidth={5} />
          <rect x={0} y={-44} width={620} height={88} rx={44} fill="#DC2626" stroke="#FED7AA" strokeWidth={5} />
          <text x={-520} y={12} textAnchor="start" fill="#FFFFFF" fontSize={42} fontWeight={900} fontFamily={FONT}>
            -200°C
          </text>
          <text x={520} y={12} textAnchor="end" fill="#FFFFFF" fontSize={42} fontWeight={900} fontFamily={FONT}>
            +150°C
          </text>
          {/* Center Golden Tun Badge */}
          <circle cx={0} cy={0} r={108} fill="#0F172A" stroke="#FACC15" strokeWidth={6} />
          <CuteTardigrade x={0} y={40} scale={1.15} frame={frame} tunState="tun" accessory="none" />
          <g transform="translate(88, -82)">
            <circle cx={0} cy={0} r={34} fill="#10B981" stroke="#FFFFFF" strokeWidth={4} />
            <path d="M -14,0 L -3,12 L 16,-12" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x={-440} y={110} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={800} fontFamily={FONT}>
            Lạnh buốt nhiều ngày
          </text>
          <text x={440} y={110} textAnchor="middle" fill="#FED7AA" fontSize={26} fontWeight={800} fontFamily={FONT}>
            Nóng thiêu vài phút
          </text>
        </g>
      </g>
    );
  }

  if (activeStep === 1) {
    const hMariana = Math.round(74 * grow);
    const hTardi = Math.round(396 * grow);
    return (
      <g id="tardi-visual-extreme-step1">
        <g transform="translate(960, 742)">
          <line x1={-540} y1={0} x2={540} y2={0} stroke="#64748B" strokeWidth={5} />
          {/* Left Bar: Mariana Trench 1x */}
          <g transform="translate(-260, 0)">
            <rect x={-110} y={-hMariana} width={220} height={hMariana} rx={18} fill="#0284C7" stroke="#BAE6FD" strokeWidth={4} />
            <text x={0} y={-hMariana - 22} textAnchor="middle" fill="#BAE6FD" fontSize={40} fontWeight={900} fontFamily={FONT}>
              1×
            </text>
            <text x={0} y={46} textAnchor="middle" fill="#E2E8F0" fontSize={27} fontWeight={900} fontFamily={FONT}>
              Đáy rãnh Mariana
            </text>
          </g>
          {/* Right Bar: Tardigrade 6x */}
          <g transform="translate(260, 0)">
            <rect x={-110} y={-hTardi} width={220} height={hTardi} rx={18} fill="#F59E0B" stroke="#FEF08A" strokeWidth={5} />
            <text x={0} y={-hTardi - 24} textAnchor="middle" fill="#FACC15" fontSize={54} fontWeight={900} fontFamily={FONT}>
              6×
            </text>
            <text x={0} y={46} textAnchor="middle" fill="#FEF08A" fontSize={27} fontWeight={900} fontFamily={FONT}>
              Sức chịu Gấu nước
            </text>
          </g>
        </g>
      </g>
    );
  }

  // Step 2: Radiation 1x Human vs ~1.000x Tardigrade!
  const radW = Math.round(760 * grow);
  return (
    <g id="tardi-visual-extreme-step2">
      <g transform="translate(960, 505)">
        {/* Stylized Radiation Trefoil Emblem on Left */}
        <g transform="translate(-520, -10)">
          <circle cx={0} cy={0} r={114} fill="#FACC15" stroke={INK} strokeWidth={6} />
          <path d="M 0,0 L -42,-74 A 86,86 0 0,1 42,-74 Z" fill={INK} />
          <path d="M 0,0 L 84,8 A 86,86 0 0,1 38,76 Z" fill={INK} />
          <path d="M 0,0 L -38,76 A 86,86 0 0,1 -84,8 Z" fill={INK} />
          <circle cx={0} cy={0} r={22} fill="#FACC15" stroke={INK} strokeWidth={5} />
        </g>

        {/* Horizontal Comparison Bars */}
        <g transform="translate(-280, -110)">
          <text x={0} y={-18} fill="#E2E8F0" fontSize={28} fontWeight={900} fontFamily={FONT}>
            Ngưỡng gây chết Con người (1×)
          </text>
          <rect x={0} y={0} width={760} height={58} rx={29} fill="#1E293B" stroke="#475569" strokeWidth={3.5} />
          <rect x={0} y={0} width={34} height={58} rx={22} fill="#EF4444" />
        </g>

        <g transform="translate(-280, 62)">
          <text x={0} y={-18} fill="#FEF08A" fontSize={30} fontWeight={900} fontFamily={FONT}>
            Gấu nước chịu được (~1.000×!)
          </text>
          <rect x={0} y={0} width={760} height={68} rx={34} fill="#1E293B" stroke="#FACC15" strokeWidth={4} />
          <rect x={0} y={0} width={radW} height={68} rx={34} fill="#FACC15" />
          <text x={Math.max(120, radW - 24)} y={46} textAnchor="end" fill={INK} fontSize={30} fontWeight={900} fontFamily={FONT}>
            ~1.000×
          </text>
        </g>
      </g>
    </g>
  );
};

/* ============================================================================
 * 5. TARDI_DSUP_SHIELD (2 steps, LAVENDER_NIGHT) — Beat 24 & Beat 25
 *    - Step 0: Cosmic radiation rays slicing normal ADN double helix apart
 *    - Step 1: Glowing cyan Dsup molecular shield wrapping ADN; rays bounce cleanly
 *              off left & right shield shoulders completely outside centered Dsup badge!
 * ========================================================================== */

export const TardiDsupShieldVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const boltShift = (frame * 6) % 90;

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-dsup-step0">
        <g transform="translate(960, 520)">
          {/* Broken ADN left + right segments */}
          <path d="M -520,-54 Q -410,-118 -300,-54 T -90,-54" fill="none" stroke="#38BDF8" strokeWidth={10} strokeLinecap="round" />
          <path d="M -520,54 Q -410,118 -300,54 T -90,54" fill="none" stroke="#0EA5E9" strokeWidth={10} strokeLinecap="round" />
          <path d="M 90,-54 Q 200,-118 310,-54 T 520,-54" fill="none" stroke="#38BDF8" strokeWidth={10} strokeLinecap="round" />
          <path d="M 90,54 Q 200,118 310,54 T 520,54" fill="none" stroke="#0EA5E9" strokeWidth={10} strokeLinecap="round" />
          {[-440, -340, -230, -140, 140, 230, 340, 440].map((rx, i) => (
            <line key={i} x1={rx} y1={-60} x2={rx} y2={60} stroke="#BAE6FD" strokeWidth={6} />
          ))}
          {/* Harsh yellow lightning radiation bolt slicing cleanly through center! */}
          <polyline
            points={`-52,${-230 + boltShift * 0.4} 18,-80 -28,-58 34,135`}
            fill="none"
            stroke="#FACC15"
            strokeWidth={11}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={0} cy={0} r={46} fill="#EF4444" fillOpacity={0.35} stroke="#EF4444" strokeWidth={4} />
          <rect x={-340} y={176} width={680} height={64} rx={32} fill="#450A0A" stroke="#EF4444" strokeWidth={4} />
          <text x={0} y={217} textAnchor="middle" fill="#FECACA" fontSize={24} fontWeight={900} fontFamily={FONT}>
            TIA BỨC XẠ CẮT ĐỨT CHUỖI ADN ✕
          </text>
        </g>
      </g>
    );
  }

  // Step 1: Glowing Cyan Dsup Shield wrapping ADN; deflected rays strictly outside [-230, +230] badge!
  return (
    <g id="tardi-visual-dsup-step1">
      <g transform="translate(960, 520)">
        {/* Outer Glowing Dsup Molecular Cloak */}
        <rect x={-565} y={-118} width={1130} height={236} rx={118} fill="#10B981" fillOpacity={0.18} stroke="#34D399" strokeWidth={6} />
        <rect x={-535} y={-92} width={1070} height={184} rx={92} fill="#064E3B" fillOpacity={0.35} stroke="#6EE7B7" strokeWidth={3.5} strokeDasharray="16 10" />

        {/* Intact ADN Double Helix Inside */}
        <path d="M -490,-48 Q -368,-102 -245,-48 T 0,-48 T 245,-48 T 490,-48" fill="none" stroke="#38BDF8" strokeWidth={10} strokeLinecap="round" />
        <path d="M -490,48 Q -368,102 -245,48 T 0,48 T 245,48 T 490,48" fill="none" stroke="#7DD3FC" strokeWidth={10} strokeLinecap="round" />
        {[-410, -310, -210, -100, 0, 100, 210, 310, 410].map((rx, i) => (
          <line key={i} x1={rx} y1={-52} x2={rx} y2={52} stroke="#E0F2FE" strokeWidth={5.5} />
        ))}

        {/* Left & Right deflected radiation rays: strike shield at x=±380 and bounce diagonally OUTWARD (strictly outside x=[-230..+230]!) */}
        <g id="tardi-b25-deflected-rays">
          {/* Left incoming -> shield bounce -> outward top-left */}
          <polyline points="-300,-244 -380,-120 -505,-232" fill="none" stroke="#FACC15" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="-516,-242 -482,-234 -500,-212" fill="#FACC15" />
          <circle cx={-380} cy={-120} r={14} fill="#6EE7B7" stroke="#FFFFFF" strokeWidth={3} />

          {/* Right incoming -> shield bounce -> outward top-right */}
          <polyline points="300,-244 380,-120 505,-232" fill="none" stroke="#FACC15" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="516,-242 500,-212 482,-234" fill="#FACC15" />
          <circle cx={380} cy={-120} r={14} fill="#6EE7B7" stroke="#FFFFFF" strokeWidth={3} />
        </g>

        {/* Centered Dsup Badge completely clear of both rays (x=-230..+230 vs rays x<=-300 & x>=+300!) */}
        <g transform="translate(0, -172)">
          <rect x={-230} y={-32} width={460} height={64} rx={32} fill="#10B981" stroke="#FFFFFF" strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily={FONT}>
            LÁ CHẮN PROTEIN Dsup
          </text>
        </g>

        {/* Widened bottom green pill (>= 80px padding each side!) */}
        <rect x={-440} y={176} width={880} height={64} rx={32} fill="#064E3B" stroke="#34D399" strokeWidth={4} />
        <text x={0} y={217} textAnchor="middle" fill="#A7F3D0" fontSize={24} fontWeight={900} fontFamily={FONT}>
          CHẶN BỨC XẠ • GIẢM MẠNH TỔN THƯƠNG ADN ✓
        </text>
      </g>
    </g>
  );
};

/* ============================================================================
 * 6. TARDI_SPACE_FOTON (2 steps, LAVENDER_NIGHT) — Beat 3 & Beat 4
 *    - Step 0: ESA FOTON-M3 (2007) satellite capsule exposing Tun samples for 10 DAYS
 *    - Step 1: Back on Earth + water drop -> CuteTardigrade wakes & lays eggs!
 * ========================================================================== */

export const TardiSpaceFotonVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const floatY = Math.sin(frame * 0.08) * 10;

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-foton-step0">
        {/* Stylized ESA FOTON-M3 Spherical Spacecraft */}
        <g transform={`translate(760, ${(500 + floatY).toFixed(1)})`}>
          {/* Solar wings */}
          <rect x={-320} y={-38} width={160} height={76} rx={8} fill="#1D4ED8" stroke="#93C5FD" strokeWidth={4} />
          <rect x={160} y={-38} width={160} height={76} rx={8} fill="#1D4ED8" stroke="#93C5FD" strokeWidth={4} />
          <line x1={-240} y1={-38} x2={-240} y2={38} stroke="#93C5FD" strokeWidth={2.5} />
          <line x1={240} y1={-38} x2={240} y2={38} stroke="#93C5FD" strokeWidth={2.5} />
          {/* Capsule sphere */}
          <circle cx={0} cy={0} r={148} fill="#CBD5E1" stroke={INK} strokeWidth={6} />
          <circle cx={0} cy={0} r={116} fill="#94A3B8" stroke="#475569" strokeWidth={3.5} />
          {/* Open BIOPAN exposure tray holding dry Tun */}
          <rect x={-64} y={-44} width={128} height={88} rx={16} fill="#0F172A" stroke="#FACC15" strokeWidth={5} />
          <CuteTardigrade x={0} y={24} scale={0.76} frame={frame} tunState="tun" accessory="none" />
          <rect x={-165} y={178} width={330} height={56} rx={28} fill="#0F172A" stroke="#38BDF8" strokeWidth={3.5} />
          <text x={0} y={214} textAnchor="middle" fill="#BAE6FD" fontSize={25} fontWeight={900} fontFamily={FONT}>
            FOTON-M3 (2007)
          </text>
        </g>

        {/* Right Info Badge: 10 DAYS IN VACUUM */}
        <g transform="translate(1410, 495)">
          <rect x={-230} y={-135} width={460} height={270} rx={36} fill="#1E293B" stroke="#FACC15" strokeWidth={5} />
          <text x={0} y={-42} textAnchor="middle" fill="#94A3B8" fontSize={25} fontWeight={900} fontFamily={FONT}>
            PHƠI NGOÀI KHÔNG GIAN
          </text>
          <text x={0} y={36} textAnchor="middle" fill="#FACC15" fontSize={68} fontWeight={900} fontFamily={FONT}>
            10 NGÀY
          </text>
          <text x={0} y={92} textAnchor="middle" fill="#BAE6FD" fontSize={24} fontWeight={800} fontFamily={FONT}>
            Chân không • Tia UV vũ trụ
          </text>
        </g>
      </g>
    );
  }

  // Step 1: Back on Earth + Water Drop -> Protagonist wakes & lays eggs!
  return (
    <g id="tardi-visual-foton-step1">
      <g transform="translate(960, 520)">
        {/* Clean glowing microscope petri dish */}
        <circle cx={0} cy={0} r={248} fill="#E0F2FE" stroke="#38BDF8" strokeWidth={7} />
        <circle cx={0} cy={0} r={224} fill="#F0F9FF" stroke="#7DD3FC" strokeWidth={3} />
        {/* Water drop badge top-left */}
        <g transform="translate(-195, -172)">
          <circle cx={0} cy={0} r={44} fill="#0284C7" stroke="#FFFFFF" strokeWidth={4} />
          <path d="M 0,-20 C 12,-4 13,12 0,20 C -13,12 -12,-4 0,-20 Z" fill="#BAE6FD" />
        </g>
        {/* Happy active protagonist */}
        <CuteTardigrade x={-52} y={76} scale={1.36} frame={frame} pose="wave" tunState="active" emotion="happy" accessory="scarf_yellow" />
        {/* Neat cluster of 5 glowing pearly tardigrade eggs */}
        <g transform="translate(122, 58)">
          {[
            { cx: 0, cy: 0 },
            { cx: 34, cy: -14 },
            { cx: 48, cy: 18 },
            { cx: 12, cy: 26 },
            { cx: -24, cy: 14 },
          ].map((e, i) => (
            <g key={i}>
              <circle cx={e.cx} cy={e.cy} r={16} fill="#FEF08A" stroke="#D97706" strokeWidth={3.5} />
              <circle cx={e.cx - 5} cy={e.cy - 5} r={4} fill="#FFFFFF" stroke="none" />
            </g>
          ))}
        </g>
        <rect x={-330} y={196} width={660} height={64} rx={32} fill="#064E3B" stroke="#10B981" strokeWidth={4} />
        <text x={0} y={237} textAnchor="middle" fill="#A7F3D0" fontSize={24} fontWeight={900} fontFamily={FONT}>
          GẶP NƯỚC: TỈNH DẬY & ĐẺ TRỨNG ✓
        </text>
      </g>
    </g>
  );
};

/* ============================================================================
 * 7. TARDI_30_YEARS_ICE (2 steps, SKY_BLUE) — Beat 28 & Beat 29
 *    - Step 0: Timeline 1983 -> 2014 (30,5 năm ở -20°C) in Antarctic freezer
 *    - Step 1: Revived Antarctic tardigrade (STRICTLY accessory="none"!) + 19 eggs (14 hatched)
 * ========================================================================== */

export const Tardi30YearsIceVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);
  const fillW = interpolate(frame, [0, 34], [0, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-30y-step0">
        <g transform="translate(960, 505)">
          <rect x={-570} y={-215} width={1140} height={430} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          {/* Header badge */}
          <rect x={-270} y={-172} width={540} height={58} rx={29} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3.5} />
          <text x={0} y={-134} textAnchor="middle" fill="#0369A1" fontSize={25} fontWeight={900} fontFamily={FONT}>
            TỦ ĐÔNG NAM CỰC • -20°C
          </text>
          {/* Timeline progress bar */}
          <rect x={-480} y={-26} width={960} height={40} rx={20} fill="#E2E8F0" stroke={INK} strokeWidth={4} />
          <rect x={-480} y={-26} width={fillW} height={40} rx={20} fill="#0284C7" />
          {/* 1983 & 2014 pins */}
          <circle cx={-480} cy={-6} r={26} fill="#38BDF8" stroke={INK} strokeWidth={4} />
          <circle cx={480} cy={-6} r={26} fill="#10B981" stroke={INK} strokeWidth={4} />
          <text x={-480} y={66} textAnchor="middle" fill={INK} fontSize={36} fontWeight={900} fontFamily={FONT}>
            1983
          </text>
          <text x={0} y={66} textAnchor="middle" fill="#0369A1" fontSize={34} fontWeight={900} fontFamily={FONT}>
            30,5 NĂM ĐÓNG BĂNG
          </text>
          <text x={480} y={66} textAnchor="middle" fill="#047857" fontSize={36} fontWeight={900} fontFamily={FONT}>
            2014
          </text>
          <text x={0} y={145} textAnchor="middle" fill="#475569" fontSize={25} fontWeight={700} fontFamily={FONT}>
            Nhóm nghiên cứu Nhật Bản rã đông mẫu rêu Nam Cực
          </text>
        </g>
      </g>
    );
  }

  // Step 1: Antarctic Tardigrade (MUST BE accessory="none"!) waking up & laying 19 eggs (14 hatched)
  return (
    <g id="tardi-visual-30y-step1">
      <g transform="translate(960, 505)">
        <rect x={-620} y={-225} width={1240} height={450} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        {/* Left: Revived Antarctic Tardigrade — STRICTLY accessory="none" (not our yellow-scarf narrator!) */}
        <g transform="translate(-310, 56)">
          <circle cx={145} cy={-50} r={30} fill="#22C55E" stroke={INK} strokeWidth={3.5} />
          <CuteTardigrade x={-10} y={0} scale={1.34} frame={frame} pose="sip" tunState="active" emotion="happy" accessory="none" />
          <text x={20} y={78} textAnchor="middle" fill="#0369A1" fontSize={25} fontWeight={900} fontFamily={FONT}>
            Hồi phục sau ~13 ngày
          </text>
        </g>

        {/* Right: 19 Eggs Grid inside generously widened box so label has >55px horizontal padding */}
        <g transform="translate(278, -22)">
          <rect x={-280} y={-152} width={560} height={310} rx={30} fill="#F0FDF4" stroke="#10B981" strokeWidth={4} />
          {Array.from({ length: 19 }).map((_, idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const ex = -156 + col * 78;
            const ey = -98 + row * 54;
            const hatched = idx < 14;
            return (
              <circle
                key={idx}
                cx={ex}
                cy={ey}
                r={17}
                fill={hatched ? "#34D399" : "#FDE68A"}
                stroke={hatched ? "#047857" : "#D97706"}
                strokeWidth={3.2}
              />
            );
          })}
          <text x={0} y={134} textAnchor="middle" fill="#047857" fontSize={23} fontWeight={900} fontFamily={FONT}>
            ĐẺ 19 TRỨNG • 14 TRỨNG NỞ ✓
          </text>
        </g>
      </g>
    </g>
  );
};

/* ============================================================================
 * 8. TARDI_FRAGILE_TRUTH (3 steps) — Beat 32 (SOFT_SLATE), Beat 33 (SOFT_SLATE), Beat 41 (LAVENDER_NIGHT)
 *    - Step 0: Tun Mode (Super Armor) vs Active Living Mode (Very Fragile)
 *    - Step 1: Sudden Heat Spike while active in water -> Overheat Fatal Warning (NO snail!)
 *    - Step 2: Short Continuous Lifespan bar ("Vài tháng – 1 đến 2 năm") with generous title clearance
 * ========================================================================== */

export const TardiFragileTruthVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-fragile-step0">
        {/* Left Card: Tun Super Armor */}
        <g transform="translate(540, 505)">
          <rect x={-340} y={-225} width={680} height={450} rx={38} fill="#ECFDF5" stroke="#10B981" strokeWidth={5} />
          <text x={0} y={-152} textAnchor="middle" fill="#047857" fontSize={31} fontWeight={900} fontFamily={FONT}>
            TRẠNG THÁI NGỦ KHÔ (TUN)
          </text>
          <CuteTardigrade x={0} y={44} scale={1.46} frame={frame} tunState="tun" accessory="none" />
          <rect x={-305} y={128} width={610} height={62} rx={31} fill="#10B981" />
          <text x={0} y={168} textAnchor="middle" fill="#FFFFFF" fontSize={23} fontWeight={900} fontFamily={FONT}>
            SIÊU GIÁP CHỐNG CỰC HẠN ✓
          </text>
        </g>

        {/* Right Card: Active Living Mode — Very Fragile (widened pill so full white text fits inside red pill!) */}
        <g transform="translate(1380, 505)">
          <rect x={-340} y={-225} width={680} height={450} rx={38} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-152} textAnchor="middle" fill="#B91C1C" fontSize={31} fontWeight={900} fontFamily={FONT}>
            TRẠNG THÁI ĐANG SỐNG
          </text>
          <CuteTardigrade x={0} y={54} scale={1.32} frame={frame} pose="walk" tunState="active" emotion="surprised" accessory="scarf_yellow" />
          <rect x={-305} y={128} width={610} height={62} rx={31} fill="#EF4444" />
          <text x={0} y={168} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={900} fontFamily={FONT}>
            RẤT MONG MANH & DỄ TỔN THƯƠNG ✕
          </text>
        </g>
      </g>
    );
  }

  if (activeStep === 1) {
    const mercuryH = interpolate(frame, [0, 32], [55, 228], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const heatShift = Math.sin(frame * 0.2) * 5;
    return (
      <g id="tardi-visual-fragile-step1">
        <g transform="translate(960, 505)">
          <rect x={-600} y={-230} width={1200} height={460} rx={40} fill="#FFFFFF" stroke="#EF4444" strokeWidth={5} />
          {/* Left: Red Spiking Thermometer */}
          <g transform="translate(-410, 14)">
            <rect x={-24} y={-165} width={48} height={240} rx={24} fill="#E2E8F0" stroke={INK} strokeWidth={4.5} />
            <rect x={-14} y={75 - mercuryH} width={28} height={mercuryH} rx={12} fill="#EF4444" />
            <circle cx={0} cy={92} r={42} fill="#EF4444" stroke={INK} strokeWidth={4.5} />
            <text x={0} y={-186} textAnchor="middle" fill="#DC2626" fontSize={26} fontWeight={900} fontFamily={FONT}>
              TĂNG ĐỘT NGỘT!
            </text>
          </g>

          {/* Center: Active Hero Caught in Heating Water Drop */}
          <g transform="translate(-45, 48)">
            <ellipse cx={0} cy={-38} rx={176} ry={114} fill="#BAE6FD" fillOpacity={0.55} stroke="#0284C7" strokeWidth={4} />
            <CuteTardigrade x={0} y={16} scale={1.22} frame={frame} pose="walk" tunState="active" emotion="surprised" accessory="scarf_yellow" />
            <text x={0} y={118} textAnchor="middle" fill="#B91C1C" fontSize={24} fontWeight={900} fontFamily={FONT}>
              Không kịp hóa khô Tun!
            </text>
          </g>

          {/* Right: Pure Thermal Shock / Overheat Fatal Warning Box (NO snail!) */}
          <g id="tardi-b33-overheat-warning" transform="translate(362, 6)">
            <rect x={-194} y={-158} width={388} height={312} rx={30} fill="#FEF2F2" stroke="#EF4444" strokeWidth={4.5} />
            {/* Rising crimson heat shockwaves */}
            {[-64, 0, 64].map((hx, idx) => (
              <path
                key={idx}
                d={`M ${hx},${(-96 + heatShift).toFixed(1)} Q ${hx - 14},${(-116 + heatShift).toFixed(1)} ${hx},${(-136 + heatShift).toFixed(1)}`}
                fill="none"
                stroke="#F97316"
                strokeWidth={6}
                strokeLinecap="round"
              />
            ))}
            {/* Bold Red Fatal Alert Circle with crisp white X */}
            <circle cx={0} cy={-10} r={58} fill="#EF4444" stroke="#FFFFFF" strokeWidth={5} />
            <path d="M -24,-34 L 24,14 M 24,-34 L -24,14" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
            {/* Crisp bottom warning pill inside box */}
            <rect x={-172} y={76} width={344} height={54} rx={27} fill="#DC2626" />
            <text x={0} y={111} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={900} fontFamily={FONT}>
              Quá nhiệt • Chết ngay ✕
            </text>
          </g>
        </g>
      </g>
    );
  }

  // Step 2 (LAVENDER_NIGHT — EMOTIONAL): Short Continuous Active Lifespan Bar
  // Card expanded vertically so title at y=-158 sits >= 120px clear above CuteTardigrade!
  const lifeW = interpolate(frame, [0, 36], [0, 265], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <g id="tardi-visual-fragile-step2">
      <g transform="translate(960, 505)">
        <rect x={-590} y={-230} width={1180} height={460} rx={40} fill="#0F172A" fillOpacity={0.84} stroke="#475569" strokeWidth={4} />
        <text id="tardi-b41-title" x={0} y={-158} textAnchor="middle" fill="#CBD5E1" fontSize={29} fontWeight={800} fontFamily={FONT}>
          TUỔI THỌ SỐNG LIÊN TỤC (KHÔNG NGỦ KHÔ)
        </text>

        {/* Full Scale Track placed cleanly lower at y=42 so CuteTardigrade at y=36 leaves >= 115px gap below title! */}
        <rect x={-450} y={42} width={900} height={46} rx={23} fill="#1E293B" stroke="#475569" strokeWidth={3.5} />
        <rect x={-450} y={42} width={lifeW} height={46} rx={23} fill="#38BDF8" />

        <CuteTardigrade
          x={-450 + Math.max(82, lifeW)}
          y={36}
          scale={0.86}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="curious"
          hideEmotionBadge={true}
          accessory="scarf_yellow"
        />

        <text x={-450} y={146} textAnchor="start" fill="#7DD3FC" fontSize={34} fontWeight={900} fontFamily={FONT}>
          Vài tháng – 1 đến 2 năm
        </text>
        <text x={450} y={146} textAnchor="end" fill="#64748B" fontSize={25} fontWeight={700} fontFamily={FONT}>
          (Không phải bất tử)
        </text>
      </g>
    </g>
  );
};
