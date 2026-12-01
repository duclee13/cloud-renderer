import React from "react";
import { Easing, interpolate } from "remotion";
import {
  CuteImmortalJelly,
  CuteMarineSnail,
  CutePredatorFish,
  CuteSeaTurtle,
} from "./ImmortalJellySpriteKit";
import { CuteReefCrab } from "./MantisShrimpSpriteKit";
import type {
  AutoTimeOfDay,
  CameraFramingId,
  PelagicDetailId,
  PelagicEnvId,
} from "../lib/v7/episodeJsonSchema";

const INK = "#1E293B";
const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

export interface DeepPelagicStageProps {
  env?: PelagicEnvId;
  detail?: PelagicDetailId;
  cameraFraming?: CameraFramingId;
  timeOfDay?: AutoTimeOfDay;
  frame: number;
  localFrame: number;
  durationFrames: number;
  uid?: string;
}

/* ============================================================================
 * STATIC MULTI-DEPTH DEEP PELAGIC BACKDROPS (React.memo — ZERO frame prop!)
 *   - 6 environments: OPEN_PELAGIC, MICRO_ZOOM, SEABED_ROCK, SHIP_BALLAST,
 *     PREDATOR_DANGER, BIOLUM_NIGHT
 *   - Responds to cameraFraming (e.g. TOP_DOWN seabed vs side SEABED_ROCK)
 *   - Strictly 0 blur, 0 drop-shadow, 0 foreignObject!
 * ========================================================================== */

const DeepPelagicBackdropStatic: React.FC<{
  env: PelagicEnvId;
  cameraFraming: CameraFramingId;
  gradId: string;
}> = React.memo(({ env, cameraFraming, gradId }) => {
  if (env === "MICRO_ZOOM") {
    return (
      <g id="deep-pelagic-static-MICRO_ZOOM">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081226" />
            <stop offset="50%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Crisp Microscope Optical Concentric Reticle Rings (0 blur) */}
        <g transform="translate(960, 535)" fill="none" stroke="#38BDF8">
          <circle cx={0} cy={0} r={420} strokeWidth={2.5} opacity={0.18} />
          <circle cx={0} cy={0} r={310} strokeWidth={2.5} strokeDasharray="16 12" opacity={0.28} />
          <circle cx={0} cy={0} r={200} strokeWidth={2} opacity={0.22} />
          {/* Precision Crosshair Scale Ruler */}
          <line x1={-460} y1={0} x2={-230} y2={0} strokeWidth={2.2} opacity={0.28} />
          <line x1={230} y1={0} x2={460} y2={0} strokeWidth={2.2} opacity={0.28} />
          <line x1={0} y1={-340} x2={0} y2={-220} strokeWidth={2.2} opacity={0.28} />
          <line x1={0} y1={220} x2={0} y2={340} strokeWidth={2.2} opacity={0.28} />
          {[-400, -350, -300, -250, 250, 300, 350, 400].map((tx) => (
            <line key={tx} x1={tx} y1={-10} x2={tx} y2={10} strokeWidth={2} opacity={0.32} />
          ))}
        </g>
        {/* Subtle Optical Microscope Corner Brackets */}
        <g fill="none" stroke="#38BDF8" strokeWidth={4} opacity={0.36} strokeLinecap="round">
          <path d="M 110,210 L 110,165 L 155,165" />
          <path d="M 1810,210 L 1810,165 L 1765,165" />
          <path d="M 110,835 L 110,880 L 155,880" />
          <path d="M 1810,835 L 1810,880 L 1765,880" />
        </g>
      </g>
    );
  }

  if (env === "SHIP_BALLAST") {
    return (
      <g id="deep-pelagic-static-SHIP_BALLAST">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="55%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Industrial Steel Ballast Tank Bulkhead Ribs & Riveted Plates */}
        <g stroke="#334155" strokeWidth={5} fill="none" opacity={0.7}>
          <rect x={48} y={60} width={1824} height={960} rx={18} />
          <line x1={380} y1={60} x2={380} y2={1020} />
          <line x1={960} y1={60} x2={960} y2={1020} />
          <line x1={1540} y1={60} x2={1540} y2={1020} />
          <line x1={48} y1={320} x2={1872} y2={320} />
          <line x1={48} y1={760} x2={1872} y2={760} />
        </g>
        {/* Rivet Dots along Steel Seams */}
        <g fill="#475569" stroke="none">
          {[140, 260, 500, 740, 1140, 1380, 1680, 1790].map((rx) => (
            <React.Fragment key={rx}>
              <circle cx={rx} cy={306} r={5.5} />
              <circle cx={rx} cy={774} r={5.5} />
            </React.Fragment>
          ))}
        </g>
        {/* Heavy Left-Side Ballast Water Intake Pipe Nozzle */}
        <g id="ballast-intake-pipe" transform="translate(0, 480)" stroke={INK} strokeWidth={5}>
          <rect x={-12} y={-145} width={225} height={290} rx={16} fill="#334155" />
          <rect x={175} y={-170} width={52} height={340} rx={12} fill="#475569" />
          <ellipse cx={227} cy={0} rx={26} ry={136} fill="#082F49" stroke="#38BDF8" strokeWidth={4} />
          {/* Steel grate bars */}
          <line x1={215} y1={-95} x2={239} y2={-95} stroke="#64748B" strokeWidth={7} />
          <line x1={210} y1={-32} x2={244} y2={-32} stroke="#64748B" strokeWidth={7} />
          <line x1={210} y1={32} x2={244} y2={32} stroke="#64748B" strokeWidth={7} />
          <line x1={215} y1={95} x2={239} y2={95} stroke="#64748B" strokeWidth={7} />
        </g>
        {/* Top Ship Hull Porthole / Subtle Ocean Glimpse */}
        <circle cx={1660} cy={235} r={88} fill="#0284C7" fillOpacity={0.35} stroke="#475569" strokeWidth={14} />
        <circle cx={1660} cy={235} r={88} fill="none" stroke={INK} strokeWidth={4} />
      </g>
    );
  }

  if (env === "SEABED_ROCK") {
    // Overhead TOP_DOWN view of seabed stone (Beat 40)
    if (cameraFraming === "TOP_DOWN") {
      return (
        <g id="deep-pelagic-static-SEABED_ROCK-TOP_DOWN">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#082F49" />
              <stop offset="50%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
          {/* Smooth Seabed Sand Ripples Viewed From Directly Above */}
          <g fill="none" stroke="#1E293B" strokeWidth={5} opacity={0.7}>
            <path d="M 80,260 Q 520,210 960,260 T 1840,250" />
            <path d="M 80,820 Q 520,870 960,820 T 1840,830" />
          </g>
          {/* Central Smooth Moss-Edged Seabed Stone Viewed From Above */}
          <g transform="translate(960, 535)" stroke={INK} strokeWidth={5}>
            <ellipse cx={0} cy={12} rx={305} ry={210} fill="#020617" opacity={0.38} stroke="none" />
            <path
              d="M -275,-15 C -285,-125 -150,-195 10,-190 C 175,-185 288,-105 278,12 C 268,125 145,195 -20,192 C -175,188 -265,98 -275,-15 Z"
              fill="#334155"
            />
            <path
              d="M -215,-28 C -215,-105 -105,-148 14,-144 C 125,-140 205,-82 198,8 C 192,88 105,136 -18,132 C -132,128 -215,52 -215,-28 Z"
              fill="#475569"
              stroke="none"
              opacity={0.75}
            />
            {/* Soft Moss Tufts clinging to rock edges */}
            <ellipse cx={-195} cy={-85} rx={44} ry={24} fill="#15803D" stroke={INK} strokeWidth={3.5} />
            <ellipse cx={185} cy={88} rx={52} ry={26} fill="#166534" stroke={INK} strokeWidth={3.5} />
            <ellipse cx={145} cy={-122} rx={34} ry={18} fill="#15803D" stroke={INK} strokeWidth={3.5} />
          </g>
        </g>
      );
    }

    return (
      <g id="deep-pelagic-static-SEABED_ROCK">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#082F49" />
            <stop offset="58%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={820} fill={`url(#${gradId})`} stroke="none" />
        {/* Distant Underwater Rock Silhouette Range */}
        <path
          d="M 0,680 Q 320,570 680,660 T 1380,625 T 1920,670 L 1920,840 L 0,840 Z"
          fill="#0F172A"
          opacity={0.85}
          stroke="none"
        />
        {/* Crisp Seabed Floor (y=775..1080) */}
        <rect x={0} y={775} width={1920} height={305} fill="#334155" stroke="none" />
        <path d="M 0,775 Q 480,750 960,776 T 1920,768" fill="none" stroke={INK} strokeWidth={5} />
        {/* Moss-Covered Central Seabed Boulder Platform */}
        <g id="seabed-central-rock" stroke={INK} strokeWidth={4.5}>
          <path
            d="M 560,795 C 585,685 735,648 960,654 C 1185,660 1320,695 1365,795 Z"
            fill="#475569"
          />
          <path
            d="M 650,702 C 740,664 890,656 1055,668 C 1150,675 1230,698 1272,728 C 1140,704 820,702 650,702 Z"
            fill="#15803D"
            stroke="none"
            opacity={0.78}
          />
          {/* Flanking Sea Rocks */}
          <path d="M 80,810 C 110,720 260,705 345,810 Z" fill="#334155" />
          <path d="M 1560,810 C 1610,715 1775,702 1860,810 Z" fill="#334155" />
        </g>
        {/* Sway-free subtle deep seabed kelp silhouettes on margins */}
        <path d="M 165,775 C 145,660 185,570 155,475" fill="none" stroke="#14532D" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
        <path d="M 1765,775 C 1790,655 1745,560 1775,465" fill="none" stroke="#14532D" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      </g>
    );
  }

  if (env === "PREDATOR_DANGER") {
    return (
      <g id="deep-pelagic-static-PREDATOR_DANGER">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C4A6E" />
            <stop offset="52%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Dramatic Crimson-Slate Tension Framing Beams (0 blur) */}
        <g opacity={0.16} stroke="none">
          <polygon points="0,0 520,0 240,1080 0,1080" fill="#EF4444" />
          <polygon points="1520,0 1920,0 1920,1080 1280,1080" fill="#DC2626" />
        </g>
        {/* Sharp Diagonal Pelagic Depth Rays */}
        <g opacity={0.14} stroke="none">
          <polygon points="480,0 740,0 410,1080 180,1080" fill="#38BDF8" />
          <polygon points="1080,0 1320,0 980,1080 780,1080" fill="#7DD3FC" />
        </g>
      </g>
    );
  }

  if (env === "BIOLUM_NIGHT") {
    return (
      <g id="deep-pelagic-static-BIOLUM_NIGHT">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#060B1E" />
            <stop offset="55%" stopColor="#13163B" />
            <stop offset="100%" stopColor="#0B132B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Faint Bioluminescent Deep-Sea Light Curtain Bands (0 blur) */}
        <g opacity={0.11} stroke="none">
          <polygon points="280,0 640,0 380,1080 60,1080" fill="#38BDF8" />
          <polygon points="940,0 1310,0 1060,1080 710,1080" fill="#818CF8" />
          <polygon points="1500,0 1820,0 1620,1080 1320,1080" fill="#38BDF8" />
        </g>
        {/* Distant Abyssal Horizon Silhouette */}
        <path
          d="M 0,920 Q 480,860 960,910 T 1920,890 L 1920,1080 L 0,1080 Z"
          fill="#050816"
          opacity={0.72}
          stroke="none"
        />
      </g>
    );
  }

  // Default: OPEN_PELAGIC (Crystal sunlit blue ocean)
  return (
    <g id="deep-pelagic-static-OPEN_PELAGIC">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="48%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#0C4A6E" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
      {/* Shimmering Surface Caustic Ripples */}
      <path d="M 0,48 Q 320,18 640,48 T 1280,48 T 1920,48 L 1920,0 L 0,0 Z" fill="#BAE6FD" opacity={0.42} stroke="none" />
      {/* Sunlit Pelagic God Rays */}
      <g opacity={0.2} stroke="none">
        <polygon points="220,0 490,0 160,1080 -80,1080" fill="#E0F2FE" />
        <polygon points="760,0 1080,0 710,1080 420,1080" fill="#BAE6FD" />
        <polygon points="1340,0 1640,0 1310,1080 1040,1080" fill="#E0F2FE" />
      </g>
      {/* Distant Deep-Sea Floor Hint */}
      <path
        d="M 0,940 Q 500,885 1020,930 T 1920,905 L 1920,1080 L 0,1080 Z"
        fill="#082F49"
        opacity={0.62}
        stroke="none"
      />
    </g>
  );
});
DeepPelagicBackdropStatic.displayName = "DeepPelagicBackdropStatic";

/* ============================================================================
 * FRAMING ACCENT OVERLAY — Visually differentiates cameraFraming angles!
 * ========================================================================== */

const CameraFramingOverlay: React.FC<{
  framing: CameraFramingId;
  frame: number;
  isSilent?: boolean;
}> = ({ framing, frame, isSilent = false }) => {
  if (framing === "SILHOUETTE_DRAMATIC") {
    return (
      <g id="camera-framing-SILHOUETTE_DRAMATIC" stroke="none">
        {/* Dramatic Radial Backlight Halo */}
        <circle cx={960} cy={520} r={470} fill="#38BDF8" opacity={isSilent ? 0.06 : 0.1} />
        <circle cx={960} cy={520} r={310} fill="#A5F3FC" opacity={isSilent ? 0.08 : 0.13} />
      </g>
    );
  }
  if (framing === "EXTREME_CLOSEUP") {
    return (
      <g id="camera-framing-EXTREME_CLOSEUP" stroke="none">
        {/* Soft flat macro bokeh orbs in foreground corners (0 blur) */}
        <circle cx={190} cy={270 + Math.sin(frame * 0.04) * 10} r={54} fill="#38BDF8" opacity={0.11} />
        <circle cx={1730} cy={710 - Math.sin(frame * 0.04) * 10} r={68} fill="#818CF8" opacity={0.11} />
        <circle cx={1660} cy={285 + Math.cos(frame * 0.05) * 8} r={36} fill="#A5F3FC" opacity={0.12} />
      </g>
    );
  }
  if (framing === "WIDE_OCEAN") {
    return (
      <g id="camera-framing-WIDE_OCEAN" stroke="none">
        {/* Tiny distant background plankton motes conveying immense ocean scale */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
          const px = ((160 + i * 185 + frame * (0.9 + (i % 3) * 0.35)) % 1920);
          const py = 230 + ((i * 73) % 560) + Math.sin(frame * 0.05 + i) * 12;
          return <circle key={i} cx={px} cy={py} r={3 + (i % 3) * 1.5} fill="#E0F2FE" opacity={0.45} />;
        })}
      </g>
    );
  }
  return null;
};

/* ============================================================================
 * MAIN COMPONENT: DeepPelagicStage (React.memo) — 25 Cinematic Ep14 Story Beats!
 * ========================================================================== */

const DeepPelagicStageInner: React.FC<DeepPelagicStageProps> = ({
  env = "OPEN_PELAGIC",
  detail = "NONE",
  cameraFraming = "WIDE_OCEAN",
  frame,
  localFrame,
  durationFrames,
  uid = "pelagic",
}) => {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `deep-pelagic-grad-${env}-${cameraFraming}-${safeUid}`;
  const activeLocal = Math.max(0, localFrame);
  const safeDur = Math.max(1, durationFrames);
  const isSilentBeat = detail === "JELLY_PELAGIC_B31_SOLITUDE_SILENT" || detail === "JELLY_PELAGIC_B45_WARM_MEMORY";

  return (
    <g
      id="stage-deep-pelagic"
      data-env={env}
      data-detail={detail}
      data-camera-framing={cameraFraming}
    >
      <DeepPelagicBackdropStatic env={env} cameraFraming={cameraFraming} gradId={gradId} />
      <CameraFramingOverlay framing={cameraFraming} frame={frame} isSilent={isSilentBeat} />

      {/* Lean Ambient Deep-Sea Bubbles / Bioluminescent Sparks (skipped in MICRO_ZOOM & TOP_DOWN) */}
      {env !== "MICRO_ZOOM" && cameraFraming !== "TOP_DOWN" && (
        <g id="deep-pelagic-ambient-motes" stroke="none">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((bi) => {
            const bx = 210 + bi * 218 + Math.sin(frame * 0.045 + bi * 1.2) * 16;
            const by = 820 - ((frame * (isSilentBeat ? 0.9 : 1.9) + bi * 92) % 600);
            const r = 4 + (bi % 3) * 2.5;
            const col = env === "BIOLUM_NIGHT" ? (bi % 2 === 0 ? "#38BDF8" : "#C084FC") : "#E0F2FE";
            return (
              <g key={bi}>
                {env === "BIOLUM_NIGHT" && <circle cx={bx} cy={by} r={r * 2.2} fill={col} opacity={0.14} />}
                <circle cx={bx} cy={by} r={r} fill={col} opacity={env === "BIOLUM_NIGHT" ? 0.72 : 0.36} />
              </g>
            );
          })}
        </g>
      )}

      {/* BEAT 1 (BIOLUM_NIGHT, EXTREME_CLOSEUP): Hero Macro Bell occupying half frame, glowing crimson stomach */}
      {detail === "JELLY_PELAGIC_B01_CLOSEUP_BELL" && (
        <CuteImmortalJelly
          x={960}
          y={585}
          scale={2.35}
          frame={frame}
          pose="closeup_bell"
          emotion="proud"
          accessory="star_halo"
          hideEmotionBadge={true}
        />
      )}

      {/* BEAT 2 (OPEN_PELAGIC, WIDE_OCEAN): Tiny 0.55x protagonist drifting in vast sunlit ocean with plankton */}
      {detail === "JELLY_PELAGIC_B02_WIDE_TINY" && (() => {
        const jx = interpolate(activeLocal, [0, safeDur], [760, 1120], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* Distant giant whale/fish silhouette high above emphasizing tiny size */}
            <g transform="translate(1340, 315)" opacity={0.22} stroke="none">
              <path
                d="M -290,10 C -220,-75 40,-95 215,-28 L 315,-80 L 295,6 L 325,74 L 210,32 C 20,88 -210,68 -290,10 Z"
                fill="#082F49"
              />
            </g>
            {/* Glowing plankton swarm drifting softly */}
            {[
              [420, 440],
              [560, 610],
              [1280, 560],
              [1490, 470],
              [680, 355],
            ].map(([px, py], idx) => (
              <g key={idx} transform={`translate(${px}, ${(py + Math.sin(frame * 0.08 + idx) * 9).toFixed(1)})`}>
                <circle cx={0} cy={0} r={10} fill="#FEF08A" opacity={0.28} stroke="none" />
                <circle cx={0} cy={0} r={4.5} fill="#FDE047" stroke="none" />
              </g>
            ))}
            <CuteImmortalJelly
              x={jx}
              y={540}
              scale={0.55}
              frame={frame}
              pose="front_float"
              emotion="happy"
              accessory="star_halo"
            />
          </>
        );
      })()}

      {/* BEAT 5 (MICRO_ZOOM, TOP_DOWN): Overhead neon flower view inside microscope reticle */}
      {detail === "JELLY_PELAGIC_B05_TOP_DOWN_MICRO" && (
        <>
          <CuteImmortalJelly
            x={960}
            y={535}
            scale={1.92}
            frame={frame}
            pose="top_down"
            emotion="proud"
            accessory="star_halo"
          />
          {/* Microscope scale indicator bar in bottom-right safe area */}
          <g transform="translate(1480, 775)">
            <line x1={-90} y1={0} x2={90} y2={0} stroke="#38BDF8" strokeWidth={4} />
            <line x1={-90} y1={-12} x2={-90} y2={12} stroke="#38BDF8" strokeWidth={4} />
            <line x1={90} y1={-12} x2={90} y2={12} stroke="#38BDF8" strokeWidth={4} />
            <text x={0} y={-18} textAnchor="middle" fill="#BAE6FD" fontSize={24} fontWeight={900} fontFamily={FONT}>
              ĐƯỜNG KÍNH ~4,5 MM
            </text>
          </g>
        </>
      )}

      {/* BEAT 8 (BIOLUM_NIGHT, SILHOUETTE_DRAMATIC): Retracting tentacles inside giant counter-clockwise clock gears */}
      {detail === "JELLY_PELAGIC_B08_SHRINK_CLOCK" && (() => {
        const ccwDeg = -(activeLocal * 2.2) % 360;
        const shrinkToCyst = activeLocal > safeDur * 0.58;
        const scaleMorph = interpolate(activeLocal, [0, safeDur * 0.58, safeDur], [1.62, 1.28, 1.48], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* Giant Reversing Clock & Gear Ring Spinning Counter-Clockwise */}
            <g id="jelly-b08-reverse-clock" transform="translate(960, 530)" opacity={0.78}>
              <g transform={`rotate(${ccwDeg.toFixed(1)})`}>
                <circle cx={0} cy={0} r={265} fill="none" stroke="#FACC15" strokeWidth={6} strokeDasharray="24 14" />
                <circle cx={0} cy={0} r={220} fill="none" stroke="#38BDF8" strokeWidth={4} />
                {Array.from({ length: 12 }, (_, hi) => {
                  const a = (hi * 30 * Math.PI) / 180;
                  return (
                    <line
                      key={hi}
                      x1={(Math.cos(a) * 194).toFixed(1)}
                      y1={(Math.sin(a) * 194).toFixed(1)}
                      x2={(Math.cos(a) * 218).toFixed(1)}
                      y2={(Math.sin(a) * 218).toFixed(1)}
                      stroke="#FDE047"
                      strokeWidth={5}
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
              {/* Reversing Clock Hands + Bold Counter-Clockwise Arrow */}
              <line
                x1={0}
                y1={0}
                x2={(Math.sin((ccwDeg * 2.5 * Math.PI) / 180) * 165).toFixed(1)}
                y2={(-Math.cos((ccwDeg * 2.5 * Math.PI) / 180) * 165).toFixed(1)}
                stroke="#FACC15"
                strokeWidth={7}
                strokeLinecap="round"
              />
              <path d="M 285,-52 A 290,290 0 0,0 130,-260" fill="none" stroke="#FACC15" strokeWidth={7} strokeLinecap="round" />
              <polygon points="116,-268 152,-272 138,-238" fill="#FACC15" stroke="none" />
            </g>
            <CuteImmortalJelly
              x={960}
              y={530}
              scale={scaleMorph}
              frame={frame}
              pose={shrinkToCyst ? "cyst_glow" : "panic_shrink"}
              emotion="surprised"
              accessory="star_halo"
              hideEmotionBadge={true}
            />
          </>
        );
      })()}

      {/* BEAT 9 (SEABED_ROCK, WIDE_OCEAN): Glowing cyst sinking gently down onto quiet seabed rock */}
      {detail === "JELLY_PELAGIC_B09_SINK_CYST" && (() => {
        const cystY = interpolate(activeLocal, [0, safeDur], [305, 636], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return (
          <>
            {/* Gentle dashed sinking path trail */}
            <line
              x1={960}
              y1={265}
              x2={960}
              y2={Math.max(280, cystY - 48)}
              stroke="#A5F3FC"
              strokeWidth={4}
              strokeDasharray="10 12"
              opacity={0.55}
            />
            <CuteImmortalJelly
              x={960}
              y={cystY}
              scale={1.32}
              frame={frame}
              pose="cyst_glow"
              accessory="star_halo"
            />
          </>
        );
      })()}

      {/* BEAT 12 (SEABED_ROCK, EXTREME_CLOSEUP): Macro close-up of colonial polyp sprouting medusa buds on rock */}
      {detail === "JELLY_PELAGIC_B12_POLYP_SPROUT" && (() => {
        const growScale = interpolate(activeLocal, [0, 28], [1.75, 2.25], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.2)),
        });
        return (
          <CuteImmortalJelly
            x={960}
            y={715}
            scale={growScale}
            frame={frame}
            pose="polyp_sprout"
            accessory="star_halo"
          />
        );
      })()}

      {/* BEAT 16 (SHIP_BALLAST, OVER_SHOULDER_POV): Intake current sweeping glowing cysts across dark ballast tank */}
      {detail === "JELLY_PELAGIC_B16_SHIP_BALLAST" && (() => {
        const flowT = interpolate(activeLocal, [0, safeDur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const heroX = 520 + flowT * 520;
        const heroY = 500 + Math.sin(activeLocal * 0.08) * 26;
        return (
          <>
            {/* Sweeping Rushing Ballast Intake Current Lines */}
            <g fill="none" stroke="#38BDF8" strokeWidth={5} strokeLinecap="round" opacity={0.48}>
              {[380, 470, 560, 640].map((cy, idx) => (
                <path
                  key={idx}
                  d={`M 235,${cy} Q 680,${cy - 32 + idx * 14} 1180,${cy + 14} T 1810,${cy - 12}`}
                  strokeDasharray="48 28"
                  strokeDashoffset={-((frame * (7 + idx)) % 76)}
                />
              ))}
            </g>
            {/* Fellow hitchhiking cysts (STRICTLY accessory="none"!) */}
            <CuteImmortalJelly x={380 + flowT * 430} y={405} scale={0.74} frame={frame + 9} pose="cyst_glow" accessory="none" />
            <CuteImmortalJelly x={790 + flowT * 480} y={620} scale={0.82} frame={frame + 19} pose="cyst_glow" accessory="none" />
            <CuteImmortalJelly x={1060 + flowT * 380} y={445} scale={0.68} frame={frame + 27} pose="cyst_glow" accessory="none" />
            {/* Protagonist Cyst wearing exclusive star_halo */}
            <CuteImmortalJelly x={heroX} y={heroY} scale={1.24} frame={frame} pose="cyst_glow" accessory="star_halo" />
          </>
        );
      })()}

      {/* BEAT 18 (OPEN_PELAGIC, EXTREME_CLOSEUP): Knowing wink beside warm gold halo cooling into slate blue */}
      {detail === "JELLY_PELAGIC_B18_WINK_DOUBT" && (() => {
        const coolT = interpolate(activeLocal, [0, safeDur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* Warm golden halo fading smoothly into cool steel-blue aura */}
            <circle cx={960} cy={520} r={340} fill="#FACC15" opacity={(0.24 * (1 - coolT)).toFixed(3)} stroke="none" />
            <circle cx={960} cy={520} r={340} fill="#0F172A" opacity={(0.36 * coolT).toFixed(3)} stroke="none" />
            <CuteImmortalJelly
              x={960}
              y={585}
              scale={2.28}
              frame={frame}
              pose="closeup_bell"
              emotion="proud"
              accessory="star_halo"
              wink={true}
              hideEmotionBadge={true}
            />
          </>
        );
      })()}

      {/* BEAT 19 (PREDATOR_DANGER, SILHOUETTE_DRAMATIC): Giant fish school & sea turtle silhouettes closing behind tiny hero */}
      {detail === "JELLY_PELAGIC_B19_PREDATOR_SHADOWS" && (() => {
        const approach = interpolate(activeLocal, [0, safeDur], [0, 110], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* Huge Looming Sea Turtle Silhouette Top-Left */}
            <g opacity={0.72}>
              <CuteSeaTurtle x={450 + approach * 0.7} y={415} scale={2.15} frame={frame} silhouette={true} />
            </g>
            {/* Ominous Looming Predator Fish School Right */}
            <g opacity={0.78}>
              <CutePredatorFish x={1520 - approach} y={470} scale={1.9} flipX={true} frame={frame} silhouette={true} />
              <CutePredatorFish x={1390 - approach * 0.8} y={660} scale={1.32} flipX={true} frame={frame + 12} silhouette={true} />
            </g>
            {/* Tiny 4.5 mm Protagonist centered between giant predators */}
            <CuteImmortalJelly
              x={945}
              y={580}
              scale={0.86}
              frame={frame}
              pose="front_float"
              emotion="scared"
              accessory="star_halo"
            />
          </>
        );
      })()}

      {/* BEAT 21 (PREDATOR_DANGER, OVER_SHOULDER_POV): Snapping predator fish lunging from right as hero recoils in panic! */}
      {detail === "JELLY_PELAGIC_B21_FISH_LUNGE" && (() => {
        const fishX = interpolate(activeLocal, [0, safeDur], [1510, 1290], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const heroX = interpolate(activeLocal, [0, safeDur], [690, 560], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* High-speed predator lunge lines */}
            <g stroke="#F87171" strokeWidth={5} strokeLinecap="round" opacity={0.6}>
              <line x1={1460} y1={415} x2={1790} y2={415} />
              <line x1={1520} y1={540} x2={1840} y2={540} />
              <line x1={1480} y1={660} x2={1810} y2={660} />
            </g>
            <CuteImmortalJelly
              x={heroX}
              y={545}
              scale={1.5}
              frame={frame}
              pose="panic_shrink"
              emotion="scared"
              accessory="star_halo"
            />
            <CutePredatorFish
              x={fishX}
              y={545}
              scale={2.45}
              flipX={true}
              frame={frame}
              mouthOpen={true}
            />
          </>
        );
      })()}

      {/* BEAT 23 (SEABED_ROCK, WIDE_OCEAN): Marine snail & little crab creeping toward anchored polyp cluster */}
      {detail === "JELLY_PELAGIC_B23_SNAIL_APPROACH" && (() => {
        const snailX = interpolate(activeLocal, [0, safeDur], [1345, 1135], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const crabX = interpolate(activeLocal, [0, safeDur], [1610, 1455], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            <CuteImmortalJelly x={735} y={672} scale={1.36} frame={frame} pose="polyp_sprout" accessory="star_halo" />
            <CuteMarineSnail x={snailX} y={760} scale={1.38} flipX={true} frame={frame} />
            <CuteReefCrab x={crabX} y={778} scale={0.95} flipX={true} frame={frame} />
          </>
        );
      })()}

      {/* BEAT 26 (MICRO_ZOOM, EXTREME_CLOSEUP): Macro bell glowing with simple cyan nerve-net circuit */}
      {detail === "JELLY_PELAGIC_B26_NERVE_NET" && (
        <CuteImmortalJelly
          x={960}
          y={585}
          scale={2.4}
          frame={frame}
          pose="closeup_bell"
          emotion="curious"
          accessory="star_halo"
          showNerveNet={true}
          hideEmotionBadge={true}
        />
      )}

      {/* BEAT 28 (BIOLUM_NIGHT, TOP_DOWN): Hall-of-mirrors clone circle — protagonist center + 6 clone reflections! */}
      {detail === "JELLY_PELAGIC_B28_MIRROR_CLONES" && (() => {
        const ringRot = activeLocal * 0.35;
        return (
          <g id="jelly-b28-mirror-clones">
            {/* Dashed mirror orbit ring */}
            <circle cx={960} cy={535} r={275} fill="none" stroke="#818CF8" strokeWidth={3.5} strokeDasharray="14 12" opacity={0.48} />
            {/* 6 Reflected Clones around ring — STRICTLY accessory="none"! */}
            {[0, 1, 2, 3, 4, 5].map((ci) => {
              const deg = ci * 60 + ringRot;
              const rad = (deg * Math.PI) / 180;
              const cx = 960 + Math.cos(rad) * 275;
              const cy = 535 + Math.sin(rad) * 215;
              return (
                <g key={ci} opacity={0.46}>
                  <CuteImmortalJelly x={cx} y={cy} scale={0.72} frame={frame + ci * 11} pose="top_down" accessory="none" />
                </g>
              );
            })}
            {/* Single Protagonist in Exact Center wearing exclusive star_halo */}
            <CuteImmortalJelly x={960} y={535} scale={1.36} frame={frame} pose="top_down" accessory="star_halo" />
          </g>
        );
      })()}

      {/* BEAT 31 (BIOLUM_NIGHT, SILHOUETTE_DRAMATIC — SILENT): Vast quiet abyss, lone tiny glowing crimson core */}
      {detail === "JELLY_PELAGIC_B31_SOLITUDE_SILENT" && (
        <g id="jelly-b31-silent-solitude">
          <CuteImmortalJelly
            x={960}
            y={540}
            scale={0.86}
            frame={frame}
            pose="front_float"
            emotion="sleepy"
            accessory="star_halo"
            warmLanternCore={true}
            hideEmotionBadge={true}
          />
        </g>
      )}

      {/* BEAT 32 (OPEN_PELAGIC, EXTREME_CLOSEUP): Close-up tentacles pulling glowing plankton prey to mouth */}
      {detail === "JELLY_PELAGIC_B32_PLANKTON_HUNT" && (() => {
        const preyT = interpolate(activeLocal, [0, safeDur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const px = 1140 - preyT * 145;
        const py = 720 - preyT * 115;
        return (
          <>
            <CuteImmortalJelly
              x={930}
              y={530}
              scale={2.2}
              frame={frame}
              pose="closeup_bell"
              emotion="happy"
              accessory="star_halo"
              hideEmotionBadge={true}
            />
            {/* Captured glowing micro-plankton organism pulled inward along tentacle */}
            <g id="jelly-b32-plankton-prey" transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
              <circle cx={0} cy={0} r={26} fill="#4ADE80" opacity={0.28} stroke="none" />
              <ellipse cx={0} cy={0} rx={15} ry={10} fill="#86EFAC" stroke={INK} strokeWidth={3} />
              <path d="M 14,-4 L 26,-10 M 14,4 L 26,10" stroke="#4ADE80" strokeWidth={3} strokeLinecap="round" />
              <circle cx={-5} cy={-2} r={2.5} fill={INK} stroke="none" />
            </g>
          </>
        );
      })()}

      {/* BEAT 33 (OPEN_PELAGIC, WIDE_OCEAN): Graceful drift along sweeping ocean current ribbons */}
      {detail === "JELLY_PELAGIC_B33_OCEAN_CURRENT" && (() => {
        const jx = interpolate(activeLocal, [0, safeDur], [610, 1280], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const jy = 515 + Math.sin(activeLocal * 0.055) * 44;
        return (
          <>
            <g fill="none" stroke="#A5F3FC" strokeWidth={6} strokeLinecap="round" opacity={0.38}>
              <path d="M -40,410 Q 480,310 960,410 T 1960,390" strokeDasharray="85 36" strokeDashoffset={-((frame * 5) % 121)} />
              <path d="M -40,545 Q 480,455 960,555 T 1960,535" strokeDasharray="110 42" strokeDashoffset={-((frame * 6) % 152)} />
              <path d="M -40,675 Q 480,585 960,685 T 1960,665" strokeDasharray="78 34" strokeDashoffset={-((frame * 4) % 112)} />
            </g>
            <CuteImmortalJelly
              x={jx}
              y={jy}
              scale={1.08}
              frame={frame}
              pose="front_float"
              emotion="happy"
              accessory="star_halo"
            />
          </>
        );
      })()}

      {/* BEAT 35 (SEABED_ROCK, OVER_SHOULDER_POV): Turbulent storm swirl sweeping kelp while hero drops into cyst */}
      {detail === "JELLY_PELAGIC_B35_STORM_DESCENT" && (() => {
        const dropT = interpolate(activeLocal, [0, safeDur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const jy = 365 + dropT * 270;
        const morphCyst = dropT > 0.56;
        return (
          <>
            {/* Swirling Ocean Storm Currents & Swept Kelp Leaves */}
            <g fill="none" stroke="#38BDF8" strokeWidth={5.5} strokeLinecap="round" opacity={0.5}>
              <path d="M 140,340 C 560,250 1120,440 1760,310" strokeDasharray="65 26" strokeDashoffset={-((frame * 11) % 91)} />
              <path d="M 100,490 C 620,400 1200,580 1820,450" strokeDasharray="55 24" strokeDashoffset={-((frame * 13) % 79)} />
            </g>
            {[0, 1, 2].map((ki) => {
              const kx = ((frame * (12 + ki * 3) + ki * 520) % 2100) - 90;
              const ky = 310 + ki * 120 + Math.sin(frame * 0.16 + ki) * 28;
              return (
                <path
                  key={ki}
                  d={`M ${kx},${ky} Q ${kx + 38},${ky - 20} ${kx + 74},${ky + 4} Q ${kx + 36},${ky + 22} ${kx},${ky} Z`}
                  fill="#15803D"
                  stroke={INK}
                  strokeWidth={3}
                />
              );
            })}
            <CuteImmortalJelly
              x={960}
              y={jy}
              scale={morphCyst ? 1.28 : 1.38}
              frame={frame}
              pose={morphCyst ? "cyst_glow" : "panic_shrink"}
              emotion="scared"
              accessory="star_halo"
              hideEmotionBadge={true}
            />
          </>
        );
      })()}

      {/* BEAT 39 (BIOLUM_NIGHT, EXTREME_CLOSEUP): Serene poetic close-up glowing softly among rising bioluminescent motes */}
      {detail === "JELLY_PELAGIC_B39_BIOLUM_GLOW" && (
        <CuteImmortalJelly
          x={960}
          y={575}
          scale={2.3}
          frame={frame}
          pose="closeup_bell"
          emotion="happy"
          accessory="star_halo"
          hideEmotionBadge={true}
        />
      )}

      {/* BEAT 40 (SEABED_ROCK, TOP_DOWN): Peaceful glowing cyst centered on stone with gentle concentric water ripples */}
      {detail === "JELLY_PELAGIC_B40_ROCK_RIPPLE" && (
        <g id="jelly-b40-rock-ripples">
          {[0, 1, 2].map((ri) => {
            const p = ((frame * 0.014 + ri * 0.33) % 1);
            const r = 72 + p * 235;
            const op = (1 - p) * 0.55;
            return (
              <circle
                key={ri}
                cx={960}
                cy={535}
                r={r}
                fill="none"
                stroke="#A5F3FC"
                strokeWidth={4}
                opacity={op.toFixed(2)}
              />
            );
          })}
          <CuteImmortalJelly
            x={960}
            y={535}
            scale={1.45}
            frame={frame}
            pose="cyst_glow"
            accessory="star_halo"
          />
        </g>
      )}

      {/* BEAT 41 (SEABED_ROCK, WIDE_OCEAN): 3 Baby Medusae rising from polyp cluster (1 star_halo + 2 accessory="none"!) */}
      {detail === "JELLY_PELAGIC_B41_BABY_ASCENT" && (() => {
        const riseT = interpolate(activeLocal, [0, safeDur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return (
          <g id="jelly-b41-baby-ascent">
            {/* Golden-cyan sunlit shafts beckoning from above */}
            <g opacity={0.18} stroke="none">
              <polygon points="740,0 1180,0 1060,720 860,720" fill="#BAE6FD" />
            </g>
            {/* Base Polyp Cluster left on seabed rock (accessory="none") */}
            <CuteImmortalJelly x={960} y={672} scale={1.08} frame={frame} pose="polyp_sprout" accessory="none" />
            {/* 2 Sibling Baby Medusae — STRICTLY accessory="none"! */}
            <CuteImmortalJelly x={760 - riseT * 30} y={530 - riseT * 145} scale={0.98} frame={frame + 11} pose="baby_medusa" emotion="happy" accessory="none" />
            <CuteImmortalJelly x={1155 + riseT * 35} y={515 - riseT * 135} scale={0.94} frame={frame + 23} pose="baby_medusa" emotion="happy" accessory="none" />
            {/* 1 Center Protagonist Baby Medusa wearing exclusive star_halo */}
            <CuteImmortalJelly x={960} y={485 - riseT * 155} scale={1.18} frame={frame} pose="baby_medusa" emotion="happy" accessory="star_halo" />
          </g>
        );
      })()}

      {/* BEAT 42 (OPEN_PELAGIC, SILHOUETTE_DRAMATIC): Ascending toward dazzling sunlit water shafts */}
      {detail === "JELLY_PELAGIC_B42_SUNBEAM_RISE" && (() => {
        const riseY = interpolate(activeLocal, [0, safeDur], [620, 460], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            <g opacity={0.28} stroke="none">
              <polygon points="560,0 860,0 620,1080 340,1080" fill="#FEF08A" />
              <polygon points="910,0 1220,0 1010,1080 740,1080" fill="#E0F2FE" />
            </g>
            <CuteImmortalJelly
              x={960}
              y={riseY}
              scale={1.24}
              frame={frame}
              pose="front_float"
              emotion="happy"
              accessory="star_halo"
              hideEmotionBadge={true}
            />
          </>
        );
      })()}

      {/* BEAT 44 (BIOLUM_NIGHT, WIDE_OCEAN): Bioluminescent Milky Way swarm (ONLY 1 protagonist star_halo!) */}
      {detail === "JELLY_PELAGIC_B44_GALAXY_SWARM" && (
        <g id="jelly-b44-galaxy-swarm">
          {/* 6 Companion Bioluminescent Jellyfish — STRICTLY accessory="none"! */}
          <CuteImmortalJelly x={360} y={410} scale={0.62} frame={frame + 7} pose="front_float" accessory="none" hideEmotionBadge={true} />
          <CuteImmortalJelly x={615} y={640} scale={0.72} frame={frame + 19} pose="front_float" accessory="none" hideEmotionBadge={true} />
          <CuteImmortalJelly x={1295} y={390} scale={0.68} frame={frame + 29} pose="front_float" accessory="none" hideEmotionBadge={true} />
          <CuteImmortalJelly x={1560} y={590} scale={0.64} frame={frame + 41} pose="front_float" accessory="none" hideEmotionBadge={true} />
          <CuteImmortalJelly x={1210} y={675} scale={0.55} frame={frame + 53} pose="baby_medusa" accessory="none" hideEmotionBadge={true} />
          <CuteImmortalJelly x={540} y={355} scale={0.52} frame={frame + 67} pose="baby_medusa" accessory="none" hideEmotionBadge={true} />
          {/* Single Protagonist Jellyfish in center with exclusive star_halo */}
          <CuteImmortalJelly
            x={960}
            y={520}
            scale={1.12}
            frame={frame}
            pose="front_float"
            emotion="happy"
            accessory="star_halo"
            hideEmotionBadge={true}
          />
        </g>
      )}

      {/* BEAT 45 (BIOLUM_NIGHT, EXTREME_CLOSEUP — SILENT): Serene warm red stomach lantern glowing softly */}
      {detail === "JELLY_PELAGIC_B45_WARM_MEMORY" && (
        <g id="jelly-b45-warm-lantern">
          <CuteImmortalJelly
            x={960}
            y={585}
            scale={2.35}
            frame={frame}
            pose="closeup_bell"
            emotion="happy"
            accessory="star_halo"
            warmLanternCore={true}
            hideEmotionBadge={true}
          />
        </g>
      )}

      {/* BEAT 46 (OPEN_PELAGIC, WIDE_OCEAN): Bright morning sunbeams as hero swims gracefully into open blue sea */}
      {detail === "JELLY_PELAGIC_B46_DAWN_DRIFT" && (() => {
        const jx = interpolate(activeLocal, [0, safeDur], [760, 1140], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            <g opacity={0.25} stroke="none">
              <polygon points="1050,0 1560,0 1320,1080 860,1080" fill="#FEF08A" />
            </g>
            <CuteImmortalJelly
              x={jx}
              y={525}
              scale={1.04}
              frame={frame}
              pose="front_float"
              emotion="happy"
              accessory="star_halo"
              hideEmotionBadge={true}
            />
          </>
        );
      })()}

      {/* BEAT 47 (OPEN_PELAGIC, OVER_SHOULDER_POV): Smooth color shift toward freshwater emerald lake + lily silhouettes */}
      {detail === "JELLY_PELAGIC_B47_SHIFT_TO_LAKE" && (() => {
        const lakeShift = interpolate(activeLocal, [0, safeDur], [0, 0.72], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <g id="jelly-b47-ocean-to-lake">
            {/* Smooth flat color veil shifting ocean blue -> emerald freshwater lake */}
            <rect x={0} y={0} width={1920} height={1080} fill="#0F766E" opacity={lakeShift.toFixed(3)} stroke="none" />
            {/* Overhead floating freshwater lily pads silhouetted from below */}
            <g opacity={(0.2 + lakeShift * 0.7).toFixed(3)} stroke={INK} strokeWidth={4}>
              <path d="M 380,255 A 125,46 0 1,1 485,232 L 420,255 Z" fill="#15803D" />
              <path d="M 1360,275 A 145,52 0 1,1 1480,248 L 1410,275 Z" fill="#166534" />
              {/* Soft pink water-lily blossom hint */}
              <circle cx={1420} cy={238} r={22} fill="#F472B6" />
              <circle cx={1420} cy={238} r={9} fill="#FACC15" stroke="none" />
            </g>
            <CuteImmortalJelly
              x={680}
              y={615}
              scale={0.96}
              frame={frame}
              pose="front_float"
              emotion="curious"
              accessory="star_halo"
              hideEmotionBadge={true}
            />
          </g>
        );
      })()}
    </g>
  );
};

export const DeepPelagicStage = React.memo(DeepPelagicStageInner);
DeepPelagicStage.displayName = "DeepPelagicStage";
