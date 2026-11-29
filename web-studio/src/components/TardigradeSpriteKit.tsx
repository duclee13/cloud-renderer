import React from "react";
import {
  AnimalAccessory,
  computeAnimalBreathScaleY,
  isAnimalBlinking,
  type AnimalSpriteBaseProps,
} from "./AnimalSpriteKit";

const INK = "#1E293B";
const EYE_DARK = "#0F172A";
const CHEEK_PINK = "#FDA4AF";
const STROKE_W = 4;

/* ============================================================================
 * 1. CuteTardigrade — 8-Legged Chubby Cyan Water Bear (Episode 12 V24.0)
 *    - Signature Palette: 4-segment chubby body in bright aqua-cyan (#67E8F9 / #38BDF8),
 *      light belly (#E0F2FE), 8 stubby clawed legs, cute tubular mouth, #1E293B strokeWidth=4
 *    - 3 tunState modes:
 *      * "active": Chubby 8 legs strolling slowly, sparkling eyes, gentle breathing
 *      * "shrinking": Legs retracting inward, tiny blue water droplets escaping outward
 *      * "tun": Compact dry barrel seed (#D97706 / #F59E0B), eyes sealed shut, 0 motion
 *    - Supports accessory (strictly "scarf_yellow" for protagonist, "none" for all others!)
 *    - Strictly 0 blur, 0 body wobble!
 * ========================================================================== */

export type CuteTardigradePose = "walk" | "wave" | "sip";
export type TardigradeTunState = "active" | "shrinking" | "tun";

export interface CuteTardigradeProps extends AnimalSpriteBaseProps {
  pose?: CuteTardigradePose;
  tunState?: TardigradeTunState;
  hideEmotionBadge?: boolean;
}

const TardigradeTunBarrelStatic: React.FC = React.memo(() => (
  <g id="tardigrade-tun-barrel-body" stroke={INK} strokeWidth={STROKE_W} strokeLinecap="round" strokeLinejoin="round">
    {/* Compact dry golden-sand protective barrel ("Tun") */}
    <ellipse cx={0} cy={-36} rx={48} ry={34} fill="#D97706" />
    <ellipse cx={-6} cy={-44} rx={36} ry={22} fill="#F59E0B" stroke="none" opacity={0.85} />
    {/* Subtle dried segmented barrel creases */}
    <path d="M -22,-66 C -16,-44 -16,-24 -22,-8 M 0,-69 C 4,-44 4,-22 0,-4 M 22,-66 C 26,-44 26,-24 22,-8" fill="none" stroke="#92400E" strokeWidth={3.2} />
    {/* Bottom flat shadow shade */}
    <path d="M -42,-20 C -18,-2 18,-2 42,-20 C 18,-10 -18,-10 -42,-20 Z" fill="#0F172A" opacity={0.14} stroke="none" />
    {/* Sealed peaceful closed eyes */}
    <path d="M 16,-42 Q 24,-37 32,-42" fill="none" stroke={INK} strokeWidth={3.2} />
    <ellipse cx={45} cy={-34} rx={5.5} ry={7.5} fill="#92400E" strokeWidth={3} />
  </g>
));
TardigradeTunBarrelStatic.displayName = "TardigradeTunBarrelStatic";

export const CuteTardigrade: React.FC<CuteTardigradeProps> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  pose = "walk",
  tunState = "active",
  emotion = "happy",
  accessory = "none",
  ageVariant = "adult",
  hideEmotionBadge = false,
}) => {
  const isTun = tunState === "tun";
  const isShrinking = tunState === "shrinking";
  const isWaving = pose === "wave" && tunState === "active";
  const isSipping = pose === "sip" && tunState === "active";

  const ageScale = ageVariant === "baby" ? 0.68 : 1;
  const effScale = scale * ageScale;
  const dir = flipX ? -1 : 1;

  // Zero body wobble; dry tun is completely motionless!
  const breathY = isTun ? 1 : computeAnimalBreathScaleY(frame, 29);
  const legStep = isTun ? 0 : Math.sin(frame * 0.16) * (isShrinking ? 2 : 7);
  const waveLift = isWaving ? Math.sin(frame * 0.24) * 16 : 0;
  const blinking = !isTun && isAnimalBlinking(frame, 47);

  const mainFill = isShrinking ? "#7DD3FC" : "#67E8F9";
  const midShade = isShrinking ? "#38BDF8" : "#38BDF8";
  const bellyFill = "#E0F2FE";
  const legRetract = isShrinking ? 0.58 : 1;

  return (
    <g
      id={`animal-cute-tardigrade-${tunState}`}
      data-tun-state={tunState}
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * effScale).toFixed(3)}, ${effScale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={STROKE_W}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Flat Ground Shadow */}
      <ellipse cx={0} cy={4} rx={isTun ? 46 : 74} ry={10} fill="#0F172A" opacity={0.12} stroke="none" />

      {isTun ? (
        <TardigradeTunBarrelStatic />
      ) : (
        <g transform={`scale(1, ${breathY.toFixed(4)})`}>
          {/* Back 4 Stubby Clawed Legs */}
          <g fill={midShade} transform={`scale(1, ${legRetract})`}>
            <g transform={`translate(-54, -22) rotate(${(-legStep).toFixed(1)})`}>
              <path d="M -8,0 C -14,16 -4,26 6,22 C 12,18 12,6 10,0 Z" />
              <path d="M -5,22 L -9,28 M 1,23 L 0,29 M 6,21 L 9,27" strokeWidth={2.6} />
            </g>
            <g transform={`translate(-20, -18) rotate(${legStep.toFixed(1)})`}>
              <path d="M -8,0 C -12,16 -2,26 8,22 C 14,18 12,6 10,0 Z" />
              <path d="M -4,22 L -7,28 M 2,23 L 2,29 M 8,21 L 11,27" strokeWidth={2.6} />
            </g>
            <g transform={`translate(16, -18) rotate(${(-legStep).toFixed(1)})`}>
              <path d="M -8,0 C -10,16 0,26 10,22 C 16,18 14,6 10,0 Z" />
              <path d="M -3,22 L -6,28 M 3,23 L 4,29 M 9,21 L 13,27" strokeWidth={2.6} />
            </g>
            <g transform={`translate(46, -24) rotate(${(isWaving ? -48 + waveLift : legStep).toFixed(1)})`}>
              <path d="M -7,0 C -8,15 2,24 10,20 C 16,16 14,6 10,0 Z" />
              <path d="M -1,20 L -3,26 M 5,21 L 6,27 M 10,19 L 14,24" strokeWidth={2.6} />
            </g>
          </g>

          {/* Plump 4-Segment Rounded Body (#67E8F9 / #38BDF8 + #E0F2FE belly) */}
          <path
            d="M -78,-42 C -80,-66 -58,-80 -36,-76 C -22,-86 2,-88 20,-78 C 38,-86 60,-80 72,-66 C 84,-56 84,-34 74,-22 C 58,-12 36,-12 20,-16 C 0,-10 -24,-10 -40,-16 C -60,-12 -78,-22 -78,-42 Z"
            fill={mainFill}
          />
          {/* Soft Bright Belly */}
          <ellipse cx={-2} cy={-26} rx={54} ry={14} fill={bellyFill} stroke="none" opacity={0.85} />
          {/* Cel-Shading Bottom Edge */}
          <path
            d="M -68,-22 C -32,-8 28,-8 66,-22 C 32,-12 -32,-12 -68,-22 Z"
            fill="#0F172A"
            opacity={0.11}
            stroke="none"
          />
          {/* Soft Segment Creases + Cute Glossy Highlights */}
          <path
            d="M -36,-70 C -30,-52 -30,-32 -36,-20 M 4,-74 C 10,-54 10,-32 4,-18 M 40,-70 C 44,-52 44,-34 40,-20"
            fill="none"
            stroke="#0284C7"
            strokeWidth={3}
            opacity={0.55}
          />
          <ellipse cx={-16} cy={-66} rx={16} ry={6} fill="#FFFFFF" opacity={0.55} stroke="none" />
          <ellipse cx={24} cy={-66} rx={14} ry={5.5} fill="#FFFFFF" opacity={0.55} stroke="none" />

          {/* Front 4 Stubby Clawed Legs */}
          <g fill={mainFill} transform={`scale(1, ${legRetract})`}>
            <g transform={`translate(-62, -26) rotate(${legStep.toFixed(1)})`}>
              <path d="M -8,0 C -14,18 -4,28 6,24 C 12,20 12,8 10,0 Z" />
              <path d="M -5,24 L -9,30 M 1,25 L 0,31 M 6,23 L 9,29" strokeWidth={2.6} />
            </g>
            <g transform={`translate(-28, -20) rotate(${(-legStep).toFixed(1)})`}>
              <path d="M -8,0 C -12,18 -2,28 8,24 C 14,20 12,8 10,0 Z" />
              <path d="M -4,24 L -7,30 M 2,25 L 2,31 M 8,23 L 11,29" strokeWidth={2.6} />
            </g>
            <g transform={`translate(8, -20) rotate(${legStep.toFixed(1)})`}>
              <path d="M -8,0 C -10,18 0,28 10,24 C 16,20 14,8 10,0 Z" />
              <path d="M -3,24 L -6,30 M 3,25 L 4,31 M 9,23 L 13,29" strokeWidth={2.6} />
            </g>
            <g transform={`translate(42, -26) rotate(${(isWaving ? -56 - waveLift : -legStep).toFixed(1)})`}>
              <path d="M -7,0 C -8,18 2,28 10,24 C 16,20 14,8 10,0 Z" />
              <path d="M -1,24 L -3,30 M 5,25 L 6,31 M 10,23 L 14,28" strokeWidth={2.6} />
            </g>
          </g>

          {/* Exclusive Vertical Neck Scarf hugging first neck segment right behind head (strictly "scarf_yellow" for protagonist!) */}
          {accessory === "scarf_yellow" ? (
            (() => {
              const tailWave = Math.sin(frame * 0.14) * 3.5;
              return (
                <g
                  id="animal-accessory-scarf_yellow"
                  stroke={INK}
                  strokeWidth={3.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Two soft trailing yellow scarf tails fluttering back toward dorsal spine */}
                  <path
                    d={`M 30,-62 C 12,-66 -2,-60 -16,${(-52 + tailWave).toFixed(1)} L -11,${(-41 + tailWave).toFixed(1)} C 4,-49 16,-52 32,-50 Z`}
                    fill="#EAB308"
                  />
                  <path
                    d={`M 32,-68 C 12,-78 -6,-76 -22,${(-68 - tailWave * 0.7).toFixed(1)} L -16,${(-57 - tailWave * 0.7).toFixed(1)} C 0,-64 14,-64 33,-57 Z`}
                    fill="#FACC15"
                  />
                  {/* Vertical cozy wrapped scarf collar hugging the first neck crease (x ≈ 28..45, cleanly behind face!) */}
                  <path
                    d="M 28,-73 C 36,-76 44,-72 45,-66 C 50,-49 49,-29 43,-16 C 40,-11 32,-11 26,-15 C 32,-29 33,-51 28,-73 Z"
                    fill="#FACC15"
                  />
                  {/* Soft warm knit stripe ridges across vertical scarf */}
                  <path
                    d="M 32,-58 L 45,-56 M 33,-43 L 47,-41 M 31,-28 L 44,-26"
                    fill="none"
                    stroke="#FEF08A"
                    strokeWidth={2.6}
                  />
                  {/* Little neat knot fold at upper back of neck */}
                  <ellipse cx={33} cy={-62} rx={7} ry={6} fill="#FDE047" />
                </g>
              );
            })()
          ) : accessory && accessory !== "none" ? (
            <AnimalAccessory type={accessory} anchorX={38} anchorY={-38} scale={0.84} />
          ) : null}

          {/* Cute Round Tubular Snout (extends slightly when pose="sip") */}
          <g transform={`translate(${isSipping ? 86 : 79}, -44)`}>
            <ellipse cx={0} cy={0} rx={isSipping ? 13 : 10} ry={13} fill="#38BDF8" />
            <ellipse cx={2} cy={0} rx={5.5} ry={7.5} fill="#0369A1" strokeWidth={2.5} />
          </g>

          {/* Friendly Sparkling Face (Right-facing side-3/4 view) */}
          <g id="tardigrade-face">
            {/* Rosy cheek */}
            <ellipse cx={58} cy={-38} rx={7.5} ry={4.5} fill={CHEEK_PINK} opacity={0.55} stroke="none" />
            {/* Sparkling eyes (or happy/surprised/curious variants) */}
            {blinking ? (
              <>
                <path d="M 46,-54 Q 52,-50 58,-54" fill="none" stroke={INK} strokeWidth={3.2} />
                <path d="M 63,-53 Q 68,-49 73,-53" fill="none" stroke={INK} strokeWidth={3.2} />
              </>
            ) : emotion === "proud" ? (
              <>
                <path d="M 46,-53 Q 52,-60 58,-53" fill="none" stroke={INK} strokeWidth={3.4} />
                <path d="M 63,-52 Q 68,-59 73,-52" fill="none" stroke={INK} strokeWidth={3.4} />
              </>
            ) : (
              <>
                <circle cx={52} cy={-54} r={emotion === "surprised" ? 7.2 : 6.2} fill={EYE_DARK} stroke="none" />
                <circle cx={50} cy={-56} r={2.3} fill="#FFFFFF" stroke="none" />
                <circle cx={68} cy={-53} r={emotion === "surprised" ? 6.6 : 5.6} fill={EYE_DARK} stroke="none" />
                <circle cx={66} cy={-55} r={2.1} fill="#FFFFFF" stroke="none" />
              </>
            )}
            {/* Subtle emotion badge when appropriate */}
            {!hideEmotionBadge && emotion === "surprised" && (
              <g transform={`translate(76, -86) scale(${dir}, 1)`}>
                <circle cx={0} cy={0} r={14} fill="#EF4444" stroke={INK} strokeWidth={2.8} />
                <text x={0} y={6} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={900} stroke="none">
                  !
                </text>
              </g>
            )}
          </g>

          {/* Water droplets escaping when tunState === "shrinking" */}
          {isShrinking && (
            <g fill="#38BDF8" stroke="#0284C7" strokeWidth={2.2}>
              {[-48, -8, 32].map((dx, i) => {
                const dy = -86 - ((frame * 2.4 + i * 18) % 44);
                return (
                  <path
                    key={i}
                    d="M 0,-10 C 6,-2 7,6 0,10 C -7,6 -6,-2 0,-10 Z"
                    transform={`translate(${dx}, ${dy.toFixed(1)})`}
                  />
                );
              })}
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 2. CuteGardenSnail — Unmistakable Crisp 2D Snail (Spiral Shell + Tall Antennae)
 *    - Used in Beat 34 (MOSS_WET predator approach) & Beat 35/36 (predator comparison)
 *    - 100% opaque crisp 2D vector (zero blurry shapes!)
 * ========================================================================== */

export const CuteGardenSnail: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
}> = ({ x, y, scale = 1, flipX = false, frame }) => {
  const dir = flipX ? -1 : 1;
  const feelerSway = Math.sin(frame * 0.1) * 4;

  return (
    <g
      id="animal-cute-garden-snail"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx={0} cy={6} rx={118} ry={14} fill="#0F172A" opacity={0.14} stroke="none" />
      {/* Soft tan-cream muscular snail foot + raised neck */}
      <path
        d="M -112,4 C -106,-16 -68,-26 -14,-26 L 56,-26 C 72,-42 84,-56 96,-54 C 110,-52 114,-34 108,-16 C 102,0 82,6 54,6 L -96,6 C -108,6 -114,5 -112,4 Z"
        fill="#FDE68A"
      />
      {/* Crisp Pair of Tall Eyed Snail Antennae */}
      <path d={`M 92,-48 Q ${(102 + feelerSway).toFixed(1)},-76 ${(114 + feelerSway).toFixed(1)},-84`} fill="none" stroke="#D97706" strokeWidth={5} />
      <circle cx={114 + feelerSway} cy={-84} r={7.5} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <circle cx={116 + feelerSway} cy={-84} r={3.2} fill={EYE_DARK} stroke="none" />

      <path d={`M 80,-46 Q ${(84 - feelerSway * 0.6).toFixed(1)},-74 ${(94 - feelerSway * 0.6).toFixed(1)},-84`} fill="none" stroke="#D97706" strokeWidth={5} />
      <circle cx={94 - feelerSway * 0.6} cy={-84} r={7.5} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <circle cx={96 - feelerSway * 0.6} cy={-84} r={3.2} fill={EYE_DARK} stroke="none" />

      {/* Lower tiny sensory tentacles + gentle smile */}
      <path d="M 106,-22 L 118,-18 M 102,-14 Q 94,-8 86,-12" fill="none" stroke={INK} strokeWidth={3} />

      {/* Iconic Rounded Spiral Chestnut Shell */}
      <g transform="translate(-14, -56)">
        <circle cx={0} cy={0} r={58} fill="#B45309" />
        <circle cx={-4} cy={-4} r={44} fill="#D97706" stroke="#78350F" strokeWidth={3.5} />
        {/* Crisp multi-turn spiral line */}
        <path
          d="M 38,8 C 36,34 8,46 -18,38 C -42,30 -50,2 -40,-20 C -30,-40 -4,-44 14,-34 C 28,-24 28,-4 16,6 C 6,14 -8,12 -12,2 C -16,-6 -8,-14 0,-10"
          fill="none"
          stroke="#78350F"
          strokeWidth={5.5}
        />
        <ellipse cx={-22} cy={-28} rx={14} ry={7} fill="#FDE68A" opacity={0.42} stroke="none" transform="rotate(-25, -22, -28)" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 3. MantisShrimpSilhouetteHero — Neon-Rainbow Glowing Ep13 Teaser (Tôm tích)
 *    - Crisp layered 0-blur neon rainbow contours (cyan, magenta, gold, lime)
 *    - Armored segmented tail, alien stalked eyes, raised club punching claws!
 * ========================================================================== */

export const MantisShrimpSilhouetteHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  punchExtend?: number; // 0..1 forward snap of raptorial clubs
}> = ({ x, y, scale = 1, frame, punchExtend = 0 }) => {
  const floatY = Math.sin(frame * 0.08) * 9;
  const punchDx = punchExtend * 42;

  return (
    <g
      id="v24-mantis-shrimp-silhouette-teaser"
      transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${scale.toFixed(3)})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Layered 0-blur rainbow neon aura rings */}
      <ellipse cx={0} cy={0} rx={210} ry={118} fill="#EC4899" opacity={0.1} stroke="none" />
      <ellipse cx={12} cy={0} rx={165} ry={90} fill="#38BDF8" opacity={0.14} stroke="none" />

      {/* Fan Tail (Telson) with Neon Lime & Cyan Rim */}
      <path
        d="M -155,14 L -208,-16 L -196,14 L -214,42 L -158,34 Z"
        fill="#0F172A"
        stroke="#4ADE80"
        strokeWidth={5}
      />

      {/* Segmented Armored Mantis Shrimp Body */}
      <path
        d="M -160,16 C -132,-26 -88,-52 -32,-54 C 24,-56 76,-42 114,-18 C 122,-4 114,22 92,32 C 42,46 -18,44 -76,38 C -114,34 -144,32 -160,16 Z"
        fill="#0F172A"
        stroke="#38BDF8"
        strokeWidth={6}
      />
      {/* Rainbow Neon Armor Segment Stripes (Cyan -> Magenta -> Gold -> Lime) */}
      <path d="M -112,-14 C -106,8 -108,24 -116,34" fill="none" stroke="#4ADE80" strokeWidth={5.5} />
      <path d="M -68,-38 C -60,-10 -62,18 -70,36" fill="none" stroke="#38BDF8" strokeWidth={5.5} />
      <path d="M -20,-48 C -12,-14 -14,16 -22,38" fill="none" stroke="#EC4899" strokeWidth={5.5} />
      <path d="M 30,-44 C 38,-14 36,14 26,34" fill="none" stroke="#FACC15" strokeWidth={5.5} />

      {/* Iconic Alien Stalked Compound Eyes Glowing Cyan-Magenta */}
      <line x1={88} y1={-32} x2={106} y2={-62} stroke="#F472B6" strokeWidth={6} />
      <circle cx={108} cy={-66} r={14} fill="#0F172A" stroke="#38BDF8" strokeWidth={4.5} />
      <circle cx={112} cy={-66} r={5} fill="#FACC15" stroke="none" />

      <line x1={104} y1={-24} x2={128} y2={-50} stroke="#F472B6" strokeWidth={6} />
      <circle cx={132} cy={-54} r={13} fill="#0F172A" stroke="#EC4899" strokeWidth={4.5} />
      <circle cx={136} cy={-54} r={4.5} fill="#38BDF8" stroke="none" />

      {/* Sweeping Long Neon Antennae */}
      <path d="M 112,-16 C 155,-44 195,-58 232,-50" fill="none" stroke="#38BDF8" strokeWidth={3.5} />
      <path d="M 114,-8 C 158,-22 198,-26 226,-14" fill="none" stroke="#F472B6" strokeWidth={3} />

      {/* Legendary Raptorial Smasher Punching Claws (spring-loaded!) */}
      <g transform={`translate(${punchDx.toFixed(1)}, 0)`}>
        <path
          d="M 74,20 L 122,48 L 154,14 C 166,4 160,-14 142,-12 L 106,12 Z"
          fill="#1E293B"
          stroke="#FACC15"
          strokeWidth={5.5}
        />
        <circle cx={150} cy={4} r={17} fill="#F97316" stroke="#FEF08A" strokeWidth={4.5} />
      </g>
    </g>
  );
};
