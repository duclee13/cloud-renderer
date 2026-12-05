import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteDeepShark, CuteVampireSquid } from "./VampireSquidSpriteKit";
import type {
  AbyssDetailId,
  AbyssEnvId,
  AutoTimeOfDay,
  CameraFramingId,
} from "../lib/v7/episodeJsonSchema";

const INK = "#0F172A";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

/**
 * Every ABYSS_OMZ_STAGE beat using pose="top_down_glide" MUST automatically
 * render an overhead top-down water backdrop (concentric depth rings + horizontal
 * drifting bioluminescent motes / marine snow / microplastics — NEVER side-view!).
 */
const TOP_DOWN_ABYSS_DETAILS = new Set<AbyssDetailId>([
  "VAMP_ABYSS_B03_TOP_DOWN_CLOAK",
  "VAMP_ABYSS_B14_OMZ_SAFE_GLIDE",
  "VAMP_ABYSS_B32_MICROPLASTIC_GLIDE",
  "VAMP_ABYSS_B51_LIKE_SUB_BELL",
]);

export interface AbyssOmzStageProps {
  env?: AbyssEnvId;
  detail?: AbyssDetailId;
  cameraFraming?: CameraFramingId;
  timeOfDay?: AutoTimeOfDay;
  frame: number;
  localFrame: number;
  durationFrames: number;
  uid?: string;
}

/* ============================================================================
 * STATIC MULTI-DEPTH DEEP-SEA ABYSS BACKDROPS (React.memo — ZERO frame prop!)
 *   - 6 environments: TWILIGHT_DEPTHS, OMZ_DEAD_ZONE, MARINE_SNOW_DRIFT,
 *     PREDATOR_AMBUSH, NEON_CLOUD_ESCAPE, ANCIENT_OCEAN_FLOOR
 *   - Mandatory Top-Down Sync: whenever isTopDownView is true, renders overhead
 *     concentric water rings + horizontal plane depth framing!
 *   - Mandatory Subtitle Contrast Band: ALL 6 environments include dark deep
 *     contrast floor across y=760–1080 so white subtitles stay razor-sharp!
 *   - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, 0 emojis!
 * ========================================================================== */

const AbyssOmzBackdropStatic: React.FC<{
  env: AbyssEnvId;
  isTopDownView: boolean;
  gradId: string;
}> = React.memo(({ env, isTopDownView, gradId }) => {
  if (isTopDownView) {
    // Synchronized Overhead Top-Down Deep Ocean Plane (for TWILIGHT_DEPTHS, OMZ_DEAD_ZONE, MARINE_SNOW_DRIFT, etc.)
    const topCols =
      env === "OMZ_DEAD_ZONE"
        ? ["#03131A", "#08202B", "#040E14", "#020617"]
        : env === "MARINE_SNOW_DRIFT"
        ? ["#091331", "#13234F", "#0A1533", "#020617"]
        : ["#0E0B2B", "#1B154C", "#0D102E", "#020617"];
    const ringStroke =
      env === "OMZ_DEAD_ZONE" ? "#2DD4BF" : env === "MARINE_SNOW_DRIFT" ? "#BAE6FD" : "#60A5FA";

    return (
      <g id={`abyss-omz-static-${env}-TOP_DOWN`}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topCols[0]} />
            <stop offset="52%" stopColor={topCols[1]} />
            <stop offset="82%" stopColor={topCols[2]} />
            <stop offset="100%" stopColor={topCols[3]} />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Concentric Overhead Abyssal Depth Rings */}
        <g fill="none" stroke={ringStroke} strokeWidth={2.8} opacity={0.2}>
          <circle cx={960} cy={500} r={220} />
          <circle cx={960} cy={500} r={370} strokeDasharray="24 18" />
          <circle cx={960} cy={500} r={530} />
          <circle cx={960} cy={500} r={700} opacity={0.5} />
        </g>
        {/* Subtle Horizontal Current Arcs */}
        <g fill="none" stroke={ringStroke} strokeWidth={2.4} opacity={0.14}>
          <path d="M 120,280 Q 480,230 820,275" />
          <path d="M 1100,260 Q 1460,305 1810,255" />
          <path d="M 150,700 Q 520,740 860,690" />
          <path d="M 1060,710 Q 1440,670 1790,715" />
        </g>
        {/* Dark Deep Contrast Shelf Band (y=790..1080) for Crisp White Subtitles! */}
        <path d="M 0,812 Q 480,786 960,816 T 1920,802 L 1920,1080 L 0,1080 Z" fill="#020617" fillOpacity={0.9} stroke="none" />
      </g>
    );
  }

  if (env === "OMZ_DEAD_ZONE") {
    return (
      <g id="abyss-omz-static-OMZ_DEAD_ZONE">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#031117" />
            <stop offset="56%" stopColor="#07222D" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Layered Hypoxic Sediment Mist Bands (0 blur!) */}
        <g fill="#115E59" opacity={0.14} stroke="none">
          <path d="M 0,320 Q 480,280 960,330 T 1920,305 L 1920,420 L 0,420 Z" />
          <path d="M 0,560 Q 640,515 1280,575 T 1920,545 L 1920,665 L 0,665 Z" />
        </g>
        {/* Dark Abyssal Silt Band (y=770..1080) */}
        <path d="M 0,786 Q 480,758 960,792 T 1920,776 L 1920,1080 L 0,1080 Z" fill="#09131C" stroke="#1E293B" strokeWidth={3.5} />
        <path d="M 0,836 Q 640,812 1280,844 T 1920,828 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "MARINE_SNOW_DRIFT") {
    return (
      <g id="abyss-omz-static-MARINE_SNOW_DRIFT">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B1538" />
            <stop offset="56%" stopColor="#142657" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Soft Distant Blue-Indigo Pelagic Shafts (0 blur) */}
        <g fill="#BAE6FD" opacity={0.07} stroke="none">
          <polygon points="240,0 440,0 640,840 360,840" />
          <polygon points="1220,0 1460,0 1620,840 1300,840" />
        </g>
        {/* Dark Deep Sea Floor Band (y=775..1080) */}
        <path d="M 0,790 Q 480,762 960,795 T 1920,780 L 1920,1080 L 0,1080 Z" fill="#0A1229" stroke="#1E3A8A" strokeWidth={3.5} />
        <path d="M 0,840 Q 640,814 1280,846 T 1920,830 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "PREDATOR_AMBUSH") {
    return (
      <g id="abyss-omz-static-PREDATOR_AMBUSH">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090414" />
            <stop offset="52%" stopColor="#1F0A1B" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Crisp Red Warning Diagonal Beams (0 blur!) */}
        <g fill="#EF4444" opacity={0.08} stroke="none">
          <polygon points="120,0 380,0 780,840 420,840" />
          <polygon points="1460,0 1760,0 1420,840 1120,840" />
        </g>
        {/* Dark Abyssal Ridge Floor (y=770..1080) */}
        <path d="M 0,782 Q 480,750 960,788 T 1920,774 L 1920,1080 L 0,1080 Z" fill="#130816" stroke="#7F1D1D" strokeWidth={3.5} />
        <path d="M 0,836 Q 640,810 1280,842 T 1920,828 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "NEON_CLOUD_ESCAPE") {
    return (
      <g id="abyss-omz-static-NEON_CLOUD_ESCAPE">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="55%" stopColor="#07192E" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Concentric 0-Blur Cyan-Teal Neon Cloud Glow Rings */}
        <g stroke="none">
          <circle cx={1160} cy={490} r={320} fill="#06B6D4" opacity={0.09} />
          <circle cx={1160} cy={490} r={215} fill="#22D3EE" opacity={0.11} />
          <circle cx={680} cy={530} r={240} fill="#0EA5E9" opacity={0.07} />
        </g>
        {/* Dark Contrast Bottom Band (y=780..1080) */}
        <path d="M 0,796 Q 640,772 1280,802 T 1920,788 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="#0E7490" strokeWidth={3} />
      </g>
    );
  }

  if (env === "ANCIENT_OCEAN_FLOOR") {
    return (
      <g id="abyss-omz-static-ANCIENT_OCEAN_FLOOR">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B132B" />
            <stop offset="54%" stopColor="#1C2541" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Faint Primordial Surface Rays Descending Into Ancient Abyss (0 blur) */}
        <g fill="#E0F2FE" opacity={0.09} stroke="none">
          <polygon points="740,0 1180,0 1440,860 480,860" />
          <polygon points="860,0 1060,0 1220,860 700,860" opacity={0.7} />
        </g>
        {/* Ancient Basalt Seafloor Silhouettes & Dark Contrast Band (y=765..1080) */}
        <path d="M 0,778 Q 340,730 720,774 T 1420,762 T 1920,784 L 1920,1080 L 0,1080 Z" fill="#0F172A" stroke="#334155" strokeWidth={4} />
        <path d="M 0,836 Q 640,812 1280,842 T 1920,828 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  // Default: TWILIGHT_DEPTHS (Side-View Pelagic Depths)
  return (
    <g id="abyss-omz-static-TWILIGHT_DEPTHS">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D0A26" />
          <stop offset="54%" stopColor="#1D174D" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
      {/* Subtle Indigo Twilight Light Veils */}
      <g fill="#60A5FA" opacity={0.08} stroke="none">
        <polygon points="320,0 560,0 740,840 440,840" />
        <polygon points="1340,0 1580,0 1720,840 1400,840" />
      </g>
      {/* Dark Deep Pelagic Floor Contrast Band (y=780..1080) */}
      <path d="M 0,796 Q 480,770 960,802 T 1920,786 L 1920,1080 L 0,1080 Z" fill="#090D22" stroke="#312E81" strokeWidth={3.5} />
      <path d="M 0,842 Q 640,816 1280,848 T 1920,832 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
    </g>
  );
});
AbyssOmzBackdropStatic.displayName = "AbyssOmzBackdropStatic";

export const AbyssOmzStage: React.FC<AbyssOmzStageProps> = React.memo(
  ({
    env = "TWILIGHT_DEPTHS",
    detail = "VAMP_ABYSS_B01_VELVET_HOVER",
    cameraFraming = "WIDE_OCEAN",
    frame,
    localFrame,
    durationFrames,
    uid = "abyss",
  }) => {
    const safeDur = Math.max(1, durationFrames);
    const u = Math.max(0, Math.min(1, localFrame / safeDur));
    const gradId = `abyss-omz-bg-${uid}-${env}`;
    const isTopDownView = cameraFraming === "TOP_DOWN" || TOP_DOWN_ABYSS_DETAILS.has(detail);
    const showMarineSnow = env === "MARINE_SNOW_DRIFT";
    const showMicroplastics = detail === "VAMP_ABYSS_B32_MICROPLASTIC_GLIDE" || detail === "VAMP_ABYSS_B34_SAD_EYES_PLASTIC";

    return (
      <g
        id="stage-abyss-omz"
        data-env={env}
        data-detail={detail}
        data-camera-framing={cameraFraming}
        data-abyss-view={isTopDownView ? "top-down" : "side"}
      >
        <AbyssOmzBackdropStatic env={env} isTopDownView={isTopDownView} gradId={gradId} />

        {/* Ambient Bioluminescent Deep-Sea Motes (horizontal drift on Top-Down, gentle rise on Side!) */}
        <g id="abyss-omz-ambient-motes" stroke="none">
          {[180, 420, 690, 980, 1270, 1540, 1760].map((mx, i) => {
            if (isTopDownView) {
              const hx = (mx + frame * (0.7 + (i % 3) * 0.35)) % 1920;
              const hy = 240 + ((i * 97) % 480) + Math.sin(frame * 0.05 + i) * 14;
              return (
                <circle
                  key={i}
                  cx={hx.toFixed(1)}
                  cy={hy.toFixed(1)}
                  r={showMarineSnow ? 5.2 : 4}
                  fill={showMarineSnow ? "#FFFBEB" : "#38BDF8"}
                  opacity={showMarineSnow ? 0.65 : 0.42}
                />
              );
            }
            if (showMarineSnow) {
              // Gentle downward falling ivory marine snow!
              const sy = 160 + ((frame * (1.1 + (i % 3) * 0.4) + i * 115) % 640);
              const drift = Math.sin(frame * 0.05 + i * 1.3) * 18;
              return (
                <circle
                  key={i}
                  cx={(mx + drift).toFixed(1)}
                  cy={sy.toFixed(1)}
                  r={4.2 + (i % 3) * 1.8}
                  fill="#FFFBEB"
                  opacity={0.72}
                />
              );
            }
            const by = 780 - ((frame * (0.85 + (i % 3) * 0.3) + i * 130) % 620);
            const drift = Math.sin(frame * 0.05 + i) * 14;
            return (
              <circle
                key={i}
                cx={(mx + drift).toFixed(1)}
                cy={by.toFixed(1)}
                r={3.5 + (i % 2) * 2.2}
                fill={env === "NEON_CLOUD_ESCAPE" ? "#22D3EE" : "#7DD3FC"}
                opacity={0.38}
              />
            );
          })}
        </g>

        {/* Floating Microplastic Shards on Emotional Threat Beats (Beat 32 & Beat 34) */}
        {showMicroplastics && (
          <g id="abyss-microplastic-debris" stroke={INK} strokeWidth={2.2} opacity={0.82}>
            {[
              { x: 310, y: 360, rot: 22, col: "#F472B6" },
              { x: 1580, y: 340, rot: -35, col: "#38BDF8" },
              { x: 420, y: 650, rot: 48, col: "#FACC15" },
              { x: 1490, y: 630, rot: -18, col: "#FB923C" },
              { x: 1260, y: 420, rot: 65, col: "#A78BFA" },
            ].map((p, idx) => {
              const dx = Math.sin(frame * 0.04 + idx * 1.7) * 16;
              const dy = Math.cos(frame * 0.035 + idx) * 12;
              return (
                <polygon
                  key={idx}
                  points="-16,-7 12,-11 18,6 -8,12"
                  transform={`translate(${(p.x + dx).toFixed(1)}, ${(p.y + dy).toFixed(1)}) rotate(${p.rot})`}
                  fill={p.col}
                />
              );
            })}
          </g>
        )}

        {/* BEAT 1: EXTREME_CLOSEUP Velvet Hover Introduction */}
        {detail === "VAMP_ABYSS_B01_VELVET_HOVER" && (
          <CuteVampireSquid x={960} y={530} scale={2.05} frame={frame} pose="velvet_hover" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 2: EXTREME_CLOSEUP Giant Friendly Sapphire Eyes */}
        {detail === "VAMP_ABYSS_B02_CLOSEUP_EYES" && (
          <CuteVampireSquid x={960} y={540} scale={2.15} frame={frame} pose="closeup_eyes" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 3: TOP_DOWN Spreading Velvet Crimson Umbrella Cloak */}
        {detail === "VAMP_ABYSS_B03_TOP_DOWN_CLOAK" && (() => {
          const sx = interpolate(u, [0, 1], [820, 1100], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteVampireSquid x={sx} y={505} scale={1.76} frame={frame} pose="top_down_glide" emotion="happy" accessory="biolum_pearl_pin" />
          );
        })()}

        {/* BEAT 6: ANCIENT_OCEAN_FLOOR Living Fossil Hovering Under Primordial Rays */}
        {detail === "VAMP_ABYSS_B06_LIVING_FOSSIL" && (
          <CuteVampireSquid x={960} y={525} scale={1.82} frame={frame} pose="velvet_hover" emotion="proud" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 9: TWILIGHT_DEPTHS EXTREME_CLOSEUP Piercing Deep Darkness */}
        {detail === "VAMP_ABYSS_B09_DARK_VISION" && (
          <CuteVampireSquid x={960} y={540} scale={2.18} frame={frame} pose="closeup_eyes" emotion="happy" accessory="biolum_pearl_pin" curiousSparkles={true} />
        )}

        {/* BEAT 10: OMZ_DEAD_ZONE Gliding Calmly Inside 3–5% Oxygen Zone */}
        {detail === "VAMP_ABYSS_B10_OMZ_HOME" && (() => {
          const sx = interpolate(u, [0, 1], [860, 1060], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteVampireSquid x={sx} y={525} scale={1.82} frame={frame} pose="glow_stealth" emotion="happy" accessory="biolum_pearl_pin" />
          );
        })()}

        {/* BEAT 14: OMZ_DEAD_ZONE TOP_DOWN Peaceful Glide Safe From Big Predators */}
        {detail === "VAMP_ABYSS_B14_OMZ_SAFE_GLIDE" && (() => {
          const sx = interpolate(u, [0, 1], [800, 1120], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteVampireSquid x={sx} y={505} scale={1.74} frame={frame} pose="top_down_glide" emotion="happy" accessory="biolum_pearl_pin" />
          );
        })()}

        {/* BEAT 15: MARINE_SNOW_DRIFT Extending Two Long Filaments Catching Marine Snow */}
        {detail === "VAMP_ABYSS_B15_FILAMENT_FISH" && (
          <CuteVampireSquid x={740} y={525} scale={1.85} frame={frame} pose="filament_fish" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 18: MARINE_SNOW_DRIFT EXTREME_CLOSEUP Gentle Non-Predatory Smile */}
        {detail === "VAMP_ABYSS_B18_GENTLE_EATER" && (
          <CuteVampireSquid x={960} y={530} scale={2.05} frame={frame} pose="velvet_hover" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 19: PREDATOR_AMBUSH Deep Shark Looming Behind + Defensive Pineapple Posture! */}
        {detail === "VAMP_ABYSS_B19_PINEAPPLE_AMBUSH" && (() => {
          const sharkX = interpolate(u, [0, 1], [1560, 1320], { easing: Easing.inOut(Easing.sin) });
          return (
            <g>
              <CuteDeepShark x={sharkX} y={420} scale={1.45} flipX={true} frame={frame} />
              <CuteVampireSquid x={740} y={540} scale={1.88} frame={frame} pose="pineapple_cloak" emotion="scared" accessory="biolum_pearl_pin" />
            </g>
          );
        })()}

        {/* BEAT 22: NEON_CLOUD_ESCAPE EXTREME_CLOSEUP Exploding Cyan Neon Mucus Fireworks! */}
        {detail === "VAMP_ABYSS_B22_NEON_CLOUD" && (
          <CuteVampireSquid x={810} y={525} scale={2.02} frame={frame} pose="mucus_flash" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 25: TWILIGHT_DEPTHS Blinking Bioluminescent Stealth Photophores */}
        {detail === "VAMP_ABYSS_B25_STEALTH_LIGHTS" && (
          <CuteVampireSquid x={960} y={525} scale={1.92} frame={frame} pose="glow_stealth" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 28: ANCIENT_OCEAN_FLOOR EXTREME_CLOSEUP Lifecycle Plot Twist */}
        {detail === "VAMP_ABYSS_B28_LIFECYCLE_TWIST" && (
          <CuteVampireSquid x={960} y={530} scale={2.05} frame={frame} pose="velvet_hover" emotion="curious" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 31: MARINE_SNOW_DRIFT Gently Collecting Marine Snow */}
        {detail === "VAMP_ABYSS_B31_SNOW_CLEANER" && (
          <CuteVampireSquid x={760} y={525} scale={1.82} frame={frame} pose="filament_fish" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 32: OMZ_DEAD_ZONE TOP_DOWN EMOTIONAL Gliding Past Microplastics */}
        {detail === "VAMP_ABYSS_B32_MICROPLASTIC_GLIDE" && (() => {
          const sx = interpolate(u, [0, 1], [850, 1070], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteVampireSquid x={sx} y={505} scale={1.68} frame={frame} pose="top_down_glide" emotion="scared" accessory="biolum_pearl_pin" />
          );
        })()}

        {/* BEAT 34: OMZ_DEAD_ZONE EXTREME_CLOSEUP EMOTIONAL Sad Eyes Near Plastic */}
        {detail === "VAMP_ABYSS_B34_SAD_EYES_PLASTIC" && (
          <CuteVampireSquid x={960} y={540} scale={2.08} frame={frame} pose="closeup_eyes" emotion="scared" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 36: TWILIGHT_DEPTHS Warm Gentle Truth Moral */}
        {detail === "VAMP_ABYSS_B36_GENTLE_TRUTH" && (
          <CuteVampireSquid x={960} y={530} scale={1.92} frame={frame} pose="velvet_hover" emotion="happy" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 38: NEON_CLOUD_ESCAPE Hero #7 Glowing Neon Fireworks */}
        {detail === "VAMP_ABYSS_B38_TEAM7_NEON" && (
          <CuteVampireSquid x={820} y={525} scale={1.9} frame={frame} pose="mucus_flash" emotion="proud" accessory="biolum_pearl_pin" />
        )}

        {/* BEAT 40: TWILIGHT_DEPTHS EXTREME_CLOSEUP Playful Raised Brows + Floating Golden ? */}
        {detail === "VAMP_ABYSS_B40_WAIT_RIVAL" && (
          <g>
            {[
              [550, 415],
              [1370, 415],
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
            <CuteVampireSquid x={960} y={540} scale={2.05} frame={frame} pose="closeup_eyes" emotion="happy" accessory="biolum_pearl_pin" curiousSparkles={true} />
          </g>
        )}

        {/* BEAT 41: ANCIENT_OCEAN_FLOOR Looking Up Toward Warm Fiery Land Portal */}
        {detail === "VAMP_ABYSS_B41_SURFACE_GLOW" && (
          <g>
            <g transform="translate(1390, 470)">
              <circle cx={0} cy={0} r={185} fill="#EA580C" opacity={0.22} stroke="none" />
              <circle cx={0} cy={0} r={144} fill="#1C120C" stroke="#FB923C" strokeWidth={6} strokeDasharray="16 12" />
              <circle cx={0} cy={0} r={104} fill="#7C2D12" stroke="#FACC15" strokeWidth={3.5} />
              <text x={0} y={24} textAnchor="middle" fill="#FEF08A" fontSize={84} fontWeight={900} fontFamily={FONT}>
                ?
              </text>
            </g>
            <CuteVampireSquid x={660} y={535} scale={1.78} frame={frame} pose="glow_stealth" emotion="curious" accessory="biolum_pearl_pin" />
          </g>
        )}

        {/* BEAT 47: TWILIGHT_DEPTHS Cheerfully Waving Ear-Fins for Episode 8 */}
        {detail === "VAMP_ABYSS_B47_SEE_YOU_EP8" && (
          <CuteVampireSquid x={960} y={530} scale={1.94} frame={frame} pose="velvet_hover" emotion="happy" accessory="biolum_pearl_pin" waveFins={true} />
        )}

        {/* BEAT 50: MARINE_SNOW_DRIFT EXTREME_CLOSEUP Smiling Asking Favorite Surprise */}
        {detail === "VAMP_ABYSS_B50_SURPRISE_COMMENT" && (
          <CuteVampireSquid x={960} y={540} scale={2.08} frame={frame} pose="closeup_eyes" emotion="happy" accessory="biolum_pearl_pin" curiousSparkles={true} />
        )}

        {/* BEAT 51: MARINE_SNOW_DRIFT TOP_DOWN Like, Subscribe & Bell Glide */}
        {detail === "VAMP_ABYSS_B51_LIKE_SUB_BELL" && (() => {
          const sx = interpolate(u, [0, 1], [800, 1120], { easing: Easing.inOut(Easing.sin) });
          return (
            <CuteVampireSquid x={sx} y={505} scale={1.74} frame={frame} pose="top_down_glide" emotion="happy" accessory="biolum_pearl_pin" />
          );
        })()}

        {/* BEAT 52: NEON_CLOUD_ESCAPE Festive Bioluminescent Neon Fireworks Farewell! */}
        {detail === "VAMP_ABYSS_B52_NEON_OUTRO" && (
          <CuteVampireSquid x={820} y={525} scale={1.96} frame={frame} pose="mucus_flash" emotion="happy" accessory="biolum_pearl_pin" waveFins={true} />
        )}
      </g>
    );
  }
);
AbyssOmzStage.displayName = "AbyssOmzStage";
