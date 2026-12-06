import React from "react";
import { Easing, interpolate } from "remotion";
import {
  CuteBombardierBeetle,
  CuteFireAnt,
  CuteForestToad,
  CuteGiantSpider,
} from "./BombardierBeetleSpriteKit";
import type {
  AutoTimeOfDay,
  CameraFramingId,
  ForestFloorDetailId,
  ForestFloorEnvId,
} from "../lib/v7/episodeJsonSchema";

const INK = "#0F172A";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

/**
 * Every FOREST_FLOOR_STAGE beat using pose="top_down_sprint" MUST automatically
 * render an overhead top-down forest-floor backdrop (scattered overhead fallen leaves,
 * moss rings, pebbles — NEVER side-view horizon!).
 */
const TOP_DOWN_FOREST_DETAILS = new Set<ForestFloorDetailId>([
  "BEETLE_B02_TOP_DOWN_SPRINT",
  "BEETLE_B26_CROP_GUARDIAN",
  "BEETLE_B45_LIKE_SUB_BELL",
]);

export interface ForestFloorStageProps {
  env?: ForestFloorEnvId;
  detail?: ForestFloorDetailId;
  cameraFraming?: CameraFramingId;
  timeOfDay?: AutoTimeOfDay;
  frame: number;
  localFrame: number;
  durationFrames: number;
  uid?: string;
}

/* ============================================================================
 * STATIC MULTI-DEPTH FOREST FLOOR & LAB BACKDROPS (React.memo — ZERO frame prop!)
 *   - 6 environments: SUNLIT_FOREST_FLOOR, NIGHT_UNDERGROWTH, PREDATOR_STANDOFF,
 *     BLAST_SMOKE_ZONE, TOAD_SWAMP_EDGE, BIOMIMICRY_LAB
 *   - Mandatory Top-Down Sync: whenever isTopDownView is true, renders overhead
 *     leaf-litter plane + scattered fallen leaves & moss!
 *   - Mandatory Subtitle Contrast Band: ALL 6 environments include dark ground
 *     contrast band across y=760–1080 so white subtitles stay razor-sharp!
 *   - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, 0 emojis!
 * ========================================================================== */

const ForestFloorBackdropStatic: React.FC<{
  env: ForestFloorEnvId;
  isTopDownView: boolean;
  gradId: string;
}> = React.memo(({ env, isTopDownView, gradId }) => {
  if (isTopDownView) {
    // Synchronized Overhead Top-Down Forest Floor (Beat 2, 26, 45)
    return (
      <g id={`forest-floor-static-${env}-TOP_DOWN`}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A2F" />
            <stop offset="52%" stopColor="#274736" />
            <stop offset="82%" stopColor="#1A2E23" />
            <stop offset="100%" stopColor="#09120E" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />

        {/* Overhead Moss Patches & Damp Soil Rings */}
        <g fill="#3F6212" opacity={0.28} stroke="none">
          <ellipse cx={290} cy={310} rx={170} ry={115} />
          <ellipse cx={1580} cy={340} rx={195} ry={130} />
          <ellipse cx={420} cy={670} rx={155} ry={95} />
          <ellipse cx={1490} cy={660} rx={180} ry={105} />
        </g>

        {/* Overhead Scattered Fallen Leaves (Rich Amber, Russet & Forest Green) */}
        <g stroke={INK} strokeWidth={2.5} opacity={0.85}>
          {[
            [210, 250, -28, "#B45309"],
            [420, 440, 22, "#15803D"],
            [1640, 270, 38, "#C2410C"],
            [1500, 520, -18, "#166534"],
            [260, 620, 42, "#92400E"],
            [1710, 650, -34, "#15803D"],
            [720, 240, 14, "#A16207"],
            [1230, 250, -24, "#166534"],
          ].map(([lx, ly, rot, col], i) => (
            <g key={i} transform={`translate(${lx}, ${ly}) rotate(${rot})`}>
              <path d="M -46,0 C -26,-26 26,-26 52,0 C 26,26 -26,26 -46,0 Z" fill={String(col)} />
              <line x1={-40} y1={0} x2={44} y2={0} stroke={INK} strokeWidth={2} opacity={0.55} />
            </g>
          ))}
        </g>

        {/* Subtle Concentric Overhead Forest Clearing Rings */}
        <g fill="none" stroke="#86EFAC" strokeWidth={2.4} opacity={0.14}>
          <circle cx={960} cy={490} r={240} strokeDasharray="20 16" />
          <circle cx={960} cy={490} r={420} />
        </g>

        {/* Dark Bottom Contrast Band (y=790..1080) for Razor-Sharp White Subtitles */}
        <path d="M 0,806 Q 480,782 960,810 T 1920,796 L 1920,1080 L 0,1080 Z" fill="#0F172A" opacity={0.93} stroke="none" />
        <path d="M 0,842 Q 640,822 1280,848 T 1920,836 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "NIGHT_UNDERGROWTH") {
    return (
      <g id="forest-floor-static-NIGHT_UNDERGROWTH">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090D24" />
            <stop offset="56%" stopColor="#13203E" />
            <stop offset="100%" stopColor="#050814" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Pale Crescent Moonlight Beam (0 blur) */}
        <circle cx={1580} cy={205} r={62} fill="#FEF9C3" opacity={0.85} stroke="none" />
        <polygon points="1510,245 1660,245 1320,820 840,820" fill="#BAE6FD" opacity={0.07} stroke="none" />
        {/* Deep Forest Fern Silhouettes */}
        <g fill="#0B192C" stroke="none">
          <path d="M -20,760 Q 110,430 270,510 Q 160,620 200,770 Z" />
          <path d="M 1940,760 Q 1780,410 1600,500 Q 1720,620 1690,770 Z" />
        </g>
        {/* Dark Night Loam Floor (y=755..1080) */}
        <path d="M 0,766 Q 480,736 960,772 T 1920,758 L 1920,1080 L 0,1080 Z" fill="#0F172A" stroke="#1E293B" strokeWidth={3.5} />
        <path d="M 0,826 Q 640,806 1280,836 T 1920,820 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "PREDATOR_STANDOFF") {
    return (
      <g id="forest-floor-static-PREDATOR_STANDOFF">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1026" />
            <stop offset="56%" stopColor="#3B1D36" />
            <stop offset="100%" stopColor="#090710" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Dramatic Crimson-Amber Rim Light Wedges (0 blur) */}
        <polygon points="0,0 520,0 240,800 0,800" fill="#F97316" opacity={0.08} stroke="none" />
        <polygon points="1480,0 1920,0 1920,800 1280,800" fill="#EF4444" opacity={0.09} stroke="none" />
        {/* Gnarled Tree Root Silhouettes */}
        <path d="M 0,680 Q 340,610 680,720 L 680,820 L 0,820 Z" fill="#181224" stroke="none" />
        <path d="M 1220,720 Q 1580,600 1920,680 L 1920,820 L 1220,820 Z" fill="#181224" stroke="none" />
        {/* Dark Contrast Ground Band (y=755..1080) */}
        <path d="M 0,762 Q 480,740 960,768 T 1920,754 L 1920,1080 L 0,1080 Z" fill="#0F172A" stroke="#334155" strokeWidth={3.5} />
        <path d="M 0,824 Q 640,804 1280,832 T 1920,818 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "BLAST_SMOKE_ZONE") {
    return (
      <g id="forest-floor-static-BLAST_SMOKE_ZONE">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1C1917" />
            <stop offset="52%" stopColor="#431407" />
            <stop offset="100%" stopColor="#0C0A09" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Flat Layered Steam & Thermal Energy Plumes (0 blur) */}
        <g stroke="none">
          <circle cx={1260} cy={430} r={240} fill="#F97316" opacity={0.16} />
          <circle cx={1420} cy={480} r={190} fill="#FDE68A" opacity={0.14} />
          <circle cx={1120} cy={520} r={160} fill="#FFF7ED" opacity={0.12} />
          <circle cx={420} cy={380} r={150} fill="#EA580C" opacity={0.1} />
        </g>
        {/* Dark Scorched Forest Floor Band (y=755..1080) */}
        <path d="M 0,766 Q 480,738 960,774 T 1920,756 L 1920,1080 L 0,1080 Z" fill="#1C1917" stroke="#78350F" strokeWidth={3.5} />
        <path d="M 0,826 Q 640,806 1280,836 T 1920,822 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "TOAD_SWAMP_EDGE") {
    return (
      <g id="forest-floor-static-TOAD_SWAMP_EDGE">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071B1A" />
            <stop offset="54%" stopColor="#113A34" />
            <stop offset="100%" stopColor="#030D0C" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Swamp Reeds & Misty Water Surface */}
        <g stroke="#064E3B" strokeWidth={8} strokeLinecap="round">
          <line x1={130} y1={760} x2={165} y2={350} />
          <line x1={185} y1={760} x2={215} y2={420} />
          <line x1={1740} y1={760} x2={1705} y2={340} />
          <line x1={1795} y1={760} x2={1770} y2={410} />
        </g>
        {/* Flat Lily Pads on Swamp Pond */}
        <ellipse cx={1390} cy={708} rx={125} ry={24} fill="#15803D" opacity={0.5} stroke="none" />
        <ellipse cx={520} cy={726} rx={110} ry={20} fill="#166534" opacity={0.45} stroke="none" />
        {/* Dark Muddy Swamp Bank (y=755..1080) */}
        <path d="M 0,762 Q 480,736 960,770 T 1920,754 L 1920,1080 L 0,1080 Z" fill="#0F172A" stroke="#1E293B" strokeWidth={3.5} />
        <path d="M 0,824 Q 640,806 1280,836 T 1920,820 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
      </g>
    );
  }

  if (env === "BIOMIMICRY_LAB") {
    return (
      <g id="forest-floor-static-BIOMIMICRY_LAB">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071526" />
            <stop offset="56%" stopColor="#0C2A47" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Clean MIT Engineering Blueprint Grid Lines (0 blur) */}
        <g stroke="#38BDF8" strokeWidth={1.6} opacity={0.14}>
          {[240, 480, 720, 960, 1200, 1440, 1680].map((gx) => (
            <line key={gx} x1={gx} y1={0} x2={gx} y2={780} />
          ))}
          {[180, 360, 540, 720].map((gy) => (
            <line key={gy} x1={0} y1={gy} x2={1920} y2={gy} />
          ))}
        </g>
        {/* Subtle Mechanical Blueprint Valve Arc on Right Wall */}
        <g transform="translate(1380, 440)" fill="none" stroke="#38BDF8" strokeWidth={3} opacity={0.34}>
          <circle cx={0} cy={0} r={145} strokeDasharray="16 12" />
          <circle cx={0} cy={0} r={96} />
          <line x1={-170} y1={0} x2={170} y2={0} />
          <line x1={0} y1={-170} x2={0} y2={170} />
          <rect x={-48} y={-28} width={96} height={56} rx={10} fill="#082F49" opacity={0.65} />
        </g>
        {/* Dark Precision Lab Bench Band (y=755..1080) */}
        <rect x={0} y={760} width={1920} height={320} fill="#0F172A" stroke="none" />
        <line x1={0} y1={760} x2={1920} y2={760} stroke="#38BDF8" strokeWidth={3.5} opacity={0.65} />
        <rect x={0} y={824} width={1920} height={256} fill="#020617" stroke="none" />
      </g>
    );
  }

  // Default: SUNLIT_FOREST_FLOOR (Warm emerald canopy sunbeams + leafy mossy forest floor + dark bottom band)
  return (
    <g id="forest-floor-static-SUNLIT_FOREST_FLOOR">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14532D" />
          <stop offset="48%" stopColor="#166534" />
          <stop offset="76%" stopColor="#3F6212" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
      {/* Warm Golden Diagonal Canopy Sunbeams (0 blur) */}
      <g fill="#FEF08A" opacity={0.14} stroke="none">
        <polygon points="180,0 440,0 820,780 480,780" />
        <polygon points="820,0 1080,0 1440,780 1120,780" />
        <polygon points="1420,0 1660,0 1920,620 1710,620" />
      </g>
      {/* Layered Forest Tree Trunks & Soft Undergrowth Bushes */}
      <g fill="#064E3B" opacity={0.55} stroke="none">
        <rect x={85} y={0} width={110} height={760} />
        <rect x={1720} y={0} width={125} height={760} />
        <ellipse cx={290} cy={690} rx={260} ry={110} />
        <ellipse cx={1620} cy={690} rx={280} ry={115} />
      </g>
      {/* Mossy Forest Floor Ridge + Mandatory Dark Bottom Subtitle Band (y=755..1080) */}
      <path d="M 0,746 Q 480,716 960,750 T 1920,736 L 1920,1080 L 0,1080 Z" fill="#365314" stroke="#1E293B" strokeWidth={3.5} />
      <path d="M 0,796 Q 480,774 960,802 T 1920,788 L 1920,1080 L 0,1080 Z" fill="#0F172A" opacity={0.95} stroke="none" />
      <path d="M 0,836 Q 640,818 1280,844 T 1920,830 L 1920,1080 L 0,1080 Z" fill="#020617" stroke="none" />
    </g>
  );
});
ForestFloorBackdropStatic.displayName = "ForestFloorBackdropStatic";

/* ============================================================================
 * MAIN FOREST_FLOOR_STAGE COMPONENT — Covers All 19 Character Beats of Ep 19
 * ========================================================================== */

export const ForestFloorStage: React.FC<ForestFloorStageProps> = ({
  env = "SUNLIT_FOREST_FLOOR",
  detail = "NONE",
  cameraFraming = "WIDE_OCEAN",
  frame,
  localFrame,
  uid = "forest",
}) => {
  const isTopDownView =
    cameraFraming === "TOP_DOWN" || TOP_DOWN_FOREST_DETAILS.has(detail);
  const gradId = `forest-floor-grad-${env}-${isTopDownView ? "TD" : "SIDE"}-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const enterPop = interpolate(localFrame, [0, 16], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.1)),
  });

  const renderHeroAndProps = (): React.ReactNode => {
    switch (detail) {
      case "BEETLE_B01_GUARD_INTRO":
        return (
          <g id="forest-detail-b01">
            <CuteBombardierBeetle
              x={960}
              y={548}
              scale={2.15 * enterPop}
              frame={frame}
              pose="guard_stance"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      case "BEETLE_B02_TOP_DOWN_SPRINT": {
        const sprintX = interpolate(localFrame, [0, 150], [720, 1200], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const sprintY = 510 + Math.sin(localFrame * 0.14) * 34;
        return (
          <g id="forest-detail-b02">
            {/* Sprint speed trail behind top-down beetle */}
            <path
              d={`M ${(sprintX - 240).toFixed(1)},518 Q ${(sprintX - 130).toFixed(1)},470 ${(sprintX - 40).toFixed(1)},${sprintY.toFixed(1)}`}
              fill="none"
              stroke="#FDE68A"
              strokeWidth={4}
              strokeDasharray="12 10"
              opacity={0.55}
            />
            <g transform={`translate(${sprintX.toFixed(1)}, ${sprintY.toFixed(1)}) rotate(90)`}>
              <CuteBombardierBeetle
                x={0}
                y={0}
                scale={1.85}
                frame={frame}
                pose="top_down_sprint"
                accessory="brass_goggles_pin"
              />
            </g>
          </g>
        );
      }

      case "BEETLE_B05_SPIDER_STANDOFF":
        return (
          <g id="forest-detail-b05">
            <CuteGiantSpider x={1375} y={495} scale={2.05} frame={frame} silhouette={true} />
            <CuteBombardierBeetle
              x={640}
              y={575}
              scale={1.85 * enterPop}
              frame={frame}
              pose="aim_swivel"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      case "BEETLE_B10_CANNON_BLAST": {
        const fleeX = interpolate(localFrame, [0, 120], [1340, 1680], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <g id="forest-detail-b10">
            <CuteBombardierBeetle
              x={760}
              y={545}
              scale={2.15 * enterPop}
              frame={frame}
              pose="cannon_blast"
              accessory="brass_goggles_pin"
            />
            {/* Tiny Fleeing Fire Ants Scattering From Hot Steam Blast */}
            <CuteFireAnt x={fleeX} y={620} scale={1.45} flipX={true} />
            <CuteFireAnt x={fleeX + 95} y={555} scale={1.25} flipX={true} />
          </g>
        );
      }

      case "BEETLE_B11_WHY_NO_BURN":
        return (
          <g id="forest-detail-b11">
            <CuteBombardierBeetle
              x={880}
              y={560}
              scale={1.95 * enterPop}
              frame={frame}
              pose="armor_pride"
              accessory="brass_goggles_pin"
              curiousSparkles={true}
            />
            {/* Big Curious Floating "?" Vector */}
            <g transform={`translate(1245, ${(440 + Math.sin(frame * 0.1) * 10).toFixed(1)})`}>
              <circle cx={0} cy={0} r={66} fill="#1E293B" stroke="#FACC15" strokeWidth={5} />
              <text x={0} y={24} textAnchor="middle" fill="#FACC15" fontSize={74} fontWeight={900} fontFamily={FONT}>
                ?
              </text>
            </g>
          </g>
        );

      case "BEETLE_B15_CLOSEUP_TURRET":
        return (
          <g id="forest-detail-b15">
            <CuteBombardierBeetle
              x={930}
              y={535}
              scale={2.25 * enterPop}
              frame={frame}
              pose="closeup_turret"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      case "BEETLE_B18_TOAD_AMBUSH": {
        const tongueLen = interpolate(localFrame, [28, 48, 70], [0, 1, 0.3], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <g id="forest-detail-b18">
            <CuteForestToad x={1375} y={530} scale={2.25} frame={frame} mode="silhouette" />
            {tongueLen > 0.05 && (
              <path
                d={`M 1195,548 Q 1030,522 ${(1195 - 320 * tongueLen).toFixed(1)},565`}
                fill="none"
                stroke="#FB7185"
                strokeWidth={14}
                strokeLinecap="round"
              />
            )}
            <CuteBombardierBeetle
              x={590}
              y={575}
              scale={1.82 * enterPop}
              frame={frame}
              pose="guard_stance"
              emotion="scared"
              accessory="brass_goggles_pin"
            />
          </g>
        );
      }

      case "BEETLE_B22_TOAD_ESCAPE":
        return (
          <g id="forest-detail-b22">
            <CuteBombardierBeetle
              x={960}
              y={548}
              scale={2.2 * enterPop}
              frame={frame}
              pose="toad_escape"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      case "BEETLE_B23_MIT_BLUEPRINT":
        return (
          <g id="forest-detail-b23">
            {/* Blueprint Valve Diagram Callout Card on Right */}
            <g transform="translate(1360, 485)">
              <rect x={-230} y={-155} width={460} height={310} rx={26} fill="#082F49" stroke="#38BDF8" strokeWidth={4} />
              <text x={0} y={-104} textAnchor="middle" fill="#BAE6FD" fontSize={23} fontWeight={900} fontFamily={FONT}>
                BẢN VẼ KỸ THUẬT MIT
              </text>
              {/* Clean Mechanical Valve Schematic */}
              <rect x={-150} y={-62} width={115} height={110} rx={14} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
              <rect x={35} y={-62} width={115} height={110} rx={14} fill="#0F172A" stroke="#F97316" strokeWidth={3} />
              <path d="M -35,-7 L 35,-7" stroke="#FACC15" strokeWidth={7} strokeDasharray="10 6" />
              <circle cx={0} cy={-7} r={18} fill="#FACC15" stroke={INK} strokeWidth={3} />
              <text x={0} y={96} textAnchor="middle" fill="#E0F2FE" fontSize={20} fontWeight={800} fontFamily={FONT}>
                Van màng thụ động • 500 xung/s
              </text>
            </g>
            <CuteBombardierBeetle
              x={645}
              y={565}
              scale={1.95 * enterPop}
              frame={frame}
              pose="armor_pride"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      case "BEETLE_B26_CROP_GUARDIAN": {
        const patrolX = interpolate(localFrame, [0, 150], [740, 1180], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <g id="forest-detail-b26">
            <g transform={`translate(${patrolX.toFixed(1)}, 505) rotate(82)`}>
              <CuteBombardierBeetle
                x={0}
                y={0}
                scale={1.88}
                frame={frame}
                pose="top_down_sprint"
                accessory="brass_goggles_pin"
              />
            </g>
          </g>
        );
      }

      case "BEETLE_B27_EMOTIONAL_THREAT":
        return (
          <g id="forest-detail-b27">
            {/* Drooping Wilted Forest Leaves Overhead (Somber Emotional Mood) */}
            <g fill="#475569" stroke={INK} strokeWidth={2.5} opacity={0.62}>
              <path d="M 380,310 Q 470,290 520,385 Q 430,395 380,310 Z" />
              <path d="M 1510,330 Q 1410,315 1370,405 Q 1465,412 1510,330 Z" />
            </g>
            <CuteBombardierBeetle
              x={960}
              y={575}
              scale={1.85}
              frame={frame}
              pose="guard_stance"
              emotion="scared"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      case "BEETLE_B30_SMALL_BUT_MIGHTY":
        return (
          <g id="forest-detail-b30">
            <CuteBombardierBeetle
              x={960}
              y={548}
              scale={2.2 * enterPop}
              frame={frame}
              pose="armor_pride"
              accessory="brass_goggles_pin"
              curiousSparkles={true}
            />
          </g>
        );

      case "BEETLE_B32_TEAM7_BLAST":
        return (
          <g id="forest-detail-b32">
            <CuteBombardierBeetle
              x={840}
              y={555}
              scale={2.05 * enterPop}
              frame={frame}
              pose="cannon_blast"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      case "BEETLE_B34_WAIT_EP8":
        return (
          <g id="forest-detail-b34">
            <CuteBombardierBeetle
              x={865}
              y={548}
              scale={2.15 * enterPop}
              frame={frame}
              pose="guard_stance"
              accessory="brass_goggles_pin"
              curiousSparkles={true}
            />
            <g transform={`translate(1255, ${(420 + Math.sin(frame * 0.14) * 10).toFixed(1)})`}>
              <circle cx={0} cy={0} r={62} fill="#0F172A" stroke="#FACC15" strokeWidth={5} />
              <text x={0} y={24} textAnchor="middle" fill="#FACC15" fontSize={72} fontWeight={900} fontFamily={FONT}>
                ?
              </text>
            </g>
          </g>
        );

      case "BEETLE_B35_EMERALD_PORTAL": {
        const portalPulse = 0.94 + Math.sin(frame * 0.14) * 0.06;
        return (
          <g id="forest-detail-b35">
            {/* Mysterious Emerald-Green Solar Portal Opening on Right */}
            <g transform={`translate(1390, 485) scale(${portalPulse.toFixed(3)})`}>
              <circle cx={0} cy={0} r={168} fill="#10B981" opacity={0.18} stroke="none" />
              <circle cx={0} cy={0} r={128} fill="#064E3B" stroke="#34D399" strokeWidth={5} />
              <circle cx={0} cy={0} r={88} fill="#059669" opacity={0.42} stroke="none" />
              {/* Stylized Leaf-Solar Icon Inside Portal */}
              <path d="M -44,24 C -36,-32 18,-48 54,-38 C 48,14 6,46 -44,24 Z" fill="#6EE7B7" stroke={INK} strokeWidth={3.2} />
              <line x1={-36} y1={18} x2={44} y2={-30} stroke="#064E3B" strokeWidth={3} />
            </g>
            <CuteBombardierBeetle
              x={645}
              y={570}
              scale={1.9 * enterPop}
              frame={frame}
              pose="aim_swivel"
              accessory="brass_goggles_pin"
            />
          </g>
        );
      }

      case "BEETLE_B41_SEE_YOU_EP8":
        return (
          <g id="forest-detail-b41">
            <CuteBombardierBeetle
              x={960}
              y={555}
              scale={2.05 * enterPop}
              frame={frame}
              pose="armor_pride"
              accessory="brass_goggles_pin"
              waveLeg={true}
              curiousSparkles={true}
            />
          </g>
        );

      case "BEETLE_B44_COMMENT_GLOW":
        return (
          <g id="forest-detail-b44">
            {/* Warm Golden Motes Framing Friendly Closeup */}
            <g fill="#FEF08A" stroke="none" opacity={0.75}>
              <circle cx={590} cy={380} r={9} />
              <circle cx={1340} cy={410} r={11} />
              <circle cx={670} cy={620} r={7} />
              <circle cx={1280} cy={600} r={8} />
            </g>
            <CuteBombardierBeetle
              x={960}
              y={548}
              scale={2.2 * enterPop}
              frame={frame}
              pose="guard_stance"
              accessory="brass_goggles_pin"
              curiousSparkles={true}
            />
          </g>
        );

      case "BEETLE_B45_LIKE_SUB_BELL": {
        const arcP = interpolate(localFrame, [0, 150], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const bx = 660 + arcP * 600;
        const by = 520 - Math.sin(arcP * Math.PI) * 90;
        return (
          <g id="forest-detail-b45">
            <path
              d="M 620,530 Q 960,390 1300,530"
              fill="none"
              stroke="#FDE68A"
              strokeWidth={4}
              strokeDasharray="12 10"
              opacity={0.48}
            />
            <g transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${(72 + arcP * 34).toFixed(1)})`}>
              <CuteBombardierBeetle
                x={0}
                y={0}
                scale={1.82}
                frame={frame}
                pose="top_down_sprint"
                accessory="brass_goggles_pin"
              />
            </g>
          </g>
        );
      }

      case "BEETLE_B46_WARM_OUTRO":
        return (
          <g id="forest-detail-b46">
            <CuteBombardierBeetle
              x={850}
              y={555}
              scale={2.05 * enterPop}
              frame={frame}
              pose="cannon_blast"
              accessory="brass_goggles_pin"
            />
          </g>
        );

      default:
        return (
          <CuteBombardierBeetle
            x={960}
            y={555}
            scale={2.0}
            frame={frame}
            pose="guard_stance"
            accessory="brass_goggles_pin"
          />
        );
    }
  };

  return (
    <g
      id="stage-forest-floor"
      data-forest-env={env}
      data-forest-detail={detail}
      data-forest-view={isTopDownView ? "top-down" : "side"}
      data-camera-framing={cameraFraming}
    >
      <ForestFloorBackdropStatic env={env} isTopDownView={isTopDownView} gradId={gradId} />

      {/* Subtle Ambient Floating Forest Fireflies / Dust Motes (0 blur) */}
      <g id="forest-floor-ambient-motes" stroke="none">
        {[
          [240, 260, 4.5],
          [510, 350, 3.8],
          [1430, 290, 4.8],
          [1670, 430, 3.6],
          [380, 560, 4.0],
          [1540, 590, 4.2],
        ].map(([mx, my, mr], idx) => {
          const dy = Math.sin(frame * 0.05 + idx * 1.3) * 14;
          const fillCol =
            env === "BIOMIMICRY_LAB"
              ? "#38BDF8"
              : env === "BLAST_SMOKE_ZONE"
              ? "#FDBA74"
              : "#FEF08A";
          return (
            <circle
              key={idx}
              cx={mx}
              cy={(my + dy).toFixed(1)}
              r={mr}
              fill={fillCol}
              opacity={0.42}
            />
          );
        })}
      </g>

      {renderHeroAndProps()}
    </g>
  );
};
