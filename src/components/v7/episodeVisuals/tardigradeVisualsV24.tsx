import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteTardigrade, CuteGardenSnail } from "../../TardigradeSpriteKit";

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
 *    - Step 0: 1 grain of sand (~1 mm) vs CuteTardigrade (~0,5 mm) under magnifier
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
        {/* Giant Crisp Magnifier Circle in Safe Zone y=230..790 */}
        <g transform={`translate(960, 510) scale(${pop.toFixed(3)})`}>
          <circle cx={0} cy={0} r={268} fill="#FFFFFF" fillOpacity={0.86} stroke={INK} strokeWidth={8} />
          <circle cx={0} cy={0} r={246} fill="none" stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 10" />
          {/* Magnifier handle extending cleanly bottom-right inside y<=810 */}
          <path d="M 192,188 L 284,274" stroke="#334155" strokeWidth={34} strokeLinecap="round" />
          <path d="M 192,188 L 284,274" stroke="#64748B" strokeWidth={18} strokeLinecap="round" />

          {/* Left: 1 Grain of Sand (~1 mm) */}
          <g transform="translate(-108, 12)">
            <path
              d="M -68,18 C -76,-34 -34,-74 16,-68 C 66,-62 84,-16 74,28 C 62,68 -2,74 -44,58 C -62,50 -64,34 -68,18 Z"
              fill="#F59E0B"
              stroke={INK}
              strokeWidth={4.5}
            />
            <ellipse cx={-18} cy={-26} rx={22} ry={12} fill="#FDE68A" opacity={0.65} stroke="none" />
            <line x1={-68} y1={92} x2={72} y2={92} stroke={INK} strokeWidth={3.5} />
            <line x1={-68} y1={82} x2={-68} y2={102} stroke={INK} strokeWidth={3.5} />
            <line x1={72} y1={82} x2={72} y2={102} stroke={INK} strokeWidth={3.5} />
            <text x={2} y={132} textAnchor="middle" fill="#92400E" fontSize={26} fontWeight={900} fontFamily={FONT}>
              Hạt cát (~1 mm)
            </text>
          </g>

          {/* Right: Tiny CuteTardigrade (~0,5 mm) */}
          <g transform="translate(110, 48)">
            <CuteTardigrade x={0} y={0} scale={0.78} frame={frame} pose="wave" tunState="active" emotion="happy" accessory="scarf_yellow" />
            <line x1={-44} y1={56} x2={44} y2={56} stroke="#0284C7" strokeWidth={3.5} />
            <line x1={-44} y1={46} x2={-44} y2={66} stroke="#0284C7" strokeWidth={3.5} />
            <line x1={44} y1={46} x2={44} y2={66} stroke="#0284C7" strokeWidth={3.5} />
            <text x={0} y={96} textAnchor="middle" fill="#0369A1" fontSize={26} fontWeight={900} fontFamily={FONT}>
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
 *    - Step 0: Retracting 8 legs inward ("shrinking")
 *    - Step 1: Expelling 97% water outward -> Dry Barrel "Tun"
 *    - Step 2: Metabolism bar plunging 100% -> < 0,01%
 * ========================================================================== */

export const TardiTunTransformVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-tun-step0">
        <g transform="translate(960, 560)">
          {/* Inward retraction arrows around shrinking CuteTardigrade */}
          {[
            { x1: -230, y1: -40, x2: -155, y2: -40 },
            { x1: 230, y1: -40, x2: 155, y2: -40 },
            { x1: -110, y1: 110, x2: -80, y2: 40 },
            { x1: 110, y1: 110, x2: 80, y2: 40 },
          ].map((a, i) => (
            <line key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke="#D97706" strokeWidth={8} strokeLinecap="round" />
          ))}
          <CuteTardigrade x={0} y={40} scale={1.55} frame={frame} tunState="shrinking" emotion="curious" accessory="scarf_yellow" />
          <rect x={-265} y={132} width={530} height={60} rx={30} fill="#FFFFFF" stroke="#D97706" strokeWidth={4} />
          <text x={0} y={171} textAnchor="middle" fill="#92400E" fontSize={27} fontWeight={900} fontFamily={FONT}>
            BƯỚC 1: THU GỌN ĐẦU & 8 CHÂN VÀO TRONG
          </text>
        </g>
      </g>
    );
  }

  if (activeStep === 1) {
    const outDrift = (frame * 2.2) % 60;
    return (
      <g id="tardi-visual-tun-step1">
        {/* Outward water-expulsion droplets radiating cleanly from golden Tun */}
        <g transform="translate(960, 520)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const dist = 148 + outDrift;
            const dx = Math.cos(rad) * dist;
            const dy = Math.sin(rad) * dist;
            return (
              <g key={idx} transform={`translate(${dx.toFixed(1)}, ${dy.toFixed(1)})`}>
                <path d="M 0,-14 C 9,-3 10,9 0,14 C -10,9 -9,-3 0,-14 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth={2.5} />
              </g>
            );
          })}
          <circle cx={0} cy={-16} r={134} fill="#FEF3C7" stroke="#D97706" strokeWidth={5} strokeDasharray="14 8" />
          <CuteTardigrade x={0} y={44} scale={1.58} frame={frame} tunState="tun" accessory="none" />
          <rect x={-285} y={176} width={570} height={62} rx={31} fill="#FEF2F2" stroke="#EF4444" strokeWidth={4} />
          <text x={0} y={216} textAnchor="middle" fill="#B91C1C" fontSize={27} fontWeight={900} fontFamily={FONT}>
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
        <rect x={-260} y={96} width={520} height={74} rx={37} fill={isStopped ? "#0F172A" : "#ECFDF5"} stroke={isStopped ? "#38BDF8" : "#10B981"} strokeWidth={4} />
        <text x={0} y={144} textAnchor="middle" fill={isStopped ? "#38BDF8" : "#047857"} fontSize={34} fontWeight={900} fontFamily={FONT}>
          {isStopped ? "< 0,01% • DỪNG HẲN!" : "ĐANG HẠ TỐC..."}
        </text>
      </g>
    </g>
  );
};

/* ============================================================================
 * 3. TARDI_GLASS_CELL (2 steps, MINT_FRESH) — Beat 17 & Beat 18
 *    - Step 0: Normal cell shriveling & collapsing into shards (Red X)
 *    - Step 1: CAHS Biological Glass Matrix locking nucleus & organelles safely (Green Check)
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
          <rect x={-320} y={208} width={640} height={62} rx={31} fill="#FEF2F2" stroke="#DC2626" strokeWidth={4} />
          <text x={0} y={248} textAnchor="middle" fill="#B91C1C" fontSize={27} fontWeight={900} fontFamily={FONT}>
            TẾ BÀO THƯỜNG: SỤP VỠ KHI MẤT NƯỚC ✕
          </text>
        </g>
      </g>
    );
  }

  // Step 1: CAHS Biological Glass Matrix locking everything intact!
  const latticeOp = interpolate(frame, [0, 26], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g id="tardi-visual-glass-cell-step1">
      <g transform="translate(960, 495)">
        {/* Outer translucent crystal bioglass shell */}
        <circle cx={0} cy={0} r={212} fill="#CCFBF1" stroke="#0D9488" strokeWidth={6} />
        {/* Crisp CAHS geometric glass mesh */}
        <g stroke="#14B8A6" strokeWidth={4} opacity={latticeOp}>
          <polygon points="0,-196 170,-98 170,98 0,196 -170,98 -170,-98" fill="#99F6E4" fillOpacity={0.38} />
          <line x1={0} y1={-196} x2={0} y2={196} />
          <line x1={-170} y1={-98} x2={170} y2={98} />
          <line x1={170} y1={-98} x2={-170} y2={98} />
        </g>
        {/* Intact protected nucleus + organelles locked safely */}
        <circle cx={0} cy={0} r={66} fill="#0F766E" stroke={INK} strokeWidth={4.5} />
        <text x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={900} fontFamily={FONT}>
          NHÂN
        </text>
        <ellipse cx={-105} cy={-55} rx={26} ry={16} fill="#0284C7" stroke={INK} strokeWidth={3} />
        <ellipse cx={108} cy={52} rx={28} ry={16} fill="#0284C7" stroke={INK} strokeWidth={3} />
        <circle cx={96} cy={-74} r={18} fill="#10B981" stroke={INK} strokeWidth={3} />

        {/* CAHS Pill & Green Checkmark */}
        <g transform="translate(-260, -140)">
          <rect x={-110} y={-34} width={220} height={68} rx={34} fill="#0F766E" stroke="#FFFFFF" strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#FEF08A" fontSize={28} fontWeight={900} fontFamily={FONT}>
            CAHS GLASS
          </text>
        </g>
        <g transform="translate(198, -148)">
          <circle cx={0} cy={0} r={44} fill="#10B981" stroke="#FFFFFF" strokeWidth={4.5} />
          <path d="M -18,0 L -4,16 L 20,-16" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <rect x={-345} y={222} width={690} height={62} rx={31} fill="#ECFDF5" stroke="#059669" strokeWidth={4} />
        <text x={0} y={262} textAnchor="middle" fill="#047857" fontSize={27} fontWeight={900} fontFamily={FONT}>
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
 *    - Step 1: Glowing cyan Dsup molecular shield wrapping ADN, deflecting rays!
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
          <rect x={-260} y={175} width={520} height={60} rx={30} fill="#450A0A" stroke="#EF4444" strokeWidth={4} />
          <text x={0} y={214} textAnchor="middle" fill="#FECACA" fontSize={27} fontWeight={900} fontFamily={FONT}>
            TIA BỨC XẠ CẮT ĐỨT CHUỖI ADN ✕
          </text>
        </g>
      </g>
    );
  }

  // Step 1: Glowing Cyan Dsup Shield wrapping ADN & bouncing radiation rays off!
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

        {/* Deflected radiation rays bouncing harmlessly off top shield! */}
        <polyline points="-190,-245 -110,-122 -24,-228" fill="none" stroke="#FACC15" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="110,-245 190,-122 276,-228" fill="none" stroke="#FACC15" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />

        {/* Dsup Badge */}
        <g transform="translate(0, -155)">
          <rect x={-165} y={-32} width={330} height={64} rx={32} fill="#10B981" stroke="#FFFFFF" strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={900} fontFamily={FONT}>
            LÁ CHẮN PROTEIN Dsup
          </text>
        </g>

        <rect x={-305} y={175} width={610} height={60} rx={30} fill="#064E3B" stroke="#34D399" strokeWidth={4} />
        <text x={0} y={214} textAnchor="middle" fill="#A7F3D0" fontSize={27} fontWeight={900} fontFamily={FONT}>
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
          <rect x={-145} y={178} width={290} height={54} rx={27} fill="#0F172A" stroke="#38BDF8" strokeWidth={3.5} />
          <text x={0} y={213} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
            FOTON-M3 (2007)
          </text>
        </g>

        {/* Right Info Badge: 10 DAYS IN VACUUM */}
        <g transform="translate(1410, 495)">
          <rect x={-215} y={-135} width={430} height={270} rx={36} fill="#1E293B" stroke="#FACC15" strokeWidth={5} />
          <text x={0} y={-42} textAnchor="middle" fill="#94A3B8" fontSize={26} fontWeight={900} fontFamily={FONT}>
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
        <rect x={-265} y={196} width={530} height={60} rx={30} fill="#064E3B" stroke="#10B981" strokeWidth={4} />
        <text x={0} y={235} textAnchor="middle" fill="#A7F3D0" fontSize={27} fontWeight={900} fontFamily={FONT}>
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
          <rect x={-245} y={-172} width={490} height={58} rx={29} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3.5} />
          <text x={0} y={-134} textAnchor="middle" fill="#0369A1" fontSize={26} fontWeight={900} fontFamily={FONT}>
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
        <rect x={-580} y={-225} width={1160} height={450} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        {/* Left: Revived Antarctic Tardigrade — STRICTLY accessory="none" (not our yellow-scarf narrator!) */}
        <g transform="translate(-260, 56)">
          <circle cx={145} cy={-50} r={30} fill="#22C55E" stroke={INK} strokeWidth={3.5} />
          <CuteTardigrade x={-10} y={0} scale={1.34} frame={frame} pose="sip" tunState="active" emotion="happy" accessory="none" />
          <text x={20} y={78} textAnchor="middle" fill="#0369A1" fontSize={25} fontWeight={900} fontFamily={FONT}>
            Hồi phục sau ~13 ngày
          </text>
        </g>

        {/* Right: 19 Eggs Grid (14 hatched highlighted green!) */}
        <g transform="translate(260, -24)">
          <rect x={-230} y={-148} width={460} height={295} rx={30} fill="#F0FDF4" stroke="#10B981" strokeWidth={4} />
          {Array.from({ length: 19 }).map((_, idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const ex = -148 + col * 74;
            const ey = -96 + row * 56;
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
          <text x={0} y={134} textAnchor="middle" fill="#047857" fontSize={26} fontWeight={900} fontFamily={FONT}>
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
 *    - Step 1: Sudden Heat Spike while active in water + tiny predator danger
 *    - Step 2: Short Continuous Lifespan bar ("Vài tháng – 1 đến 2 năm")
 * ========================================================================== */

export const TardiFragileTruthVisual: React.FC<TardiVisualProps> = (props) => {
  const { frame } = props;
  const activeStep = resolveStep(props);

  if (activeStep === 0) {
    return (
      <g id="tardi-visual-fragile-step0">
        {/* Left Card: Tun Super Armor */}
        <g transform="translate(560, 505)">
          <rect x={-310} y={-225} width={620} height={450} rx={38} fill="#ECFDF5" stroke="#10B981" strokeWidth={5} />
          <text x={0} y={-152} textAnchor="middle" fill="#047857" fontSize={32} fontWeight={900} fontFamily={FONT}>
            TRẠNG THÁI NGỦ KHÔ (TUN)
          </text>
          <CuteTardigrade x={0} y={44} scale={1.48} frame={frame} tunState="tun" accessory="none" />
          <rect x={-225} y={128} width={450} height={58} rx={29} fill="#10B981" />
          <text x={0} y={166} textAnchor="middle" fill="#FFFFFF" fontSize={27} fontWeight={900} fontFamily={FONT}>
            SIÊU GIÁP CHỐNG CỰC HẠN ✓
          </text>
        </g>

        {/* Right Card: Active Living Mode — Very Fragile */}
        <g transform="translate(1360, 505)">
          <rect x={-310} y={-225} width={620} height={450} rx={38} fill="#FEF2F2" stroke="#EF4444" strokeWidth={5} />
          <text x={0} y={-152} textAnchor="middle" fill="#B91C1C" fontSize={32} fontWeight={900} fontFamily={FONT}>
            TRẠNG THÁI ĐANG SỐNG
          </text>
          <CuteTardigrade x={0} y={54} scale={1.34} frame={frame} pose="walk" tunState="active" emotion="surprised" accessory="scarf_yellow" />
          <rect x={-225} y={128} width={450} height={58} rx={29} fill="#EF4444" />
          <text x={0} y={166} textAnchor="middle" fill="#FFFFFF" fontSize={27} fontWeight={900} fontFamily={FONT}>
            RẤT MONG MANH & DỄ TỔN THƯƠNG ✕
          </text>
        </g>
      </g>
    );
  }

  if (activeStep === 1) {
    const mercuryH = interpolate(frame, [0, 32], [55, 228], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g id="tardi-visual-fragile-step1">
        <g transform="translate(960, 505)">
          <rect x={-560} y={-225} width={1120} height={450} rx={40} fill="#FFFFFF" stroke="#EF4444" strokeWidth={5} />
          {/* Red Spiking Thermometer on Left */}
          <g transform="translate(-380, 12)">
            <rect x={-24} y={-165} width={48} height={240} rx={24} fill="#E2E8F0" stroke={INK} strokeWidth={4.5} />
            <rect x={-14} y={75 - mercuryH} width={28} height={mercuryH} rx={12} fill="#EF4444" />
            <circle cx={0} cy={92} r={42} fill="#EF4444" stroke={INK} strokeWidth={4.5} />
            <text x={0} y={-186} textAnchor="middle" fill="#DC2626" fontSize={28} fontWeight={900} fontFamily={FONT}>
              TĂNG ĐỘT NGỘT!
            </text>
          </g>

          {/* Center Active Hero in Water Drop */}
          <g transform="translate(-20, 48)">
            <ellipse cx={0} cy={-38} rx={176} ry={114} fill="#BAE6FD" fillOpacity={0.55} stroke="#0284C7" strokeWidth={4} />
            <CuteTardigrade x={0} y={16} scale={1.24} frame={frame} pose="walk" tunState="active" emotion="surprised" accessory="scarf_yellow" />
            <text x={0} y={118} textAnchor="middle" fill="#B91C1C" fontSize={25} fontWeight={900} fontFamily={FONT}>
              Không kịp hóa khô Tun!
            </text>
          </g>

          {/* Right: Tiny Predator Reminder */}
          <g transform="translate(365, 52)">
            <CuteGardenSnail x={0} y={16} scale={0.96} flipX={true} frame={frame} />
            <text x={0} y={114} textAnchor="middle" fill="#92400E" fontSize={24} fontWeight={900} fontFamily={FONT}>
              Kẻ săn mồi ngoài rêu
            </text>
          </g>
        </g>
      </g>
    );
  }

  // Step 2 (LAVENDER_NIGHT — EMOTIONAL): Short Continuous Active Lifespan Bar ("Vài tháng – 1 đến 2 năm")
  const lifeW = interpolate(frame, [0, 36], [0, 265], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <g id="tardi-visual-fragile-step2">
      <g transform="translate(960, 505)">
        <rect x={-550} y={-195} width={1100} height={390} rx={40} fill="#0F172A" fillOpacity={0.82} stroke="#475569" strokeWidth={4} />
        <text x={0} y={-112} textAnchor="middle" fill="#CBD5E1" fontSize={30} fontWeight={800} fontFamily={FONT}>
          TUỔI THỌ SỐNG LIÊN TỤC (KHÔNG NGỦ KHÔ)
        </text>

        {/* Full Scale Track (0..30 years myth vs tiny 0.5..2 years reality) */}
        <rect x={-440} y={-24} width={880} height={46} rx={23} fill="#1E293B" stroke="#475569" strokeWidth={3.5} />
        <rect x={-440} y={-24} width={lifeW} height={46} rx={23} fill="#38BDF8" />

        <text x={-440} y={64} textAnchor="start" fill="#7DD3FC" fontSize={34} fontWeight={900} fontFamily={FONT}>
          Vài tháng – 1 đến 2 năm
        </text>
        <text x={440} y={64} textAnchor="end" fill="#64748B" fontSize={25} fontWeight={700} fontFamily={FONT}>
          (Không phải bất tử)
        </text>

        <CuteTardigrade
          x={-440 + Math.max(70, lifeW)}
          y={-48}
          scale={0.88}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="curious"
          hideEmotionBadge={true}
          accessory="scarf_yellow"
        />
      </g>
    </g>
  );
};
