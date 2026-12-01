import React from "react";
import {
  computeAnimalBreathScaleY,
  isAnimalBlinking,
  type CreatureEmotion,
} from "./AnimalSpriteKit";

const INK = "#1E293B";
const EYE_DARK = "#0F172A";
const CHEEK_PINK = "#FDA4AF";
const STROKE_W = 3.5;

/* ============================================================================
 * 1. CuteImmortalJelly — Turritopsis dohrnii (Episode 14 V24.0)
 *    - Signature Palette: Translucent sky-cyan luminous bell (#38BDF8 / #A5F3FC),
 *      vivid coral-red cross-shaped inner stomach core (#FB7185 / #E11D48),
 *      slender swaying blue-violet tentacles (#818CF8 / #A78BFA / #60A5FA),
 *      sparkling expressive round eyes, bold outline stroke="#1E293B" strokeWidth=3.5
 *    - Exclusive Micro-Prop: accessory = "star_halo" | "none"
 *      (3 tiny glowing golden star-dots hovering above bell crown — STRICTLY ONLY
 *       on protagonist; ALL clones / swarm jellyfish MUST pass accessory="none"!)
 *    - 7 Truly Distinct Poses / Angles (ANTI-MONOTONY):
 *      1. "front_float":   Classic front-facing gentle float, swaying tentacles
 *      2. "closeup_bell":  High-detail macro close-up (bell dome, radial canals,
 *                          expressive eyes, pulsing crimson stomach, optional nerve net / wink)
 *      3. "top_down":      Overhead aerial view looking down at circular bell disk
 *                          spreading tentacles 360 deg like a luminous neon flower
 *      4. "panic_shrink":  Startled compressed bell, tentacles yanked up into coils,
 *                          wide shocked eyes & comic sweat drop
 *      5. "cyst_glow":     Curled completely into a glowing violet-cyan cell cyst
 *      6. "polyp_sprout":  Anchored seabed colonial polyp cluster sprouting tiny medusa buds
 *      7. "baby_medusa":   Tiny newborn 1 mm baby jellyfish with exactly 8 slender tentacles
 *    - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, 0 whole-body wobble!
 * ========================================================================== */

export type CuteJellyPose =
  | "front_float"
  | "closeup_bell"
  | "top_down"
  | "panic_shrink"
  | "cyst_glow"
  | "polyp_sprout"
  | "baby_medusa";

export type JellyAccessoryType = "star_halo" | "none";

export interface CuteImmortalJellyProps {
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  pose?: CuteJellyPose;
  emotion?: CreatureEmotion;
  /** Exclusive protagonist halo (3 tiny golden stars above bell crown); clones MUST use "none" */
  accessory?: JellyAccessoryType;
  hideEmotionBadge?: boolean;
  /** Beat 26: show delicate glowing cyan nerve-net filaments across bell */
  showNerveNet?: boolean;
  /** Beat 18: playful knowing wink on closeup_bell */
  wink?: boolean;
  /** Optional warm crimson-amber glow on stomach (Beat 45 lantern silence) */
  warmLanternCore?: boolean;
}

/** 3 tiny crisp golden 4-point star-dots floating above bell crown (0 blur) */
const StarHaloOverlay: React.FC<{
  cx?: number;
  cy?: number;
  scale?: number;
  frame: number;
}> = ({ cx = 0, cy = -114, scale = 1, frame }) => {
  const pulse = 1 + Math.sin(frame * 0.12) * 0.08;
  const starPath = "M 0,-10 L 2.8,-2.8 L 10,0 L 2.8,2.8 L 0,10 L -2.8,2.8 L -10,0 L -2.8,-2.8 Z";
  return (
    <g
      id="animal-accessory-star_halo"
      transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={2.4}
      strokeLinejoin="round"
    >
      {/* Left small golden star */}
      <g transform={`translate(-30, 8) scale(${(0.76 * pulse).toFixed(3)})`}>
        <circle cx={0} cy={0} r={12} fill="#FEF08A" opacity={0.28} stroke="none" />
        <path d={starPath} fill="#FACC15" />
      </g>
      {/* Center primary golden star */}
      <g transform={`translate(0, -6) scale(${(1.02 * pulse).toFixed(3)})`}>
        <circle cx={0} cy={0} r={14} fill="#FEF08A" opacity={0.34} stroke="none" />
        <path d={starPath} fill="#FDE047" />
        <circle cx={0} cy={0} r={2.4} fill="#FFFFFF" stroke="none" />
      </g>
      {/* Right small golden star */}
      <g transform={`translate(30, 8) scale(${(0.76 * pulse).toFixed(3)})`}>
        <circle cx={0} cy={0} r={12} fill="#FEF08A" opacity={0.28} stroke="none" />
        <path d={starPath} fill="#FACC15" />
      </g>
    </g>
  );
};

/** Crisp sparkling round eyes + rosy cheeks + expressive mouth for CuteImmortalJelly */
const JellyFace: React.FC<{
  eyeSpread: number;
  eyeY: number;
  eyeR: number;
  mouthY: number;
  emotion: CreatureEmotion;
  frame: number;
  wink?: boolean;
  shocked?: boolean;
  asleep?: boolean;
  hideBadge?: boolean;
}> = ({
  eyeSpread,
  eyeY,
  eyeR,
  mouthY,
  emotion,
  frame,
  wink = false,
  shocked = false,
  asleep = false,
  hideBadge = false,
}) => {
  const blinking = !shocked && !asleep && isAnimalBlinking(frame, 31);
  const sweatSlide = (frame * 0.32) % 10;

  return (
    <g id="jelly-face-expression">
      {/* Rosy pastel cheeks */}
      <ellipse cx={-eyeSpread - eyeR * 1.05} cy={eyeY + eyeR * 1.15} rx={eyeR * 1.05} ry={eyeR * 0.62} fill={CHEEK_PINK} opacity={0.55} stroke="none" />
      <ellipse cx={eyeSpread + eyeR * 1.05} cy={eyeY + eyeR * 1.15} rx={eyeR * 1.05} ry={eyeR * 0.62} fill={CHEEK_PINK} opacity={0.55} stroke="none" />

      {/* Eyes */}
      {asleep || blinking || emotion === "sleepy" ? (
        <g fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round">
          <path d={`M ${-eyeSpread - eyeR},${eyeY} Q ${-eyeSpread},${eyeY + eyeR * 0.72} ${-eyeSpread + eyeR},${eyeY}`} />
          <path d={`M ${eyeSpread - eyeR},${eyeY} Q ${eyeSpread},${eyeY + eyeR * 0.72} ${eyeSpread + eyeR},${eyeY}`} />
        </g>
      ) : shocked ? (
        <g>
          {/* Wide comic shocked sclera + tiny pupils */}
          <circle cx={-eyeSpread} cy={eyeY} r={eyeR * 1.38} fill="#FFFFFF" stroke={INK} strokeWidth={3.2} />
          <circle cx={eyeSpread} cy={eyeY} r={eyeR * 1.38} fill="#FFFFFF" stroke={INK} strokeWidth={3.2} />
          <circle cx={-eyeSpread} cy={eyeY} r={eyeR * 0.44} fill={EYE_DARK} stroke="none" />
          <circle cx={eyeSpread} cy={eyeY} r={eyeR * 0.44} fill={EYE_DARK} stroke="none" />
          <circle cx={-eyeSpread - 2} cy={eyeY - 2} r={1.8} fill="#FFFFFF" stroke="none" />
          <circle cx={eyeSpread - 2} cy={eyeY - 2} r={1.8} fill="#FFFFFF" stroke="none" />
        </g>
      ) : (
        <g>
          {/* Left eye */}
          <circle cx={-eyeSpread} cy={eyeY} r={eyeR} fill={EYE_DARK} stroke="none" />
          <circle cx={-eyeSpread - eyeR * 0.28} cy={eyeY - eyeR * 0.3} r={Math.max(1.8, eyeR * 0.35)} fill="#FFFFFF" stroke="none" />
          <circle cx={-eyeSpread + eyeR * 0.28} cy={eyeY + eyeR * 0.26} r={Math.max(1.1, eyeR * 0.18)} fill="#FFFFFF" stroke="none" />
          {/* Right eye (or playful wink!) */}
          {wink ? (
            <path
              d={`M ${eyeSpread - eyeR},${eyeY + 1} Q ${eyeSpread},${eyeY - eyeR * 0.95} ${eyeSpread + eyeR},${eyeY + 1}`}
              fill="none"
              stroke={INK}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          ) : (
            <>
              <circle cx={eyeSpread} cy={eyeY} r={eyeR} fill={EYE_DARK} stroke="none" />
              <circle cx={eyeSpread - eyeR * 0.28} cy={eyeY - eyeR * 0.3} r={Math.max(1.8, eyeR * 0.35)} fill="#FFFFFF" stroke="none" />
              <circle cx={eyeSpread + eyeR * 0.28} cy={eyeY + eyeR * 0.26} r={Math.max(1.1, eyeR * 0.18)} fill="#FFFFFF" stroke="none" />
            </>
          )}
        </g>
      )}

      {/* Expressive Mouth */}
      {shocked || emotion === "scared" ? (
        <path
          d={`M -9,${mouthY + 2} Q -4.5,${mouthY - 3} 0,${mouthY + 2} Q 4.5,${mouthY - 3} 9,${mouthY + 2}`}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          strokeLinecap="round"
        />
      ) : emotion === "surprised" ? (
        <circle cx={0} cy={mouthY + 1} r={4.5} fill="#E11D48" stroke={INK} strokeWidth={2.6} />
      ) : asleep || emotion === "sleepy" ? (
        <path d={`M -5,${mouthY} Q 0,${mouthY + 3.5} 5,${mouthY}`} fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      ) : (
        <path
          d={`M -9,${mouthY - 1} Q 0,${mouthY + 7.5} 9,${mouthY - 1}`}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}

      {/* Comic Blue Sweat Drop when shocked/scared */}
      {!hideBadge && (shocked || emotion === "scared") && (
        <g transform={`translate(${(eyeSpread + eyeR * 2.5).toFixed(1)}, ${(eyeY - 16 + sweatSlide).toFixed(1)})`}>
          <path
            d="M 0,-11 C 6,-3 8,3 8,7 A 8,8 0 1,1 -8,7 C -8,3 -6,-3 0,-11 Z"
            fill="#38BDF8"
            stroke={INK}
            strokeWidth={2.6}
          />
          <circle cx={-2.5} cy={5} r={2} fill="#E0F2FE" stroke="none" />
        </g>
      )}
    </g>
  );
};

export const CuteImmortalJelly: React.FC<CuteImmortalJellyProps> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  pose = "front_float",
  emotion = "happy",
  accessory = "none",
  hideEmotionBadge = false,
  showNerveNet = false,
  wink = false,
  warmLanternCore = false,
}) => {
  const dir = flipX ? -1 : 1;
  const floatY =
    pose === "polyp_sprout" || pose === "top_down"
      ? 0
      : pose === "cyst_glow"
      ? Math.sin(frame * 0.08) * 5
      : Math.sin(frame * 0.075) * 8;
  const bellScaleX =
    pose === "front_float" || pose === "closeup_bell" || pose === "baby_medusa"
      ? 1 + Math.sin(frame * 0.1) * 0.032
      : 1;
  const bellScaleY =
    pose === "front_float" || pose === "closeup_bell" || pose === "baby_medusa"
      ? computeAnimalBreathScaleY(frame, 19)
      : 1;
  const sway = Math.sin(frame * 0.095) * 11;
  const corePulse = 1 + Math.sin(frame * 0.14) * 0.06;

  /* ==========================================================================
   * POSE 3: TOP_DOWN — Overhead Aerial Disk spreading tentacles 360° like neon flower
   * ======================================================================== */
  if (pose === "top_down") {
    const spinDeg = Math.sin(frame * 0.03) * 10;
    const tentacleAngles = Array.from({ length: 16 }, (_, idx) => idx * 22.5);
    return (
      <g
        id="animal-cute-immortal-jelly-top_down"
        data-pose="top_down"
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 0-blur concentric cyan-violet bioluminescent aura */}
        <circle cx={0} cy={0} r={116} fill="#38BDF8" opacity={0.12} stroke="none" />
        <circle cx={0} cy={0} r={90} fill="#A5F3FC" opacity={0.16} stroke="none" />

        <g transform={`rotate(${spinDeg.toFixed(2)})`}>
          {/* 16 Radial Bioluminescent Tentacles Fanning Out 360° */}
          <g fill="none">
            {tentacleAngles.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const len = idx % 2 === 0 ? 114 : 96;
              const wave = Math.sin(frame * 0.11 + idx * 0.9) * 10;
              const perpX = -Math.sin(rad);
              const perpY = Math.cos(rad);
              const sx = Math.cos(rad) * 60;
              const sy = Math.sin(rad) * 60;
              const mx = Math.cos(rad) * (60 + (len - 60) * 0.55) + perpX * wave;
              const my = Math.sin(rad) * (60 + (len - 60) * 0.55) + perpY * wave;
              const ex = Math.cos(rad) * len - perpX * wave * 0.6;
              const ey = Math.sin(rad) * len - perpY * wave * 0.6;
              return (
                <path
                  key={idx}
                  d={`M ${sx.toFixed(1)},${sy.toFixed(1)} Q ${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
                  stroke={idx % 2 === 0 ? "#818CF8" : "#38BDF8"}
                  strokeWidth={3.6}
                />
              );
            })}
          </g>

          {/* Circular Translucent Bell Umbrella Rim */}
          <circle cx={0} cy={0} r={66} fill="#E0F2FE" fillOpacity={0.82} stroke={INK} strokeWidth={STROKE_W} />
          <circle cx={0} cy={0} r={59} fill="none" stroke="#38BDF8" strokeWidth={5} opacity={0.85} />
          <circle cx={0} cy={0} r={46} fill="#BAE6FD" fillOpacity={0.45} stroke="#A5F3FC" strokeWidth={2.5} />

          {/* 4 Delicate Radial Canals forming Cross Anatomy */}
          <g stroke="#38BDF8" strokeWidth={3} opacity={0.65}>
            <line x1={-56} y1={0} x2={56} y2={0} />
            <line x1={0} y1={-56} x2={0} y2={56} />
          </g>

          {/* Iconic Coral-Red Cross-Shaped Stomach Core at Exact Center */}
          <g transform={`scale(${corePulse.toFixed(3)})`}>
            <circle cx={0} cy={0} r={24} fill="#FB7185" fillOpacity={0.32} stroke="none" />
            <path
              d="M -6,-20 C -6,-24 6,-24 6,-20 L 7,-7 L 20,-6 C 24,-6 24,6 20,6 L 7,7 L 6,20 C 6,24 -6,24 -6,20 L -7,7 L -20,6 C -24,6 -24,-6 -20,-6 L -7,-7 Z"
              fill="#E11D48"
              stroke={INK}
              strokeWidth={2.8}
            />
            <circle cx={0} cy={0} r={7.5} fill="#FB7185" stroke="none" />
            <circle cx={-2.5} cy={-2.5} r={3} fill="#FEF08A" stroke="none" />
          </g>

          {/* Subtle Top-View Sparkling Eyes along lower-front rim */}
          <circle cx={-18} cy={31} r={5.4} fill={EYE_DARK} stroke="none" />
          <circle cx={-19.5} cy={29.2} r={2} fill="#FFFFFF" stroke="none" />
          <circle cx={18} cy={31} r={5.4} fill={EYE_DARK} stroke="none" />
          <circle cx={16.5} cy={29.2} r={2} fill="#FFFFFF" stroke="none" />
        </g>

        {/* Exclusive Protagonist Star Halo perched neatly above upper crown rim */}
        {accessory === "star_halo" && <StarHaloOverlay cx={0} cy={-78} scale={0.92} frame={frame} />}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 5: CYST_GLOW — Compact Glowing Violet-Cyan Cell Cyst Sinking to Seabed
   * ======================================================================== */
  if (pose === "cyst_glow") {
    const cystPulse = 1 + Math.sin(frame * 0.13) * 0.045;
    return (
      <g
        id="animal-cute-immortal-jelly-cyst_glow"
        data-pose="cyst_glow"
        transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Layered 0-blur luminous violet-cyan aura */}
        <circle cx={0} cy={0} r={82} fill="#818CF8" opacity={0.15} stroke="none" />
        <circle cx={0} cy={0} r={60} fill="#38BDF8" opacity={0.22} stroke="none" />

        <g transform={`scale(${cystPulse.toFixed(4)})`}>
          {/* Outer Translucent Violet-Cyan Cyst Shell */}
          <circle cx={0} cy={0} r={44} fill="#818CF8" fillOpacity={0.86} stroke={INK} strokeWidth={STROKE_W} />
          <circle cx={0} cy={0} r={37} fill="#A5F3FC" fillOpacity={0.55} stroke="#38BDF8" strokeWidth={3.5} />
          {/* Reprogramming Cellular Speckle Dots inside Cyst */}
          <g fill="#E0F2FE" stroke="none" opacity={0.85}>
            <circle cx={-18} cy={-16} r={5.5} />
            <circle cx={18} cy={-14} r={4.5} />
            <circle cx={-20} cy={14} r={4} />
            <circle cx={20} cy={16} r={5} />
            <circle cx={0} cy={-24} r={4} />
          </g>
          {/* Dormant Glowing Coral-Red Inner Core */}
          <circle cx={0} cy={-2} r={17} fill="#FB7185" stroke="#E11D48" strokeWidth={2.8} />
          <circle cx={-4} cy={-6} r={5.5} fill="#FEF08A" opacity={0.8} stroke="none" />
          {/* Peaceful Dormant Sleeping Arc Eyes */}
          <g fill="none" stroke={INK} strokeWidth={3}>
            <path d="M -16,4 Q -11,9 -6,4" />
            <path d="M 6,4 Q 11,9 16,4" />
            <path d="M -4,15 Q 0,18 4,15" />
          </g>
        </g>

        {accessory === "star_halo" && <StarHaloOverlay cx={0} cy={-62} scale={0.82} frame={frame} />}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 6: POLYP_SPROUT — Colonial Seabed Polyp Stalks Sprouting Medusa Buds
   * ======================================================================== */
  if (pose === "polyp_sprout") {
    const branchSway = Math.sin(frame * 0.07) * 5;
    return (
      <g
        id="animal-cute-immortal-jelly-polyp_sprout"
        data-pose="polyp_sprout"
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 0-blur soft cyan seabed glow behind colony */}
        <ellipse cx={0} cy={-54} rx={92} ry={66} fill="#38BDF8" opacity={0.14} stroke="none" />

        {/* Anchored Holdfast Root Foot clinging solidly to seabed rock (y=0) */}
        <path
          d="M -56,2 C -46,-16 -22,-18 0,-18 C 22,-18 46,-16 56,2 C 34,8 -34,8 -56,2 Z"
          fill="#818CF8"
        />

        {/* Left Branching Polyp Stem + Crown Tentacles */}
        <path
          d={`M -16,-14 C -36,-38 -52,-56 ${(-58 + branchSway * 0.8).toFixed(1)},-84`}
          fill="none"
          stroke={INK}
          strokeWidth={14}
        />
        <path
          d={`M -16,-14 C -36,-38 -52,-56 ${(-58 + branchSway * 0.8).toFixed(1)},-84`}
          fill="none"
          stroke="#A5F3FC"
          strokeWidth={7.5}
        />
        {/* Left Tiny Medusa Bud */}
        <g transform={`translate(${(-58 + branchSway * 0.8).toFixed(1)}, -88)`}>
          <circle cx={0} cy={0} r={19} fill="#E0F2FE" stroke="#38BDF8" strokeWidth={3.5} />
          <circle cx={0} cy={0} r={19} fill="none" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-2} r={7.5} fill="#FB7185" stroke="none" />
          <path d="M -14,-14 L -24,-28 M 0,-18 L 0,-32 M 14,-14 L 24,-26" stroke="#818CF8" strokeWidth={3} />
        </g>

        {/* Right Branching Polyp Stem + Budding Medusa */}
        <path
          d={`M 16,-14 C 36,-36 52,-54 ${(56 + branchSway * 0.9).toFixed(1)},-80`}
          fill="none"
          stroke={INK}
          strokeWidth={14}
        />
        <path
          d={`M 16,-14 C 36,-36 52,-54 ${(56 + branchSway * 0.9).toFixed(1)},-80`}
          fill="none"
          stroke="#A5F3FC"
          strokeWidth={7.5}
        />
        <g transform={`translate(${(56 + branchSway * 0.9).toFixed(1)}, -84)`}>
          <circle cx={0} cy={0} r={18} fill="#E0F2FE" stroke="#38BDF8" strokeWidth={3.5} />
          <circle cx={0} cy={0} r={18} fill="none" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-2} r={7} fill="#FB7185" stroke="none" />
          <path d="M -12,-14 L -22,-26 M 0,-17 L 0,-30 M 12,-14 L 22,-26" stroke="#818CF8" strokeWidth={3} />
        </g>

        {/* Center Main Polyp Stalk with Cute Smiling Bud Face */}
        <path
          d={`M 0,-14 C ${(branchSway * 0.4).toFixed(1)},-48 ${(branchSway * 0.6).toFixed(1)},-76 ${(branchSway * 0.8).toFixed(1)},-106`}
          fill="none"
          stroke={INK}
          strokeWidth={17}
        />
        <path
          d={`M 0,-14 C ${(branchSway * 0.4).toFixed(1)},-48 ${(branchSway * 0.6).toFixed(1)},-76 ${(branchSway * 0.8).toFixed(1)},-106`}
          fill="none"
          stroke="#67E8F9"
          strokeWidth={10}
        />
        <g transform={`translate(${(branchSway * 0.8).toFixed(1)}, -114)`}>
          <circle cx={0} cy={0} r={28} fill="#E0F2FE" stroke={INK} strokeWidth={STROKE_W} />
          <circle cx={0} cy={0} r={22} fill="none" stroke="#38BDF8" strokeWidth={3.5} />
          <circle cx={0} cy={-8} r={9} fill="#FB7185" stroke="#E11D48" strokeWidth={2} />
          {/* Tiny joyful eyes on main polyp bud */}
          <circle cx={-9} cy={4} r={3.6} fill={EYE_DARK} stroke="none" />
          <circle cx={-10} cy={2.8} r={1.3} fill="#FFFFFF" stroke="none" />
          <circle cx={9} cy={4} r={3.6} fill={EYE_DARK} stroke="none" />
          <circle cx={8} cy={2.8} r={1.3} fill="#FFFFFF" stroke="none" />
          <path d="M -5,12 Q 0,16 5,12" fill="none" stroke={INK} strokeWidth={2.5} />
        </g>

        {accessory === "star_halo" && <StarHaloOverlay cx={branchSway * 0.8} cy={-162} scale={0.86} frame={frame} />}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 7: BABY_MEDUSA — Tiny 1 mm Newborn Jellyfish with EXACTLY 8 Tentacles!
   * ======================================================================== */
  if (pose === "baby_medusa") {
    const babyTentacles = [-31, -22, -13, -4.5, 4.5, 13, 22, 31];
    return (
      <g
        id="animal-cute-immortal-jelly-baby_medusa"
        data-pose="baby_medusa"
        data-tentacle-count="8"
        transform={`translate(${x.toFixed(1)}, ${(y + floatY * 0.8).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx={0} cy={-16} r={62} fill="#A5F3FC" opacity={0.18} stroke="none" />

        {/* EXACTLY 8 Delicate Slender Newborn Tentacles */}
        <g id="jelly-baby-8-tentacles" fill="none">
          {babyTentacles.map((tx, idx) => {
            const sign = idx % 2 === 0 ? 1 : -1;
            const len = 46 + (idx % 2) * 10;
            const w1 = sway * 0.45 * sign;
            return (
              <path
                key={idx}
                d={`M ${tx},8 C ${(tx + w1).toFixed(1)},${(8 + len * 0.45).toFixed(1)} ${(tx - w1).toFixed(1)},${(8 + len * 0.78).toFixed(1)} ${(tx + w1 * 0.5).toFixed(1)},${(8 + len).toFixed(1)}`}
                stroke={idx % 2 === 0 ? "#818CF8" : "#38BDF8"}
                strokeWidth={3}
              />
            );
          })}
        </g>

        {/* Adorable Rounded Baby Bell Dome */}
        <g transform={`scale(${bellScaleX.toFixed(4)}, ${bellScaleY.toFixed(4)})`}>
          <path
            d="M -42,8 C -44,-34 -24,-58 0,-58 C 24,-58 44,-34 42,8 C 28,15 14,9 0,14 C -14,9 -28,15 -42,8 Z"
            fill="#E0F2FE"
            fillOpacity={0.86}
            stroke={INK}
            strokeWidth={STROKE_W}
          />
          <path
            d="M -35,3 C -36,-28 -19,-49 0,-49 C 19,-49 36,-28 35,3"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4}
          />
          {/* Tiny Coral-Red Heart-Bright Stomach Dot */}
          <circle cx={0} cy={-30} r={10} fill="#FB7185" stroke="#E11D48" strokeWidth={2.2} />
          <circle cx={-3} cy={-33} r={3} fill="#FEF08A" opacity={0.85} stroke="none" />
          {/* Extra-large innocent baby eyes */}
          <JellyFace
            eyeSpread={14}
            eyeY={-10}
            eyeR={6.5}
            mouthY={2}
            emotion={emotion}
            frame={frame}
            hideBadge={hideEmotionBadge}
          />
        </g>

        {accessory === "star_halo" && <StarHaloOverlay cx={0} cy={-76} scale={0.76} frame={frame} />}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 4: PANIC_SHRINK — Startled Compressed Bell + Curled Up Tentacles + Sweat!
   * ======================================================================== */
  if (pose === "panic_shrink") {
    const jitterX = Math.sin(frame * 1.1) * 3.5;
    const panicTentacles = [-40, -24, -8, 8, 24, 40];
    return (
      <g
        id="animal-cute-immortal-jelly-panic_shrink"
        data-pose="panic_shrink"
        transform={`translate(${(x + jitterX).toFixed(1)}, ${(y + floatY * 0.5).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx={0} cy={-26} r={86} fill="#38BDF8" opacity={0.14} stroke="none" />

        {/* Tightly Retracted Curly Panic Tentacles */}
        <g fill="none">
          {panicTentacles.map((tx, idx) => {
            const sign = idx < 3 ? -1 : 1;
            return (
              <path
                key={idx}
                d={`M ${tx},14 C ${tx + sign * 16},26 ${tx - sign * 12},42 ${tx + sign * 14},50 C ${tx + sign * 24},54 ${tx + sign * 8},62 ${tx},56`}
                stroke={idx % 2 === 0 ? "#818CF8" : "#A78BFA"}
                strokeWidth={3.8}
              />
            );
          })}
        </g>

        {/* Scrunched Narrowed Bell Dome */}
        <path
          d="M -54,16 C -60,-46 -32,-88 0,-88 C 32,-88 60,-46 54,16 C 36,24 18,12 0,20 C -18,12 -36,24 -54,16 Z"
          fill="#E0F2FE"
          fillOpacity={0.88}
          stroke={INK}
          strokeWidth={STROKE_W}
        />
        <path
          d="M -45,10 C -49,-38 -25,-76 0,-76 C 25,-76 49,-38 45,10"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={4.5}
        />
        {/* Pulsing Coral-Red Stomach Core */}
        <g transform={`translate(0, -48) scale(${corePulse.toFixed(3)})`}>
          <path
            d="M -6,-15 L 6,-15 L 7,-6 L 15,-5 L 15,5 L 7,6 L 6,15 L -6,15 L -7,6 L -15,5 L -15,-5 L -7,-6 Z"
            fill="#E11D48"
            stroke={INK}
            strokeWidth={2.5}
          />
          <circle cx={0} cy={0} r={5.5} fill="#FB7185" stroke="none" />
        </g>

        {/* Shocked Wide Eyes + Comic Sweat Drop */}
        <JellyFace
          eyeSpread={18}
          eyeY={-16}
          eyeR={6.4}
          mouthY={2}
          emotion="scared"
          frame={frame}
          shocked={true}
          hideBadge={hideEmotionBadge}
        />

        {/* Crisp Comic Panic Stress Lines */}
        <g stroke="#F97316" strokeWidth={4} strokeLinecap="round">
          <line x1={-66} y1={-62} x2={-82} y2={-76} />
          <line x1={-72} y1={-36} x2={-90} y2={-42} />
          <line x1={66} y1={-62} x2={82} y2={-76} />
        </g>

        {accessory === "star_halo" && <StarHaloOverlay cx={0} cy={-106} scale={0.88} frame={frame} />}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 1 & 2: FRONT_FLOAT & CLOSEUP_BELL — Iconic Luminous Turritopsis dohrnii!
   * ======================================================================== */
  const isCloseup = pose === "closeup_bell";
  const tentacleXs = isCloseup
    ? [-68, -54, -40, -26, -12, 12, 26, 40, 54, 68]
    : [-64, -48, -32, -16, 0, 16, 32, 48, 64];

  return (
    <g
      id={`animal-cute-immortal-jelly-${pose}`}
      data-pose={pose}
      transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={STROKE_W}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 0-blur soft cyan outer glow halo */}
      <circle cx={0} cy={-26} r={isCloseup ? 116 : 98} fill="#38BDF8" opacity={0.13} stroke="none" />
      <circle cx={0} cy={-26} r={isCloseup ? 88 : 74} fill="#A5F3FC" opacity={0.14} stroke="none" />

      {/* Graceful Flowing Blue-Violet Tentacles */}
      <g fill="none">
        {tentacleXs.map((tx, idx) => {
          const sign = idx % 2 === 0 ? 1 : -1;
          const len = (isCloseup ? 92 : 108) + (idx % 3) * 18;
          const c1x = tx + sway * 0.65 * sign;
          const c2x = tx - sway * 0.8 * sign;
          const strokeCol = idx % 3 === 0 ? "#818CF8" : idx % 3 === 1 ? "#A78BFA" : "#60A5FA";
          return (
            <path
              key={idx}
              d={`M ${tx},20 C ${c1x.toFixed(1)},${(20 + len * 0.36).toFixed(1)} ${c2x.toFixed(1)},${(20 + len * 0.72).toFixed(1)} ${(tx + sway * 0.4 * sign).toFixed(1)},${(20 + len).toFixed(1)}`}
              stroke={strokeCol}
              strokeWidth={isCloseup ? 4.2 : 3.6}
            />
          );
        })}
      </g>

      {/* Translucent Sky-Cyan Luminous Bell Dome */}
      <g transform={`scale(${bellScaleX.toFixed(4)}, ${bellScaleY.toFixed(4)})`}>
        {/* Outer translucent bell silhouette */}
        <path
          d="M -76,20 C -78,-54 -44,-96 0,-96 C 44,-96 78,-54 76,20 C 52,30 26,18 0,27 C -26,18 -52,30 -76,20 Z"
          fill="#E0F2FE"
          fillOpacity={0.82}
          stroke={INK}
          strokeWidth={STROKE_W}
        />
        {/* Crisp luminous cyan rim + inner translucent dome ring */}
        <path
          d="M -68,14 C -70,-46 -38,-86 0,-86 C 38,-86 70,-46 68,14"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={5.5}
        />
        <path
          d="M -56,10 C -56,-36 -30,-70 0,-70 C 30,-70 56,-36 56,10"
          fill="#BAE6FD"
          fillOpacity={0.34}
          stroke="#A5F3FC"
          strokeWidth={2.8}
        />

        {/* Extra macro radial canals & optional glowing nerve-net web on closeup_bell */}
        {isCloseup && (
          <g fill="none" stroke="#38BDF8" strokeWidth={2.2} opacity={0.48}>
            <path d="M 0,-86 Q -34,-40 -42,16" />
            <path d="M 0,-86 Q 34,-40 42,16" />
            <path d="M 0,-86 L 0,18" />
          </g>
        )}

        {showNerveNet && (
          <g id="jelly-nerve-net-overlay" fill="none" stroke="#38BDF8" strokeWidth={2.4}>
            <path d="M -54,-12 Q -24,-34 0,-20 Q 24,-34 54,-12" opacity={0.85} />
            <path d="M -46,-42 Q 0,-60 46,-42" opacity={0.8} />
            <path d="M -32,-64 L -24,-30 L -42,6 M 32,-64 L 24,-30 L 42,6" opacity={0.75} />
            {[
              [-46, -42],
              [0, -56],
              [46, -42],
              [-24, -30],
              [24, -30],
              [-54, -12],
              [54, -12],
            ].map(([nx, ny], ni) => {
              const blinkNode = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.16 + ni * 0.9));
              return (
                <circle
                  key={ni}
                  cx={nx}
                  cy={ny}
                  r={3.8}
                  fill="#7DD3FC"
                  stroke="#0284C7"
                  strokeWidth={1.6}
                  opacity={blinkNode.toFixed(2)}
                />
              );
            })}
          </g>
        )}

        {/* Iconic Coral-Red Cross-Core Stomach of Turritopsis dohrnii! */}
        <g transform={`translate(0, -48) scale(${corePulse.toFixed(3)})`}>
          {warmLanternCore && (
            <>
              <circle cx={0} cy={0} r={44} fill="#FB7185" opacity={0.2} stroke="none" />
              <circle cx={0} cy={0} r={28} fill="#FEF08A" opacity={0.28} stroke="none" />
            </>
          )}
          <circle cx={0} cy={0} r={22} fill="#FB7185" opacity={0.26} stroke="none" />
          <path
            d="M -6,-19 C -6,-23 6,-23 6,-19 L 7,-7 L 18,-6 C 22,-6 22,6 18,6 L 7,7 L 6,19 C 6,23 -6,23 -6,19 L -7,7 L -18,6 C -22,6 -22,-6 -18,-6 L -7,-7 Z"
            fill="#E11D48"
            stroke={INK}
            strokeWidth={2.6}
          />
          <circle cx={0} cy={0} r={7.5} fill="#FB7185" stroke="none" />
          <circle cx={-2.5} cy={-2.5} r={3.2} fill={warmLanternCore ? "#FEF08A" : "#FDA4AF"} stroke="none" />
        </g>

        {/* Crisp Specular Dome Gloss */}
        <path d="M -46,-46 Q -28,-70 -8,-72" fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.76} />

        {/* Expressive Cute Round Eyes & Mouth */}
        <JellyFace
          eyeSpread={isCloseup ? 24 : 21}
          eyeY={-11}
          eyeR={isCloseup ? 7.6 : 6.4}
          mouthY={6}
          emotion={emotion}
          frame={frame}
          wink={wink}
          hideBadge={hideEmotionBadge}
        />
      </g>

      {/* Exclusive Protagonist Star Halo (3 golden star-dots above crown) */}
      {accessory === "star_halo" && <StarHaloOverlay cx={0} cy={-114} scale={1} frame={frame} />}
    </g>
  );
};

/* ============================================================================
 * 2. AxolotlSilhouetteHero — Ep15 Teaser Hero (Kỳ giông Axolotl — 6 Feathery Gills!)
 *    - Glowing pink-magenta silhouette (or pastel pink mode for SKY_BLUE beats!)
 *    - 6 iconic feathery external gill branches fanning like a crown (3 left + 3 right),
 *      wide gentle baby-like smile, stubby legs, sweeping dorsal-finned salamander tail!
 *    - 0 blur, 0 foreignObject, crisp bold lines!
 * ========================================================================== */

export const AxolotlSilhouetteHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  variant?: "silhouette" | "pastel";
  showScanGrid?: boolean;
}> = ({ x, y, scale = 1, flipX = false, frame, variant = "silhouette", showScanGrid = false }) => {
  const dir = flipX ? -1 : 1;
  const bob = Math.sin(frame * 0.07) * 7;
  const gillWiggle = Math.sin(frame * 0.12) * 4;
  const isPastel = variant === "pastel";
  const bodyFill = isPastel ? "#FBCFE8" : "#1E1B4B";
  const strokeCol = isPastel ? INK : "#F472B6";
  const gillFill = isPastel ? "#EC4899" : "#F472B6";
  const faceCol = isPastel ? INK : "#FDE047";

  return (
    <g
      id="v24-axolotl-silhouette-teaser"
      data-variant={variant}
      transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 0-blur layered neon pink aura rings */}
      <circle cx={0} cy={-14} r={168} fill="#F472B6" opacity={isPastel ? 0.14 : 0.12} stroke="none" />
      <circle cx={0} cy={-14} r={126} fill="#EC4899" opacity={isPastel ? 0.12 : 0.16} stroke="none" />

      {/* Sweeping Salamander Tail with Translucent Dorsal Fin */}
      <path
        d="M -38,24 C -96,34 -138,14 -162,-18 C -132,-26 -88,-6 -34,-2 Z"
        fill={isPastel ? "#F9A8D4" : "#312E81"}
        stroke={strokeCol}
        strokeWidth={4.5}
      />
      <path
        d="M -42,8 C -92,16 -128,4 -150,-14"
        fill="none"
        stroke={isPastel ? "#F472B6" : "#F9A8D4"}
        strokeWidth={3.2}
        opacity={0.75}
      />

      {/* Plump Cute Axolotl Body + 4 Little Stubby Legs */}
      <path
        d="M -52,20 C -58,-8 -34,-24 8,-22 C 44,-20 62,-4 58,24 C 52,44 -42,46 -52,20 Z"
        fill={bodyFill}
        stroke={strokeCol}
        strokeWidth={5}
      />
      {/* Front & Rear Cute Stubby Legs with Tiny Toes */}
      <path d="M -28,34 L -40,58 L -48,60 M -40,58 L -34,64" fill="none" stroke={strokeCol} strokeWidth={6} />
      <path d="M 28,34 L 40,58 L 48,60 M 40,58 L 34,64" fill="none" stroke={strokeCol} strokeWidth={6} />
      <path d="M -12,38 L -18,62 M 14,38 L 22,62" fill="none" stroke={strokeCol} strokeWidth={5.5} />

      {/* 6 Iconic Feathery External Gill Branches (3 Left + 3 Right like a Crown!) */}
      <g id="axolotl-six-feathery-gills" stroke={gillFill} strokeWidth={6.5}>
        {/* Left 3 Gill Stalks */}
        <g transform={`rotate(${(-gillWiggle * 0.6).toFixed(1)}, -24, -46)`}>
          <path d="M -24,-46 Q -62,-78 -86,-72" fill="none" />
          <path d="M -52,-68 L -58,-86 M -68,-72 L -76,-88 M -78,-72 L -92,-82" strokeWidth={3.8} />
          <path d="M -28,-36 Q -72,-48 -98,-32" fill="none" />
          <path d="M -58,-44 L -68,-58 M -76,-42 L -88,-54 M -88,-36 L -102,-42" strokeWidth={3.8} />
          <path d="M -26,-24 Q -68,-18 -88,4" fill="none" />
          <path d="M -56,-18 L -68,-28 M -72,-10 L -86,-16 M -80,-2 L -94,2" strokeWidth={3.8} />
        </g>
        {/* Right 3 Gill Stalks */}
        <g transform={`rotate(${(gillWiggle * 0.6).toFixed(1)}, 24, -46)`}>
          <path d="M 24,-46 Q 62,-78 86,-72" fill="none" />
          <path d="M 52,-68 L 58,-86 M 68,-72 L 76,-88 M 78,-72 L 92,-82" strokeWidth={3.8} />
          <path d="M 28,-36 Q 72,-48 98,-32" fill="none" />
          <path d="M 58,-44 L 68,-58 M 76,-42 L 88,-54 M 88,-36 L 102,-42" strokeWidth={3.8} />
          <path d="M 26,-24 Q 68,-18 88,4" fill="none" />
          <path d="M 56,-18 L 68,-28 M 72,-10 L 86,-16 M 80,-2 L 94,2" strokeWidth={3.8} />
        </g>
      </g>

      {/* Wide Rounded Adorable Axolotl Head */}
      <ellipse cx={0} cy={-38} rx={48} ry={36} fill={bodyFill} stroke={strokeCol} strokeWidth={5.2} />
      {isPastel && (
        <>
          <ellipse cx={-28} cy={-30} rx={8} ry={5} fill="#F472B6" opacity={0.55} stroke="none" />
          <ellipse cx={28} cy={-30} rx={8} ry={5} fill="#F472B6" opacity={0.55} stroke="none" />
        </>
      )}

      {/* Sparkling Eyes + Iconic Gentle Baby-Like Axolotl Smile */}
      <circle cx={-19} cy={-44} r={6.2} fill={faceCol} stroke="none" />
      <circle cx={-21} cy={-46} r={2.2} fill="#FFFFFF" stroke="none" />
      <circle cx={19} cy={-44} r={6.2} fill={faceCol} stroke="none" />
      <circle cx={17} cy={-46} r={2.2} fill="#FFFFFF" stroke="none" />
      <path d="M -20,-26 Q 0,-13 20,-26" fill="none" stroke={faceCol} strokeWidth={4} />

      {/* Optional Bio-Scan Grid Overlay (Beat 54: SAO NÓ KHÔNG ĐỂ SẸO?) */}
      {showScanGrid && (() => {
        const scanY = -88 + ((frame * 2.6) % 154);
        return (
          <g id="axolotl-bio-scan-grid">
            <line x1={-120} y1={scanY} x2={120} y2={scanY} stroke="#38BDF8" strokeWidth={4} opacity={0.9} />
            <rect x={-110} y={-88} width={220} height={154} rx={18} fill="none" stroke="#38BDF8" strokeWidth={2.6} strokeDasharray="10 8" opacity={0.55} />
          </g>
        );
      })()}
    </g>
  );
};

/* ============================================================================
 * 3. Secondary Marine Creatures (Predators for Beats 19, 21, 23 & Predator Web)
 *    - Strictly 0 blur, bold #1E293B outline!
 * ========================================================================== */

export const CutePredatorFish: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  silhouette?: boolean;
  mouthOpen?: boolean;
}> = ({ x, y, scale = 1, flipX = false, frame, silhouette = false, mouthOpen = false }) => {
  const dir = flipX ? -1 : 1;
  const tailWag = Math.sin(frame * 0.22) * 8;
  const fillBody = silhouette ? "#020617" : "#3B82F6";
  const fillFin = silhouette ? "#0F172A" : "#1D4ED8";
  const strokeCol = silhouette ? "#1E293B" : INK;

  return (
    <g
      id="animal-cute-predator-fish"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={strokeCol}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Tail fin */}
      <path d={`M -78,0 L -128,${(-40 + tailWag).toFixed(1)} L -114,0 L -128,${(40 + tailWag).toFixed(1)} Z`} fill={fillFin} />
      {/* Dorsal & ventral fins */}
      <path d="M -28,-46 C -6,-82 32,-76 48,-40 Z" fill={fillFin} />
      <path d="M -20,40 L 14,66 L 26,38 Z" fill={fillFin} />
      {/* Streamlined predator body */}
      <path
        d={
          mouthOpen
            ? "M -84,0 C -62,-54 24,-62 92,-24 L 46,4 L 94,28 C 28,60 -58,52 -84,0 Z"
            : "M -84,0 C -62,-54 24,-62 96,0 C 24,62 -62,54 -84,0 Z"
        }
        fill={fillBody}
      />
      {!silhouette && (
        <>
          <path d="M -46,20 Q 12,44 64,18" fill="none" stroke="#93C5FD" strokeWidth={5} opacity={0.65} />
          <path d="M 14,-28 Q 4,-2 14,24" fill="none" stroke="#1E3A8A" strokeWidth={3.5} />
        </>
      )}
      {/* Sharp little comic teeth when lunging */}
      {mouthOpen && !silhouette && (
        <path d="M 56,-4 L 64,-12 L 72,-8 L 80,-18 M 56,10 L 66,18 L 76,14 L 84,22" fill="none" stroke="#FFFFFF" strokeWidth={3.5} />
      )}
      {/* Eye */}
      <circle cx={44} cy={-18} r={11} fill={silhouette ? "#EF4444" : "#FFFFFF"} stroke={strokeCol} strokeWidth={3} />
      {!silhouette && <circle cx={47} cy={-18} r={5} fill={EYE_DARK} stroke="none" />}
    </g>
  );
};

export const CuteSeaTurtle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  silhouette?: boolean;
}> = ({ x, y, scale = 1, flipX = false, frame, silhouette = false }) => {
  const dir = flipX ? -1 : 1;
  const flap = Math.sin(frame * 0.1) * 10;
  const shellFill = silhouette ? "#020617" : "#15803D";
  const skinFill = silhouette ? "#0F172A" : "#4ADE80";
  const strokeCol = silhouette ? "#1E293B" : INK;

  return (
    <g
      id="animal-cute-sea-turtle"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={strokeCol}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Rear Flipper */}
      <path d="M -68,12 C -98,26 -108,10 -94,-4 L -64,-2 Z" fill={skinFill} />
      {/* Front Sweeping Wing Flipper */}
      <path d={`M 18,12 C 44,${(42 + flap).toFixed(1)} -4,${(68 + flap).toFixed(1)} -28,${(48 + flap * 0.5).toFixed(1)} L -8,12 Z`} fill={skinFill} />
      {/* Turtle Head */}
      <path d="M 62,-8 C 88,-24 114,-12 108,10 C 102,24 76,22 58,12 Z" fill={skinFill} />
      {/* Domed Sea Turtle Shell */}
      <path d="M -72,8 C -66,-44 12,-58 66,-6 C 48,18 -48,22 -72,8 Z" fill={shellFill} />
      {!silhouette && (
        <path d="M -38,-22 L -4,-34 L 28,-22 M -20,-4 L 16,-4 M -4,-34 L -4,-4" fill="none" stroke="#86EFAC" strokeWidth={3} opacity={0.7} />
      )}
      <circle cx={90} cy={-4} r={5.5} fill={silhouette ? "#F59E0B" : EYE_DARK} stroke="none" />
    </g>
  );
};

export const CuteMarineSnail: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
}> = ({ x, y, scale = 1, flipX = false, frame }) => {
  const dir = flipX ? -1 : 1;
  const glide = Math.sin(frame * 0.14) * 2.5;
  return (
    <g
      id="animal-cute-marine-snail"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Soft marine snail foot gliding on seabed */}
      <path d={`M -54,4 Q 0,${(-6 + glide).toFixed(1)} 56,4 Q 54,16 0,16 Q -52,16 -54,4 Z`} fill="#FDE68A" />
      {/* Spiral Ocean Shell */}
      <circle cx={-8} cy={-26} r={34} fill="#EA580C" />
      <path d="M 14,-24 C 12,-6 -10,0 -24,-10 C -36,-20 -34,-40 -18,-46 C -4,-52 8,-38 4,-26" fill="none" stroke="#7C2D12" strokeWidth={4.5} />
      {/* Eye Tentacles */}
      <line x1={38} y1={-4} x2={52} y2={-24} stroke="#D97706" strokeWidth={4} />
      <line x1={46} y1={-2} x2={62} y2={-18} stroke="#D97706" strokeWidth={4} />
      <circle cx={52} cy={-26} r={4.5} fill={EYE_DARK} stroke="none" />
      <circle cx={62} cy={-20} r={4.5} fill={EYE_DARK} stroke="none" />
    </g>
  );
};
