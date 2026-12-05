import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteAxolotl, CuteTilapiaFish } from "./AxolotlSpriteKit";
import type {
  AutoTimeOfDay,
  CameraFramingId,
  LakeDetailId,
  LakeEnvId,
} from "../lib/v7/episodeJsonSchema";

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface XochimilcoLakeStageProps {
  env?: LakeEnvId;
  detail?: LakeDetailId;
  cameraFraming?: CameraFramingId;
  timeOfDay?: AutoTimeOfDay;
  frame: number;
  localFrame: number;
  durationFrames: number;
  uid?: string;
}

/* ============================================================================
 * STATIC MULTI-DEPTH XOCHIMILCO LAKE BACKDROPS (React.memo — ZERO frame prop!)
 *   - 6 environments: LAKE_SUNLIT, CANAL_MURKY, MICRO_CELL_LAB,
 *     AZTEC_TWILIGHT, AQUARIUM_TANK, BIO_GLOW_NIGHT
 *   - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, 0 emojis!
 * ========================================================================== */

const XochimilcoBackdropStatic: React.FC<{
  env: LakeEnvId;
  cameraFraming: CameraFramingId;
  gradId: string;
}> = React.memo(({ env, cameraFraming, gradId }) => {
  if (env === "MICRO_CELL_LAB") {
    return (
      <g id="xochimilco-static-MICRO_CELL_LAB">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071426" />
            <stop offset="52%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Precision Microscope Grid Lines */}
        <g stroke="#38BDF8" strokeWidth={1.6} opacity={0.14}>
          {[240, 480, 720, 960, 1200, 1440, 1680].map((gx) => (
            <line key={`gx_${gx}`} x1={gx} y1={140} x2={gx} y2={920} />
          ))}
          {[260, 400, 540, 680, 820].map((gy) => (
            <line key={`gy_${gy}`} x1={120} y1={gy} x2={1800} y2={gy} />
          ))}
        </g>
        {/* Optical Concentric Microscope Rings */}
        <g transform="translate(960, 540)" fill="none" stroke="#34D399">
          <circle cx={0} cy={0} r={410} strokeWidth={2.5} opacity={0.18} />
          <circle cx={0} cy={0} r={295} strokeWidth={2.8} strokeDasharray="16 12" opacity={0.3} />
          <circle cx={0} cy={0} r={185} strokeWidth={2} opacity={0.22} />
        </g>
        {/* Crisp Optical Corner Brackets */}
        <g fill="none" stroke="#38BDF8" strokeWidth={4.5} opacity={0.42} strokeLinecap="round">
          <path d="M 110,210 L 110,165 L 155,165" />
          <path d="M 1810,210 L 1810,165 L 1765,165" />
          <path d="M 110,835 L 110,880 L 155,880" />
          <path d="M 1810,835 L 1810,880 L 1765,880" />
        </g>
      </g>
    );
  }

  if (env === "AQUARIUM_TANK") {
    return (
      <g id="xochimilco-static-AQUARIUM_TANK">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="55%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Crisp Glass Tank Outer Frame Rim */}
        <rect x={54} y={54} width={1812} height={972} rx={26} fill="none" stroke="#0284C7" strokeWidth={12} opacity={0.38} />
        {/* Diagonal Glass Glint Streaks */}
        <g fill="#FFFFFF" opacity={0.18} stroke="none">
          <polygon points="180,60 320,60 120,760 40,760" />
          <polygon points="1580,60 1660,60 1440,760 1370,760" />
        </g>
        {/* Right-Side Aquarium Air Filter Tube */}
        <g transform="translate(1720, 0)" stroke={INK} strokeWidth={4}>
          <rect x={-26} y={60} width={52} height={740} rx={14} fill="#CBD5E1" />
          <rect x={-34} y={690} width={68} height={120} rx={16} fill="#334155" />
          <line x1={-16} y1={720} x2={16} y2={720} stroke="#94A3B8" strokeWidth={4} />
          <line x1={-16} y1={744} x2={16} y2={744} stroke="#94A3B8" strokeWidth={4} />
          <line x1={-16} y1={768} x2={16} y2={768} stroke="#94A3B8" strokeWidth={4} />
        </g>
        {/* Dark Slate Sand & Smooth Stone Pebbles Bed (high contrast for white subtitles!) */}
        <path d="M 0,790 Q 480,762 960,790 T 1920,782 L 1920,1080 L 0,1080 Z" fill="#334155" stroke="#0F172A" strokeWidth={4} />
        <path d="M 0,835 Q 480,810 960,838 T 1920,828 L 1920,1080 L 0,1080 Z" fill="#1E293B" stroke="none" />
        {[220, 380, 610, 880, 1140, 1390, 1590].map((px, i) => (
          <ellipse
            key={px}
            cx={px}
            cy={824 + (i % 2) * 14}
            rx={48 + (i % 3) * 12}
            ry={16}
            fill={i % 2 === 0 ? "#475569" : "#334155"}
            stroke="#0F172A"
            strokeWidth={3}
          />
        ))}
        {/* Lush Green Aquarium Plants */}
        {[240, 410, 1490].map((ax, i) => (
          <g key={ax} transform={`translate(${ax}, 810)`} stroke={INK} strokeWidth={3.5}>
            <path d="M 0,0 C -26,-95 -18,-185 8,-255 C 24,-180 28,-95 0,0 Z" fill={i % 2 === 0 ? "#22C55E" : "#10B981"} />
            <path d="M 0,0 C -58,-75 -66,-145 -38,-205 C -16,-145 -12,-70 0,0 Z" fill="#4ADE80" />
            <path d="M 0,0 C 56,-68 68,-136 42,-195 C 18,-135 12,-65 0,0 Z" fill="#16A34A" />
          </g>
        ))}
      </g>
    );
  }

  if (env === "AZTEC_TWILIGHT") {
    return (
      <g id="xochimilco-static-AZTEC_TWILIGHT">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#311B5C" />
            <stop offset="38%" stopColor="#9D174D" />
            <stop offset="62%" stopColor="#FB923C" />
            <stop offset="63%" stopColor="#0C4A6E" />
            <stop offset="100%" stopColor="#082F49" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Warm Setting Sun Above Distant Mexico Valley Volcanoes */}
        <circle cx={960} cy={470} r={145} fill="#FEF08A" opacity={0.22} stroke="none" />
        <circle cx={960} cy={470} r={88} fill="#FDE047" stroke="none" />
        {/* Distant Mountain Silhouette */}
        <path d="M 0,650 L 280,490 L 580,590 L 820,515 L 1160,575 L 1480,470 L 1920,620 L 1920,670 L 0,670 Z" fill="#4C1D95" opacity={0.55} stroke="none" />
        {/* Ancient Chinampas Floating Garden Islands (Left & Right Banks) */}
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -20,670 L 660,670 L 620,735 L -20,735 Z" fill="#15803D" />
          <path d="M 1260,670 L 1940,670 L 1940,735 L 1300,735 Z" fill="#15803D" />
          {/* Tall Slender Ahuejote Willow Trees Iconic to Xochimilco */}
          {[140, 290, 450, 1460, 1620, 1780].map((tx, i) => (
            <g key={tx} transform={`translate(${tx}, 670)`}>
              <rect x={-9} y={-80} width={18} height={82} fill="#78350F" />
              <ellipse cx={0} cy={-165 - (i % 2) * 28} rx={44} ry={110} fill={i % 2 === 0 ? "#166534" : "#15803D"} />
            </g>
          ))}
        </g>
        {/* Golden Sunset Reflection Path on Canal Water */}
        <g fill="#FDE047" opacity={0.22} stroke="none">
          <rect x={850} y={695} width={220} height={14} rx={7} />
          <rect x={810} y={735} width={300} height={16} rx={8} />
          <rect x={760} y={785} width={400} height={18} rx={9} />
        </g>
      </g>
    );
  }

  if (env === "CANAL_MURKY") {
    return (
      <g id="xochimilco-static-CANAL_MURKY">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="50%" stopColor="#1E3A2F" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Murky Canal Muddy Silt Bed & Tangled Roots */}
        <path d="M 0,835 Q 480,795 960,840 T 1920,825 L 1920,1080 L 0,1080 Z" fill="#1C1917" stroke="#334155" strokeWidth={4} />
        <g fill="none" stroke="#44403C" strokeWidth={12} strokeLinecap="round" opacity={0.75}>
          <path d="M 60,0 C 120,210 90,440 210,840" />
          <path d="M 150,0 C 210,180 280,350 240,560" />
          <path d="M 1830,0 C 1760,240 1790,460 1660,840" />
        </g>
      </g>
    );
  }

  if (env === "BIO_GLOW_NIGHT") {
    return (
      <g id="xochimilco-static-BIO_GLOW_NIGHT">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050B18" />
            <stop offset="50%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Soft Layered Concentric Pink-Indigo Glow (0 blur!) */}
        <g transform="translate(960, 540)" stroke="none">
          <circle cx={0} cy={0} r={460} fill="#F472B6" opacity={0.07} />
          <circle cx={0} cy={0} r={310} fill="#EC4899" opacity={0.1} />
          <circle cx={0} cy={0} r={185} fill="#FBCFE8" opacity={0.12} />
        </g>
        {/* Distant Tranquil Night Lake Floor */}
        <path d="M 0,880 Q 640,840 1280,880 T 1920,865 L 1920,1080 L 0,1080 Z" fill="#0B1120" stroke="none" />
      </g>
    );
  }

  // Default: LAKE_SUNLIT (either TOP_DOWN lily-pad canopy or translucent sunlit underwater lake!)
  if (cameraFraming === "TOP_DOWN") {
    return (
      <g id="xochimilco-static-LAKE_SUNLIT-TOP_DOWN">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="50%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Crisp Water Ripple Rings */}
        <g fill="none" stroke="#99F6E4" strokeWidth={3} opacity={0.22}>
          <circle cx={960} cy={540} r={260} />
          <circle cx={960} cy={540} r={390} />
          <circle cx={960} cy={540} r={530} />
        </g>
        {/* Floating Xochimilco Lily Pads & Blooming Pink Water Lilies around perimeter */}
        {[
          { x: 240, y: 290, r: 108, rot: 25, flower: true },
          { x: 1680, y: 280, r: 118, rot: -35, flower: true },
          { x: 270, y: 780, r: 122, rot: 115, flower: false },
          { x: 1650, y: 790, r: 112, rot: -120, flower: true },
          { x: 520, y: 840, r: 82, rot: 45, flower: false },
          { x: 1410, y: 250, r: 78, rot: -60, flower: false },
        ].map((lp, idx) => (
          <g key={idx} transform={`translate(${lp.x}, ${lp.y}) rotate(${lp.rot})`} stroke={INK} strokeWidth={4}>
            <path
              d={`M 0,0 L ${lp.r},-18 A ${lp.r},${lp.r} 0 1,1 ${lp.r},18 Z`}
              fill={idx % 2 === 0 ? "#16A34A" : "#15803D"}
            />
            <line x1={0} y1={0} x2={-lp.r * 0.72} y2={0} stroke="#4ADE80" strokeWidth={3} opacity={0.7} />
            {lp.flower && (
              <g transform="translate(-14, -8)">
                <circle cx={-16} cy={0} r={16} fill="#F472B6" />
                <circle cx={16} cy={0} r={16} fill="#F472B6" />
                <circle cx={0} cy={-16} r={16} fill="#F9A8D4" />
                <circle cx={0} cy={16} r={16} fill="#F9A8D4" />
                <circle cx={0} cy={0} r={10} fill="#FACC15" stroke="none" />
              </g>
            )}
          </g>
        ))}
      </g>
    );
  }

  return (
    <g id="xochimilco-static-LAKE_SUNLIT">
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
        <polygon points="240,0 440,0 640,920 340,920" />
        <polygon points="780,0 1040,0 1200,920 880,920" />
        <polygon points="1360,0 1580,0 1760,920 1480,920" />
      </g>
      {/* Graceful Lotus Stems & Submerged Aquatic Reeds along Edges */}
      <g stroke={INK} strokeWidth={3.5} strokeLinecap="round">
        {[170, 310, 1610, 1760].map((sx, i) => (
          <g key={sx}>
            <path d={`M ${sx},900 Q ${sx + (i % 2 === 0 ? 35 : -35)},520 ${sx + (i % 2 === 0 ? -15 : 15)},110`} fill="none" stroke="#15803D" strokeWidth={10} />
            <ellipse cx={sx + (i % 2 === 0 ? -15 : 15)} cy={112} rx={68} ry={18} fill="#22C55E" />
          </g>
        ))}
      </g>
      {/* Gentle Lakebed Sand */}
      <path d="M 0,860 Q 480,825 960,860 T 1920,845 L 1920,1080 L 0,1080 Z" fill="#115E59" stroke="#134E4A" strokeWidth={4} />
    </g>
  );
});

export const XochimilcoLakeStage: React.FC<XochimilcoLakeStageProps> = React.memo(
  ({
    env = "LAKE_SUNLIT",
    detail = "AXO_LAKE_B01_CLOSEUP_SMILE",
    cameraFraming = "WIDE_OCEAN",
    frame,
    localFrame,
    durationFrames,
    uid = "lake",
  }) => {
    const safeDur = Math.max(1, durationFrames);
    const u = Math.max(0, Math.min(1, localFrame / safeDur));
    const gradId = `xochimilco-bg-${uid}-${env}`;
    const isSilentBeat =
      detail === "AXO_LAKE_B29_SILENT_WATER" || detail === "AXO_LAKE_B43_WOUNDS_HEAL";

    return (
      <g id="stage-xochimilco-lake" data-env={env} data-detail={detail} data-camera-framing={cameraFraming}>
        <XochimilcoBackdropStatic env={env} cameraFraming={cameraFraming} gradId={gradId} />

        {/* Subtle Rising Water Bubbles (except on silent/microscope beats) */}
        {!isSilentBeat && env !== "MICRO_CELL_LAB" && (
          <g id="xochimilco-ambient-bubbles" fill="none" stroke="#E0F2FE" strokeWidth={2.5} opacity={0.45}>
            {[220, 540, 880, 1260, 1580, 1740].map((bx, i) => {
              const by = 920 - ((frame * (1.2 + (i % 3) * 0.45) + i * 165) % 860);
              const drift = Math.sin(frame * 0.06 + i) * 14;
              return <circle key={i} cx={bx + drift} cy={by} r={6 + (i % 3) * 3.5} />;
            })}
          </g>
        )}

        {/* BEAT 1: EXTREME_CLOSEUP smiling portrait occupying half screen */}
        {detail === "AXO_LAKE_B01_CLOSEUP_SMILE" && (
          <CuteAxolotl x={960} y={555} scale={2.35} frame={frame} pose="closeup_smile" emotion="happy" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 2: WIDE_OCEAN gliding gently among lotus stems */}
        {detail === "AXO_LAKE_B02_SWIM_BABY" && (() => {
          const sx = interpolate(u, [0, 1], [760, 1140], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteAxolotl x={sx} y={545} scale={1.42} frame={frame} pose="swim_side" emotion="happy" accessory="lotus_leaf_cap" />
          );
        })()}

        {/* BEAT 3: TOP_DOWN symmetrical 6 feathery gills absorbing oxygen */}
        {detail === "AXO_LAKE_B03_TOP_GILLS" && (
          <CuteAxolotl
            x={960}
            y={540}
            scale={1.85}
            frame={frame}
            pose="top_down_swim"
            emotion="happy"
            accessory="lotus_leaf_cap"
            showOxygenBubbles={true}
          />
        )}

        {/* BEAT 6: OVER_SHOULDER_POV tilapia swoops past; axolotl calmly shows clean dashed missing paw */}
        {detail === "AXO_LAKE_B06_FISH_BITE" && (() => {
          const fishX = interpolate(u, [0, 1], [1320, 1690], { easing: Easing.out(Easing.quad) });
          return (
            <g>
              <CuteTilapiaFish x={fishX} y={420} scale={1.45} frame={frame} silhouette={false} mouthOpen={true} />
              <CuteAxolotl x={770} y={575} scale={1.58} frame={frame} pose="injured_calm" emotion="happy" accessory="lotus_leaf_cap" />
            </g>
          );
        })()}

        {/* BEAT 9: EXTREME_CLOSEUP glowing Blastema regeneration bud under microscope */}
        {detail === "AXO_LAKE_B09_BLASTEMA_24H" && (
          <CuteAxolotl x={920} y={565} scale={1.92} frame={frame} pose="blastema_glow" emotion="happy" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 14: TOP_DOWN microscope position-memory ruler over symmetrical front limbs */}
        {detail === "AXO_LAKE_B14_POSITION_MAP" && (
          <g>
            <CuteAxolotl x={960} y={535} scale={1.82} frame={frame} pose="top_down_swim" emotion="happy" accessory="lotus_leaf_cap" />
            {/* Crisp Emerald Symmetry Coordinate Callipers */}
            <g transform="translate(960, 535)" stroke="#4ADE80" strokeWidth={3.5} fill="none">
              <line x1={32} y1={-155} x2={32} y2={155} strokeDasharray="10 8" />
              <line x1={-12} y1={-130} x2={76} y2={-130} />
              <line x1={-12} y1={130} x2={76} y2={130} />
              <rect x={115} y={-155} width={285} height={46} rx={23} fill="#064E3B" stroke="#4ADE80" strokeWidth={3} />
              <text x={257} y={-124} textAnchor="middle" fill="#A7F3D0" fontSize={21} fontWeight={900} fontFamily={FONT} stroke="none">
                TỌA ĐỘ MỌC CHÍNH XÁC ✓
              </text>
            </g>
          </g>
        )}

        {/* BEAT 19: EXTREME_CLOSEUP playful winking eternal baby mode */}
        {detail === "AXO_LAKE_B19_ETERNAL_BABY" && (
          <g>
            {[
              [560, 390],
              [1360, 400],
              [620, 680],
              [1320, 660],
            ].map(([sx, sy], i) => {
              const p = 0.75 + Math.sin(frame * 0.14 + i * 1.4) * 0.25;
              return (
                <g key={i} transform={`translate(${sx}, ${sy}) scale(${p.toFixed(2)})`} stroke="none">
                  <path d="M 0,-18 L 5,-5 L 18,0 L 5,5 L 0,18 L -5,5 L -18,0 L -5,-5 Z" fill={i % 2 === 0 ? "#FEF08A" : "#FBCFE8"} />
                </g>
              );
            })}
            <CuteAxolotl x={960} y={555} scale={2.25} frame={frame} pose="closeup_smile" emotion="happy" wink={true} accessory="lotus_leaf_cap" />
          </g>
        )}

        {/* BEAT 21: OVER_SHOULDER_POV comedic vacuum gulp sucking tiny shrimp */}
        {detail === "AXO_LAKE_B21_VACUUM_GULP" && (
          <CuteAxolotl x={860} y={560} scale={1.85} frame={frame} pose="vacuum_gulp" emotion="surprised" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 22: AQUARIUM_TANK cheerful pink celebrity swimming in clean tank */}
        {detail === "AXO_LAKE_B22_AQUARIUM_STAR" && (
          <CuteAxolotl x={920} y={540} scale={1.72} frame={frame} pose="smile_float" emotion="happy" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 24: AZTEC_TWILIGHT panoramic sunset over Xochimilco chinampas */}
        {detail === "AXO_LAKE_B24_CHINAMPAS_DUSK" && (
          <CuteAxolotl x={960} y={760} scale={1.08} frame={frame} pose="swim_side" emotion="happy" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 28: CANAL_MURKY SILHOUETTE_DRAMATIC invasive tilapia looming over 2 wild brown axolotls (accessory="none"!) */}
        {detail === "AXO_LAKE_B28_INVASIVE_FISH" && (() => {
          const fx1 = interpolate(u, [0, 1], [440, 760]);
          const fx2 = interpolate(u, [0, 1], [1500, 1180]);
          return (
            <g>
              <CuteTilapiaFish x={fx1} y={385} scale={1.48} frame={frame} silhouette={true} mouthOpen={true} />
              <CuteTilapiaFish x={fx2} y={435} scale={1.36} flipX={true} frame={frame + 12} silhouette={true} mouthOpen={true} />
              {/* Two wild camouflaged brown axolotls sheltering below roots — STRICTLY accessory="none"! */}
              <CuteAxolotl x={760} y={725} scale={0.95} frame={frame} pose="smile_float" emotion="scared" colorMorph="wild_brown" accessory="none" />
              <CuteAxolotl x={1150} y={735} scale={0.86} flipX={true} frame={frame + 10} pose="smile_float" emotion="scared" colorMorph="wild_brown" accessory="none" />
            </g>
          );
        })()}

        {/* BEAT 29: SILENT BIO_GLOW_NIGHT closeup with gentle melancholy eyes */}
        {detail === "AXO_LAKE_B29_SILENT_WATER" && (
          <CuteAxolotl x={960} y={555} scale={2.28} frame={frame} pose="closeup_smile" emotion="scared" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 31: AZTEC_TWILIGHT canal restoration — clean water filter reeds & rising oxygen */}
        {detail === "AXO_LAKE_B31_CANAL_RESTORE" && (
          <g>
            {/* Clean emerald oxygen glow band over restored canal */}
            <ellipse cx={960} cy={765} rx={480} ry={85} fill="#34D399" opacity={0.18} stroke="none" />
            <CuteAxolotl x={860} y={745} scale={1.15} frame={frame} pose="swim_side" emotion="happy" accessory="lotus_leaf_cap" />
            <CuteAxolotl x={1160} y={765} scale={0.92} flipX={true} frame={frame + 14} pose="swim_side" emotion="happy" colorMorph="wild_brown" accessory="none" />
          </g>
        )}

        {/* BEAT 33: LAKE_SUNLIT TOP_DOWN swimming smoothly past blooming pink water lilies */}
        {detail === "AXO_LAKE_B33_LOTUS_HOPE" && (() => {
          const sx = interpolate(u, [0, 1], [820, 1080], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteAxolotl x={sx} y={540} scale={1.72} frame={frame} pose="top_down_swim" emotion="happy" accessory="lotus_leaf_cap" />
          );
        })()}

        {/* BEAT 40: LAKE_SUNLIT EXTREME_CLOSEUP warm teacher gaze with concentric light rings */}
        {detail === "AXO_LAKE_B40_TINY_TEACHER" && (
          <g>
            <circle cx={960} cy={540} r={340} fill="#FEF08A" opacity={0.12} stroke="none" />
            <circle cx={960} cy={540} r={240} fill="#FBCFE8" opacity={0.14} stroke="none" />
            <CuteAxolotl x={960} y={555} scale={2.25} frame={frame} pose="closeup_smile" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
        )}

        {/* BEAT 41: BIO_GLOW_NIGHT serene wide swim through soft pink light */}
        {detail === "AXO_LAKE_B41_GENTLE_POWER" && (() => {
          const sx = interpolate(u, [0, 1], [780, 1140], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteAxolotl x={sx} y={545} scale={1.48} frame={frame} pose="swim_side" emotion="happy" accessory="lotus_leaf_cap" />
          );
        })()}

        {/* BEAT 43: SILENT BIO_GLOW_NIGHT peaceful resilient smile */}
        {detail === "AXO_LAKE_B43_WOUNDS_HEAL" && (
          <CuteAxolotl x={960} y={555} scale={2.3} frame={frame} pose="closeup_smile" emotion="happy" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 44: LAKE_SUNLIT morning radiance — protagonist (lotus_leaf_cap) + 2 wild brown peers (accessory="none"!) */}
        {detail === "AXO_LAKE_B44_MORNING_SMILE" && (
          <g>
            <CuteAxolotl x={560} y={595} scale={1.12} frame={frame + 11} pose="smile_float" emotion="happy" colorMorph="wild_brown" accessory="none" />
            <CuteAxolotl x={1365} y={595} scale={1.08} flipX={true} frame={frame + 23} pose="smile_float" emotion="happy" colorMorph="wild_brown" accessory="none" />
            <CuteAxolotl x={960} y={545} scale={1.58} frame={frame} pose="smile_float" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
        )}

        {/* BEAT 45: LAKE_SUNLIT OVER_SHOULDER_POV looking up toward golden-violet Australia horizon */}
        {detail === "AXO_LAKE_B45_LEAVE_MEXICO" && (
          <g>
            {/* Subtle golden-cyan ripple rings hinting toward Australia river transition */}
            <g transform="translate(960, 290)" fill="none" stroke="#FEF08A" strokeWidth={4} opacity={0.48}>
              <ellipse cx={0} cy={0} rx={240 + ((frame * 2) % 140)} ry={42 + ((frame * 0.4) % 24)} />
              <ellipse cx={0} cy={0} rx={120 + ((frame * 2 + 70) % 140)} ry={24 + ((frame * 0.4 + 12) % 24)} />
            </g>
            <CuteAxolotl x={860} y={615} scale={1.52} frame={frame} pose="swim_side" emotion="happy" accessory="lotus_leaf_cap" />
          </g>
        )}

        {/* BEAT 55: LAKE_SUNLIT EXTREME_CLOSEUP warm thank-you smile */}
        {detail === "AXO_LAKE_B55_THANK_YOU" && (
          <CuteAxolotl x={960} y={555} scale={2.25} frame={frame} pose="closeup_smile" emotion="happy" accessory="lotus_leaf_cap" />
        )}

        {/* BEAT 56: LAKE_SUNLIT TOP_DOWN gliding gently beneath cool lotus leaves */}
        {detail === "AXO_LAKE_B56_DIVE_LOTUS" && (() => {
          const sx = interpolate(u, [0, 1], [760, 1180], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteAxolotl x={sx} y={540} scale={1.68} frame={frame} pose="top_down_swim" emotion="happy" accessory="lotus_leaf_cap" />
          );
        })()}
      </g>
    );
  }
);
