import React from "react";
import { Easing, interpolate } from "remotion";
import {
  CuteTardigrade,
  CuteGardenSnail,
  MantisShrimpSilhouetteHero,
} from "../TardigradeSpriteKit";
import { GroundShadow } from "../SceneBackdropKit";
import type { MossDetailId } from "../../lib/v7/episodeJsonSchema";

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export function isTardigradeV24ExplainerMode(detail?: MossDetailId): boolean {
  return typeof detail === "string" && detail.startsWith("V24_TARDI_EXPLAIN_");
}

const HIDE_HORIZON_EXPLAINER_MODES = new Set<string>([
  "V24_TARDI_EXPLAIN_B12_DEHYDRATE_DEATH",
  "V24_TARDI_EXPLAIN_B19_WATER_REVIVES",
  "V24_TARDI_EXPLAIN_B20_NO_WATER_ARMOR",
  "V24_TARDI_EXPLAIN_B38_SPACE_ACCIDENT",
  "V24_TARDI_EXPLAIN_B39_DRY_SAVES_ALL",
  "V24_TARDI_EXPLAIN_B42_PAUSE_TIME",
  "V24_TARDI_EXPLAIN_B43_LONG_SLEEP",
  "V24_TARDI_EXPLAIN_B45_SLEEP_FOREVER",
  "V24_TARDI_EXPLAIN_B46_LUCKY_WAKE",
  "V24_TARDI_EXPLAIN_B51_500M_YEARS",
  "V24_TARDI_EXPLAIN_B52_5_EXTINCTIONS",
  "V24_TARDI_EXPLAIN_B58_MANTIS_SILHOUETTE",
  "V24_TARDI_EXPLAIN_B59_BULLET_PUNCH",
  "V24_TARDI_EXPLAIN_B60_BOILING_BUBBLE",
  "V24_TARDI_EXPLAIN_B61_EP13_BADGE",
]);

/**
 * Bắt buộc ẩn vạch chân trời y=790 trên CleanExplainerStage cho toàn bộ các beat
 * sơ đồ, infographic, không gian trầm lắng & teaser Tôm tích (Beat 12, 19, 20, 38, 39, 42, 43, 45, 46, 51, 52, 58–61).
 */
export function shouldHideHorizonForTardiExplainer(detail?: MossDetailId): boolean {
  return typeof detail === "string" && HIDE_HORIZON_EXPLAINER_MODES.has(detail);
}

/* ============================================================================
 * TardigradeV24ExplainerKit — 27 Non-SVG CLEAN_EXPLAINER Beats (Episode 12 V24.0)
 *   - 0 blur, 0 drop-shadow, 0 foreignObject, 100% crisp 2D flat vector!
 *   - Safe zone: y=220..820 (never touches KineticHeadline at y=138 or bottom subtitles)
 *   - On floor-bearing beats (hideHorizon=false), every pill stays at y <= 665 (>= 65px above y=790)
 *   - Exclusive micro-prop: ONLY protagonist wears accessory="scarf_yellow"
 * ========================================================================== */

export const TardigradeV24ExplainerKit: React.FC<{
  mode: MossDetailId;
  frame: number;
  localFrame: number;
  durationFrames: number;
}> = ({ mode, frame, localFrame, durationFrames }) => {
  const safeDur = Math.max(1, durationFrames);
  const p = Math.max(0, Math.min(1, localFrame / safeDur));
  const popIn = interpolate(localFrame, [0, 16], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  /* BEAT 5 (SKY_BLUE): Friendly wave intro — "TÔI LÀ GẤU NƯỚC" */
  if (mode === "V24_TARDI_EXPLAIN_B05_HELLO") {
    return (
      <g id="v24-tardi-explain-b05">
        <GroundShadow cx={960} cy={792} rx={155} ry={22} />
        <g transform={`translate(960, 772) scale(${popIn.toFixed(3)}) translate(-960, -772)`}>
          <CuteTardigrade
            x={960}
            y={772}
            scale={1.52}
            frame={frame}
            pose="wave"
            tunState="active"
            emotion="happy"
            accessory="scarf_yellow"
          />
        </g>
        {/* Crisp light badge well above y=665 */}
        <g transform="translate(960, 310)">
          <rect x={-260} y={-34} width={520} height={68} rx={34} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#0369A1" fontSize={26} fontWeight={900} fontFamily={FONT}>
            TARDIGRADE • GẤU NƯỚC
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 8 (WARM_CREAM): Curious hero looking at big glowing "?" */
  if (mode === "V24_TARDI_EXPLAIN_B08_MYSTERY") {
    const qBob = Math.sin(frame * 0.1) * 10;
    return (
      <g id="v24-tardi-explain-b08">
        <GroundShadow cx={740} cy={792} rx={138} ry={20} />
        <CuteTardigrade
          x={740}
          y={774}
          scale={1.38}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="curious"
          accessory="scarf_yellow"
        />
        <g transform={`translate(1225, ${(475 + qBob).toFixed(1)}) scale(${popIn.toFixed(3)})`}>
          <circle cx={0} cy={0} r={126} fill="#FEF08A" opacity={0.45} stroke="none" />
          <circle cx={0} cy={0} r={96} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text x={0} y={42} textAnchor="middle" fill="#D97706" fontSize={128} fontWeight={900} fontFamily={FONT}>
            ?
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 12 (SOFT_SLATE, hideHorizon=true): Normal cell dehydrating & rupturing (red X) */
  if (mode === "V24_TARDI_EXPLAIN_B12_DEHYDRATE_DEATH") {
    const dryT = interpolate(localFrame, [0, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <g id="v24-tardi-explain-b12">
        {/* Left: Plump hydrated normal cell */}
        <g transform="translate(530, 495)">
          <circle cx={0} cy={0} r={148} fill="#BAE6FD" stroke={INK} strokeWidth={5} />
          <circle cx={-12} cy={-10} r={54} fill="#0284C7" stroke={INK} strokeWidth={4} />
          <circle cx={68} cy={52} r={24} fill="#38BDF8" stroke={INK} strokeWidth={3} />
          <rect x={-180} y={178} width={360} height={60} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
          <text x={0} y={216} textAnchor="middle" fill={INK} fontSize={24} fontWeight={800} fontFamily={FONT}>
            Tế bào đủ nước
          </text>
        </g>

        {/* Evaporating blue drops + arrow */}
        <g transform="translate(940, 475)">
          {[-42, 0, 42].map((dx, i) => {
            const dy = -145 - ((frame * 2.5 + i * 24) % 70);
            return (
              <path
                key={i}
                d="M 0,-16 C 10,-3 11,10 0,16 C -11,10 -10,-3 0,-16 Z"
                transform={`translate(${dx}, ${dy.toFixed(1)})`}
                fill="#38BDF8"
                stroke="#0369A1"
                strokeWidth={2.5}
              />
            );
          })}
          <path d="M -95,0 L 75,0" stroke="#EF4444" strokeWidth={10} strokeLinecap="round" />
          <polygon points="105,0 62,-24 62,24" fill="#EF4444" />
          <rect x={-125} y={32} width={250} height={52} rx={26} fill="#FEE2E2" stroke="#EF4444" strokeWidth={3.5} />
          <text x={0} y={66} textAnchor="middle" fill="#B91C1C" fontSize={23} fontWeight={900} fontFamily={FONT}>
            MẤT NƯỚC
          </text>
        </g>

        {/* Right: Cracked shriveled dead cell + bold Red X (widened bottom red pill!) */}
        <g transform={`translate(1380, 495) scale(${(1 - dryT * 0.08).toFixed(3)})`}>
          <path
            d="M -112,-62 L -56,-116 L 18,-88 L 96,-102 L 128,-24 L 84,54 L 116,104 L 22,86 L -48,118 L -118,62 L -84,-4 Z"
            fill="#FECACA"
            stroke="#DC2626"
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          {/* Rupture crack lines */}
          <path d="M -60,-35 L -8,8 L 42,-28 M -24,42 L 24,18 L 62,56" fill="none" stroke="#991B1B" strokeWidth={4.5} strokeLinecap="round" />
          {/* Bold Red X badge */}
          <g transform="translate(96, -98)">
            <circle cx={0} cy={0} r={38} fill="#EF4444" stroke="#FFFFFF" strokeWidth={4} />
            <path d="M -15,-15 L 15,15 M 15,-15 L -15,15" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
          </g>
          <rect x={-260} y={178} width={520} height={60} rx={30} fill="#FEF2F2" stroke="#DC2626" strokeWidth={3.5} />
          <text x={0} y={216} textAnchor="middle" fill="#B91C1C" fontSize={23} fontWeight={900} fontFamily={FONT}>
            Màng rách nát • Hỏng vĩnh viễn
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 19 (MINT_FRESH, hideHorizon=true): Water drop melts CAHS glass & revives cell */
  if (mode === "V24_TARDI_EXPLAIN_B19_WATER_REVIVES") {
    const dropY = interpolate(localFrame, [0, 34], [250, 410], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    });
    const melted = localFrame >= 32;
    return (
      <g id="v24-tardi-explain-b19">
        {/* Left: Glass-locked dry cell (widened pill >= 40px padding each side!) */}
        <g transform="translate(505, 505)">
          <polygon points="0,-138 122,-69 122,69 0,138 -122,69 -122,-69" fill="#CCFBF1" stroke="#0D9488" strokeWidth={5.5} />
          <path d="M -122,-69 L 122,69 M 122,-69 L -122,69 M 0,-138 L 0,138" stroke="#14B8A6" strokeWidth={3} opacity={0.55} />
          <circle cx={0} cy={0} r={48} fill="#0F766E" stroke={INK} strokeWidth={4} />
          <rect x={-245} y={172} width={490} height={60} rx={30} fill="#FFFFFF" stroke="#0D9488" strokeWidth={3.5} />
          <text x={0} y={210} textAnchor="middle" fill="#0F766E" fontSize={22} fontWeight={900} fontFamily={FONT}>
            Lớp thủy tinh CAHS khóa cứng
          </text>
        </g>

        {/* Center: Falling Blue Water Drop + Arrow */}
        <g transform="translate(945, 0)">
          <path
            d="M 0,-28 C 18,-6 20,16 0,28 C -20,16 -18,-6 0,-28 Z"
            transform={`translate(0, ${dropY.toFixed(1)})`}
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth={4}
          />
          <path d="M -86,505 L 72,505" stroke="#0284C7" strokeWidth={10} strokeLinecap="round" />
          <polygon points="104,505 60,481 60,529" fill="#0284C7" />
          <rect x={-135} y={542} width={270} height={54} rx={27} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3.5} />
          <text x={0} y={577} textAnchor="middle" fill="#0369A1" fontSize={23} fontWeight={900} fontFamily={FONT}>
            +1 GIỌT NƯỚC
          </text>
        </g>

        {/* Right: Plump living cell restored + green check (widened pill >= 40px padding each side!) */}
        <g transform="translate(1410, 505)">
          <circle cx={0} cy={0} r={146} fill="#A7F3D0" stroke="#059669" strokeWidth={5.5} />
          <circle cx={-10} cy={-8} r={52} fill="#10B981" stroke={INK} strokeWidth={4} />
          <circle cx={62} cy={46} r={22} fill="#34D399" stroke={INK} strokeWidth={3} />
          {melted && (
            <g transform="translate(96, -98)">
              <circle cx={0} cy={0} r={38} fill="#10B981" stroke="#FFFFFF" strokeWidth={4} />
              <path d="M -16,0 L -4,14 L 18,-14" fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
          <rect x={-275} y={172} width={550} height={60} rx={30} fill="#ECFDF5" stroke="#059669" strokeWidth={3.5} />
          <text x={0} y={210} textAnchor="middle" fill="#047857" fontSize={22} fontWeight={900} fontFamily={FONT}>
            Tan mềm tức thì • Tế bào sống lại
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 20 (LAVENDER_NIGHT, hideHorizon=true): Golden dry Tun framed by Snowflake & Flame */
  if (mode === "V24_TARDI_EXPLAIN_B20_NO_WATER_ARMOR") {
    const pulse = 1 + Math.sin(frame * 0.1) * 0.04;
    return (
      <g id="v24-tardi-explain-b20">
        {/* Left: Giant Crisp Ice Snowflake (-200°C) */}
        <g transform="translate(440, 505)" stroke="#7DD3FC" strokeWidth={8} strokeLinecap="round">
          <circle cx={0} cy={0} r={118} fill="#0EA5E9" opacity={0.14} stroke="none" />
          {[0, 60, 120].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <line x1={0} y1={-88} x2={0} y2={88} />
              <path d="M -22,-54 L 0,-34 L 22,-54 M -22,54 L 0,34 L 22,54" fill="none" />
            </g>
          ))}
          <text x={0} y={156} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} stroke="none" fontFamily={FONT}>
            KHÔNG ĐÓNG BĂNG
          </text>
        </g>

        {/* Center: Glowing Golden-Rimmed Dry Tun (widened yellow pill >= 45px padding each side!) */}
        <g transform={`translate(960, 525) scale(${pulse.toFixed(3)})`}>
          <circle cx={0} cy={-24} r={160} fill="#FACC15" opacity={0.12} stroke="none" />
          <circle cx={0} cy={-24} r={126} fill="none" stroke="#FACC15" strokeWidth={5} strokeDasharray="14 10" />
          <CuteTardigrade x={0} y={36} scale={1.55} frame={frame} tunState="tun" accessory="none" />
          <rect x={-230} y={118} width={460} height={60} rx={30} fill="#FEF3C7" stroke="#D97706" strokeWidth={3.5} />
          <text x={0} y={156} textAnchor="middle" fill="#92400E" fontSize={23} fontWeight={900} fontFamily={FONT}>
            VIÊN KHÔ TUN • 3% NƯỚC
          </text>
        </g>

        {/* Right: Giant Crisp Flame (+150°C) */}
        <g transform="translate(1480, 505)">
          <circle cx={0} cy={0} r={118} fill="#F97316" opacity={0.14} stroke="none" />
          <path
            d="M 0,-96 C 46,-46 72,4 58,52 C 46,88 18,98 0,98 C -28,98 -58,76 -58,34 C -58,-12 -22,-54 0,-96 Z"
            fill="#F97316"
            stroke="#FEF08A"
            strokeWidth={5}
          />
          <path
            d="M 0,-36 C 24,-8 32,26 22,56 C 14,74 -14,74 -22,54 C -30,28 -14,-8 0,-36 Z"
            fill="#FACC15"
            stroke="none"
          />
          <text x={0} y={156} textAnchor="middle" fill="#FED7AA" fontSize={26} fontWeight={900} fontFamily={FONT}>
            KHÔNG BỊ SÔI
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 26 (SKY_BLUE): Self-repairing ADN double helix beside CuteTardigrade */
  if (mode === "V24_TARDI_EXPLAIN_B26_DNA_REPAIR") {
    const healed = localFrame >= 24;
    return (
      <g id="v24-tardi-explain-b26">
        <GroundShadow cx={560} cy={792} rx={130} ry={18} />
        <CuteTardigrade
          x={560}
          y={776}
          scale={1.26}
          frame={frame}
          pose="wave"
          tunState="active"
          emotion="happy"
          accessory="scarf_yellow"
        />

        {/* Crisp Horizontal DNA Repair Diagram (widened card & widened status pills >= 60px padding each side!) */}
        <g transform="translate(1195, 475)">
          <rect x={-370} y={-155} width={740} height={315} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          {/* Two sinusoidal strands */}
          <path d="M -300,-48 Q -200,-112 -100,-48 T 100,-48 T 300,-48" fill="none" stroke="#0284C7" strokeWidth={9} strokeLinecap="round" />
          <path d="M -300,48 Q -200,112 -100,48 T 100,48 T 300,48" fill="none" stroke="#0EA5E9" strokeWidth={9} strokeLinecap="round" />
          {/* Base-pair rungs */}
          {[-245, -170, -48, 36, 150, 235].map((rx, i) => {
            const isRepairSpot = i === 2 || i === 4;
            return (
              <g key={i}>
                <line
                  x1={rx}
                  y1={-56}
                  x2={rx}
                  y2={56}
                  stroke={isRepairSpot ? (healed ? "#10B981" : "#EF4444") : "#94A3B8"}
                  strokeWidth={isRepairSpot ? 8 : 5}
                  strokeDasharray={isRepairSpot && !healed ? "14 14" : undefined}
                />
                {isRepairSpot && (
                  <circle
                    cx={rx}
                    cy={0}
                    r={healed ? 22 : 16}
                    fill={healed ? "#10B981" : "#EF4444"}
                    stroke="#FFFFFF"
                    strokeWidth={3.5}
                  />
                )}
              </g>
            );
          })}
          <rect x={-300} y={114} width={600} height={58} rx={29} fill={healed ? "#ECFDF5" : "#FEF2F2"} stroke={healed ? "#10B981" : "#EF4444"} strokeWidth={3.5} />
          <text x={0} y={151} textAnchor="middle" fill={healed ? "#047857" : "#B91C1C"} fontSize={23} fontWeight={900} fontFamily={FONT}>
            {healed ? "TỰ VÁ LIỀN MẠCH CHUỖI ADN ✓" : "PHÁT HIỆN ĐOẠN ADN ĐỨT GÃY"}
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 30 (WARM_CREAM): Hero waving away "BẤT TỬ?" medal with sleek slash + separate "KHÔNG HỀ!" red pill below */
  if (mode === "V24_TARDI_EXPLAIN_B30_NOT_IMMORTAL") {
    return (
      <g id="v24-tardi-explain-b30">
        <GroundShadow cx={680} cy={792} rx={138} ry={20} />
        <CuteTardigrade
          x={680}
          y={774}
          scale={1.36}
          frame={frame}
          pose="wave"
          tunState="active"
          emotion="curious"
          accessory="scarf_yellow"
        />
        {/* Clean "BẤT TỬ?" Gold Medal with sleek diagonal red slash (fully legible!) */}
        <g transform={`translate(1250, 420) scale(${popIn.toFixed(3)})`}>
          <polygon points="-44,-168 0,-116 44,-168 62,-88 -62,-88" fill="#2563EB" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={112} fill="#FACC15" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={0} r={88} fill="#FEF08A" stroke="#D97706" strokeWidth={3.5} />
          {/* Sleek red prohibition ring + subtle thin slash behind text so "BẤT TỬ?" stays 100% crisp */}
          <circle cx={0} cy={0} r={104} fill="none" stroke="#EF4444" strokeWidth={7} opacity={0.85} />
          <line x1={-72} y1={-72} x2={72} y2={72} stroke="#EF4444" strokeWidth={7} strokeLinecap="round" opacity={0.55} />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#92400E"
            stroke="#FEF08A"
            strokeWidth={7}
            paintOrder="stroke"
            fontSize={36}
            fontWeight={900}
            fontFamily={FONT}
          >
            BẤT TỬ?
          </text>
        </g>

        {/* Separate bold red pill "KHÔNG HỀ!" clearly BELOW the medal (y=576..640, >= 150px clear above y=790!) */}
        <g id="v24-tardi-b30-not-pill" transform={`translate(1250, 608) scale(${popIn.toFixed(3)})`}>
          <rect x={-155} y={-32} width={310} height={64} rx={32} fill="#EF4444" stroke="#FFFFFF" strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={900} fontFamily={FONT}>
            KHÔNG HỀ!
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 31 (LAVENDER_NIGHT, SILENT): Quiet solitary hero looking directly at viewer */
  if (mode === "V24_TARDI_EXPLAIN_B31_IRONIC_TRUTH") {
    return (
      <g id="v24-tardi-explain-b31">
        <ellipse cx={960} cy={765} rx={240} ry={46} fill="#38BDF8" opacity={0.14} stroke="none" />
        <CuteTardigrade
          x={960}
          y={776}
          scale={1.36}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="curious"
          hideEmotionBadge={true}
          accessory="scarf_yellow"
        />
      </g>
    );
  }

  /* BEAT 35 (WARM_CREAM): Giant 2D Garden Snail vs tiny surprised Tardigrade! */
  if (mode === "V24_TARDI_EXPLAIN_B35_LOST_TO_SNAIL") {
    const snailX = interpolate(localFrame, [0, safeDur], [1340, 1180], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <g id="v24-tardi-explain-b35">
        <GroundShadow cx={650} cy={792} rx={120} ry={18} />
        <CuteTardigrade
          x={650}
          y={778}
          scale={1.18}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="surprised"
          accessory="scarf_yellow"
        />
        <CuteGardenSnail x={snailX} y={786} scale={1.72} flipX={true} frame={frame} />
        {/* Widened playful VS pill well above floor (y=325) */}
        <g transform="translate(960, 325)">
          <rect x={-300} y={-34} width={600} height={68} rx={34} fill="#FEF2F2" stroke="#EF4444" strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#B91C1C" fontSize={24} fontWeight={900} fontFamily={FONT}>
            KHÔNG NỌC ĐỘC • BÒ RẤT CHẬM
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 36 (SOFT_SLATE): 3 Predators row (Snail, Nematode, Mite) above small Tardigrade */
  if (mode === "V24_TARDI_EXPLAIN_B36_EASY_PREY") {
    return (
      <g id="v24-tardi-explain-b36">
        {/* 3 Predator Badges cleanly seated at y=285..545 (well above y=790!) */}
        {[
          { x: 520, title: "ỐC SÊN", kind: "snail" },
          { x: 960, title: "GIUN TRÒN", kind: "worm" },
          { x: 1400, title: "NHỆN ĐẤT", kind: "spider" },
        ].map((item, idx) => (
          <g key={idx} transform={`translate(${item.x}, 405)`}>
            <rect x={-175} y={-115} width={350} height={225} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            {item.kind === "snail" && <CuteGardenSnail x={0} y={24} scale={0.72} flipX={false} frame={frame} />}
            {item.kind === "worm" && (
              <g transform="translate(0, -14)">
                <path
                  d="M -90,12 C -55,-38 -15,38 22,-20 C 52,-54 84,-10 96,12"
                  fill="none"
                  stroke="#F43F5E"
                  strokeWidth={22}
                  strokeLinecap="round"
                />
                <path
                  d="M -90,12 C -55,-38 -15,38 22,-20 C 52,-54 84,-10 96,12"
                  fill="none"
                  stroke="#FDA4AF"
                  strokeWidth={8}
                  strokeLinecap="round"
                />
                <circle cx={92} cy={4} r={4} fill={INK} />
              </g>
            )}
            {item.kind === "spider" && (
              <g transform="translate(0, -12)" stroke={INK} strokeWidth={4} strokeLinecap="round">
                <path d="M -28,-12 L -74,-34 M -32,4 L -80,6 M -26,20 L -70,40 M 28,-12 L 74,-34 M 32,4 L 80,6 M 26,20 L 70,40" fill="none" />
                <circle cx={-12} cy={6} r={28} fill="#475569" />
                <circle cx={26} cy={6} r={20} fill="#334155" />
                <circle cx={34} cy={0} r={4} fill="#EF4444" stroke="none" />
                <circle cx={34} cy={12} r={4} fill="#EF4444" stroke="none" />
              </g>
            )}
            <text x={0} y={84} textAnchor="middle" fill="#B91C1C" fontSize={26} fontWeight={900} fontFamily={FONT}>
              {item.title}
            </text>
          </g>
        ))}

        {/* Small protagonist below */}
        <GroundShadow cx={960} cy={792} rx={105} ry={15} />
        <CuteTardigrade
          x={960}
          y={780}
          scale={1.06}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="surprised"
          accessory="scarf_yellow"
        />
      </g>
    );
  }

  /* BEAT 37 (SKY_BLUE): Shield (YES) vs Crossed-out Sword (NO) beside Hero */
  if (mode === "V24_TARDI_EXPLAIN_B37_SHIELD_NOT_SWORD") {
    return (
      <g id="v24-tardi-explain-b37">
        <GroundShadow cx={640} cy={792} rx={134} ry={18} />
        <CuteTardigrade
          x={640}
          y={776}
          scale={1.32}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="happy"
          accessory="scarf_yellow"
        />
        {/* Shield Card (Tick) */}
        <g transform="translate(1110, 460)">
          <rect x={-135} y={-145} width={270} height={290} rx={30} fill="#ECFDF5" stroke="#10B981" strokeWidth={4.5} />
          <path d="M 0,-94 L 68,-64 L 60,12 C 54,52 24,80 0,94 C -24,80 -54,52 -60,12 L -68,-64 Z" fill="#38BDF8" stroke={INK} strokeWidth={4.5} />
          <path d="M -22,-2 L -4,18 L 28,-22" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <text x={0} y={126} textAnchor="middle" fill="#047857" fontSize={26} fontWeight={900} fontFamily={FONT}>
            PHÒNG THỦ ✓
          </text>
        </g>
        {/* Crossed Sword Card (X) */}
        <g transform="translate(1430, 460)">
          <rect x={-135} y={-145} width={270} height={290} rx={30} fill="#FEF2F2" stroke="#EF4444" strokeWidth={4.5} />
          <g transform="rotate(35)">
            <rect x={-10} y={-88} width={20} height={116} rx={4} fill="#CBD5E1" stroke={INK} strokeWidth={4} />
            <rect x={-34} y={24} width={68} height={16} rx={6} fill="#94A3B8" stroke={INK} strokeWidth={4} />
            <rect x={-9} y={40} width={18} height={36} rx={5} fill="#78350F" stroke={INK} strokeWidth={4} />
          </g>
          <line x1={-76} y1={-76} x2={76} y2={76} stroke="#EF4444" strokeWidth={11} strokeLinecap="round" />
          <line x1={76} y1={-76} x2={-76} y2={76} stroke="#EF4444" strokeWidth={11} strokeLinecap="round" />
          <text x={0} y={126} textAnchor="middle" fill="#B91C1C" fontSize={26} fontWeight={900} fontFamily={FONT}>
            CHIẾN ĐẤU ✕
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 38 (WARM_CREAM, hideHorizon=true): Sun-dried moss -> Accidental space survival! */
  if (mode === "V24_TARDI_EXPLAIN_B38_SPACE_ACCIDENT") {
    return (
      <g id="v24-tardi-explain-b38">
        {/* Left Card: Sun-dried Moss */}
        <g transform="translate(520, 510)">
          <rect x={-240} y={-185} width={480} height={370} rx={36} fill="#FEF3C7" stroke="#D97706" strokeWidth={5} />
          <circle cx={-125} cy={-95} r={42} fill="#FACC15" stroke="#D97706" strokeWidth={4} />
          <ellipse cx={0} cy={62} rx={155} ry={40} fill="#B45309" stroke={INK} strokeWidth={4} />
          <CuteTardigrade x={0} y={56} scale={1.08} frame={frame} tunState="tun" accessory="none" />
          <text x={0} y={136} textAnchor="middle" fill="#92400E" fontSize={26} fontWeight={900} fontFamily={FONT}>
            NẮNG GẮT TRÊN RÊU KHÔ
          </text>
        </g>

        {/* Center Arrow */}
        <g transform="translate(960, 510)">
          <path d="M -135,0 L 95,0" stroke="#0284C7" strokeWidth={12} strokeLinecap="round" />
          <polygon points="135,0 82,-30 82,30" fill="#0284C7" />
          <rect x={-130} y={-78} width={260} height={52} rx={26} fill="#FFFFFF" stroke="#0284C7" strokeWidth={3.5} />
          <text x={0} y={-44} textAnchor="middle" fill="#0369A1" fontSize={22} fontWeight={900} fontFamily={FONT}>
            TÁC DỤNG PHỤ
          </text>
        </g>

        {/* Right Card: Space Survival + Green Check */}
        <g transform="translate(1400, 510)">
          <rect x={-240} y={-185} width={480} height={370} rx={36} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <circle cx={-130} cy={-105} r={5} fill="#E0F2FE" />
          <circle cx={140} cy={-85} r={4} fill="#FEF08A" />
          <circle cx={90} cy={-125} r={3.5} fill="#E0F2FE" />
          <CuteTardigrade x={0} y={36} scale={1.18} frame={frame} tunState="tun" accessory="none" />
          <g transform="translate(162, -118)">
            <circle cx={0} cy={0} r={34} fill="#10B981" stroke="#FFFFFF" strokeWidth={4} />
            <path d="M -14,0 L -3,12 L 16,-12" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x={0} y={136} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
            SỐNG SÓT NGOÀI VŨ TRỤ
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 39 (MINT_FRESH, hideHorizon=true): Drought-proofing -> 3 Shields (Cold, Radiation, Vacuum) */
  if (mode === "V24_TARDI_EXPLAIN_B39_DRY_SAVES_ALL") {
    return (
      <g id="v24-tardi-explain-b39">
        {/* Top Root Hub */}
        <g transform="translate(960, 325)">
          <rect x={-340} y={-58} width={680} height={116} rx={36} fill="#0F766E" stroke={INK} strokeWidth={4.5} />
          <text x={0} y={-6} textAnchor="middle" fill="#FEF08A" fontSize={24} fontWeight={900} fontFamily={FONT}>
            KỸ NĂNG CHỐNG KHÔ HẠN
          </text>
          <text x={0} y={34} textAnchor="middle" fill="#FFFFFF" fontSize={27} fontWeight={900} fontFamily={FONT}>
            Khóa tế bào CAHS + Bảo vệ ADN
          </text>
        </g>

        {/* Clean 3-Branch Connector Lines */}
        <path d="M 960,383 L 960,445 M 460,445 L 1460,445 M 460,445 L 460,492 M 960,445 L 960,492 M 1460,445 L 1460,492" fill="none" stroke="#0D9488" strokeWidth={6} strokeLinecap="round" />

        {/* 3 Shield Cards */}
        {[
          { x: 460, title: "CHỐNG LẠNH", sub: "-200°C không vỡ", bg: "#E0F2FE", border: "#0284C7", color: "#0369A1" },
          { x: 960, title: "CHỐNG BỨC XẠ", sub: "Lá chắn Dsup", bg: "#FEF3C7", border: "#D97706", color: "#B45309" },
          { x: 1460, title: "CHỐNG CHÂN KHÔNG", sub: "Không cần không khí", bg: "#EDE9FE", border: "#7C3AED", color: "#6D28D9" },
        ].map((card, i) => (
          <g key={i} transform={`translate(${card.x}, 625)`}>
            <rect x={-220} y={-128} width={440} height={240} rx={32} fill={card.bg} stroke={card.border} strokeWidth={4.5} />
            <path d="M 0,-94 L 46,-74 L 40,-20 C 36,6 16,24 0,34 C -16,24 -36,6 -40,-20 L -46,-74 Z" fill={card.border} stroke={INK} strokeWidth={3.5} />
            <path d="M -14,-36 L -3,-24 L 18,-50" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <text x={0} y={64} textAnchor="middle" fill={card.color} fontSize={26} fontWeight={900} fontFamily={FONT}>
              {card.title}
            </text>
            <text x={0} y={96} textAnchor="middle" fill={INK} fontSize={22} fontWeight={700} fontFamily={FONT}>
              {card.sub}
            </text>
          </g>
        ))}
      </g>
    );
  }

  /* BEAT 40 (LAVENDER_NIGHT): Gentle hero watching drifting warm light motes */
  if (mode === "V24_TARDI_EXPLAIN_B40_THE_COST") {
    return (
      <g id="v24-tardi-explain-b40">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const mx = 420 + i * 180;
          const my = 340 + ((i * 63) % 210) + Math.sin(frame * 0.04 + i) * 16;
          return <circle key={i} cx={mx} cy={my} r={5 + (i % 3) * 2} fill="#FEF08A" opacity={0.42} stroke="none" />;
        })}
        <ellipse cx={960} cy={788} rx={165} ry={22} fill="#0F172A" opacity={0.35} stroke="none" />
        <CuteTardigrade
          x={960}
          y={776}
          scale={1.3}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="curious"
          hideEmotionBadge={true}
          accessory="scarf_yellow"
        />
      </g>
    );
  }

  /* BEAT 42 (LAVENDER_NIGHT, hideHorizon=true): Dry Tun paused inside fading time rings */
  if (mode === "V24_TARDI_EXPLAIN_B42_PAUSE_TIME") {
    return (
      <g id="v24-tardi-explain-b42">
        <g transform="translate(960, 515)">
          <circle cx={0} cy={0} r={240} fill="none" stroke="#94A3B8" strokeWidth={3} strokeDasharray="16 14" opacity={0.28} />
          <circle cx={0} cy={0} r={180} fill="none" stroke="#CBD5E1" strokeWidth={4} strokeDasharray="12 10" opacity={0.45} />
          <circle cx={0} cy={0} r={120} fill="#1E293B" fillOpacity={0.55} stroke="#FACC15" strokeWidth={4} opacity={0.8} />
          {/* Pause symbol above Tun */}
          <rect x={-18} y={-105} width={12} height={36} rx={4} fill="#FEF08A" opacity={0.85} />
          <rect x={6} y={-105} width={12} height={36} rx={4} fill="#FEF08A" opacity={0.85} />
          <CuteTardigrade x={0} y={48} scale={1.32} frame={frame} tunState="tun" accessory="none" />
          <rect x={-320} y={195} width={640} height={60} rx={30} fill="#0F172A" stroke="#64748B" strokeWidth={3} />
          <text x={0} y={233} textAnchor="middle" fill="#E2E8F0" fontSize={23} fontWeight={800} fontFamily={FONT}>
            KHÔNG CẢM NHẬN THỜI GIAN TRÔI
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 43 (LAVENDER_NIGHT, hideHorizon=true): 30 Years = 1 Blink (soft stardust) */
  if (mode === "V24_TARDI_EXPLAIN_B43_LONG_SLEEP") {
    return (
      <g id="v24-tardi-explain-b43">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const sx = 240 + ((i * 215 + frame * 1.4) % 1480);
          const sy = 290 + (i % 4) * 118;
          return <circle key={i} cx={sx} cy={sy} r={3.5 + (i % 2) * 2} fill="#FEF08A" opacity={0.5} stroke="none" />;
        })}
        <g transform="translate(960, 525)">
          <circle cx={0} cy={-24} r={148} fill="#F59E0B" opacity={0.12} stroke="none" />
          <circle cx={0} cy={-24} r={104} fill="#FACC15" opacity={0.16} stroke="none" />
          <CuteTardigrade x={0} y={24} scale={1.35} frame={frame} tunState="tun" accessory="none" />
          <rect x={-320} y={142} width={640} height={60} rx={30} fill="#0F172A" stroke="#F59E0B" strokeWidth={3} />
          <text x={0} y={180} textAnchor="middle" fill="#FEF3C7" fontSize={23} fontWeight={900} fontFamily={FONT}>
            30 NĂM CHỈ NHƯ 1 CÁI CHỚP MẮT
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 45 (LAVENDER_NIGHT, SILENT, hideHorizon=true): Solitary silent Tun in deep stillness */
  if (mode === "V24_TARDI_EXPLAIN_B45_SLEEP_FOREVER") {
    return (
      <g id="v24-tardi-explain-b45">
        <circle cx={380} cy={340} r={2.8} fill="#94A3B8" opacity={0.35} />
        <circle cx={1510} cy={380} r={3} fill="#94A3B8" opacity={0.35} />
        <circle cx={1360} cy={620} r={2.5} fill="#94A3B8" opacity={0.28} />
        <ellipse cx={960} cy={590} rx={120} ry={18} fill="#020617" opacity={0.42} stroke="none" />
        <CuteTardigrade x={960} y={580} scale={1.16} frame={frame} tunState="tun" accessory="none" />
      </g>
    );
  }

  /* BEAT 46 (LAVENDER_NIGHT, hideHorizon=true): Survival dots gradually dimming per decade */
  if (mode === "V24_TARDI_EXPLAIN_B46_LUCKY_WAKE") {
    const dimCount = Math.floor(p * 7);
    return (
      <g id="v24-tardi-explain-b46">
        <g transform="translate(960, 495)">
          <line x1={-560} y1={0} x2={560} y2={0} stroke="#475569" strokeWidth={4} strokeDasharray="10 10" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const dx = -540 + i * 120;
            const stillBright = i < 10 - dimCount && i >= 7 ? true : i >= 7;
            const faded = i < dimCount && i < 7;
            return (
              <g key={i} transform={`translate(${dx}, 0)`}>
                <circle
                  cx={0}
                  cy={0}
                  r={stillBright ? 30 : 22}
                  fill={stillBright ? "#FACC15" : faded ? "#334155" : "#94A3B8"}
                  opacity={stillBright ? 0.95 : faded ? 0.32 : 0.72}
                  stroke={stillBright ? "#FEF08A" : "#64748B"}
                  strokeWidth={3.5}
                />
              </g>
            );
          })}
          <rect x={-420} y={135} width={840} height={64} rx={32} fill="#0F172A" stroke="#FACC15" strokeWidth={3.5} />
          <text x={0} y={176} textAnchor="middle" fill="#FEF08A" fontSize={23} fontWeight={900} fontFamily={FONT}>
            CÀNG NGỦ LÂU • TỈ LỆ TỈNH LẠI CÀNG THẤP
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 51 (LAVENDER_NIGHT, hideHorizon=true): 500-Million-Year Evolutionary Ribbon */
  if (mode === "V24_TARDI_EXPLAIN_B51_500M_YEARS") {
    const progW = interpolate(localFrame, [0, Math.min(48, safeDur)], [0, 1140], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return (
      <g id="v24-tardi-explain-b51">
        <g transform="translate(960, 520)">
          {/* Timeline track */}
          <rect x={-570} y={-14} width={1140} height={28} rx={14} fill="#1E293B" stroke="#475569" strokeWidth={3} />
          <rect x={-570} y={-14} width={progW} height={28} rx={14} fill="#38BDF8" />
          {[
            { x: -530, yr: "500 TRIỆU NĂM", sub: "Đại Cổ Sinh" },
            { x: -60, yr: "230 TRIỆU NĂM", sub: "Thời Khủng Long" },
            { x: 520, yr: "HIỆN TẠI", sub: "Vẫn vững vàng" },
          ].map((m, idx) => (
            <g key={idx} transform={`translate(${m.x}, 0)`}>
              <circle cx={0} cy={0} r={22} fill="#FACC15" stroke="#0F172A" strokeWidth={4} />
              <text x={0} y={64} textAnchor="middle" fill="#FEF08A" fontSize={26} fontWeight={900} fontFamily={FONT}>
                {m.yr}
              </text>
              <text x={0} y={98} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={700} fontFamily={FONT}>
                {m.sub}
              </text>
            </g>
          ))}
          {/* Shining Tardigrade icon cruising along timeline */}
          <CuteTardigrade x={-570 + progW} y={-54} scale={0.96} frame={frame} pose="walk" tunState="active" emotion="proud" hideEmotionBadge={true} accessory="scarf_yellow" />
        </g>
      </g>
    );
  }

  /* BEAT 52 (LAVENDER_NIGHT, hideHorizon=true): 5 Mass Extinctions Sweeping Earth -> Tardigrade endures */
  if (mode === "V24_TARDI_EXPLAIN_B52_5_EXTINCTIONS") {
    return (
      <g id="v24-tardi-explain-b52">
        {/* Stylized Earth on left with 5 sweeping extinction shockwaves (widened bottom pill!) */}
        <g transform="translate(615, 520)">
          <circle cx={0} cy={0} r={168} fill="#0369A1" stroke="#38BDF8" strokeWidth={5} />
          <path d="M -92,-64 Q -30,-96 28,-42 Q 74,-8 36,68 Q -42,92 -98,32 Z" fill="#15803D" opacity={0.85} />
          {[1, 2, 3, 4, 5].map((n) => (
            <g key={n}>
              <path
                d={`M -210,${-150 + n * 52} Q 0,${-190 + n * 52} 210,${-145 + n * 52}`}
                fill="none"
                stroke="#EF4444"
                strokeWidth={5}
                strokeDasharray="16 10"
                opacity={0.78}
              />
            </g>
          ))}
          <rect x={-290} y={195} width={580} height={60} rx={30} fill="#450A0A" stroke="#EF4444" strokeWidth={3.5} />
          <text x={0} y={233} textAnchor="middle" fill="#FECACA" fontSize={23} fontWeight={900} fontFamily={FONT}>
            5 ĐẠI TUYỆT CHỦNG QUÉT QUA
          </text>
        </g>

        {/* Resilient Glowing Tardigrade Card on Right (widened bottom pill!) */}
        <g transform="translate(1335, 520)">
          <circle cx={0} cy={-16} r={170} fill="#38BDF8" opacity={0.14} stroke="none" />
          <circle cx={0} cy={-16} r={138} fill="#0F172A" stroke="#38BDF8" strokeWidth={5} />
          <CuteTardigrade x={0} y={42} scale={1.26} frame={frame} pose="wave" tunState="active" emotion="proud" hideEmotionBadge={true} accessory="scarf_yellow" />
          <rect x={-250} y={195} width={500} height={60} rx={30} fill="#064E3B" stroke="#10B981" strokeWidth={3.5} />
          <text x={0} y={233} textAnchor="middle" fill="#A7F3D0" fontSize={23} fontWeight={900} fontFamily={FONT}>
            GẤU NƯỚC VẪN CÒN ĐÂY ✓
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 56 (SKY_BLUE): Defense Master — Hero standing beside Expanded Broad Cyan Shield */
  if (mode === "V24_TARDI_EXPLAIN_B56_DEFENSE_ONLY") {
    return (
      <g id="v24-tardi-explain-b56">
        <GroundShadow cx={650} cy={792} rx={138} ry={20} />
        <CuteTardigrade
          x={650}
          y={774}
          scale={1.36}
          frame={frame}
          pose="wave"
          tunState="active"
          emotion="happy"
          accessory="scarf_yellow"
        />
        {/* Broadened Shield so "TOP 1 HÀNH TINH" sits 100% inside inner cyan body with >32px margin each side! */}
        <g id="v24-tardi-b56-shield" transform="translate(1265, 470)">
          <path
            d="M 0,-152 L 182,-104 L 168,26 C 154,96 76,144 0,168 C -76,144 -154,96 -168,26 L -182,-104 Z"
            fill="#0284C7"
            stroke={INK}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          <path
            d="M 0,-124 L 152,-84 L 140,20 C 128,76 62,116 0,136 C -62,116 -128,76 -140,20 L -152,-84 Z"
            fill="#38BDF8"
            stroke="none"
          />
          <text x={0} y={-20} textAnchor="middle" fill="#FFFFFF" fontSize={32} fontWeight={900} fontFamily={FONT}>
            PHÒNG THỦ
          </text>
          <text x={0} y={26} textAnchor="middle" fill="#FEF08A" fontSize={24} fontWeight={900} fontFamily={FONT}>
            TOP 1 HÀNH TINH
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 57 (WARM_CREAM): Hero glancing right toward fiery underwater red shockwave ripples */
  if (mode === "V24_TARDI_EXPLAIN_B57_OPPOSITE_FOE") {
    const waveR = 60 + ((frame * 3) % 120);
    return (
      <g id="v24-tardi-explain-b57">
        <GroundShadow cx={600} cy={792} rx={132} ry={18} />
        <CuteTardigrade
          x={600}
          y={776}
          scale={1.3}
          frame={frame}
          pose="walk"
          tunState="active"
          emotion="curious"
          accessory="scarf_yellow"
        />
        {/* Fiery Red Shockwaves teasing Mantis Shrimp from right (widened pill >= 55px padding each side!) */}
        <g transform="translate(1310, 495)">
          <circle cx={0} cy={0} r={waveR} fill="none" stroke="#EF4444" strokeWidth={7} opacity={0.75} />
          <circle cx={0} cy={0} r={Math.max(24, waveR - 42)} fill="none" stroke="#F97316" strokeWidth={6} opacity={0.85} />
          <circle cx={0} cy={0} r={54} fill="#DC2626" stroke="#FEF08A" strokeWidth={5} />
          <text x={0} y={14} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} fontFamily={FONT}>
            !
          </text>
          <rect x={-270} y={120} width={540} height={58} rx={29} fill="#FEF2F2" stroke="#EF4444" strokeWidth={3.5} />
          <text x={0} y={157} textAnchor="middle" fill="#B91C1C" fontSize={23} fontWeight={900} fontFamily={FONT}>
            ĐÒN TẤN CÔNG ĐIÊN RỒ NHẤT
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 58 (LAVENDER_NIGHT, hideHorizon=true): Neon-Rainbow Mantis Shrimp Silhouette Hero! */
  if (mode === "V24_TARDI_EXPLAIN_B58_MANTIS_SILHOUETTE") {
    return (
      <g id="v24-tardi-explain-b58">
        <MantisShrimpSilhouetteHero x={960} y={505} scale={1.55} frame={frame} punchExtend={0.15} />
        <g transform="translate(960, 748)">
          <rect x={-350} y={-32} width={700} height={64} rx={32} fill="#0F172A" stroke="#EC4899" strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" fill="#FDE047" fontSize={24} fontWeight={900} fontFamily={FONT}>
            BỘ GIÁP CẦU VỒNG • CÀNG SẤM SÉT
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 59 (LAVENDER_NIGHT, hideHorizon=true): Bullet-Speed Punch cracking aquarium glass! */
  if (mode === "V24_TARDI_EXPLAIN_B59_BULLET_PUNCH") {
    const punchSnap = interpolate(localFrame, [8, 22], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    });
    return (
      <g id="v24-tardi-explain-b59">
        <MantisShrimpSilhouetteHero x={650} y={515} scale={1.38} frame={frame} punchExtend={punchSnap} />
        {/* Fiery orange-red shockwave arcs */}
        <g transform="translate(1015, 515)" fill="none" strokeLinecap="round" opacity={punchSnap}>
          <path d="M 0,-75 Q 52,0 0,75" stroke="#FACC15" strokeWidth={9} />
          <path d="M 55,-112 Q 118,0 55,112" stroke="#F97316" strokeWidth={8} />
          <path d="M 118,-146 Q 192,0 118,146" stroke="#EF4444" strokeWidth={7} />
        </g>
        {/* Shattering Simulated Aquarium Glass Wall on Right */}
        <g transform="translate(1390, 515)">
          <rect x={-110} y={-195} width={220} height={390} rx={22} fill="#38BDF8" fillOpacity={0.22} stroke="#BAE6FD" strokeWidth={6} />
          {/* Crisp impact spiderweb crack */}
          <g stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" opacity={punchSnap}>
            <line x1={-75} y1={0} x2={45} y2={-110} />
            <line x1={-75} y1={0} x2={78} y2={-22} />
            <line x1={-75} y1={0} x2={58} y2={95} />
            <line x1={-75} y1={0} x2={-18} y2={145} />
            <line x1={-75} y1={0} x2={-24} y2={-135} />
            <polygon points="-75,0 -30,-32 -12,18 -42,42" fill="#E0F2FE" fillOpacity={0.45} />
          </g>
          <text x={0} y={240} textAnchor="middle" fill="#BAE6FD" fontSize={26} fontWeight={900} fontFamily={FONT}>
            NỨT KÍNH BỂ CÁ!
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 60 (LAVENDER_NIGHT, hideHorizon=true): Superheated Cavitation Boiling Bubble Flash! */
  if (mode === "V24_TARDI_EXPLAIN_B60_BOILING_BUBBLE") {
    const flashScale = interpolate(localFrame, [6, 26], [0.4, 1.08], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.4)),
    });
    return (
      <g id="v24-tardi-explain-b60">
        <MantisShrimpSilhouetteHero x={610} y={525} scale={1.32} frame={frame} punchExtend={1} />
        {/* Cavitation Bubble Explosion Flash */}
        <g transform={`translate(1255, 505) scale(${flashScale.toFixed(3)})`}>
          <circle cx={0} cy={0} r={195} fill="#F97316" opacity={0.18} stroke="none" />
          <circle cx={0} cy={0} r={140} fill="#FACC15" opacity={0.32} stroke="#FEF08A" strokeWidth={5} />
          {/* 8-point bright starburst flash */}
          <polygon
            points="0,-138 26,-34 128,-58 46,10 112,96 14,44 -28,136 -38,34 -136,42 -48,-16 -108,-102 -16,-44"
            fill="#FFFFFF"
            stroke="#FDE047"
            strokeWidth={5}
          />
          <circle cx={0} cy={0} r={44} fill="#FEF08A" stroke="none" />
        </g>
        <g transform="translate(1255, 742)">
          <rect x={-320} y={-32} width={640} height={64} rx={32} fill="#7C2D12" stroke="#FACC15" strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" fill="#FEF08A" fontSize={24} fontWeight={900} fontFamily={FONT}>
            BONG BÓNG KHÍ HÀNG NGHÌN ĐỘ!
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 61 (LAVENDER_NIGHT, hideHorizon=true): Glowing Mantis Shrimp + Expanded Circular "TẬP SAU • TÔM TÍCH" Badge */
  if (mode === "V24_TARDI_EXPLAIN_B61_EP13_BADGE") {
    return (
      <g id="v24-tardi-explain-b61">
        <MantisShrimpSilhouetteHero x={635} y={520} scale={1.32} frame={frame} punchExtend={0.45} />
        {/* Enlarged badge ring (r=184, inner dashed ring r=166 -> chord at y=-48 is 318px!) so "TẬP SAU • KÊNH GÓC" fits 100% inside */}
        <g id="v24-tardi-b61-badge" transform={`translate(1325, 510) scale(${popIn.toFixed(3)})`}>
          <circle cx={0} cy={0} r={214} fill="#FACC15" opacity={0.14} stroke="none" />
          <circle cx={0} cy={0} r={184} fill="#0F172A" stroke="#FACC15" strokeWidth={7} />
          <circle cx={0} cy={0} r={166} fill="none" stroke="#38BDF8" strokeWidth={3.5} strokeDasharray="12 8" />
          <text x={0} y={-48} textAnchor="middle" fill="#38BDF8" fontSize={21} fontWeight={900} fontFamily={FONT}>
            TẬP SAU • KÊNH GÓC
          </text>
          <text x={0} y={18} textAnchor="middle" fill="#FACC15" fontSize={52} fontWeight={900} fontFamily={FONT}>
            TÔM TÍCH
          </text>
          <text x={0} y={68} textAnchor="middle" fill="#E2E8F0" fontSize={23} fontWeight={800} fontFamily={FONT}>
            MANTIS SHRIMP
          </text>
        </g>
      </g>
    );
  }

  /* BEAT 62 (SKY_BLUE): Warm Outro Wave + Small Mantis Shrimp Next-Episode Emblem */
  return (
    <g id="v24-tardi-explain-b62">
      <GroundShadow cx={680} cy={792} rx={155} ry={22} />
      <CuteTardigrade
        x={680}
        y={774}
        scale={1.5}
        frame={frame}
        pose="wave"
        tunState="active"
        emotion="happy"
        accessory="scarf_yellow"
      />
      <g transform={`translate(1290, 480) scale(${popIn.toFixed(3)})`}>
        <circle cx={0} cy={0} r={172} fill="#0F172A" stroke="#FACC15" strokeWidth={6} />
        <MantisShrimpSilhouetteHero x={0} y={-14} scale={0.62} frame={frame} punchExtend={0.3} />
        <rect x={-175} y={82} width={350} height={52} rx={26} fill="#FACC15" stroke={INK} strokeWidth={3.5} />
        <text x={0} y={116} textAnchor="middle" fill={INK} fontSize={23} fontWeight={900} fontFamily={FONT}>
          TẬP SAU: TÔM TÍCH
        </text>
      </g>
    </g>
  );
};
