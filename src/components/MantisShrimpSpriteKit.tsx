import React from "react";
import {
  AnimalAccessory,
  computeAnimalBreathScaleY,
  isAnimalBlinking,
  type AnimalSpriteBaseProps,
} from "./AnimalSpriteKit";

const INK = "#1E293B";
const EYE_DARK = "#0F172A";
const STROKE_W = 4;

/* ============================================================================
 * 1. CuteMantisShrimp — Peacock Mantis Shrimp Boxer (Episode 13 V24.0)
 *    - Signature Palette: Iridescent emerald-cyan segmented carapace (#06B6D4,
 *      #10B981) with vibrant peacock-rainbow accents (#EC4899, #F59E0B),
 *      expressive bulging compound eyes on twin independent eyestalks,
 *      prominent orange-gold club-shaped smashing claws, #1E293B strokeWidth=4
 *    - 4 poses:
 *      * "idle": Boxer guard stance with twin clubs tucked ready in front
 *      * "cocked": Clubs coiled back loading spring-saddle energy
 *      * "punch": Front club snapped straight forward with orange-gold speed burst
 *      * "soft": Vulnerable post-molt pale translucent look, slightly hunched
 *    - Exclusive micro-prop: "headband_red" (small warrior red headband tied
 *      neatly across the forehead between eyestalks with 2 fluttering tails).
 *      STRICTLY ONLY on protagonist; all other mantis shrimps use accessory="none"!
 *    - Strictly 0 blur, 0 body wobble!
 * ========================================================================== */

export type CuteMantisPose = "idle" | "cocked" | "punch" | "soft";

export interface CuteMantisShrimpProps extends AnimalSpriteBaseProps {
  pose?: CuteMantisPose;
  hideEmotionBadge?: boolean;
  /** Optional independent eye-look angle offset (degrees) for Beat 21 swivel eyes */
  swivelEyes?: boolean;
}

export const CuteMantisShrimp: React.FC<CuteMantisShrimpProps> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  pose = "idle",
  emotion = "happy",
  accessory = "none",
  ageVariant = "adult",
  hideEmotionBadge = false,
  swivelEyes = false,
}) => {
  const isSoft = pose === "soft";
  const isCocked = pose === "cocked";
  const isPunch = pose === "punch";

  const ageScale = ageVariant === "baby" ? 0.68 : 1;
  const effScale = scale * ageScale;
  const dir = flipX ? -1 : 1;

  const breathY = isSoft ? 1 : computeAnimalBreathScaleY(frame, 23);
  const boxerBob = isPunch || isSoft ? 0 : Math.sin(frame * 0.18) * 4.5;
  const ribbonWave = Math.sin(frame * 0.2) * 5;
  const blinking = !isPunch && isAnimalBlinking(frame, 43);

  // Palette shifts gently to pale vulnerable pastel when post-molt ("soft")
  const shellMain = isSoft ? "#BAE6FD" : "#06B6D4";
  const shellEmerald = isSoft ? "#A7F3D0" : "#10B981";
  const shellPink = isSoft ? "#FBCFE8" : "#EC4899";
  const shellGold = isSoft ? "#FEF08A" : "#F59E0B";
  const clubBase = isSoft ? "#FED7AA" : "#F97316";
  const clubHead = isSoft ? "#FEF3C7" : "#FACC15";
  const bellyFill = isSoft ? "#F1F5F9" : "#CFFAFE";

  // Independent compound eyestalk wiggle
  const eyeLeftRot = swivelEyes ? -16 + Math.sin(frame * 0.14) * 14 : Math.sin(frame * 0.08) * 3;
  const eyeRightRot = swivelEyes ? 18 - Math.sin(frame * 0.14) * 14 : -Math.sin(frame * 0.08) * 3;

  // Punching club horizontal displacement
  const punchDx = isPunch ? 48 : isCocked ? -16 : 0;
  const punchDy = isPunch ? -10 : isCocked ? 8 : boxerBob * 0.7;

  return (
    <g
      id={`animal-cute-mantis-shrimp-${pose}`}
      data-pose={pose}
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * effScale).toFixed(3)}, ${effScale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={STROKE_W}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Flat Ground Shadow */}
      <ellipse cx={-6} cy={6} rx={94} ry={12} fill="#0F172A" opacity={0.13} stroke="none" />

      <g transform={`translate(0, ${boxerBob.toFixed(1)}) scale(1, ${breathY.toFixed(4)})`}>
        {/* Colorful Fan Tail (Telson) with Peacock Blue/Pink/Emerald Tips */}
        <g id="mantis-telson-tail" transform="translate(-88, -32)">
          <path d="M 10,0 L -36,-24 L -24,0 L -42,22 L 8,16 Z" fill={shellEmerald} />
          <path d="M -26,-16 L -12,-6 M -30,14 L -12,6" stroke={shellPink} strokeWidth={4.5} />
          <circle cx={-20} cy={-2} r={5.5} fill={shellGold} stroke="none" />
        </g>

        {/* Small Walking Legs (Pleopods / Pereiopods) underneath belly */}
        <g fill="none" stroke={shellPink} strokeWidth={4.5}>
          {[-46, -24, -2, 20].map((lx, idx) => {
            const step = isSoft ? 0 : Math.sin(frame * 0.18 + idx * 1.4) * 4;
            return (
              <path
                key={idx}
                d={`M ${lx},-14 L ${(lx - 6 + step).toFixed(1)},2`}
              />
            );
          })}
        </g>

        {/* Segmented Armored Peacock Carapace (5 overlapping sleek arcs) */}
        <path
          d="M -86,-30 C -76,-66 -38,-82 8,-80 C 44,-78 72,-64 82,-42 C 88,-28 80,-12 62,-8 C 22,-4 -28,-4 -68,-12 C -82,-15 -90,-22 -86,-30 Z"
          fill={shellMain}
        />
        {/* Soft Bright Underbelly */}
        <ellipse cx={-2} cy={-16} rx={60} ry={10} fill={bellyFill} stroke="none" opacity={0.78} />

        {/* Iridescent Peacock-Rainbow Armor Segment Bands (Emerald -> Pink -> Gold -> Cyan) */}
        <path d="M -56,-60 C -48,-40 -48,-20 -58,-11" fill="none" stroke={shellEmerald} strokeWidth={8} opacity={0.88} />
        <path d="M -26,-74 C -18,-48 -18,-22 -28,-9" fill="none" stroke={shellPink} strokeWidth={8} opacity={0.86} />
        <path d="M 6,-76 C 14,-48 14,-20 4,-9" fill="none" stroke={shellGold} strokeWidth={8} opacity={0.9} />
        <path d="M 38,-72 C 44,-46 44,-22 34,-10" fill="none" stroke={shellEmerald} strokeWidth={7} opacity={0.85} />

        {/* Crisp Dark Segment Outlines */}
        <path
          d="M -52,-64 C -44,-42 -44,-22 -52,-11 M -20,-76 C -12,-48 -12,-22 -22,-9 M 12,-76 C 20,-48 20,-22 10,-9 M 42,-70 C 48,-46 48,-22 38,-10"
          fill="none"
          stroke={INK}
          strokeWidth={3.2}
        />
        {/* Glossy Carapace Highlights */}
        <ellipse cx={-34} cy={-56} rx={12} ry={4.5} fill="#FFFFFF" opacity={0.45} stroke="none" />
        <ellipse cx={26} cy={-60} rx={14} ry={4.5} fill="#FFFFFF" opacity={0.45} stroke="none" />

        {/* Graceful Sweeping Peacock Antennae + Fan Antennal Scales */}
        <path d="M 76,-48 C 110,-68 136,-78 158,-72" fill="none" stroke={shellPink} strokeWidth={3.5} />
        <path d="M 78,-42 C 114,-52 142,-54 162,-44" fill="none" stroke={shellGold} strokeWidth={3.2} />
        <ellipse cx={86} cy={-30} rx={16} ry={8} fill={shellEmerald} transform="rotate(14, 86, -30)" />

        {/* Back Raptorial Smasher Club (Guard arm) */}
        <g transform={`translate(${(isCocked ? -10 : 0).toFixed(1)}, ${(isSoft ? 8 : boxerBob * 0.5).toFixed(1)})`}>
          <path
            d="M 48,-18 L 78,-4 L 94,-24 C 102,-32 96,-44 84,-42 L 64,-26 Z"
            fill={clubBase}
          />
          <circle cx={90} cy={-30} r={14} fill={clubHead} />
        </g>

        {/* Twin Expressive Bulging Compound Eyes on Independent Eyestalks */}
        <g id="mantis-stalked-eyes">
          {/* Rear / Left Eyestalk */}
          <g transform={`translate(56, -68) rotate(${eyeLeftRot.toFixed(1)})`}>
            <path d="M 0,4 L -4,-22" stroke={shellPink} strokeWidth={7} />
            <circle cx={-4} cy={-26} r={15} fill="#E0F2FE" stroke={INK} strokeWidth={3.8} />
            {blinking ? (
              <path d="M -12,-26 Q -4,-22 4,-26" fill="none" stroke={INK} strokeWidth={3} />
            ) : (
              <>
                {/* Iconic 3-band pseudopupil compound eye stripe */}
                <path d="M -16,-26 L 8,-26" stroke="#38BDF8" strokeWidth={5} opacity={0.55} />
                <circle cx={0} cy={-26} r={6.2} fill={EYE_DARK} stroke="none" />
                <circle cx={-2} cy={-29} r={2.4} fill="#FFFFFF" stroke="none" />
              </>
            )}
          </g>
          {/* Front / Right Eyestalk */}
          <g transform={`translate(72, -62) rotate(${eyeRightRot.toFixed(1)})`}>
            <path d="M 0,4 L 6,-22" stroke={shellPink} strokeWidth={7} />
            <circle cx={7} cy={-26} r={15} fill="#E0F2FE" stroke={INK} strokeWidth={3.8} />
            {blinking ? (
              <path d="M -1,-26 Q 7,-22 15,-26" fill="none" stroke={INK} strokeWidth={3} />
            ) : (
              <>
                <path d="M -5,-26 L 19,-26" stroke="#38BDF8" strokeWidth={5} opacity={0.55} />
                <circle cx={11} cy={-26} r={6.2} fill={EYE_DARK} stroke="none" />
                <circle cx={9} cy={-29} r={2.4} fill="#FFFFFF" stroke="none" />
              </>
            )}
          </g>
        </g>

        {/* Exclusive Warrior Red Headband ("headband_red") tied cleanly across forehead between eyestalks + 2 short fluttering tails! */}
        {accessory === "headband_red" ? (
          <g
            id="animal-accessory-headband_red"
            stroke={INK}
            strokeWidth={3.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* 2 dynamic short red warrior tails fluttering back behind head */}
            <path
              d={`M 48,-66 C 28,-74 12,-76 -6,${(-72 + ribbonWave * 0.6).toFixed(1)} L -2,${(-63 + ribbonWave * 0.6).toFixed(1)} C 14,-66 30,-64 48,-58 Z`}
              fill="#DC2626"
            />
            <path
              d={`M 48,-62 C 30,-64 14,-58 0,${(-52 - ribbonWave * 0.5).toFixed(1)} L 5,${(-43 - ribbonWave * 0.5).toFixed(1)} C 19,-50 34,-54 50,-55 Z`}
              fill="#EF4444"
            />
            {/* Forehead band wrapping cleanly across brow below eyestalk base */}
            <path
              d="M 46,-68 C 58,-72 72,-68 80,-58 L 76,-48 C 68,-57 56,-60 44,-58 Z"
              fill="#EF4444"
            />
            {/* Subtle bright highlight stripe & neat red knot */}
            <path d="M 52,-64 C 62,-66 70,-62 75,-56" fill="none" stroke="#FCA5A5" strokeWidth={2.2} />
            <circle cx={46} cy={-62} r={5.5} fill="#DC2626" />
          </g>
        ) : accessory && accessory !== "none" ? (
          <AnimalAccessory type={accessory} anchorX={54} anchorY={-74} scale={0.78} />
        ) : null}

        {/* Front Primary Raptorial Smasher Punching Club (Boxer Fist!) */}
        <g transform={`translate(${punchDx.toFixed(1)}, ${punchDy.toFixed(1)})`}>
          {/* Saddle spring tension glint when cocked */}
          {isCocked && (
            <g stroke="#FACC15" strokeWidth={3.5} opacity={0.9}>
              <line x1={38} y1={-32} x2={26} y2={-44} />
              <line x1={32} y1={-16} x2={16} y2={-20} />
              <circle cx={48} cy={-24} r={10} fill="#FEF08A" stroke="none" opacity={0.55} />
            </g>
          )}
          {/* Muscular forearm & folded hammer club */}
          <path
            d={
              isPunch
                ? "M 34,-20 L 94,-24 L 116,-34 C 128,-38 130,-16 116,-10 L 88,-6 L 34,-8 Z"
                : "M 42,-16 L 76,2 L 104,-20 C 114,-30 106,-46 90,-42 L 66,-22 Z"
            }
            fill={clubBase}
          />
          {/* Iconic Bulbous Orange-Gold Smasher Hammer Head */}
          <circle cx={isPunch ? 114 : 96} cy={isPunch ? -22 : -28} r={isPunch ? 18 : 16} fill={clubHead} />
          <circle cx={isPunch ? 110 : 92} cy={isPunch ? -27 : -33} r={5} fill="#FFFFFF" opacity={0.65} stroke="none" />

          {/* Explosive Orange-Yellow Speed Burst Lines when pose === "punch" */}
          {isPunch && (
            <g id="mantis-punch-speed-burst" strokeLinecap="round">
              <line x1={62} y1={-44} x2={122} y2={-44} stroke="#FEF08A" strokeWidth={5} />
              <line x1={74} y1={-2} x2={126} y2={-2} stroke="#F97316" strokeWidth={5} />
              <path d="M 134,-44 Q 154,-22 134,0" fill="none" stroke="#FACC15" strokeWidth={6} />
              <path d="M 148,-56 Q 174,-22 148,12" fill="none" stroke="#F97316" strokeWidth={5} />
            </g>
          )}
        </g>

        {/* Subtle Surprised Badge if requested */}
        {!hideEmotionBadge && emotion === "surprised" && (
          <g transform={`translate(94, -104) scale(${dir}, 1)`}>
            <circle cx={0} cy={0} r={14} fill="#EF4444" stroke={INK} strokeWidth={2.8} />
            <text x={0} y={6} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={900} stroke="none">
              !
            </text>
          </g>
        )}
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. CuteReefCrab — Crisp 2D Coral Reef Crab (Prey / Stunned Target)
 *    - Used in Beats 2, 4, 11, 29, 37 — zero blur, bold #1E293B outline!
 * ========================================================================== */

export const CuteReefCrab: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  stunned?: boolean;
}> = ({ x, y, scale = 1, flipX = false, frame, stunned = false }) => {
  const dir = flipX ? -1 : 1;
  const scuttle = stunned ? 0 : Math.sin(frame * 0.22) * 5;
  const starSpin = (frame * 6) % 360;

  return (
    <g
      id="animal-cute-reef-crab"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx={0} cy={8} rx={62} ry={10} fill="#0F172A" opacity={0.14} stroke="none" />
      {/* 6 Side Legs */}
      <g fill="none" stroke="#DC2626" strokeWidth={5}>
        <path d={`M -44,-14 L -68,${(-2 + scuttle).toFixed(1)} M -38,-8 L -64,${(6 - scuttle).toFixed(1)} M -30,-4 L -54,${(10 + scuttle).toFixed(1)}`} />
        <path d={`M 44,-14 L 68,${(-2 - scuttle).toFixed(1)} M 38,-8 L 64,${(6 + scuttle).toFixed(1)} M 30,-4 L 54,${(10 - scuttle).toFixed(1)}`} />
      </g>
      {/* Twin Raised Claws */}
      <path d="M -36,-28 L -58,-52 C -68,-62 -56,-76 -42,-66 L -36,-54 L -28,-66 C -20,-58 -26,-42 -36,-28 Z" fill="#F97316" />
      <path d="M 36,-28 L 58,-52 C 68,-62 56,-76 42,-66 L 36,-54 L 28,-66 C 20,-58 26,-42 36,-28 Z" fill="#F97316" />
      {/* Rounded Hard Red Shell */}
      <ellipse cx={0} cy={-26} rx={48} ry={30} fill="#EF4444" />
      <ellipse cx={-12} cy={-38} rx={16} ry={7} fill="#FCA5A5" opacity={0.5} stroke="none" />
      {/* Stalked Eyes */}
      <line x1={-16} y1={-52} x2={-20} y2={-68} stroke={INK} strokeWidth={4} />
      <line x1={16} y1={-52} x2={20} y2={-68} stroke={INK} strokeWidth={4} />
      <circle cx={-20} cy={-70} r={9} fill="#FFFFFF" />
      <circle cx={20} cy={-70} r={9} fill="#FFFFFF" />
      {stunned ? (
        <g stroke={INK} strokeWidth={2.5}>
          <path d="M -24,-74 L -16,-66 M -16,-74 L -24,-66" />
          <path d="M 16,-74 L 24,-66 M 24,-74 L 16,-66" />
        </g>
      ) : (
        <>
          <circle cx={-20} cy={-70} r={3.8} fill={EYE_DARK} stroke="none" />
          <circle cx={20} cy={-70} r={3.8} fill={EYE_DARK} stroke="none" />
        </>
      )}
      {/* Spinning Dizzy Stars when stunned! */}
      {stunned && (
        <g transform={`translate(0, -96) rotate(${starSpin})`} stroke="none">
          <circle cx={-24} cy={0} r={6} fill="#FACC15" />
          <circle cx={24} cy={0} r={6} fill="#38BDF8" />
          <circle cx={0} cy={-12} r={5} fill="#FEF08A" />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 3. ImmortalJellyfishSilhouetteHero — Neon Cyan-Violet Ep14 Teaser (Sứa bất tử)
 *    - Turritopsis dohrnii luminous translucent silhouette (0-blur concentric halos,
 *      crimson-violet glowing inner core, gracefully swaying bioluminescent tentacles!)
 * ========================================================================== */

export const ImmortalJellyfishSilhouetteHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const floatY = Math.sin(frame * 0.065) * 12;
  const bellPulse = 1 + Math.sin(frame * 0.1) * 0.045;
  const sway = Math.sin(frame * 0.09) * 14;

  return (
    <g
      id="v24-immortal-jellyfish-silhouette-teaser"
      transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${scale.toFixed(3)})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Layered 0-blur bioluminescent cyan-violet aura rings */}
      <circle cx={0} cy={-18} r={176} fill="#818CF8" opacity={0.11} stroke="none" />
      <circle cx={0} cy={-18} r={132} fill="#38BDF8" opacity={0.15} stroke="none" />

      {/* Graceful Flowing Bioluminescent Tentacles (0 blur, crisp neon strokes) */}
      <g fill="none">
        {[-68, -42, -16, 16, 42, 68].map((tx, idx) => {
          const dirSign = idx % 2 === 0 ? 1 : -1;
          const len = 115 + (idx % 3) * 26;
          const c1x = tx + sway * 0.7 * dirSign;
          const c2x = tx - sway * 0.9 * dirSign;
          const strokeCol = idx % 2 === 0 ? "#38BDF8" : "#C084FC";
          return (
            <path
              key={idx}
              d={`M ${tx},24 C ${c1x.toFixed(1)},${(24 + len * 0.36).toFixed(1)} ${c2x.toFixed(1)},${(24 + len * 0.72).toFixed(1)} ${(tx + sway * 0.4 * dirSign).toFixed(1)},${(24 + len).toFixed(1)}`}
              stroke={strokeCol}
              strokeWidth={4.2}
              opacity={0.86}
            />
          );
        })}
      </g>

      {/* Luminous Translucent Bell Dome */}
      <g transform={`scale(${bellPulse.toFixed(4)}, ${(2 - bellPulse).toFixed(4)})`}>
        <path
          d="M -92,24 C -94,-58 -52,-112 0,-112 C 52,-112 94,-58 92,24 C 64,34 32,20 0,30 C -32,20 -64,34 -92,24 Z"
          fill="#1E1B4B"
          fillOpacity={0.86}
          stroke="#38BDF8"
          strokeWidth={6}
        />
        {/* Inner Violet Translucent Dome Rim */}
        <path
          d="M -72,14 C -72,-44 -40,-88 0,-88 C 40,-88 72,-44 72,14"
          fill="none"
          stroke="#C084FC"
          strokeWidth={4}
          opacity={0.75}
        />
        {/* Iconic Glowing Crimson-Magenta Inner Core (Signature Turritopsis dohrnii stomach!) */}
        <ellipse cx={0} cy={-26} rx={26} ry={34} fill="#F43F5E" fillOpacity={0.85} stroke="#FDA4AF" strokeWidth={3.5} />
        <ellipse cx={0} cy={-32} rx={12} ry={16} fill="#FEF08A" opacity={0.75} stroke="none" />
        {/* Crisp Specular Dome Sheen */}
        <path d="M -52,-52 Q -30,-78 -6,-80" fill="none" stroke="#E0F2FE" strokeWidth={5} opacity={0.7} />
      </g>
    </g>
  );
};
