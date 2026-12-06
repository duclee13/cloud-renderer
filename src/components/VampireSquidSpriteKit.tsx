import React from "react";
import {
  computeAnimalBreathScaleY,
  isAnimalBlinking,
  type CreatureEmotion,
} from "./AnimalSpriteKit";

const INK = "#0F172A";
const EYE_DARK = "#0F172A";
const STROKE_W = 3.5;

/* ============================================================================
 * 1. CuteVampireSquid — Vampyroteuthis infernalis (Ep 18 / Video 7 Hóa Ra Vậy — V24.0)
 *    - Signature Palette:
 *      * Deep velvet crimson mantle & webbed cloak (#991B1B / #7F1D1D / #B91C1C),
 *        dark wine inner cloak (#450A0A), two adorable rounded ear-like fins atop
 *        the mantle, giant luminous sapphire-cyan eyes (#38BDF8 / #7DD3FC), soft
 *        cream fleshy cirri spines (#FDE68A), bold stroke="#0F172A" strokeWidth=3.5
 *    - Exclusive Micro-Prop: accessory = "biolum_pearl_pin" | "none"
 *      (Mint-cyan glowing bioluminescent pearl pin tucked at the base of the LEFT
 *       ear-fin — STRICTLY ONLY on protagonist; anatomy/specimen/reference sprites
 *       MUST pass accessory="none"!)
 *    - 7 Truly Distinct Poses / Angles (ANTI-MONOTONY):
 *      1. "velvet_hover":     Front-facing gentle hover, ear-fins waving, soft smile
 *      2. "closeup_eyes":     Macro close-up highlighting giant sapphire-cyan eyes
 *      3. "top_down_glide":   Overhead aerial view spreading circular crimson umbrella cloak
 *      4. "filament_fish":    Drifting side-3/4 extending 2 long sensory filaments catching marine snow
 *      5. "pineapple_cloak":  Defensive pineapple posture inverting cloak upward revealing cream cirri & glowing arm tips
 *      6. "mucus_flash":      Ejecting vivid cyan-teal bioluminescent neon mucus cloud
 *      7. "glow_stealth":     Counter-illumination belly photophores erasing shadow
 *    - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, 0 emojis!
 * ========================================================================== */

export type CuteVampireSquidPose =
  | "velvet_hover"
  | "closeup_eyes"
  | "top_down_glide"
  | "filament_fish"
  | "pineapple_cloak"
  | "mucus_flash"
  | "glow_stealth";

export type VampireSquidAccessoryType = "biolum_pearl_pin" | "none";

export interface CuteVampireSquidProps {
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  pose?: CuteVampireSquidPose;
  emotion?: CreatureEmotion;
  /** Exclusive protagonist mint bioluminescent pearl pin; non-protagonists MUST pass "none" */
  accessory?: VampireSquidAccessoryType;
  /** Override iris color for optical color-shift visual (Beat 8: "cyan" vs "crimson") */
  eyeColorMode?: "cyan" | "crimson";
  /** Playful curious sparkles / raised brows (Beat 40, 50) */
  curiousSparkles?: boolean;
  /** Cheerful ear-fin wave (Beat 47) */
  waveFins?: boolean;
  /** Disable automatic blink cycle so eyes remain wide-open (e.g., Beat 8 optical color comparison) */
  disableBlink?: boolean;
}

/** Exclusive protagonist micro-prop: mint bioluminescent pearl pin at left ear-fin base (0 blur) */
const BiolumPearlPinOverlay: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  frame: number;
}> = ({ cx, cy, scale = 1, frame }) => {
  const pulse = 0.86 + Math.sin(frame * 0.14) * 0.14;
  return (
    <g
      id="animal-accessory-biolum_pearl_pin"
      transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 0-blur concentric mint glow ring */}
      <circle cx={0} cy={0} r={14} fill="#5EEAD4" opacity={(0.26 * pulse).toFixed(2)} stroke="none" />
      {/* Tiny gold-pearl hair clasp bar */}
      <line x1={-10} y1={4} x2={9} y2={-4} stroke="#FDE68A" strokeWidth={3.2} />
      {/* Main luminous mint bioluminescent pearl */}
      <circle cx={0} cy={0} r={7.2} fill="#5EEAD4" stroke={INK} strokeWidth={2.4} />
      <circle cx={-2.2} cy={-2.2} r={2.5} fill="#ECFDF5" stroke="none" />
      {/* Tiny twin micro-beads flanking pearl */}
      <circle cx={-9.5} cy={3.5} r={2.8} fill="#99F6E4" stroke={INK} strokeWidth={1.8} />
      <circle cx={9} cy={-3.5} r={2.8} fill="#99F6E4" stroke={INK} strokeWidth={1.8} />
    </g>
  );
};

/** Giant expressive sapphire-cyan (or optical crimson) vampire squid eyes */
const VampireEyes: React.FC<{
  lx: number;
  rx: number;
  ey: number;
  r: number;
  frame: number;
  emotion?: CreatureEmotion;
  eyeColorMode?: "cyan" | "crimson";
  raisedBrow?: boolean;
  disableBlink?: boolean;
}> = ({
  lx,
  rx,
  ey,
  r,
  frame,
  emotion = "happy",
  eyeColorMode = "cyan",
  raisedBrow = false,
  disableBlink = false,
}) => {
  const blinking = !disableBlink && emotion !== "scared" && isAnimalBlinking(frame, 43);
  const irisOuter = eyeColorMode === "crimson" ? "#EF4444" : "#38BDF8";
  const irisInner = eyeColorMode === "crimson" ? "#FCA5A5" : "#7DD3FC";
  const ringCol = eyeColorMode === "crimson" ? "#991B1B" : "#0284C7";

  if (blinking || emotion === "sleepy") {
    return (
      <g fill="none" stroke="#F8FAFC" strokeWidth={3.6} strokeLinecap="round">
        <path d={`M ${lx - r * 0.9},${ey} Q ${lx},${ey + r * 0.55} ${lx + r * 0.9},${ey}`} />
        <path d={`M ${rx - r * 0.9},${ey} Q ${rx},${ey + r * 0.55} ${rx + r * 0.9},${ey}`} />
      </g>
    );
  }

  return (
    <g id="vamp-squid-eyes">
      {raisedBrow && (
        <g fill="none" stroke="#FDE68A" strokeWidth={3.4} strokeLinecap="round">
          <path d={`M ${lx - r * 0.8},${ey - r * 1.35} Q ${lx},${ey - r * 1.85} ${lx + r * 0.8},${ey - r * 1.25}`} />
          <path d={`M ${rx - r * 0.8},${ey - r * 1.25} Q ${rx},${ey - r * 1.75} ${rx + r * 0.8},${ey - r * 1.35}`} />
        </g>
      )}
      {emotion === "scared" && (
        <g fill="none" stroke="#FDE68A" strokeWidth={3.4} strokeLinecap="round">
          <path d={`M ${lx - r * 0.9},${ey - r * 1.1} L ${lx + r * 0.7},${ey - r * 1.45}`} />
          <path d={`M ${rx - r * 0.7},${ey - r * 1.45} L ${rx + r * 0.9},${ey - r * 1.1}`} />
        </g>
      )}
      {[lx, rx].map((ex, idx) => (
        <g key={idx}>
          {/* Luminous outer sapphire-cyan iris */}
          <circle cx={ex} cy={ey} r={r} fill={irisOuter} stroke={INK} strokeWidth={3.2} />
          {/* Inner glossy ring */}
          <circle cx={ex} cy={ey + r * 0.12} r={r * 0.72} fill={irisInner} opacity={0.48} stroke="none" />
          <circle cx={ex} cy={ey} r={r * 0.86} fill="none" stroke={ringCol} strokeWidth={2} opacity={0.7} />
          {/* Deep dark pupil */}
          <circle cx={ex} cy={ey} r={r * 0.48} fill={EYE_DARK} stroke="none" />
          {/* Twin sparkling highlights reflecting bioluminescent specs */}
          <circle cx={ex - r * 0.32} cy={ey - r * 0.34} r={Math.max(2.6, r * 0.28)} fill="#FFFFFF" stroke="none" />
          <circle cx={ex + r * 0.28} cy={ey + r * 0.28} r={Math.max(1.5, r * 0.14)} fill="#E0F2FE" stroke="none" />
        </g>
      ))}
    </g>
  );
};

export const CuteVampireSquid: React.FC<CuteVampireSquidProps> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  pose = "velvet_hover",
  emotion = "happy",
  accessory = "none",
  eyeColorMode = "cyan",
  curiousSparkles = false,
  waveFins = false,
  disableBlink = false,
}) => {
  const dir = flipX ? -1 : 1;
  const breathY = computeAnimalBreathScaleY(frame, 23);
  const floatY = pose === "top_down_glide" ? 0 : Math.sin(frame * 0.07) * 6;
  const finWave = Math.sin(frame * (waveFins ? 0.26 : 0.12)) * (waveFins ? 18 : 9);
  const glowPulse = 0.68 + Math.sin(frame * 0.15) * 0.32;

  /* ==========================================================================
   * POSE 3: TOP_DOWN_GLIDE — Overhead Aerial View Spreading Crimson Umbrella Cloak
   * ======================================================================== */
  if (pose === "top_down_glide") {
    const spin = Math.sin(frame * 0.04) * 5;
    const rippleR = 118 + ((frame * 1.4) % 42);
    const rippleAlpha = Math.max(0.12, 0.48 - ((rippleR - 118) / 42) * 0.36);
    const armAngles = [-157.5, -112.5, -67.5, -22.5, 22.5, 67.5, 112.5, 157.5];

    return (
      <g
        id="animal-cute-vampire-squid-top_down_glide"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${spin.toFixed(2)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Expanding concentric overhead glide rings (0 blur) */}
        <circle cx={0} cy={0} r={rippleR.toFixed(1)} fill="none" stroke="#38BDF8" strokeWidth={2.6} opacity={rippleAlpha.toFixed(2)} />

        {/* Circular Spread Velvet-Crimson Umbrella Cloak (8 scalloped lobes) */}
        <path
          d="M 0,-112 C 36,-110 66,-92 84,-72 C 102,-54 114,-24 112,0 C 114,24 102,54 84,72 C 66,92 36,110 0,112 C -36,110 -66,92 -84,72 C -102,54 -114,24 -112,0 C -114,-24 -102,-54 -84,-72 C -66,-92 -36,-110 0,-112 Z"
          fill="#7F1D1D"
        />
        {/* Inner darker wine cloak shadow & 8 radial arm ribs with soft cream cirri */}
        <circle cx={0} cy={0} r={88} fill="#991B1B" stroke="none" />
        {armAngles.map((deg, idx) => (
          <g key={idx} transform={`rotate(${deg})`}>
            <line x1={32} y1={0} x2={108} y2={0} stroke="#450A0A" strokeWidth={4} />
            {/* Tiny cream cirri beads along arm edge */}
            <circle cx={72} cy={-6} r={3.2} fill="#FDE68A" stroke="none" />
            <circle cx={72} cy={6} r={3.2} fill="#FDE68A" stroke="none" />
            {/* Soft cyan photophore tip */}
            <circle cx={104} cy={0} r={4} fill="#38BDF8" stroke="none" opacity={glowPulse.toFixed(2)} />
          </g>
        ))}

        {/* Two Rounded Ear-Like Fins Flapping Outward From Central Crown */}
        <ellipse cx={-60} cy={-26} rx={30} ry={16} transform={`rotate(${(-24 - finWave * 0.5).toFixed(1)} -60 -26)`} fill="#B91C1C" />
        <ellipse cx={60} cy={-26} rx={30} ry={16} transform={`rotate(${(24 + finWave * 0.5).toFixed(1)} 60 -26)`} fill="#B91C1C" />

        {/* Central Smooth Velvet Mantle Crown */}
        <ellipse cx={0} cy={-4} rx={48} ry={44} fill="#991B1B" />
        <ellipse cx={0} cy={-14} rx={28} ry={20} fill="#B91C1C" opacity={0.55} stroke="none" />

        {/* Sapphire-Cyan Eyes Peeking Forward From Mantle Rim */}
        <circle cx={-24} cy={30} r={10} fill="#38BDF8" stroke={INK} strokeWidth={3} />
        <circle cx={-24} cy={32} r={4.8} fill={EYE_DARK} stroke="none" />
        <circle cx={-26} cy={27} r={2.5} fill="#FFFFFF" stroke="none" />
        <circle cx={24} cy={30} r={10} fill="#38BDF8" stroke={INK} strokeWidth={3} />
        <circle cx={24} cy={32} r={4.8} fill={EYE_DARK} stroke="none" />
        <circle cx={22} cy={27} r={2.5} fill="#FFFFFF" stroke="none" />

        {/* Exclusive Mint Bioluminescent Pearl Pin at Left Ear-Fin Base */}
        {accessory === "biolum_pearl_pin" && (
          <BiolumPearlPinOverlay cx={-38} cy={-24} scale={0.95} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 2: CLOSEUP_EYES — Macro Portrait Highlighting Giant Sapphire-Cyan Eyes
   * ======================================================================== */
  if (pose === "closeup_eyes") {
    const tilt = Math.sin(frame * 0.05) * 2.2;
    return (
      <g
        id="animal-cute-vampire-squid-closeup_eyes"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) rotate(${tilt.toFixed(2)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Two Cute Rounded Ear-Fins Waving Gently Above Crown */}
        <path
          d={`M -58,-52 C -114,${(-78 - finWave * 0.7).toFixed(1)} -124,${(-34 - finWave * 0.5).toFixed(1)} -66,-24 Z`}
          fill="#B91C1C"
        />
        <path
          d={`M 58,-52 C 114,${(-78 - finWave * 0.7).toFixed(1)} 124,${(-34 - finWave * 0.5).toFixed(1)} 66,-24 Z`}
          fill="#B91C1C"
        />

        {/* Upper Velvet Cloak Shoulders */}
        <path
          d="M -98,84 C -106,12 -78,-42 0,-46 C 78,-42 106,12 98,84 C 66,68 34,88 0,74 C -34,88 -66,68 -98,84 Z"
          fill="#7F1D1D"
        />
        {/* Plush Velvet Mantle Dome */}
        <path
          d="M -78,18 C -82,-54 -48,-96 0,-96 C 48,-96 82,-54 78,18 C 48,34 -48,34 -78,18 Z"
          fill="#991B1B"
        />
        {/* Soft crimson dome specular sheen */}
        <path d="M -46,-54 Q -18,-80 18,-76" fill="none" stroke="#DC2626" strokeWidth={5} opacity={0.55} />

        {/* Cream Cirri Peek Points along Lower Cloak Rim */}
        {[-68, -42, -16, 16, 42, 68].map((cx, i) => (
          <polygon
            key={i}
            points={`${cx - 5},68 ${cx},54 ${cx + 5},68`}
            fill="#FDE68A"
            stroke={INK}
            strokeWidth={2}
          />
        ))}

        {/* Hero Macro Feature: Giant Luminous Sapphire-Cyan Eyes! */}
        <VampireEyes
          lx={-36}
          rx={36}
          ey={-10}
          r={22}
          frame={frame}
          emotion={emotion}
          eyeColorMode={eyeColorMode}
          raisedBrow={curiousSparkles}
          disableBlink={disableBlink}
        />

        {/* Gentle Smile or Empathetic Expression */}
        {emotion === "scared" ? (
          <path d="M -14,34 Q 0,24 14,34" fill="none" stroke="#FDE68A" strokeWidth={3.4} />
        ) : (
          <path d="M -15,28 Q 0,38 15,28" fill="none" stroke="#FDE68A" strokeWidth={3.4} />
        )}

        {/* Luminous Photophore Freckles */}
        <g stroke="none" fill="#38BDF8" opacity={glowPulse.toFixed(2)}>
          <circle cx={-66} cy={22} r={4.5} />
          <circle cx={66} cy={22} r={4.5} />
          <circle cx={0} cy={-70} r={4} />
        </g>

        {/* Optional Curious Golden Sparkles (Beat 40, 50) */}
        {curiousSparkles && (
          <g id="vamp-curious-sparkles" stroke="none">
            {[
              [-118, -58],
              [120, -52],
              [106, 28],
            ].map(([sx, sy], i) => {
              const s = 0.78 + Math.sin(frame * 0.14 + i * 1.5) * 0.22;
              return (
                <g key={i} transform={`translate(${sx}, ${sy}) scale(${s.toFixed(2)})`}>
                  <path d="M 0,-12 L 3.4,-3.4 L 12,0 L 3.4,3.4 L 0,12 L -3.4,3.4 L -12,0 L -3.4,-3.4 Z" fill="#FACC15" />
                </g>
              );
            })}
          </g>
        )}

        {/* Exclusive Mint Bioluminescent Pearl Pin at Left Ear-Fin Base */}
        {accessory === "biolum_pearl_pin" && (
          <BiolumPearlPinOverlay cx={-60} cy={-46} scale={1.08} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 4: FILAMENT_FISH — Extending 2 Long Sensory Filaments Catching Marine Snow
   * ======================================================================== */
  if (pose === "filament_fish") {
    const sway1 = Math.sin(frame * 0.08) * 18;
    const sway2 = Math.cos(frame * 0.075) * 16;
    return (
      <g
        id="animal-cute-vampire-squid-filament_fish"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Two Long Retractile Sensory Filaments Sweeping Right Catching Ivory Marine Snow! */}
        <g id="vamp-sensory-filaments" fill="none">
          <path
            d={`M 36,24 C 110,${(4 + sway1 * 0.6).toFixed(1)} 175,${(42 - sway1).toFixed(1)} 255,${(-10 + sway1).toFixed(1)}`}
            stroke="#FDE68A"
            strokeWidth={4.2}
          />
          <path
            d={`M 26,42 C 98,${(66 + sway2 * 0.7).toFixed(1)} 168,${(18 - sway2).toFixed(1)} 242,${(62 + sway2).toFixed(1)}`}
            stroke="#FEF3C7"
            strokeWidth={3.8}
          />
          {/* Tiny Ivory Marine Snow Flakes Clinging Along Filaments */}
          {[
            [118, 18 + sway1 * 0.3],
            [178, 22 - sway1 * 0.4],
            [236, -4 + sway1 * 0.7],
            [122, 54 + sway2 * 0.3],
            [196, 44 + sway2 * 0.4],
          ].map(([fx, fy], i) => (
            <circle key={i} cx={fx} cy={fy} r={5.2} fill="#FFFBEB" stroke="#94A3B8" strokeWidth={1.6} />
          ))}
        </g>

        {/* Rounded Ear-Fins on Tilted Mantle */}
        <path d={`M -52,-54 C -98,${(-78 - finWave * 0.6).toFixed(1)} -102,-34 -54,-24 Z`} fill="#B91C1C" />
        <path d={`M 26,-62 C 66,${(-92 - finWave * 0.6).toFixed(1)} 78,-50 38,-32 Z`} fill="#B91C1C" />

        {/* Tilted Velvet Crimson Body & Flowing Umbrella Cloak */}
        <path
          d="M -12,-82 C 42,-78 62,-26 70,56 C 42,42 18,68 -6,54 C -30,68 -54,42 -78,56 C -68,-20 -56,-78 -12,-82 Z"
          fill="#991B1B"
        />
        <path d="M -64,44 Q -6,18 58,44" fill="none" stroke="#450A0A" strokeWidth={4} />
        {[-44, -22, 0, 22, 44].map((cx, i) => (
          <polygon key={i} points={`${cx - 5},54 ${cx},38 ${cx + 5},54`} fill="#FDE68A" stroke={INK} strokeWidth={1.8} />
        ))}

        {/* Expressive Sapphire-Cyan Eyes Watching Marine Snow */}
        <VampireEyes lx={-22} rx={22} ey={-14} r={13} frame={frame} emotion={emotion} eyeColorMode={eyeColorMode} disableBlink={disableBlink} />
        <path d="M -8,14 Q 4,22 16,14" fill="none" stroke="#FDE68A" strokeWidth={3} />

        {/* Exclusive Mint Bioluminescent Pearl Pin at Left Ear-Fin Base */}
        {accessory === "biolum_pearl_pin" && (
          <BiolumPearlPinOverlay cx={-52} cy={-44} scale={0.96} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 5: PINEAPPLE_CLOAK — Defensive Inverted Cloak Showing Cream Cirri & Neon Tips!
   * ======================================================================== */
  if (pose === "pineapple_cloak") {
    const puff = 1 + Math.sin(frame * 0.18) * 0.035;
    return (
      <g
        id="animal-cute-vampire-squid-pineapple_cloak"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${(y + floatY * 0.6).toFixed(1)}) scale(${(dir * scale * puff).toFixed(3)}, ${(scale * puff).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Subtle 0-blur cyan defensive aura rings */}
        <circle cx={0} cy={0} r={136} fill="#38BDF8" opacity={0.11} stroke="none" />

        {/* Inverted Umbrella Cloak Pulled Completely Up Over Mantle Like a Spiky Pineapple! */}
        <path
          d="M -86,28 C -106,-28 -76,-98 0,-108 C 76,-98 106,-28 86,28 C 72,78 40,94 0,94 C -40,94 -72,78 -86,28 Z"
          fill="#5C1111"
        />
        {/* Ribbed inverted crimson arms wrapping upward to glowing tips */}
        <path d="M -68,58 C -82,-6 -60,-72 -32,-100" fill="none" stroke="#991B1B" strokeWidth={12} />
        <path d="M -26,76 C -34,4 -24,-64 -10,-106" fill="none" stroke="#B91C1C" strokeWidth={12} />
        <path d="M 26,76 C 34,4 24,-64 10,-106" fill="none" stroke="#B91C1C" strokeWidth={12} />
        <path d="M 68,58 C 82,-6 60,-72 32,-100" fill="none" stroke="#991B1B" strokeWidth={12} />

        {/* Rows of Soft Cream Fleshy Cirri Spines Pointing Outward! */}
        <g id="vamp-pineapple-cirri" fill="#FDE68A" stroke={INK} strokeWidth={2.4}>
          {[
            [-78, -24, -45],
            [-68, -64, -30],
            [-38, -86, -15],
            [38, -86, 15],
            [68, -64, 30],
            [78, -24, 45],
            [-76, 22, -65],
            [76, 22, 65],
            [-46, 56, -120],
            [46, 56, 120],
            [-28, -26, -18],
            [28, -26, 18],
            [-24, 18, -14],
            [24, 18, 14],
          ].map(([cx, cy, rot], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
              <path d="M -6,12 Q 0,-18 6,12 Z" />
            </g>
          ))}
        </g>

        {/* Glowing Cyan Bioluminescent Arm Tips Crowning the Pineapple! */}
        <g id="vamp-pineapple-neon-tips" stroke="none">
          {[
            [-32, -104],
            [-10, -112],
            [10, -112],
            [32, -104],
            [-64, -84],
            [64, -84],
          ].map(([tx, ty], i) => (
            <g key={i} transform={`translate(${tx}, ${ty})`}>
              <circle cx={0} cy={0} r={14} fill="#38BDF8" opacity={(0.3 * glowPulse).toFixed(2)} />
              <circle cx={0} cy={0} r={6.5} fill="#E0F2FE" />
            </g>
          ))}
        </g>

        {/* Peeking Alert Sapphire Eyes Tucked Safely Inside Cloak Opening */}
        <VampireEyes lx={-20} rx={20} ey={-2} r={11.5} frame={frame} emotion="scared" eyeColorMode={eyeColorMode} disableBlink={disableBlink} />

        {/* Exclusive Mint Bioluminescent Pearl Pin peeking neatly on left cloak edge */}
        {accessory === "biolum_pearl_pin" && (
          <BiolumPearlPinOverlay cx={-54} cy={52} scale={0.94} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 6: MUCUS_FLASH — Ejecting Luminous Cyan-Teal Neon Mucus Cloud!
   * ======================================================================== */
  if (pose === "mucus_flash") {
    const cloudExpand = 0.88 + Math.sin(frame * 0.16) * 0.12;
    return (
      <g
        id="animal-cute-vampire-squid-mucus_flash"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Vivid 0-Blur Bioluminescent Cyan-Neon Mucus Cloud Swirling Outward! */}
        <g id="vamp-neon-mucus-cloud" transform={`translate(115, 22) scale(${cloudExpand.toFixed(3)})`} stroke="none">
          <circle cx={18} cy={0} r={96} fill="#06B6D4" opacity={0.16} />
          <circle cx={42} cy={-18} r={68} fill="#22D3EE" opacity={0.22} />
          <circle cx={26} cy={26} r={58} fill="#38BDF8" opacity={0.22} />
          {[
            [-28, -22, 7.5],
            [6, -48, 9],
            [52, -36, 8],
            [86, -8, 10],
            [42, 4, 11],
            [72, 34, 8.5],
            [18, 44, 7.5],
            [-14, 18, 6.5],
            [98, -32, 6],
            [104, 18, 7],
          ].map(([ox, oy, or], idx) => {
            const driftX = Math.sin(frame * 0.14 + idx) * 6;
            const driftY = Math.cos(frame * 0.12 + idx * 1.4) * 6;
            return (
              <g key={idx} transform={`translate(${(ox + driftX).toFixed(1)}, ${(oy + driftY).toFixed(1)})`}>
                <circle cx={0} cy={0} r={or * 1.9} fill="#22D3EE" opacity={0.32} />
                <circle cx={0} cy={0} r={or} fill="#ECFEFF" />
              </g>
            );
          })}
        </g>

        {/* Recoiling Ear-Fins */}
        <path d={`M -66,-56 C -114,${(-80 - finWave).toFixed(1)} -118,-36 -70,-28 Z`} fill="#B91C1C" />
        <path d={`M 20,-64 C 60,${(-92 - finWave).toFixed(1)} 70,-52 30,-36 Z`} fill="#B91C1C" />

        {/* Dynamic Velvet Body Tilting Left While Spraying Right */}
        <g transform="rotate(-12)">
          <path
            d="M -22,-84 C 30,-80 48,-24 62,56 C 34,42 12,68 -14,54 C -38,68 -62,42 -84,56 C -74,-22 -64,-80 -22,-84 Z"
            fill="#991B1B"
          />
          <path d="M -68,42 Q -12,18 48,42" fill="none" stroke="#450A0A" strokeWidth={4} />
          {[-50, -28, -6, 16, 36].map((cx, i) => (
            <polygon key={i} points={`${cx - 5},54 ${cx},38 ${cx + 5},54`} fill="#FDE68A" stroke={INK} strokeWidth={1.8} />
          ))}
          <VampireEyes lx={-34} rx={12} ey={-16} r={13} frame={frame} emotion="happy" eyeColorMode={eyeColorMode} disableBlink={disableBlink} />
          <path d="M -20,14 Q -10,22 0,14" fill="none" stroke="#FDE68A" strokeWidth={3} />
          {/* Glowing arm tips emitting neon spray */}
          <circle cx={58} cy={46} r={8} fill="#A5F3FC" stroke="#06B6D4" strokeWidth={2.5} />
          <circle cx={38} cy={56} r={7} fill="#A5F3FC" stroke="#06B6D4" strokeWidth={2.5} />
        </g>

        {/* Exclusive Mint Bioluminescent Pearl Pin at Left Ear-Fin Base */}
        {accessory === "biolum_pearl_pin" && (
          <BiolumPearlPinOverlay cx={-68} cy={-48} scale={0.96} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 1 & 7: VELVET_HOVER & GLOW_STEALTH — Iconic Front Hero & Counter-Illumination!
   * ======================================================================== */
  const isStealth = pose === "glow_stealth";
  return (
    <g
      id={`animal-cute-vampire-squid-${pose}`}
      data-pose={pose}
      transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
      stroke={INK}
      strokeWidth={STROKE_W}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Counter-Illumination Soft Downward Light Veil (glow_stealth only, 0 blur!) */}
      {isStealth && (
        <g id="vamp-counter-illumination-glow" stroke="none">
          <ellipse cx={0} cy={48} rx={112} ry={44} fill="#38BDF8" opacity={(0.18 * glowPulse).toFixed(2)} />
          <ellipse cx={0} cy={58} rx={78} ry={26} fill="#7DD3FC" opacity={(0.22 * glowPulse).toFixed(2)} />
        </g>
      )}

      {/* Two Adorable Rounded Ear-Like Mantle Fins */}
      <path
        d={`M -48,-50 C -96,${(-76 - finWave).toFixed(1)} -102,${(-34 - finWave * 0.5).toFixed(1)} -52,-22 Z`}
        fill="#B91C1C"
      />
      <path
        d={`M 48,-50 C 96,${(-76 - finWave).toFixed(1)} 102,${(-34 - finWave * 0.5).toFixed(1)} 52,-22 Z`}
        fill="#B91C1C"
      />

      {/* Plush Velvet-Crimson Mantle & Webbed 8-Arm Umbrella Cloak */}
      <path
        d="M 0,-86 C 54,-82 68,-26 82,58 C 52,44 26,72 0,56 C -26,72 -52,44 -82,58 C -68,-26 -54,-82 0,-86 Z"
        fill={isStealth ? "#7F1D1D" : "#991B1B"}
      />
      {/* Inner deep burgundy cloak shadow rim */}
      <path d="M -68,46 Q 0,18 68,46" fill="none" stroke="#450A0A" strokeWidth={4.5} />
      {/* Soft dome highlight */}
      <path d="M -32,-62 Q 0,-78 30,-62" fill="none" stroke="#DC2626" strokeWidth={4.2} opacity={0.5} />

      {/* Soft Cream Fleshy Cirri Peeking Along Lower Cloak Hem */}
      {[-56, -34, -12, 12, 34, 56].map((cx, i) => (
        <polygon key={i} points={`${cx - 5},56 ${cx},40 ${cx + 5},56`} fill="#FDE68A" stroke={INK} strokeWidth={2} />
      ))}

      {/* Bioluminescent Photophore Dots (intense counter-illumination array in glow_stealth!) */}
      <g id="vamp-photophores" stroke="none" opacity={glowPulse.toFixed(2)}>
        {(isStealth
          ? [
              [-66, 36, 7],
              [-44, 46, 7.5],
              [-22, 52, 8],
              [0, 50, 8],
              [22, 52, 8],
              [44, 46, 7.5],
              [66, 36, 7],
              [-82, -46, 6],
              [82, -46, 6],
              [0, -64, 5.5],
            ]
          : [
              [-48, 28, 5.2],
              [-20, 36, 4.8],
              [20, 36, 4.8],
              [48, 28, 5.2],
              [0, -56, 4.5],
            ]
        ).map(([px, py, pr], i) => (
          <g key={i}>
            {isStealth && <circle cx={px} cy={py} r={pr * 1.9} fill="#38BDF8" opacity={0.32} />}
            <circle cx={px} cy={py} r={pr} fill={isStealth ? "#BAE6FD" : "#38BDF8"} />
          </g>
        ))}
      </g>

      {/* Giant Luminous Sapphire-Cyan Eyes */}
      <VampireEyes lx={-26} rx={26} ey={-14} r={14.5} frame={frame} emotion={emotion} eyeColorMode={eyeColorMode} disableBlink={disableBlink} />

      {/* Gentle Friendly Smile */}
      <path d="M -11,14 Q 0,23 11,14" fill="none" stroke="#FDE68A" strokeWidth={3.2} />

      {/* Exclusive Mint Bioluminescent Pearl Pin at Left Ear-Fin Base */}
      {accessory === "biolum_pearl_pin" && (
        <BiolumPearlPinOverlay cx={-50} cy={-44} scale={0.98} frame={frame} />
      )}
    </g>
  );
};

/* ============================================================================
 * 2. BombardierBeetleSilhouetteHero — Ep 19 / Video 8 Teaser Hero (Bọ cánh cứng pháo thủ)
 *    - Dramatic orange-gold rimmed beetle silhouette (or bright mode) with twin
 *      rear chemical cannon nozzles spraying boiling 100°C pulses (0 blur, 0 emojis!)
 * ========================================================================== */

export const BombardierBeetleSilhouetteHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  variant?: "silhouette" | "bright";
  showJet?: boolean;
}> = ({ x, y, scale = 1, flipX = false, frame, variant = "silhouette", showJet = true }) => {
  const dir = flipX ? -1 : 1;
  const isSil = variant === "silhouette";
  const bodyFill = isSil ? "#1E1B4B" : "#1E3A8A";
  const thoraxFill = isSil ? "#312E81" : "#F97316";
  const strokeCol = isSil ? "#FB923C" : INK;
  const puff = 0.82 + Math.sin(frame * 0.24) * 0.18;

  return (
    <g
      id="v24-bombardier-beetle-silhouette-teaser"
      data-variant={variant}
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 0-blur fiery orange mystery aura */}
      {isSil && (
        <>
          <circle cx={0} cy={0} r={144} fill="#F97316" opacity={0.12} stroke="none" />
          <circle cx={0} cy={0} r={104} fill="#FACC15" opacity={0.14} stroke="none" />
        </>
      )}

      {/* Boiling 100°C Pulsing Chemical Jet Shooting From Rear Cannon! */}
      {showJet && (
        <g transform={`translate(-76, 4) scale(${puff.toFixed(2)})`} stroke="none">
          <path d="M 0,0 L -88,-42 L -68,0 L -88,42 Z" fill="#F97316" opacity={0.45} />
          <circle cx={-54} cy={-16} r={16} fill="#FEF08A" opacity={0.85} />
          <circle cx={-74} cy={2} r={22} fill="#FFFFFF" opacity={0.9} />
          <circle cx={-52} cy={20} r={15} fill="#FB923C" opacity={0.82} />
        </g>
      )}

      {/* 6 Crisp Armored Beetle Legs */}
      <g fill="none" stroke={strokeCol} strokeWidth={5}>
        <path d="M -24,-28 L -46,-58 M 8,-30 L 12,-62 M 38,-24 L 58,-52" />
        <path d="M -24,28 L -46,58 M 8,30 L 12,62 M 38,24 L 58,52" />
      </g>

      {/* Rear Twin Chemical Spray Nozzle Tip */}
      <path d="M -58,-12 L -78,-6 L -78,6 L -58,12 Z" fill="#EF4444" stroke={strokeCol} strokeWidth={3.5} />

      {/* Winged Elytra Abdomen */}
      <ellipse cx={-12} cy={0} rx={58} ry={40} fill={bodyFill} stroke={strokeCol} strokeWidth={4.5} />
      <line x1={-68} y1={0} x2={42} y2={0} stroke={isSil ? "#FACC15" : "#60A5FA"} strokeWidth={3.2} />

      {/* Orange-Gold Thorax & Head */}
      <ellipse cx={50} cy={0} rx={26} ry={24} fill={thoraxFill} stroke={strokeCol} strokeWidth={4.5} />
      <circle cx={78} cy={0} r={17} fill={thoraxFill} stroke={strokeCol} strokeWidth={4} />

      {/* Sweeping Antennae & Glowing Eyes */}
      <path d="M 90,-10 Q 112,-28 124,-18 M 90,10 Q 112,28 124,18" fill="none" stroke={strokeCol} strokeWidth={3.5} />
      <circle cx={82} cy={-6} r={4.5} fill={isSil ? "#FEF08A" : EYE_DARK} stroke="none" />
      <circle cx={82} cy={6} r={4.5} fill={isSil ? "#FEF08A" : EYE_DARK} stroke="none" />
    </g>
  );
};

/* ============================================================================
 * 3. Secondary Flat Vector Deep-Sea & Poll Critters (0 blur, 0 emojis!)
 * ========================================================================== */

/** Ordinary Ink-Spraying Squid (for Beat 23 & Beat 29 comparisons — accessory="none") */
export const CuteOrdinarySquid: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  showBlackInk?: boolean;
}> = ({ x, y, scale = 1, frame, showBlackInk = false }) => {
  const bob = Math.sin(frame * 0.08) * 4;
  return (
    <g
      id="animal-cute-ordinary-squid"
      transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {showBlackInk && (
        <g stroke="none" fill="#020617" opacity={0.85}>
          <circle cx={76} cy={22} r={34} />
          <circle cx={104} cy={8} r={26} />
          <circle cx={96} cy={38} r={22} />
        </g>
      )}
      {/* Pointed triangular squid fins */}
      <polygon points="0,-92 -44,-46 44,-46" fill="#94A3B8" />
      {/* Streamlined torpedo mantle */}
      <path d="M -30,-68 C -36,-22 -32,12 -24,26 L 24,26 C 32,12 36,-22 30,-68 C 16,-84 -16,-84 -30,-68 Z" fill="#CBD5E1" />
      {/* Hanging slender tentacles */}
      <g fill="none" stroke="#64748B" strokeWidth={5}>
        <path d="M -18,26 Q -28,54 -18,78" />
        <path d="M -6,26 Q -10,58 -4,86" />
        <path d="M 6,26 Q 10,58 4,86" />
        <path d="M 18,26 Q 28,54 18,78" />
      </g>
      {/* Simple round eyes */}
      <circle cx={-12} cy={4} r={7.5} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
      <circle cx={-12} cy={4} r={3.5} fill={EYE_DARK} stroke="none" />
      <circle cx={12} cy={4} r={7.5} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
      <circle cx={12} cy={4} r={3.5} fill={EYE_DARK} stroke="none" />
    </g>
  );
};

/** Deep-Sea Predator Shark Silhouette (Beat 19 PREDATOR_AMBUSH & Beat 24 escape diagram) */
export const CuteDeepShark: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  dazzled?: boolean;
}> = ({ x, y, scale = 1, flipX = false, frame, dazzled = false }) => {
  const dir = flipX ? -1 : 1;
  const tailWag = Math.sin(frame * 0.14) * 10;
  return (
    <g
      id="animal-cute-deep-shark"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Tail fin */}
      <path d={`M -112,0 L -158,${(-36 + tailWag).toFixed(1)} L -142,0 L -158,${(30 + tailWag).toFixed(1)} Z`} fill="#334155" />
      {/* Dorsal fin */}
      <path d="M -22,-34 L -8,-84 L 28,-32 Z" fill="#334155" />
      {/* Streamlined body */}
      <path d="M -118,0 C -84,-44 48,-46 118,-4 C 78,34 -46,42 -118,0 Z" fill="#475569" />
      {/* Pale belly & gills */}
      <path d="M -68,14 C -10,32 58,28 104,4" fill="none" stroke="#94A3B8" strokeWidth={5} opacity={0.6} />
      <line x1={26} y1={-10} x2={26} y2={12} stroke="#1E293B" strokeWidth={3} />
      <line x1={36} y1={-8} x2={36} y2={10} stroke="#1E293B" strokeWidth={3} />
      {/* Glowing warning eye or dazzled dizzy X eye! */}
      {dazzled ? (
        <g stroke="#22D3EE" strokeWidth={3.5}>
          <line x1={64} y1={-16} x2={78} y2={-2} />
          <line x1={78} y1={-16} x2={64} y2={-2} />
        </g>
      ) : (
        <>
          <circle cx={72} cy={-9} r={7.5} fill="#EF4444" stroke={INK} strokeWidth={2.5} />
          <circle cx={74} cy={-11} r={2.5} fill="#FEF08A" stroke="none" />
        </>
      )}
    </g>
  );
};

/** Startled Toad spitting out Bombardier Beetle (Beat 46 humor diagram) */
export const CuteGardenToad: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const recoil = Math.sin(frame * 0.22) * 3;
  return (
    <g
      id="animal-cute-garden-toad"
      transform={`translate(${x.toFixed(1)}, ${(y + recoil).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Plump olive-green toad body */}
      <ellipse cx={-12} cy={22} rx={78} ry={54} fill="#65A30D" />
      <ellipse cx={2} cy={38} rx={52} ry={28} fill="#ECFCCB" stroke="none" />
      {/* Wide open shocked mouth on right */}
      <path d="M 30,8 C 68,-4 84,12 78,36 C 58,48 30,42 22,26 Z" fill="#7F1D1D" />
      <path d="M 38,30 Q 58,24 72,32" fill="none" stroke="#FB7185" strokeWidth={7} />
      {/* Bulging shocked frog eyes */}
      <circle cx={14} cy={-32} r={18} fill="#84CC16" />
      <circle cx={16} cy={-32} r={11} fill="#FFFFFF" stroke={INK} strokeWidth={2.8} />
      <circle cx={18} cy={-32} r={4.5} fill={EYE_DARK} stroke="none" />
      <circle cx={42} cy={-26} r={16} fill="#84CC16" />
      <circle cx={44} cy={-26} r={10} fill="#FFFFFF" stroke={INK} strokeWidth={2.8} />
      <circle cx={46} cy={-26} r={4} fill={EYE_DARK} stroke="none" />
      {/* Stubby legs */}
      <path d="M -68,62 L -86,78 L -48,78 Z" fill="#4D7C0F" />
      <path d="M 18,64 L 46,78 L 8,78 Z" fill="#4D7C0F" />
    </g>
  );
};

/** Adorable Photosynthetic Sea Slug — Leaf Sheep (Beat 48–49 Outro Poll candidate #2!) */
export const CuteLeafSheepSlug: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const wiggle = Math.sin(frame * 0.12) * 3;
  return (
    <g
      id="animal-cute-leaf-sheep-slug"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Glowing Solar-Green Leaf Cerata Fanning Across Back! */}
      {[
        [-58, -14, -36],
        [-38, -32, -22],
        [-14, -40, -8],
        [10, -40, 8],
        [34, -30, 22],
        [52, -12, 34],
        [-46, 2, -26],
        [-18, -14, -10],
        [12, -14, 10],
        [40, 2, 26],
      ].map(([lx, ly, rot], idx) => (
        <g key={idx} transform={`translate(${lx}, ${ly}) rotate(${(rot + wiggle * (idx % 2 === 0 ? 1 : -1)).toFixed(1)})`}>
          <path d="M 0,14 C -14,-4 -12,-28 0,-36 C 12,-28 14,-4 0,14 Z" fill={idx % 2 === 0 ? "#22C55E" : "#4ADE80"} />
          <circle cx={0} cy={-28} r={4.2} fill="#F472B6" stroke="none" />
        </g>
      ))}

      {/* Soft Cream Body Cushion */}
      <ellipse cx={-2} cy={22} rx={64} ry={26} fill="#FEF9C3" />

      {/* Adorable White Sheep-Like Face on Right */}
      <ellipse cx={58} cy={10} rx={28} ry={24} fill="#FFFFFF" />
      {/* Cute Twin Rhinophore Ears */}
      <path d="M 48,-10 Q 40,-34 32,-38 M 68,-10 Q 76,-34 84,-38" fill="none" stroke={INK} strokeWidth={5.5} />
      {/* Rosy Cheeks & Bead Eyes */}
      <ellipse cx={46} cy={16} rx={6.5} ry={4} fill="#FDA4AF" opacity={0.65} stroke="none" />
      <ellipse cx={74} cy={16} rx={6.5} ry={4} fill="#FDA4AF" opacity={0.65} stroke="none" />
      <circle cx={52} cy={8} r={4.2} fill={EYE_DARK} stroke="none" />
      <circle cx={68} cy={8} r={4.2} fill={EYE_DARK} stroke="none" />
      <path d="M 55,18 Q 60,23 65,18" fill="none" stroke={INK} strokeWidth={2.6} />
    </g>
  );
};
