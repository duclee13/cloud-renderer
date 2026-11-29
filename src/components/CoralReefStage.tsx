import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteMantisShrimp, CuteReefCrab } from "./MantisShrimpSpriteKit";
import type { AutoTimeOfDay, ReefDetailId, ReefEnvId } from "../lib/v7/episodeJsonSchema";

const INK = "#1E293B";

export interface CoralReefStageProps {
  env?: ReefEnvId;
  detail?: ReefDetailId;
  timeOfDay?: AutoTimeOfDay;
  frame: number;
  localFrame: number;
  durationFrames: number;
  uid?: string;
}

/* ============================================================================
 * STATIC 3-LAYER CORAL REEF BACKDROPS (React.memo — ZERO frame prop!)
 *   - 5 environments: REEF_SUNLIT, REEF_HUNTER, CAVITATION_FLASH, BURROW_MOLT, DEEP_TWILIGHT
 *   - 0 blur, lean crisp bubble & coral geometry for compact 1080p MP4 sizes!
 * ========================================================================== */

const CoralReefBackdropStatic: React.FC<{
  env: ReefEnvId;
  gradId: string;
}> = React.memo(({ env, gradId }) => {
  if (env === "BURROW_MOLT") {
    return (
      <g id="coral-reef-static-BURROW_MOLT">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="55%" stopColor="#292524" />
            <stop offset="100%" stopColor="#1C1917" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Ocean glimpse through right-side rocky burrow archway */}
        <path d="M 1290,260 Q 1520,220 1740,390 L 1740,810 L 1220,810 Z" fill="#0C4A6E" stroke={INK} strokeWidth={6} />
        <path d="M 1340,320 Q 1510,290 1680,430 L 1680,790 L 1280,790 Z" fill="#0369A1" opacity={0.6} stroke="none" />
        {/* Cozy Warm Dark Coral Cave Walls & Ceiling */}
        <path
          d="M 0,0 L 1920,0 L 1920,390 Q 1620,210 1300,290 Q 920,170 500,260 Q 220,220 0,340 Z"
          fill="#44403C"
          stroke={INK}
          strokeWidth={5}
        />
        <path
          d="M 0,250 Q 180,460 110,790 L 0,790 Z"
          fill="#57534E"
          stroke={INK}
          strokeWidth={5}
        />
        {/* Sandy Burrow Floor (y=775..1080) */}
        <rect x={0} y={775} width={1920} height={305} fill="#78716C" stroke="none" />
        <path d="M 0,775 Q 640,750 1280,778 T 1920,770" fill="none" stroke={INK} strokeWidth={5} />
        {/* Warm subtle burrow glow behind protagonist */}
        <ellipse cx={760} cy={670} rx={360} ry={190} fill="#F59E0B" opacity={0.09} stroke="none" />
      </g>
    );
  }

  const isSunlit = env === "REEF_SUNLIT";
  const isFlash = env === "CAVITATION_FLASH";
  const isTwilight = env === "DEEP_TWILIGHT";

  const waterTop = isSunlit ? "#0284C7" : isTwilight ? "#1E1B4B" : isFlash ? "#0F172A" : "#0C4A6E";
  const waterMid = isSunlit ? "#0EA5E9" : isTwilight ? "#312E81" : isFlash ? "#1E293B" : "#075985";
  const waterBot = isSunlit ? "#38BDF8" : isTwilight ? "#1E293B" : isFlash ? "#0F172A" : "#0F172A";
  const reefFar = isSunlit ? "#0369A1" : isTwilight ? "#1E1B4B" : "#082F49";
  const sandTop = isSunlit ? "#FDE68A" : isTwilight ? "#475569" : isFlash ? "#334155" : "#94A3B8";
  const sandBot = isSunlit ? "#F59E0B" : isTwilight ? "#334155" : isFlash ? "#1E293B" : "#64748B";

  return (
    <g id={`coral-reef-static-${env}`}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={waterTop} />
          <stop offset="58%" stopColor={waterMid} />
          <stop offset="100%" stopColor={waterBot} />
        </linearGradient>
      </defs>

      {/* Layer 1: Crisp 3-Stop Ocean Water Column */}
      <rect x={0} y={0} width={1920} height={810} fill={`url(#${gradId})`} stroke="none" />

      {/* Diagonal Sunlit Caustic Rays on REEF_SUNLIT */}
      {isSunlit && (
        <g opacity={0.22} stroke="none">
          <polygon points="340,0 590,0 260,810 40,810" fill="#E0F2FE" />
          <polygon points="880,0 1160,0 790,810 540,810" fill="#BAE6FD" />
          <polygon points="1390,0 1650,0 1320,810 1090,810" fill="#E0F2FE" />
        </g>
      )}

      {/* High-Contrast Explosive Cavitation Glow Rings on CAVITATION_FLASH */}
      {isFlash && (
        <g id="reef-cavitation-flash-burst" transform="translate(1030, 620)" stroke="none">
          <circle cx={0} cy={0} r={340} fill="#F97316" opacity={0.14} />
          <circle cx={0} cy={0} r={220} fill="#FACC15" opacity={0.22} />
          <circle cx={0} cy={0} r={120} fill="#FFFFFF" opacity={0.34} />
        </g>
      )}

      {/* Layer 2: Distant Coral Ridge + Framing Reef Corals */}
      <path
        d="M 0,660 Q 260,550 560,640 T 1220,610 T 1920,650 L 1920,820 L 0,820 Z"
        fill={reefFar}
        opacity={0.7}
        stroke="none"
      />
      {/* Left Branching Coral Cluster */}
      <g transform="translate(170, 775)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
        <path
          d="M -40,10 C -46,-70 -85,-118 -76,-165 C -66,-184 -42,-176 -42,-146 C -42,-112 -20,-84 -12,-58 C -6,-116 14,-186 38,-192 C 58,-196 66,-166 50,-134 C 36,-106 28,-64 36,-22 C 58,-68 92,-96 104,-86 C 118,-74 102,-32 68,10 Z"
          fill={isTwilight ? "#6D28D9" : "#F43F5E"}
        />
      </g>
      {/* Right Sea Fan & Anemone Cluster */}
      <g transform="translate(1735, 775)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
        <path
          d="M -60,10 C -88,-52 -106,-118 -86,-142 C -68,-160 -42,-120 -30,-74 C -24,-138 -6,-205 18,-204 C 42,-202 44,-138 30,-72 C 52,-116 86,-142 102,-124 C 118,-104 92,-38 56,10 Z"
          fill={isTwilight ? "#0D9488" : "#14B8A6"}
        />
      </g>

      {/* Layer 3: Crisp Coral Reef Sandy Floor (y=772..1080) */}
      <rect x={0} y={772} width={1920} height={308} fill={sandTop} stroke="none" />
      <path d="M 0,810 Q 480,774 960,802 T 1920,796 L 1920,1080 L 0,1080 Z" fill={sandBot} opacity={0.45} stroke="none" />
      <path d="M 0,774 Q 480,750 960,772 T 1920,766" fill="none" stroke={INK} strokeWidth={4.5} />

      {/* Reef Rock Outcrop on Left (Mantis Home Burrow!) */}
      <path
        d="M 210,780 C 235,665 360,640 465,690 C 520,715 555,752 570,782 Z"
        fill={isTwilight ? "#334155" : "#64748B"}
        stroke={INK}
        strokeWidth={4.5}
      />
      <ellipse cx={430} cy={744} rx={58} ry={34} fill="#0F172A" stroke={INK} strokeWidth={3.5} />
    </g>
  );
});
CoralReefBackdropStatic.displayName = "CoralReefBackdropStatic";

/* ============================================================================
 * MAIN COMPONENT: CoralReefStage + 14 Continuous Mantis Shrimp Story Beats
 * ========================================================================== */

export const CoralReefStage: React.FC<CoralReefStageProps> = ({
  env = "REEF_SUNLIT",
  detail = "NONE",
  frame,
  localFrame,
  durationFrames,
  uid = "reef",
}) => {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `coral-reef-grad-${env}-${safeUid}`;
  const activeLocal = Math.max(0, localFrame);
  const safeDur = Math.max(1, durationFrames);

  return (
    <g id="stage-coral-reef" data-env={env} data-detail={detail}>
      <CoralReefBackdropStatic env={env} gradId={gradId} />

      {/* Lean Ambient Ocean Bubbles (8 crisp circles -> zero bitrate bloat!) */}
      {env !== "BURROW_MOLT" && (
        <g id="coral-reef-bubbles" fill="#E0F2FE" fillOpacity={0.42} stroke="#BAE6FD" strokeWidth={2}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((bi) => {
            const bx = 260 + bi * 200 + Math.sin(frame * 0.05 + bi) * 14;
            const by = 760 - ((frame * 2.2 + bi * 88) % 560);
            const br = 5 + (bi % 3) * 3;
            return <circle key={bi} cx={bx} cy={by} r={br} />;
          })}
        </g>
      )}

      {/* BEAT 1 (REEF_HUNTER): Hero Boxer Stance staring straight ahead */}
      {detail === "MANTIS_REEF_B01_BOXER_STARE" && (
        <CuteMantisShrimp x={920} y={788} scale={1.42} frame={frame} pose="idle" accessory="headband_red" />
      )}

      {/* BEAT 2 (CAVITATION_FLASH): Blazing lightning-fast punch + shock flash toward startled crab! */}
      {detail === "MANTIS_REEF_B02_FLASH_PUNCH" && (() => {
        const flashScale = interpolate(activeLocal, [4, 20], [0.45, 1.15], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.3)),
        });
        return (
          <>
            <CuteMantisShrimp x={730} y={788} scale={1.36} frame={frame} pose="punch" accessory="headband_red" />
            <g transform={`translate(1075, 685) scale(${flashScale.toFixed(3)})`}>
              <polygon
                points="0,-95 20,-24 92,-40 32,8 82,70 10,32 -22,94 -28,24 -94,28 -34,-12 -74,-72 -12,-30"
                fill="#FFFFFF"
                stroke="#FACC15"
                strokeWidth={5}
              />
            </g>
            <CuteReefCrab x={1315} y={786} scale={1.12} flipX={true} frame={frame} stunned={activeLocal >= 16} />
          </>
        );
      })()}

      {/* BEAT 15 (REEF_SUNLIT): Slingshot stalk beside coral outcrop watching passing sea snail */}
      {detail === "MANTIS_REEF_B15_SLINGSHOT_STALK" && (() => {
        const snailX = interpolate(activeLocal, [0, safeDur], [1360, 1210], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            <CuteMantisShrimp x={690} y={786} scale={1.32} frame={frame} pose="cocked" accessory="headband_red" />
            {/* Crisp spiral marine sea snail creeping on sand */}
            <g transform={`translate(${snailX.toFixed(1)}, 784)`} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx={0} cy={0} rx={52} ry={16} fill="#FDE68A" />
              <circle cx={6} cy={-30} r={34} fill="#D97706" />
              <path d="M 26,-26 C 24,-10 4,-4 -10,-12 C -24,-20 -24,-40 -10,-46 C 4,-52 16,-40 12,-28" fill="none" stroke="#78350F" strokeWidth={4.5} />
              <line x1={-36} y1={-12} x2={-48} y2={-30} stroke="#B45309" strokeWidth={4} />
              <circle cx={-48} cy={-32} r={4.5} fill="#0F172A" stroke="none" />
            </g>
          </>
        );
      })()}

      {/* BEAT 21 (REEF_SUNLIT): Independent swiveling compound eyes looking two directions! */}
      {detail === "MANTIS_REEF_B21_SWIVEL_EYES" && (
        <>
          <CuteMantisShrimp x={920} y={788} scale={1.48} frame={frame} pose="idle" swivelEyes={true} accessory="headband_red" />
          {/* Two subtle cyan gaze cones showing independent eye scanning */}
          <g fill="#38BDF8" opacity={0.18} stroke="none">
            <polygon points="995,620 710,360 850,320" />
            <polygon points="1032,625 1360,360 1470,450" />
          </g>
        </>
      )}

      {/* BEAT 29 (REEF_HUNTER): Instant target lock laser onto peeking reef crab! */}
      {detail === "MANTIS_REEF_B29_TARGET_LOCK" && (
        <>
          <CuteMantisShrimp x={670} y={788} scale={1.32} frame={frame} pose="cocked" accessory="headband_red" />
          {/* Crisp virtual red target-lock reticle & sightline */}
          <line x1={805} y1={668} x2={1255} y2={728} stroke="#EF4444" strokeWidth={4} strokeDasharray="12 8" opacity={0.85} />
          <g transform="translate(1280, 742)" stroke="#EF4444" strokeWidth={4} fill="none">
            <circle cx={0} cy={0} r={74} strokeDasharray="18 10" />
            <line x1={-90} y1={0} x2={-58} y2={0} />
            <line x1={58} y1={0} x2={90} y2={0} />
            <line x1={0} y1={-90} x2={0} y2={-58} />
            <line x1={0} y1={58} x2={0} y2={90} />
          </g>
          <CuteReefCrab x={1280} y={784} scale={1.06} flipX={true} frame={frame} />
        </>
      )}

      {/* BEAT 33 (BURROW_MOLT): Hero stacking coral stones high to seal ~85% of cave entrance! */}
      {detail === "MANTIS_REEF_B33_SEAL_BURROW" && (
        <>
          <CuteMantisShrimp x={840} y={784} scale={1.34} frame={frame} pose="idle" accessory="headband_red" />
          {/* Tall interlocking coral-stone barricade sealing ~85% of archway (y=776 up to y=395, leaving narrow top slit!) */}
          <g id="mantis-burrow-rock-barricade" stroke={INK} strokeWidth={4.5}>
            {/* Row 1 (base) */}
            <ellipse cx={1330} cy={768} rx={68} ry={38} fill="#A8A29E" />
            <ellipse cx={1455} cy={770} rx={76} ry={40} fill="#78716C" />
            <ellipse cx={1580} cy={768} rx={74} ry={38} fill="#A8A29E" />
            <ellipse cx={1675} cy={766} rx={58} ry={36} fill="#78716C" />
            {/* Row 2 */}
            <ellipse cx={1355} cy={704} rx={72} ry={38} fill="#D6D3D1" />
            <ellipse cx={1485} cy={700} rx={76} ry={40} fill="#A8A29E" />
            <ellipse cx={1612} cy={702} rx={72} ry={38} fill="#78716C" />
            {/* Row 3 */}
            <ellipse cx={1360} cy={636} rx={68} ry={38} fill="#78716C" />
            <ellipse cx={1488} cy={632} rx={78} ry={40} fill="#D6D3D1" />
            <ellipse cx={1615} cy={634} rx={70} ry={38} fill="#A8A29E" />
            {/* Row 4 */}
            <ellipse cx={1375} cy={568} rx={68} ry={38} fill="#A8A29E" />
            <ellipse cx={1500} cy={562} rx={76} ry={40} fill="#78716C" />
            <ellipse cx={1618} cy={566} rx={68} ry={36} fill="#D6D3D1" />
            {/* Row 5 */}
            <ellipse cx={1395} cy={498} rx={68} ry={38} fill="#D6D3D1" />
            <ellipse cx={1515} cy={494} rx={74} ry={38} fill="#A8A29E" />
            <ellipse cx={1622} cy={498} rx={62} ry={34} fill="#78716C" />
            {/* Row 6 (seals ~85% up to y=395; leaves narrow top peep slit y=280..385!) */}
            <ellipse cx={1425} cy={432} rx={68} ry={36} fill="#78716C" />
            <ellipse cx={1545} cy={430} rx={72} ry={36} fill="#A8A29E" />
            <ellipse cx={1635} cy={436} rx={54} ry={32} fill="#D6D3D1" />
          </g>
        </>
      )}

      {/* BEAT 35 (BURROW_MOLT): Predator shadow gliding outside narrow top slit BEHIND the sealed 85% rock wall! */}
      {detail === "MANTIS_REEF_B35_PREDATOR_PASS" && (() => {
        const predX = interpolate(activeLocal, [0, safeDur], [1345, 1655], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* Dark predatory fish silhouette gliding safely OUTSIDE the top peep slit (behind rock wall!) */}
            <g transform={`translate(${predX.toFixed(1)}, 342)`} opacity={0.78}>
              <path
                d="M -125,0 C -75,-38 30,-42 100,-6 L 145,-34 L 134,0 L 145,34 L 100,6 C 30,42 -75,38 -125,0 Z"
                fill="#020617"
              />
              <circle cx={-82} cy={-6} r={6} fill="#EF4444" />
            </g>
            {/* Full 85%-Height Sealed Coral-Rock Barricade blocking the doorway! */}
            <g id="mantis-burrow-rock-barricade" stroke={INK} strokeWidth={4.5}>
              <ellipse cx={1330} cy={768} rx={68} ry={38} fill="#A8A29E" />
              <ellipse cx={1455} cy={770} rx={76} ry={40} fill="#78716C" />
              <ellipse cx={1580} cy={768} rx={74} ry={38} fill="#A8A29E" />
              <ellipse cx={1675} cy={766} rx={58} ry={36} fill="#78716C" />
              <ellipse cx={1355} cy={704} rx={72} ry={38} fill="#D6D3D1" />
              <ellipse cx={1485} cy={700} rx={76} ry={40} fill="#A8A29E" />
              <ellipse cx={1612} cy={702} rx={72} ry={38} fill="#78716C" />
              <ellipse cx={1360} cy={636} rx={68} ry={38} fill="#78716C" />
              <ellipse cx={1488} cy={632} rx={78} ry={40} fill="#D6D3D1" />
              <ellipse cx={1615} cy={634} rx={70} ry={38} fill="#A8A29E" />
              <ellipse cx={1375} cy={568} rx={68} ry={38} fill="#A8A29E" />
              <ellipse cx={1500} cy={562} rx={76} ry={40} fill="#78716C" />
              <ellipse cx={1618} cy={566} rx={68} ry={36} fill="#D6D3D1" />
              <ellipse cx={1395} cy={498} rx={68} ry={38} fill="#D6D3D1" />
              <ellipse cx={1515} cy={494} rx={74} ry={38} fill="#A8A29E" />
              <ellipse cx={1622} cy={498} rx={62} ry={34} fill="#78716C" />
              <ellipse cx={1425} cy={432} rx={68} ry={36} fill="#78716C" />
              <ellipse cx={1545} cy={430} rx={72} ry={36} fill="#A8A29E" />
              <ellipse cx={1635} cy={436} rx={54} ry={32} fill="#D6D3D1" />
            </g>
            {/* Pale vulnerable post-molt hero crouched silently inside */}
            <CuteMantisShrimp x={760} y={786} scale={1.3} frame={frame} pose="soft" hideEmotionBadge={true} accessory="headband_red" />
          </>
        );
      })()}

      {/* BEAT 38 (REEF_SUNLIT): Territorial Tail-Duel! Protagonist (headband_red) punches directly into Rival's curved armored tail shield (accessory="none")! */}
      {detail === "MANTIS_REEF_B38_RIVAL_DUEL" && (
        <>
          <CuteMantisShrimp x={755} y={788} scale={1.32} frame={frame} pose="punch" accessory="headband_red" />
          {/* Rival facing RIGHT (flipX=false) presenting armored telson tail toward protagonist's punch! */}
          <CuteMantisShrimp x={1225} y={788} scale={1.32} flipX={false} frame={frame + 17} pose="idle" accessory="none" />
          {/* Curved Emerald Armored Tail Shield on Rival's rear absorbing protagonist's strike (seamless bridge into Beat 39!) */}
          <g id="mantis-b38-rival-tail-shield" transform="translate(1062, 742)" stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
            <path d="M -22,-54 C 34,-50 62,-22 62,0 C 62,22 34,50 -22,54 C 4,34 4,-34 -22,-54 Z" fill="#10B981" />
            <path d="M -4,-38 C 28,-32 42,-14 42,0 C 42,14 28,32 -4,38" fill="none" stroke="#A7F3D0" strokeWidth={6} strokeLinecap="round" />
          </g>
          {/* Crisp impact clash spark right at club-to-tail contact point! */}
          <g transform="translate(1018, 740)">
            <polygon
              points="0,-54 12,-14 52,-22 18,6 44,44 6,20 -14,54 -18,14 -54,18 -20,-8 -42,-44 -8,-18"
              fill="#FEF08A"
              stroke="#F97316"
              strokeWidth={4}
            />
          </g>
        </>
      )}

      {/* BEAT 43 (DEEP_TWILIGHT): Solitary warrior standing quietly before burrow at reef dusk */}
      {detail === "MANTIS_REEF_B43_BURROW_DUSK" && (
        <CuteMantisShrimp x={760} y={786} scale={1.32} frame={frame} pose="idle" hideEmotionBadge={true} accessory="headband_red" />
      )}

      {/* BEAT 46 (REEF_SUNLIT): Dawn sunlight illuminating vibrant peacock armor emerging from burrow */}
      {detail === "MANTIS_REEF_B46_DAWN_GUARDIAN" && (() => {
        const mx = interpolate(activeLocal, [0, safeDur], [640, 860], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return <CuteMantisShrimp x={mx} y={786} scale={1.38} frame={frame} pose="idle" hideEmotionBadge={true} accessory="headband_red" />;
      })()}

      {/* BEAT 47 (REEF_SUNLIT): Giant distant shark silhouette far above vs tiny resolute mantis shrimp on coral! */}
      {detail === "MANTIS_REEF_B47_SHARK_VS_TINY" && (() => {
        const sharkX = interpolate(activeLocal, [0, safeDur], [1360, 760], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* Distant giant shark silhouette high in ocean water */}
            <g transform={`translate(${sharkX.toFixed(1)}, 345)`} opacity={0.28}>
              <path
                d="M -210,12 C -120,-42 40,-46 155,-10 L 235,-58 L 210,6 L 235,58 L 155,14 C 40,48 -120,42 -210,12 Z"
                fill="#0C4A6E"
              />
              <polygon points="-25,-28 24,-105 72,-24" fill="#0C4A6E" />
            </g>
            <CuteMantisShrimp x={920} y={788} scale={1.36} frame={frame} pose="idle" hideEmotionBadge={true} accessory="headband_red" />
          </>
        );
      })()}

      {/* BEAT 50 (REEF_SUNLIT): Relaxed stroll back toward peaceful coral burrow */}
      {detail === "MANTIS_REEF_B50_QUIET_HOME" && (() => {
        const mx = interpolate(activeLocal, [0, safeDur], [1080, 790], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return <CuteMantisShrimp x={mx} y={786} scale={1.32} flipX={true} frame={frame} pose="idle" hideEmotionBadge={true} accessory="headband_red" />;
      })()}

      {/* BEAT 51 (DEEP_TWILIGHT): Playful close-up peeking out from coral crevice */}
      {detail === "MANTIS_REEF_B51_KEEP_DISTANCE" && (
        <CuteMantisShrimp x={880} y={786} scale={1.52} frame={frame} pose="idle" swivelEyes={true} hideEmotionBadge={true} accessory="headband_red" />
      )}

      {/* BEAT 52 (DEEP_TWILIGHT): Distinct Wide Pull-Back Vista (scale ~0.92) + Twilight Light Shafts + Rising Bioluminescent Motes! */}
      {detail === "MANTIS_REEF_B52_OCEAN_MYSTERY" && (() => {
        const vistaScale = interpolate(activeLocal, [0, safeDur], [0.95, 0.90], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <g id="mantis-b52-wide-vista">
            {/* 4 Luminous Diagonal Twilight Ocean Light Shafts streaming from surface */}
            <g opacity={0.18} stroke="none">
              <polygon points="180,0 410,0 130,840 -40,840" fill="#7DD3FC" />
              <polygon points="620,0 890,0 560,840 320,840" fill="#BAE6FD" />
              <polygon points="1120,0 1380,0 1050,840 820,840" fill="#C4B5FD" />
              <polygon points="1540,0 1790,0 1500,840 1280,840" fill="#7DD3FC" />
            </g>
            {/* 12 Rising Bioluminescent Deep-Sea Motes drifting softly upward */}
            <g id="mantis-b52-bioluminescent-motes" stroke="none">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((mi) => {
                const mx = 190 + mi * 142 + Math.sin(frame * 0.05 + mi * 1.1) * 18;
                const my = 760 - ((frame * 1.8 + mi * 58) % 540);
                const r = 4 + (mi % 3) * 2.5;
                const col = mi % 3 === 0 ? "#FEF08A" : mi % 3 === 1 ? "#38BDF8" : "#C084FC";
                return (
                  <g key={mi}>
                    <circle cx={mx} cy={my} r={r * 2.4} fill={col} opacity={0.16} />
                    <circle cx={mx} cy={my} r={r} fill={col} opacity={0.82} />
                  </g>
                );
              })}
            </g>
            {/* Pulled-back Distant Coral Silhouette Ridge + Small Peaceful Hero Gazing Out */}
            <g transform={`translate(960, 760) scale(${vistaScale.toFixed(3)}) translate(-960, -760)`}>
              <path
                d="M 1180,775 C 1220,665 1350,620 1480,670 C 1560,700 1620,740 1660,778 Z"
                fill="#1E293B"
                opacity={0.75}
                stroke={INK}
                strokeWidth={4}
              />
              <CuteMantisShrimp x={640} y={786} scale={0.84} frame={frame} pose="idle" hideEmotionBadge={true} accessory="headband_red" />
            </g>
          </g>
        );
      })()}
    </g>
  );
};
