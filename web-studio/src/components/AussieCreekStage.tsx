import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteCreekShrimp, CutePlatypus } from "./PlatypusSpriteKit";
import type {
  AutoTimeOfDay,
  CameraFramingId,
  CreekDetailId,
  CreekEnvId,
} from "../lib/v7/episodeJsonSchema";

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

/**
 * Every RIVER_SUNLIT beat rendering CutePlatypus with pose="top_down_swim"
 * MUST render the overhead top-down water backdrop (ripples + floating leaves)
 * so character angle and background perspective are 100% synchronized!
 */
const TOP_DOWN_RIVER_DETAILS = new Set<CreekDetailId>([
  "PLATY_CREEK_B02_TOP_SWIM",
  "PLATY_CREEK_B23_COLD_COAT",
  "PLATY_CREEK_B28_ANCIENT_FERN",
  "PLATY_CREEK_B33_RESCUE_CREEK",
  "PLATY_CREEK_B41_EVOLUTION_MASTER",
  "PLATY_CREEK_B55_THANK_SWIM",
]);

export interface AussieCreekStageProps {
  env?: CreekEnvId;
  detail?: CreekDetailId;
  cameraFraming?: CameraFramingId;
  timeOfDay?: AutoTimeOfDay;
  frame: number;
  localFrame: number;
  durationFrames: number;
  uid?: string;
}

/* ============================================================================
 * STATIC MULTI-DEPTH AUSTRALIAN CREEK BACKDROPS (React.memo — ZERO frame prop!)
 *   - 6 environments: RIVER_SUNLIT, MUSEUM_1799, DARK_RIVERBED,
 *     UV_NIGHT_LAB, RIVERBANK_BURROW, DROUGHT_BASIN
 *   - MANDATORY SUBTITLE CONTRAST RULE: ALL 6 environments include a dark
 *     ground/cobble/floor band across y=760–1080 so white subtitles are 100% crisp!
 *   - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, 0 emojis!
 * ========================================================================== */

const AussieCreekBackdropStatic: React.FC<{
  env: CreekEnvId;
  useTopDownRiver: boolean;
  gradId: string;
}> = React.memo(({ env, useTopDownRiver, gradId }) => {
  if (env === "MUSEUM_1799") {
    return (
      <g id="aussie-creek-static-MUSEUM_1799">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A1C15" />
            <stop offset="55%" stopColor="#3B261C" />
            <stop offset="100%" stopColor="#1C1410" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Vintage Wood-Paneled British Museum Wall */}
        <g stroke="#4A3225" strokeWidth={4} fill="none" opacity={0.6}>
          <rect x={90} y={140} width={520} height={540} rx={12} />
          <rect x={700} y={140} width={520} height={540} rx={12} />
          <rect x={1310} y={140} width={520} height={540} rx={12} />
        </g>
        {/* Warm Brass Oil Lamp Glow Cone (0 blur!) */}
        <polygon points="360,210 520,210 780,780 120,780" fill="#FDE047" opacity={0.11} stroke="none" />
        <g transform="translate(440, 215)" stroke={INK} strokeWidth={3.5}>
          <rect x={-36} y={-24} width={72} height={36} rx={14} fill="#D97706" />
          <ellipse cx={0} cy={14} rx={48} ry={16} fill="#F59E0B" />
          <circle cx={0} cy={-4} r={14} fill="#FEF08A" stroke="none" />
        </g>
        {/* Dark Oak Examination Table (y=740..1080 dark high-contrast band for subtitles!) */}
        <rect x={0} y={740} width={1920} height={340} fill="#1C1917" stroke="#44403C" strokeWidth={4} />
        <rect x={0} y={820} width={1920} height={260} fill="#0F172A" fillOpacity={0.68} stroke="none" />
        {/* 1799 Aged Parchment Manuscript & Crimson Wax Seal on Right */}
        <g transform="translate(1480, 560) rotate(5)" stroke={INK} strokeWidth={3.5}>
          <rect x={-145} y={-110} width={290} height={210} rx={14} fill="#FEF3C7" />
          <line x1={-105} y1={-62} x2={98} y2={-62} stroke="#92400E" strokeWidth={4} opacity={0.65} />
          <line x1={-105} y1={-28} x2={82} y2={-28} stroke="#92400E" strokeWidth={4} opacity={0.65} />
          <line x1={-105} y1={6} x2={60} y2={6} stroke="#92400E" strokeWidth={4} opacity={0.65} />
          {/* Crimson Wax Seal 1799 */}
          <circle cx={68} cy={52} r={38} fill="#B91C1C" stroke="#7F1D1D" strokeWidth={4} />
          <text x={68} y={60} textAnchor="middle" fill="#FEF08A" fontSize={23} fontWeight={900} fontFamily={FONT} stroke="none">
            1799
          </text>
        </g>
        {/* Vintage Brass Magnifying Glass resting on Left */}
        <g transform="translate(420, 610) rotate(-24)" stroke={INK} strokeWidth={4.5}>
          <rect x={44} y={-10} width={110} height={20} rx={9} fill="#92400E" />
          <circle cx={0} cy={0} r={54} fill="#E0F2FE" fillOpacity={0.35} stroke="#D97706" strokeWidth={8} />
          <path d="M -24,-22 Q -8,-34 14,-24" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
        </g>
      </g>
    );
  }

  if (env === "DARK_RIVERBED") {
    return (
      <g id="aussie-creek-static-DARK_RIVERBED">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050B18" />
            <stop offset="55%" stopColor="#0B192C" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Faint Suspended River Silt Particles */}
        <g fill="#38BDF8" opacity={0.18} stroke="none">
          {[190, 420, 740, 1080, 1420, 1690].map((sx, i) => (
            <circle key={sx} cx={sx} cy={260 + (i % 3) * 140} r={4 + (i % 2) * 2.5} />
          ))}
        </g>
        {/* Dark Mud & River Silt Floor (y=770..1080) */}
        <path d="M 0,785 Q 480,750 960,792 T 1920,775 L 1920,1080 L 0,1080 Z" fill="#0F172A" stroke="#1E293B" strokeWidth={4} />
        <path d="M 0,835 Q 640,805 1280,842 T 1920,825 L 1920,1080 L 0,1080 Z" fill="#090D16" stroke="none" />
      </g>
    );
  }

  if (env === "UV_NIGHT_LAB") {
    return (
      <g id="aussie-creek-static-UV_NIGHT_LAB">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09051A" />
            <stop offset="55%" stopColor="#1B103F" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Top UV Lamp Housing */}
        <g transform="translate(960, 212)">
          <rect x={-110} y={-20} width={220} height={38} rx={19} fill="#581C87" stroke="#C084FC" strokeWidth={3.5} />
          <rect x={-72} y={14} width={144} height={8} rx={4} fill="#E9D5FF" stroke="none" />
        </g>
        {/* Subtle Overhead Purple UV Cone (0 blur!) */}
        <polygon points="888,226 1032,226 1420,820 500,820" fill="#A855F7" opacity={0.11} stroke="none" />
        {/* Deep Midnight Water Floor (y=780..1080) */}
        <path d="M 0,800 Q 640,772 1280,804 T 1920,788 L 1920,1080 L 0,1080 Z" fill="#0B1120" stroke="#312E81" strokeWidth={3.5} />
      </g>
    );
  }

  if (env === "RIVERBANK_BURROW") {
    return (
      <g id="aussie-creek-static-RIVERBANK_BURROW">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2B1B12" />
            <stop offset="52%" stopColor="#3E271A" />
            <stop offset="100%" stopColor="#1C120C" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Arched Earthen Tunnel Walls */}
        <path d="M 0,0 L 1920,0 L 1920,380 Q 960,180 0,380 Z" fill="#1C120C" stroke="#5C3A21" strokeWidth={5} />
        {/* Hanging Eucalyptus Roots */}
        <g fill="none" stroke="#78350F" strokeWidth={7} strokeLinecap="round" opacity={0.7}>
          <path d="M 240,180 Q 260,290 215,390" />
          <path d="M 310,165 Q 340,250 305,330" />
          <path d="M 1640,170 Q 1605,280 1650,380" />
          <path d="M 1560,155 Q 1540,240 1575,315" />
        </g>
        {/* Dark Warm Earthen Floor & Dried Leaf Nest (y=765..1080 high contrast for subtitles!) */}
        <path d="M 0,775 Q 480,745 960,778 T 1920,765 L 1920,1080 L 0,1080 Z" fill="#1C1410" stroke="#5C3A21" strokeWidth={4} />
        <rect x={0} y={830} width={1920} height={250} fill="#0F172A" fillOpacity={0.62} stroke="none" />
      </g>
    );
  }

  if (env === "DROUGHT_BASIN") {
    return (
      <g id="aussie-creek-static-DROUGHT_BASIN">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="46%" stopColor="#9A3412" />
            <stop offset="72%" stopColor="#431407" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Hazy Smoky Setting Sun */}
        <circle cx={960} cy={380} r={120} fill="#FB923C" opacity={0.22} stroke="none" />
        <circle cx={960} cy={380} r={74} fill="#FDBA74" opacity={0.45} stroke="none" />
        {/* Bare Distant Eucalyptus Silhouettes */}
        <g stroke="#1C1917" strokeWidth={10} strokeLinecap="round" opacity={0.75}>
          <path d="M 210,740 L 210,470 M 210,550 L 155,490 M 210,580 L 265,520" />
          <path d="M 1710,740 L 1710,460 M 1710,540 L 1650,480 M 1710,590 L 1775,525" />
        </g>
        {/* Cracked Dark Dry Riverbed Ground (y=755..1080 dark contrast band!) */}
        <path d="M 0,758 Q 480,732 960,762 T 1920,748 L 1920,1080 L 0,1080 Z" fill="#1E293B" stroke="#0F172A" strokeWidth={4} />
        {/* Shrinking Remaining Creek Puddle */}
        <ellipse cx={960} cy={778} rx={340} ry={34} fill="#0E7490" fillOpacity={0.55} stroke="#38BDF8" strokeWidth={3} />
        {/* Dry Mud Crack Lines */}
        <g fill="none" stroke="#0F172A" strokeWidth={3.5} opacity={0.75}>
          <path d="M 180,820 L 260,848 L 330,818 M 260,848 L 285,890" />
          <path d="M 1520,815 L 1610,852 L 1710,825 M 1610,852 L 1590,895" />
        </g>
      </g>
    );
  }

  // Default: RIVER_SUNLIT (TOP_DOWN or Underwater/Surface Creek — both with dark bottom contrast band!)
  if (useTopDownRiver) {
    return (
      <g id="aussie-creek-static-RIVER_SUNLIT-TOP_DOWN">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="56%" stopColor="#0D9488" />
            <stop offset="80%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Crisp Water Ripple Rings */}
        <g fill="none" stroke="#99F6E4" strokeWidth={3} opacity={0.24}>
          <circle cx={960} cy={510} r={250} />
          <circle cx={960} cy={510} r={390} />
          <circle cx={960} cy={510} r={530} />
        </g>
        {/* Floating Australian Eucalyptus Leaves & Smooth Creek Stones along outer banks */}
        {[
          { x: 220, y: 290, rot: 28 },
          { x: 1690, y: 310, rot: -42 },
          { x: 290, y: 690, rot: 115 },
          { x: 1640, y: 685, rot: -125 },
        ].map((lf, idx) => (
          <g key={idx} transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.rot})`} stroke={INK} strokeWidth={3.5}>
            <path d="M -52,0 C -28,-22 28,-22 54,0 C 28,22 -28,22 -52,0 Z" fill={idx % 2 === 0 ? "#10B981" : "#34D399"} />
            <line x1={-40} y1={0} x2={42} y2={0} stroke="#065F46" strokeWidth={2.5} />
          </g>
        ))}
        {/* Dark Deep Creek Shelf Band (y=790..1080) for Crisp White Subtitles! */}
        <path d="M 0,810 Q 480,782 960,812 T 1920,800 L 1920,1080 L 0,1080 Z" fill="#0F172A" fillOpacity={0.86} stroke="none" />
      </g>
    );
  }

  return (
    <g id="aussie-creek-static-RIVER_SUNLIT">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="48%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0F4C5C" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
      {/* Sunlit Diagonal Underwater Light Shafts (0 blur!) */}
      <g fill="#CCFBF1" opacity={0.14} stroke="none">
        <polygon points="220,0 430,0 640,860 340,860" />
        <polygon points="790,0 1050,0 1210,860 890,860" />
        <polygon points="1380,0 1600,0 1770,860 1490,860" />
      </g>
      {/* Hanging Eucalyptus Foliage Framing Left & Right Edges */}
      <g stroke={INK} strokeWidth={3.5} strokeLinecap="round">
        {[140, 270, 1650, 1780].map((bx, i) => (
          <g key={bx}>
            <path d={`M ${bx},0 Q ${bx + (i % 2 === 0 ? 32 : -32)},170 ${bx + (i % 2 === 0 ? -10 : 10)},320`} fill="none" stroke="#15803D" strokeWidth={8} />
            <ellipse cx={bx + (i % 2 === 0 ? 18 : -18)} cy={150} rx={44} ry={16} transform={`rotate(${i % 2 === 0 ? 22 : -22} ${bx} 150)`} fill="#22C55E" />
            <ellipse cx={bx + (i % 2 === 0 ? -12 : 12)} cy={245} rx={40} ry={15} transform={`rotate(${i % 2 === 0 ? -24 : 24} ${bx} 245)`} fill="#34D399" />
          </g>
        ))}
      </g>
      {/* Dark Slate Creekbed & Smooth Blue-Black Cobbles (y=775..1080 high contrast for white subtitles!) */}
      <path d="M 0,792 Q 480,762 960,795 T 1920,782 L 1920,1080 L 0,1080 Z" fill="#1E293B" stroke="#0F172A" strokeWidth={4} />
      <path d="M 0,842 Q 640,814 1280,846 T 1920,832 L 1920,1080 L 0,1080 Z" fill="#0F172A" stroke="none" />
      {[210, 440, 720, 1180, 1460, 1710].map((px, i) => (
        <ellipse
          key={px}
          cx={px}
          cy={820 + (i % 2) * 14}
          rx={52 + (i % 3) * 12}
          ry={16}
          fill={i % 2 === 0 ? "#334155" : "#1E293B"}
          stroke="#0F172A"
          strokeWidth={3}
        />
      ))}
    </g>
  );
});
AussieCreekBackdropStatic.displayName = "AussieCreekBackdropStatic";

export const AussieCreekStage: React.FC<AussieCreekStageProps> = React.memo(
  ({
    env = "RIVER_SUNLIT",
    detail = "PLATY_CREEK_B01_CURIOUS_FLOAT",
    cameraFraming = "WIDE_OCEAN",
    frame,
    localFrame,
    durationFrames,
    uid = "creek",
  }) => {
    const safeDur = Math.max(1, durationFrames);
    const u = Math.max(0, Math.min(1, localFrame / safeDur));
    const gradId = `aussie-creek-bg-${uid}-${env}`;
    const isWaterEnv = env === "RIVER_SUNLIT" || env === "DARK_RIVERBED" || env === "UV_NIGHT_LAB";
    const useTopDownRiver =
      env === "RIVER_SUNLIT" && (cameraFraming === "TOP_DOWN" || TOP_DOWN_RIVER_DETAILS.has(detail));

    return (
      <g
        id="stage-aussie-creek"
        data-env={env}
        data-detail={detail}
        data-camera-framing={cameraFraming}
        data-river-view={useTopDownRiver ? "top-down" : "side"}
      >
        <AussieCreekBackdropStatic env={env} useTopDownRiver={useTopDownRiver} gradId={gradId} />

        {/* Subtle Rising Creek Water Bubbles */}
        {isWaterEnv && (
          <g id="aussie-creek-ambient-bubbles" fill="none" stroke="#E0F2FE" strokeWidth={2.5} opacity={0.4}>
            {[240, 560, 880, 1260, 1580, 1740].map((bx, i) => {
              const by = 820 - ((frame * (1.2 + (i % 3) * 0.4) + i * 155) % 740);
              const drift = Math.sin(frame * 0.06 + i) * 14;
              return <circle key={i} cx={bx + drift} cy={by} r={5.5 + (i % 3) * 3} />;
            })}
          </g>
        )}

        {/* BEAT 1: EXTREME_CLOSEUP curious float portrait */}
        {detail === "PLATY_CREEK_B01_CURIOUS_FLOAT" && (
          <CutePlatypus x={960} y={530} scale={2.05} frame={frame} pose="curious_float" emotion="happy" accessory="eucalyptus_leaf_badge" />
        )}

        {/* BEAT 2: TOP_DOWN gliding smoothly across sunlit Aussie creek */}
        {detail === "PLATY_CREEK_B02_TOP_SWIM" && (() => {
          const sx = interpolate(u, [0, 1], [760, 1140], { easing: Easing.inOut(Easing.sin) });
          return (
            <CutePlatypus x={sx} y={515} scale={1.72} frame={frame} pose="top_down_swim" emotion="happy" accessory="eucalyptus_leaf_badge" />
          );
        })()}

        {/* BEAT 3: MUSEUM_1799 British Museum specimen (STRICTLY accessory="none"!) */}
        {detail === "PLATY_CREEK_B03_MUSEUM_1799" && (
          <CutePlatypus x={960} y={540} scale={1.72} frame={frame} pose="curious_float" emotion="surprised" accessory="none" />
        )}

        {/* BEAT 6: EXTREME_CLOSEUP macro rubbery duck bill with glowing blue sensors */}
        {detail === "PLATY_CREEK_B06_CLOSEUP_BILL" && (
          <CutePlatypus x={960} y={545} scale={2.15} frame={frame} pose="closeup_bill" emotion="happy" accessory="eucalyptus_leaf_badge" showBillSensors={true} />
        )}

        {/* BEAT 7: DARK_RIVERBED synchronized top-down dive with eyes/ears/nostrils tightly sealed toward top-down shrimp */}
        {detail === "PLATY_CREEK_B07_DARK_DIVE" && (() => {
          const sx = interpolate(u, [0, 1], [620, 880], { easing: Easing.inOut(Easing.sin) });
          return (
            <g>
              <CuteCreekShrimp x={1350} y={555} scale={1.22} frame={frame} showElectricPulse={true} topDown={true} />
              <CutePlatypus
                x={sx}
                y={505}
                scale={1.58}
                frame={frame}
                pose="top_down_swim"
                emotion="happy"
                accessory="eucalyptus_leaf_badge"
                closedTight={true}
              />
            </g>
          );
        })()}

        {/* BEAT 8: DARK_RIVERBED EXTREME_CLOSEUP sealed eyes/ears/nostrils + cyan radar */}
        {detail === "PLATY_CREEK_B08_BLIND_RADAR" && (
          <g>
            <CuteCreekShrimp x={1440} y={580} scale={1.15} frame={frame} showElectricPulse={true} />
            <CutePlatypus x={800} y={530} scale={1.88} frame={frame} pose="blind_dive" emotion="happy" accessory="eucalyptus_leaf_badge" showBillSensors={true} />
          </g>
        )}

        {/* BEAT 11: RIVER_SUNLIT defensive side stance flashing venomous ankle spur */}
        {detail === "PLATY_CREEK_B11_SPUR_WARN" && (
          <CutePlatypus x={960} y={535} scale={1.85} frame={frame} pose="spur_defense" emotion="scared" accessory="eucalyptus_leaf_badge" />
        )}

        {/* BEAT 15: RIVERBANK_BURROW curled warmly beside 2 ivory-white eggs */}
        {detail === "PLATY_CREEK_B15_BURROW_EGGS" && (
          <CutePlatypus x={930} y={545} scale={1.85} frame={frame} pose="burrow_curl" emotion="happy" accessory="eucalyptus_leaf_badge" showEggs={true} />
        )}

        {/* BEAT 17: RIVERBANK_BURROW EXTREME_CLOSEUP mother belly fur sweating glowing milk (accessory="none"!) */}
        {detail === "PLATY_CREEK_B17_MILK_SWEAT" && (
          <CutePlatypus x={960} y={545} scale={2.15} frame={frame} pose="burrow_curl" emotion="happy" accessory="none" showMilkGroove={true} />
        )}

        {/* BEAT 20: RIVER_SUNLIT OVER_SHOULDER_POV puffed cheeks full of creek prey */}
        {detail === "PLATY_CREEK_B20_PUFFED_CHEEKS" && (
          <CutePlatypus x={960} y={545} scale={2.05} frame={frame} pose="closeup_bill" emotion="happy" accessory="eucalyptus_leaf_badge" puffedCheeks={true} />
        )}

        {/* BEAT 23: RIVER_SUNLIT TOP_DOWN swimming in cold water with trapped air bubbles */}
        {detail === "PLATY_CREEK_B23_COLD_COAT" && (() => {
          const sx = interpolate(u, [0, 1], [790, 1130], { easing: Easing.inOut(Easing.sin) });
          return (
            <CutePlatypus x={sx} y={515} scale={1.72} frame={frame} pose="top_down_swim" emotion="happy" accessory="eucalyptus_leaf_badge" showAirBubbles={true} />
          );
        })()}

        {/* BEAT 24: UV_NIGHT_LAB waiting in dark as UV beam turns on */}
        {detail === "PLATY_CREEK_B24_NIGHT_WAIT" && (
          <CutePlatypus x={960} y={540} scale={1.82} frame={frame} pose="curious_float" emotion="surprised" accessory="eucalyptus_leaf_badge" />
        )}

        {/* BEAT 25: UV_NIGHT_LAB EXTREME_CLOSEUP full-body cyan-green UV biofluorescence! */}
        {detail === "PLATY_CREEK_B25_UV_BOOM" && (
          <CutePlatypus x={960} y={540} scale={2.12} frame={frame} pose="uv_glow" emotion="happy" accessory="eucalyptus_leaf_badge" showUvBeam={true} />
        )}

        {/* BEAT 28: RIVER_SUNLIT ancient 160M-year fern reflections */}
        {detail === "PLATY_CREEK_B28_ANCIENT_FERN" && (() => {
          const sx = interpolate(u, [0, 1], [760, 1140], { easing: Easing.inOut(Easing.sin) });
          return (
            <g>
              {/* Subtle translucent prehistoric fern fronds reflected along top corners */}
              <g fill="#065F46" opacity={0.32} stroke="none">
                <path d="M 160,640 Q 260,460 440,390 Q 320,520 220,680 Z" />
                <path d="M 1760,640 Q 1660,460 1480,390 Q 1600,520 1700,680 Z" />
              </g>
              <CutePlatypus x={sx} y={530} scale={1.68} frame={frame} pose="top_down_swim" emotion="happy" accessory="eucalyptus_leaf_badge" />
            </g>
          );
        })()}

        {/* BEAT 29: DROUGHT_BASIN grounded right inside the shrinking creek puddle */}
        {detail === "PLATY_CREEK_B29_DROUGHT_HOME" && (
          <g id="platy-b29-grounded-drought">
            <ellipse cx={960} cy={778} rx={155} ry={16} fill="none" stroke="#7DD3FC" strokeWidth={3} opacity={0.62} />
            <CutePlatypus x={960} y={664} scale={1.54} frame={frame} pose="curious_float" emotion="scared" accessory="eucalyptus_leaf_badge" />
          </g>
        )}

        {/* BEAT 32: DROUGHT_BASIN curled tightly on the left dry cracked mud bank beside the puddle (x=445, strictly left of puddle x=620..1300!) */}
        {detail === "PLATY_CREEK_B32_BUSHFIRE_SHELTER" && (
          <g id="platy-b32-grounded-shelter" data-bank-zone="left-dry-bank">
            {/* Subtle warm drifting bushfire ash particles (0 blur!) */}
            <g fill="#FDBA74" opacity={0.42} stroke="none">
              {[320, 560, 780, 1140, 1380, 1610].map((ax, i) => (
                <circle
                  key={ax}
                  cx={ax + Math.sin(frame * 0.05 + i) * 18}
                  cy={310 + ((frame * 0.9 + i * 95) % 280)}
                  r={3.5 + (i % 2) * 2}
                />
              ))}
            </g>
            {/* Grounded dry mud bank shadow beneath curled platypus (x in [276, 600], clear of blue puddle!) */}
            <ellipse cx={438} cy={774} rx={162} ry={20} fill="#0F172A" opacity={0.74} stroke="none" />
            <CutePlatypus x={445} y={656} scale={1.64} frame={frame} pose="burrow_curl" emotion="scared" accessory="eucalyptus_leaf_badge" />
          </g>
        )}

        {/* BEAT 33: RIVER_SUNLIT restored creek sanctuary swimming briskly */}
        {detail === "PLATY_CREEK_B33_RESCUE_CREEK" && (() => {
          const sx = interpolate(u, [0, 1], [760, 1140], { easing: Easing.inOut(Easing.sin) });
          return (
            <CutePlatypus x={sx} y={525} scale={1.68} frame={frame} pose="top_down_swim" emotion="happy" accessory="eucalyptus_leaf_badge" />
          );
        })()}

        {/* BEAT 35: RIVER_SUNLIT EXTREME_CLOSEUP warm one-of-a-kind gaze */}
        {detail === "PLATY_CREEK_B35_ONE_OF_A_KIND" && (
          <CutePlatypus x={960} y={545} scale={2.12} frame={frame} pose="closeup_bill" emotion="happy" accessory="eucalyptus_leaf_badge" curiousSparkles={true} />
        )}

        {/* BEAT 37: UV_NIGHT_LAB hero glowing before 5-episode team showcase */}
        {detail === "PLATY_CREEK_B37_TEAM_INTRO" && (
          <CutePlatypus x={960} y={540} scale={1.92} frame={frame} pose="uv_glow" emotion="happy" accessory="eucalyptus_leaf_badge" showUvBeam={true} />
        )}

        {/* BEAT 40: RIVER_SUNLIT EXTREME_CLOSEUP friendly moral smile */}
        {detail === "PLATY_CREEK_B40_DONT_JUDGE" && (
          <CutePlatypus x={960} y={535} scale={2.06} frame={frame} pose="curious_float" emotion="happy" accessory="eucalyptus_leaf_badge" />
        )}

        {/* BEAT 41: RIVER_SUNLIT WIDE_OCEAN gliding smoothly making sparkling ripples */}
        {detail === "PLATY_CREEK_B41_EVOLUTION_MASTER" && (() => {
          const sx = interpolate(u, [0, 1], [750, 1150], { easing: Easing.inOut(Easing.sin) });
          return (
            <CutePlatypus x={sx} y={520} scale={1.68} frame={frame} pose="top_down_swim" emotion="happy" accessory="eucalyptus_leaf_badge" />
          );
        })()}

        {/* BEAT 43: RIVER_SUNLIT EXTREME_CLOSEUP playful raised brow with floating golden ? */}
        {detail === "PLATY_CREEK_B43_WAIT_RIVAL" && (
          <g>
            {[
              [560, 420],
              [1360, 420],
            ].map(([qx, qy], i) => {
              const qBob = Math.sin(frame * 0.1 + i * 2) * 10;
              return (
                <g key={i} transform={`translate(${qx}, ${(qy + qBob).toFixed(1)})`}>
                  <circle cx={0} cy={0} r={42} fill="#0F172A" stroke="#FACC15" strokeWidth={4.5} />
                  <text x={0} y={14} textAnchor="middle" fill="#FACC15" fontSize={48} fontWeight={900} fontFamily={FONT}>
                    ?
                  </text>
                </g>
              );
            })}
            <CutePlatypus x={960} y={545} scale={2.05} frame={frame} pose="closeup_bill" emotion="happy" accessory="eucalyptus_leaf_badge" curiousSparkles={true} />
          </g>
        )}

        {/* BEAT 44: RIVERBANK_BURROW looking right toward glowing deep African red-earth tunnel */}
        {detail === "PLATY_CREEK_B44_TUNNEL_PORTAL" && (
          <g>
            {/* Glowing East Africa subterranean tunnel portal opening on right */}
            <g transform="translate(1380, 520)">
              <circle cx={0} cy={0} r={195} fill="#9A3412" opacity={0.28} stroke="none" />
              <circle cx={0} cy={0} r={154} fill="#1C120C" stroke="#FACC15" strokeWidth={6} strokeDasharray="16 12" />
              <circle cx={0} cy={0} r={112} fill="#431407" stroke="#F97316" strokeWidth={3.5} />
              <text x={0} y={24} textAnchor="middle" fill="#FACC15" fontSize={88} fontWeight={900} fontFamily={FONT}>
                ?
              </text>
            </g>
            <CutePlatypus x={640} y={540} scale={1.72} frame={frame} pose="curious_float" emotion="surprised" accessory="eucalyptus_leaf_badge" />
          </g>
        )}

        {/* BEAT 51: RIVER_SUNLIT cheerful waving paw */}
        {detail === "PLATY_CREEK_B51_SEE_YOU_EP6" && (
          <CutePlatypus x={960} y={535} scale={1.9} frame={frame} pose="curious_float" emotion="happy" accessory="eucalyptus_leaf_badge" wavePaw={true} />
        )}

        {/* BEAT 54: RIVER_SUNLIT EXTREME_CLOSEUP smiling portrait asking favorite surprise */}
        {detail === "PLATY_CREEK_B54_SURPRISE_COMMENT" && (
          <CutePlatypus x={960} y={545} scale={2.1} frame={frame} pose="closeup_bill" emotion="happy" accessory="eucalyptus_leaf_badge" curiousSparkles={true} />
        )}

        {/* BEAT 55: RIVER_SUNLIT TOP_DOWN gentle curved swim thank-you */}
        {detail === "PLATY_CREEK_B55_THANK_SWIM" && (() => {
          const sx = interpolate(u, [0, 1], [770, 1140], { easing: Easing.inOut(Easing.sin) });
          return (
            <CutePlatypus x={sx} y={520} scale={1.7} frame={frame} pose="top_down_swim" emotion="happy" accessory="eucalyptus_leaf_badge" />
          );
        })()}

        {/* BEAT 56: UV_NIGHT_LAB glowing blue-green wave goodbye */}
        {detail === "PLATY_CREEK_B56_UV_OUTRO" && (
          <CutePlatypus x={960} y={535} scale={1.95} frame={frame} pose="uv_glow" emotion="happy" accessory="eucalyptus_leaf_badge" showUvBeam={true} wavePaw={true} />
        )}
      </g>
    );
  }
);
AussieCreekStage.displayName = "AussieCreekStage";
