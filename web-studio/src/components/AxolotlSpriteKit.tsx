import React from "react";
import {
  computeAnimalBreathScaleY,
  isAnimalBlinking,
  type CreatureEmotion,
} from "./AnimalSpriteKit";

const INK = "#1E293B";
const EYE_DARK = "#0F172A";
const STROKE_W = 3.5;

/* ============================================================================
 * 1. CuteAxolotl — Ambystoma mexicanum (Episode 15 V24.0)
 *    - Signature Palette:
 *      * pink (default): translucent pastel pink (#FBCFE8 / #F9A8D4), 6 vivid
 *        feathery crimson-pink external gill plumes (#EC4899 / #F43F5E),
 *        sparkling round eyes, gentle eternal baby smile, stroke="#1E293B" strokeWidth=3.5
 *      * wild_brown: camouflaged muddy brown-olive (#6B5B45) with moss spots
 *        (#4D5D3B / #3F4D2E) and dusty-rose gills (#9D4E59) for wild lake beats
 *    - Exclusive Micro-Prop: accessory = "lotus_leaf_cap" | "none"
 *      (Small cream-yellow lotus bud nestled on a tiny green leaf tilted atop
 *       head crown — STRICTLY ONLY on protagonist; all peers/wild axolotls MUST
 *       pass accessory="none"!)
 *    - 7 Truly Distinct Poses / Angles:
 *      1. "smile_float":   Front-3/4 adorable float, 6 swaying feathery gills
 *      2. "closeup_smile": Macro close-up portrait (big sparkling eyes, lush gills, optional wink/sad)
 *      3. "swim_side":     Full side profile undulating tail through lake water
 *      4. "vacuum_gulp":   Wide O-mouth creating blue suction vortex to gulp shrimp/worm
 *      5. "injured_calm":  Calm smiling axolotl lifting front arm with clean dashed missing-paw outline (0 gore)
 *      6. "blastema_glow": Luminous pink-emerald Blastema regeneration bud sprouting new finger nubs
 *      7. "top_down_swim": Overhead aerial view showing symmetrical 6 gills, 4 splayed legs & S-tail
 *    - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, compact predictable bounds!
 * ========================================================================== */

export type CuteAxolotlPose =
  | "smile_float"
  | "closeup_smile"
  | "swim_side"
  | "vacuum_gulp"
  | "injured_calm"
  | "blastema_glow"
  | "top_down_swim";

export type AxolotlAccessoryType = "lotus_leaf_cap" | "none";
export type AxolotlColorMorph = "pink" | "wild_brown";

export interface CuteAxolotlProps {
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  pose?: CuteAxolotlPose;
  emotion?: CreatureEmotion;
  colorMorph?: AxolotlColorMorph;
  /** Exclusive protagonist lotus bud cap; wild peers/tank peers MUST pass "none" */
  accessory?: AxolotlAccessoryType;
  wink?: boolean;
  hideEmotionBadge?: boolean;
  /** Optional oxygen bubbles drifting around gills (Beat 3) */
  showOxygenBubbles?: boolean;
}

/** Exclusive micro-prop: tiny cream-yellow lotus bud resting on a green lily-pad leaf */
const LotusLeafCapOverlay: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  rotateDeg?: number;
  frame: number;
}> = ({ cx, cy, scale = 1, rotateDeg = -14, frame }) => {
  const sway = Math.sin(frame * 0.08) * 2.5;
  return (
    <g
      id="animal-accessory-lotus_leaf_cap"
      transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${(rotateDeg + sway).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Tiny fresh green lily pad base */}
      <path d="M -22,4 C -24,-6 -10,-10 0,-8 C 12,-10 24,-4 22,4 C 12,10 -12,10 -22,4 Z" fill="#4ADE80" />
      <path d="M 0,-6 L 2,4" stroke="#15803D" strokeWidth={2} />
      {/* Cream-yellow lotus bud petals */}
      <path d="M -11,1 C -15,-11 -6,-20 0,-23 C 6,-20 15,-11 11,1 Z" fill="#FEF08A" />
      <path d="M -6,1 C -8,-10 -3,-18 0,-22 C 3,-18 8,-10 6,1 Z" fill="#FDE047" />
      <ellipse cx={-3} cy={-10} rx={2.2} ry={5} fill="#FFFFFF" opacity={0.75} stroke="none" />
    </g>
  );
};

interface AxoPalette {
  body: string;
  bodyShade: string;
  belly: string;
  tailFin: string;
  gillStalk: string;
  gillFringe: string;
  cheek: string;
  spots: string[];
}

function getAxoPalette(morph: AxolotlColorMorph): AxoPalette {
  if (morph === "wild_brown") {
    return {
      body: "#786952",
      bodyShade: "#5C4F3D",
      belly: "#B8AD98",
      tailFin: "#8C7D65",
      gillStalk: "#8F4A56",
      gillFringe: "#B05D6B",
      cheek: "#9E6B72",
      spots: ["#4D5D3B", "#3F4D2E", "#4A4031"],
    };
  }
  return {
    body: "#FBCFE8",
    bodyShade: "#F9A8D4",
    belly: "#FDF2F8",
    tailFin: "#F9A8D4",
    gillStalk: "#EC4899",
    gillFringe: "#F43F5E",
    cheek: "#F472B6",
    spots: [],
  };
}

/** 6 lush feathery external gills (3 left + 3 right) swaying organically */
const AxolotlSixGills: React.FC<{
  pal: AxoPalette;
  frame: number;
  spreadX?: number;
  baseY?: number;
  gillScale?: number;
  sideOnly?: boolean;
}> = ({ pal, frame, spreadX = 42, baseY = -36, gillScale = 1, sideOnly = false }) => {
  const wiggle = Math.sin(frame * 0.11) * 4.5;
  const renderBank = (dir: -1 | 1) => (
    <g
      key={dir}
      transform={`translate(${(dir * spreadX).toFixed(1)}, ${baseY.toFixed(1)}) scale(${(dir * gillScale).toFixed(3)}, ${gillScale.toFixed(3)}) rotate(${(dir * wiggle * 0.55).toFixed(1)})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Top branch */}
      <path d="M -6,-10 Q 24,-34 50,-28" fill="none" stroke={INK} strokeWidth={11} />
      <path d="M -6,-10 Q 24,-34 50,-28" fill="none" stroke={pal.gillStalk} strokeWidth={6} />
      <path d="M 14,-24 L 18,-40 M 28,-28 L 35,-43 M 40,-29 L 52,-39" fill="none" stroke={pal.gillFringe} strokeWidth={4.2} />
      {/* Middle branch */}
      <path d="M -2,0 Q 32,-10 58,4" fill="none" stroke={INK} strokeWidth={11} />
      <path d="M -2,0 Q 32,-10 58,4" fill="none" stroke={pal.gillStalk} strokeWidth={6} />
      <path d="M 18,-5 L 26,-19 M 34,-4 L 45,-16 M 46,0 L 60,-7" fill="none" stroke={pal.gillFringe} strokeWidth={4.2} />
      {/* Bottom branch */}
      <path d="M -4,12 Q 26,18 46,34" fill="none" stroke={INK} strokeWidth={10.5} />
      <path d="M -4,12 Q 26,18 46,34" fill="none" stroke={pal.gillStalk} strokeWidth={5.6} />
      <path d="M 16,16 L 26,6 M 28,22 L 41,15 M 38,28 L 52,27" fill="none" stroke={pal.gillFringe} strokeWidth={4} />
    </g>
  );

  return (
    <g id="axolotl-six-feathery-gills">
      {renderBank(-1)}
      {!sideOnly && renderBank(1)}
    </g>
  );
};

/** Sparkling axolotl eyes + signature wide gentle smile */
const AxolotlFace: React.FC<{
  pal: AxoPalette;
  eyeSpread: number;
  eyeY: number;
  eyeR: number;
  mouthY: number;
  emotion: CreatureEmotion;
  frame: number;
  wink?: boolean;
  openGulp?: boolean;
}> = ({ pal, eyeSpread, eyeY, eyeR, mouthY, emotion, frame, wink = false, openGulp = false }) => {
  const blinking = !openGulp && isAnimalBlinking(frame, 37);
  const isSad = emotion === "scared";

  return (
    <g id="axolotl-face">
      {/* Rosy pastel cheeks */}
      <ellipse cx={-eyeSpread - eyeR * 1.15} cy={eyeY + eyeR * 1.1} rx={eyeR * 1.25} ry={eyeR * 0.72} fill={pal.cheek} opacity={0.48} stroke="none" />
      <ellipse cx={eyeSpread + eyeR * 1.15} cy={eyeY + eyeR * 1.1} rx={eyeR * 1.25} ry={eyeR * 0.72} fill={pal.cheek} opacity={0.48} stroke="none" />

      {/* Eyes */}
      {blinking || emotion === "sleepy" ? (
        <g fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round">
          <path d={`M ${-eyeSpread - eyeR},${eyeY} Q ${-eyeSpread},${eyeY + eyeR * 0.75} ${-eyeSpread + eyeR},${eyeY}`} />
          <path d={`M ${eyeSpread - eyeR},${eyeY} Q ${eyeSpread},${eyeY + eyeR * 0.75} ${eyeSpread + eyeR},${eyeY}`} />
        </g>
      ) : (
        <g>
          {/* Left eye */}
          <circle cx={-eyeSpread} cy={eyeY} r={eyeR} fill={EYE_DARK} stroke="none" />
          <circle cx={-eyeSpread - eyeR * 0.28} cy={eyeY - eyeR * 0.3} r={Math.max(2, eyeR * 0.36)} fill="#FFFFFF" stroke="none" />
          <circle cx={-eyeSpread + eyeR * 0.3} cy={eyeY + eyeR * 0.28} r={Math.max(1.2, eyeR * 0.18)} fill="#FFFFFF" stroke="none" />
          {/* Right eye or playful wink */}
          {wink ? (
            <path
              d={`M ${eyeSpread - eyeR},${eyeY + 1} Q ${eyeSpread},${eyeY - eyeR * 0.95} ${eyeSpread + eyeR},${eyeY + 1}`}
              fill="none"
              stroke={INK}
              strokeWidth={3.8}
              strokeLinecap="round"
            />
          ) : (
            <>
              <circle cx={eyeSpread} cy={eyeY} r={eyeR} fill={EYE_DARK} stroke="none" />
              <circle cx={eyeSpread - eyeR * 0.28} cy={eyeY - eyeR * 0.3} r={Math.max(2, eyeR * 0.36)} fill="#FFFFFF" stroke="none" />
              <circle cx={eyeSpread + eyeR * 0.3} cy={eyeY + eyeR * 0.28} r={Math.max(1.2, eyeR * 0.18)} fill="#FFFFFF" stroke="none" />
            </>
          )}
          {isSad && (
            <g fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round">
              <path d={`M ${-eyeSpread - eyeR},${eyeY - eyeR * 1.4} L ${-eyeSpread + eyeR * 0.7},${eyeY - eyeR * 1.75}`} />
              <path d={`M ${eyeSpread + eyeR},${eyeY - eyeR * 1.4} L ${eyeSpread - eyeR * 0.7},${eyeY - eyeR * 1.75}`} />
            </g>
          )}
        </g>
      )}

      {/* Signature wide gentle baby-like Axolotl mouth (or O-mouth gulp!) */}
      {openGulp ? (
        <g>
          <ellipse cx={0} cy={mouthY + 4} rx={16} ry={18} fill="#9D174D" stroke={INK} strokeWidth={3.4} />
          <ellipse cx={0} cy={mouthY + 11} rx={9} ry={5} fill="#FB7185" stroke="none" />
        </g>
      ) : isSad ? (
        <path
          d={`M -16,${mouthY + 4} Q 0,${mouthY - 2} 16,${mouthY + 4}`}
          fill="none"
          stroke={INK}
          strokeWidth={3.2}
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M -22,${mouthY - 2} Q 0,${mouthY + 12} 22,${mouthY - 2}`}
          fill="none"
          stroke={INK}
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

export const CuteAxolotl: React.FC<CuteAxolotlProps> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  pose = "smile_float",
  emotion = "happy",
  colorMorph = "pink",
  accessory = "none",
  wink = false,
  showOxygenBubbles = false,
}) => {
  const pal = getAxoPalette(colorMorph);
  const dir = flipX ? -1 : 1;
  const bob = pose === "top_down_swim" ? Math.sin(frame * 0.08) * 4 : Math.sin(frame * 0.075) * 6;
  const breathY = computeAnimalBreathScaleY(frame, 29);
  const tailWag = Math.sin(frame * 0.12) * 8;

  /* ==========================================================================
   * POSE 7: TOP_DOWN_SWIM — Overhead Aerial View (Swimming Right with S-Tail!)
   * ======================================================================== */
  if (pose === "top_down_swim") {
    const sCurve = Math.sin(frame * 0.13) * 14;
    const paddle = Math.sin(frame * 0.16) * 6;
    return (
      <g
        id="animal-cute-axolotl-top_down_swim"
        data-pose="top_down_swim"
        data-morph={colorMorph}
        transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Translucent S-curving dorsal fin tail stretching left */}
        <path
          d={`M -34,0 C -72,${(-22 + sCurve * 0.5).toFixed(1)} -108,${(22 - sCurve * 0.7).toFixed(1)} -144,${(sCurve).toFixed(1)} C -112,${(-16 - sCurve * 0.4).toFixed(1)} -72,${(24 + sCurve * 0.4).toFixed(1)} -34,0 Z`}
          fill={pal.tailFin}
          fillOpacity={0.86}
        />
        <path
          d={`M -34,0 Q -88,${(sCurve * 0.6).toFixed(1)} -138,${(sCurve).toFixed(1)}`}
          fill="none"
          stroke={pal.bodyShade}
          strokeWidth={4}
        />

        {/* 4 Splayed Stubby Legs paddling outward */}
        <g stroke={INK} strokeWidth={3.2}>
          {/* Front Left & Right */}
          <path d={`M 18,-22 L ${(26 + paddle).toFixed(1)},-52 M ${(26 + paddle).toFixed(1)},-52 L ${(19 + paddle).toFixed(1)},-60 M ${(26 + paddle).toFixed(1)},-52 L ${(29 + paddle).toFixed(1)},-62 M ${(26 + paddle).toFixed(1)},-52 L ${(36 + paddle).toFixed(1)},-57`} stroke={pal.bodyShade} strokeWidth={9} />
          <path d={`M 18,-22 L ${(26 + paddle).toFixed(1)},-52 M ${(26 + paddle).toFixed(1)},-52 L ${(19 + paddle).toFixed(1)},-60 M ${(26 + paddle).toFixed(1)},-52 L ${(29 + paddle).toFixed(1)},-62 M ${(26 + paddle).toFixed(1)},-52 L ${(36 + paddle).toFixed(1)},-57`} stroke={INK} strokeWidth={3} />
          <path d={`M 18,22 L ${(26 - paddle).toFixed(1)},52 M ${(26 - paddle).toFixed(1)},52 L ${(19 - paddle).toFixed(1)},60 M ${(26 - paddle).toFixed(1)},52 L ${(29 - paddle).toFixed(1)},62 M ${(26 - paddle).toFixed(1)},52 L ${(36 - paddle).toFixed(1)},57`} stroke={pal.bodyShade} strokeWidth={9} />
          <path d={`M 18,22 L ${(26 - paddle).toFixed(1)},52 M ${(26 - paddle).toFixed(1)},52 L ${(19 - paddle).toFixed(1)},60 M ${(26 - paddle).toFixed(1)},52 L ${(29 - paddle).toFixed(1)},62 M ${(26 - paddle).toFixed(1)},52 L ${(36 - paddle).toFixed(1)},57`} stroke={INK} strokeWidth={3} />
          {/* Rear Left & Right */}
          <path d={`M -26,-20 L ${(-38 - paddle).toFixed(1)},-48`} stroke={pal.bodyShade} strokeWidth={9} />
          <path d={`M -26,-20 L ${(-38 - paddle).toFixed(1)},-48`} stroke={INK} strokeWidth={3} />
          <path d={`M -26,20 L ${(-38 + paddle).toFixed(1)},48`} stroke={pal.bodyShade} strokeWidth={9} />
          <path d={`M -26,20 L ${(-38 + paddle).toFixed(1)},48`} stroke={INK} strokeWidth={3} />
        </g>

        {/* Streamlined Top-Down Torso */}
        <ellipse cx={-4} cy={0} rx={52} ry={26} fill={pal.body} />
        <line x1={-44} y1={0} x2={34} y2={0} stroke={pal.bodyShade} strokeWidth={3} opacity={0.6} />

        {/* 6 Symmetrical Feathery External Gills fanning up & down like a crown */}
        <g id="axolotl-six-feathery-gills" strokeLinecap="round">
          {[-1, 1].map((side) => (
            <g key={side} transform={`translate(34, ${side * 22}) scale(1, ${side})`}>
              <path d="M -10,0 Q -26,28 -44,44" fill="none" stroke={pal.gillStalk} strokeWidth={6} />
              <path d="M -2,2 Q -8,36 -18,54" fill="none" stroke={pal.gillStalk} strokeWidth={6.5} />
              <path d="M 8,0 Q 14,32 10,48" fill="none" stroke={pal.gillStalk} strokeWidth={6} />
              <path d="M -26,26 L -38,24 M -36,36 L -48,38 M -10,32 L -22,36 M -14,44 L -26,48 M 10,24 L 22,28 M 11,38 L 22,42" fill="none" stroke={pal.gillFringe} strokeWidth={3.5} />
            </g>
          ))}
        </g>

        {/* Broad Rounded Overhead Head */}
        <ellipse cx={58} cy={0} rx={36} ry={34} fill={pal.body} />
        {pal.spots.length > 0 && (
          <g stroke="none" opacity={0.68}>
            <circle cx={46} cy={-12} r={6} fill={pal.spots[0]} />
            <circle cx={-12} cy={8} r={7} fill={pal.spots[1]} />
            <circle cx={8} cy={-10} r={5.5} fill={pal.spots[0]} />
          </g>
        )}
        {/* Overhead sparkling eyes */}
        <circle cx={74} cy={-16} r={5.5} fill={EYE_DARK} stroke="none" />
        <circle cx={76} cy={-17.5} r={2} fill="#FFFFFF" stroke="none" />
        <circle cx={74} cy={16} r={5.5} fill={EYE_DARK} stroke="none" />
        <circle cx={76} cy={14.5} r={2} fill="#FFFFFF" stroke="none" />

        {/* Optional sparkling oxygen bubbles drawn into gills */}
        {showOxygenBubbles && (
          <g id="axolotl-gill-oxygen-bubbles" stroke="none">
            {[
              [12, -74],
              [38, -68],
              [54, -56],
              [14, 74],
              [40, 68],
              [56, 56],
            ].map(([bx, by], i) => {
              const drift = Math.sin(frame * 0.14 + i * 1.1) * 6;
              return (
                <circle
                  key={i}
                  cx={bx + drift}
                  cy={by + (by < 0 ? 1 : -1) * ((frame * 0.8 + i * 7) % 14)}
                  r={5.5 - (i % 2) * 1.5}
                  fill="#7DD3FC"
                  opacity={0.85}
                />
              );
            })}
          </g>
        )}

        {accessory === "lotus_leaf_cap" && (
          <LotusLeafCapOverlay cx={46} cy={-2} scale={0.78} rotateDeg={18} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 2: CLOSEUP_SMILE — Macro Portrait (Lush Gills + Big Sparkling Eyes!)
   * ======================================================================== */
  if (pose === "closeup_smile") {
    return (
      <g
        id="animal-cute-axolotl-closeup_smile"
        data-pose="closeup_smile"
        data-morph={colorMorph}
        transform={`translate(${x.toFixed(1)}, ${(y + bob * 0.8).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx={0} cy={-6} r={106} fill={pal.bodyShade} opacity={0.14} stroke="none" />

        {/* Subtle shoulder peek at bottom */}
        <path d="M -52,32 C -46,64 46,64 52,32 Z" fill={pal.body} />
        <ellipse cx={0} cy={46} rx={32} ry={12} fill={pal.belly} stroke="none" opacity={0.85} />

        {/* 6 Extra-Lush Feathery Gills */}
        <AxolotlSixGills pal={pal} frame={frame} spreadX={58} baseY={-8} gillScale={1.18} />

        {/* Large Adorable Head */}
        <g transform={`scale(1, ${breathY.toFixed(4)})`}>
          <ellipse cx={0} cy={-6} rx={68} ry={52} fill={pal.body} />
          <path d="M -38,-40 Q 0,-52 38,-40" fill="none" stroke="#FFFFFF" strokeWidth={5.5} opacity={0.55} />
          {pal.spots.length > 0 && (
            <g stroke="none" opacity={0.62}>
              <circle cx={-34} cy={-28} r={8} fill={pal.spots[0]} />
              <circle cx={30} cy={-32} r={7} fill={pal.spots[1]} />
              <circle cx={4} cy={-40} r={6} fill={pal.spots[2]} />
            </g>
          )}
          <AxolotlFace
            pal={pal}
            eyeSpread={28}
            eyeY={-12}
            eyeR={9.2}
            mouthY={14}
            emotion={emotion}
            frame={frame}
            wink={wink}
          />
        </g>

        {accessory === "lotus_leaf_cap" && (
          <LotusLeafCapOverlay cx={-20} cy={-56} scale={0.95} rotateDeg={-16} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 3: SWIM_SIDE — Full Side Profile Gliding Gracefully Through Water!
   * ======================================================================== */
  if (pose === "swim_side") {
    const legKick = Math.sin(frame * 0.16) * 8;
    return (
      <g
        id="animal-cute-axolotl-swim_side"
        data-pose="swim_side"
        data-morph={colorMorph}
        transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Long Translucent Undulating Dorsal-Fin Tail */}
        <path
          d={`M -30,14 C -74,24 -116,${(8 + tailWag).toFixed(1)} -146,${(-16 + tailWag).toFixed(1)} C -114,${(-34 + tailWag * 0.6).toFixed(1)} -70,-22 -28,-12 Z`}
          fill={pal.tailFin}
          fillOpacity={0.86}
        />
        <path
          d={`M -34,2 Q -88,${(2 + tailWag * 0.5).toFixed(1)} -136,${(-12 + tailWag).toFixed(1)}`}
          fill="none"
          stroke={pal.bodyShade}
          strokeWidth={4}
        />

        {/* Rear & Front Stubby Legs */}
        <path d={`M -26,20 L ${(-36 + legKick).toFixed(1)},48 L ${(-44 + legKick).toFixed(1)},50`} fill="none" stroke={INK} strokeWidth={11} />
        <path d={`M -26,20 L ${(-36 + legKick).toFixed(1)},48 L ${(-44 + legKick).toFixed(1)},50`} fill="none" stroke={pal.bodyShade} strokeWidth={5.5} />
        <path d={`M 26,22 L ${(20 - legKick).toFixed(1)},50 L ${(28 - legKick).toFixed(1)},52`} fill="none" stroke={INK} strokeWidth={11} />
        <path d={`M 26,22 L ${(20 - legKick).toFixed(1)},50 L ${(28 - legKick).toFixed(1)},52`} fill="none" stroke={pal.bodyShade} strokeWidth={5.5} />

        {/* Streamlined Side Torso */}
        <path
          d="M -42,6 C -42,-22 6,-28 46,-18 C 72,-12 78,12 58,26 C 24,36 -38,32 -42,6 Z"
          fill={pal.body}
        />
        <ellipse cx={6} cy={18} rx={36} ry={10} fill={pal.belly} stroke="none" opacity={0.82} />
        {pal.spots.length > 0 && (
          <g stroke="none" opacity={0.68}>
            <circle cx={-16} cy={-6} r={7} fill={pal.spots[0]} />
            <circle cx={10} cy={-12} r={8} fill={pal.spots[1]} />
            <circle cx={34} cy={-6} r={6} fill={pal.spots[2]} />
          </g>
        )}

        {/* Swept-Back Side Feathery Gill Plumes */}
        <AxolotlSixGills pal={pal} frame={frame} spreadX={-44} baseY={-16} gillScale={0.86} sideOnly={true} />

        {/* Cute Side-Profile Smiling Head */}
        <ellipse cx={64} cy={-12} rx={38} ry={30} fill={pal.body} />
        <ellipse cx={74} cy={-2} rx={8} ry={5} fill={pal.cheek} opacity={0.5} stroke="none" />
        <circle cx={78} cy={-18} r={6.5} fill={EYE_DARK} stroke="none" />
        <circle cx={80} cy={-20} r={2.3} fill="#FFFFFF" stroke="none" />
        <path d="M 64,-2 Q 82,8 96,-4" fill="none" stroke={INK} strokeWidth={3.4} />

        {accessory === "lotus_leaf_cap" && (
          <LotusLeafCapOverlay cx={56} cy={-42} scale={0.82} rotateDeg={-8} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 1, 4, 5, 6: FRONT-3/4 HEROES (smile_float, vacuum_gulp, injured_calm, blastema_glow)
   * ======================================================================== */
  const isGulp = pose === "vacuum_gulp";
  const isInjured = pose === "injured_calm";
  const isBlastema = pose === "blastema_glow";
  const budPulse = 1 + Math.sin(frame * 0.16) * 0.1;

  return (
    <g
      id={`animal-cute-axolotl-${pose}`}
      data-pose={pose}
      data-morph={colorMorph}
      transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={STROKE_W}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Curled Translucent Tail peeking cleanly to the left (compact x >= -114!) */}
      <path
        d={`M -34,30 C -76,38 -102,${(18 + tailWag * 0.5).toFixed(1)} -112,${(-10 + tailWag * 0.6).toFixed(1)} C -86,${(-16 + tailWag * 0.4).toFixed(1)} -64,4 -32,12 Z`}
        fill={pal.tailFin}
        fillOpacity={0.86}
      />

      {/* Plump Cute Front-3/4 Body */}
      <g transform={`scale(1, ${breathY.toFixed(4)})`}>
        <path
          d="M -44,24 C -46,-2 -28,-14 0,-14 C 28,-14 46,-2 44,24 C 42,50 -42,50 -44,24 Z"
          fill={pal.body}
        />
        <ellipse cx={0} cy={24} rx={28} ry={18} fill={pal.belly} stroke="none" opacity={0.82} />
        {pal.spots.length > 0 && (
          <g stroke="none" opacity={0.65}>
            <circle cx={-26} cy={14} r={6.5} fill={pal.spots[0]} />
            <circle cx={24} cy={18} r={6} fill={pal.spots[1]} />
            <circle cx={-12} cy={34} r={5} fill={pal.spots[2]} />
          </g>
        )}

        {/* Rear Stubby Feet */}
        <path d="M -26,44 L -36,62 L -44,64 M -36,62 L -31,68" fill="none" stroke={INK} strokeWidth={9.5} />
        <path d="M -26,44 L -36,62 L -44,64 M -36,62 L -31,68" fill="none" stroke={pal.bodyShade} strokeWidth={4.5} />
        <path d="M 26,44 L 36,62 L 44,64 M 36,62 L 31,68" fill="none" stroke={INK} strokeWidth={9.5} />
        <path d="M 26,44 L 36,62 L 44,64 M 36,62 L 31,68" fill="none" stroke={pal.bodyShade} strokeWidth={4.5} />

        {/* Left Front Little Arm (waving gently or normal) */}
        <path d="M -38,14 L -56,28 L -64,26 M -56,28 L -58,36" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M -38,14 L -56,28 L -64,26 M -56,28 L -58,36" fill="none" stroke={pal.body} strokeWidth={5} />

        {/* Right Front Arm — Normal, Injured (clean dashed missing segment), or Blastema Glow! */}
        {isInjured ? (
          <g id="axolotl-injured-limb-clean">
            {/* Clean short stump */}
            <path d="M 38,14 L 54,4" fill="none" stroke={INK} strokeWidth={11} />
            <path d="M 38,14 L 54,4" fill="none" stroke={pal.body} strokeWidth={5.5} />
            {/* Clean scientific dashed outline of missing paw (0 gore!) */}
            <path
              d="M 56,2 L 76,-10 M 76,-10 L 86,-16 M 76,-10 L 88,-6 M 76,-10 L 82,2"
              fill="none"
              stroke="#38BDF8"
              strokeWidth={3.2}
              strokeDasharray="5 5"
            />
            <circle cx={68} cy={-4} r={22} fill="none" stroke="#FACC15" strokeWidth={2.8} strokeDasharray="7 5" />
          </g>
        ) : isBlastema ? (
          <g id="axolotl-blastema-glow-bud">
            {/* Short arm base */}
            <path d="M 38,14 L 56,4" fill="none" stroke={INK} strokeWidth={11} />
            <path d="M 38,14 L 56,4" fill="none" stroke={pal.body} strokeWidth={5.5} />
            {/* Radiant Concentric Pink-Emerald Blastema Regeneration Bud (0 blur!) */}
            <g transform={`translate(66, -2) scale(${budPulse.toFixed(3)})`}>
              <circle cx={0} cy={0} r={34} fill="#34D399" opacity={0.18} stroke="none" />
              <circle cx={0} cy={0} r={22} fill="#F472B6" opacity={0.28} stroke="none" />
              <path
                d="M -10,4 C -6,-10 10,-16 20,-10 C 26,-6 22,8 12,12 C 4,14 -8,10 -10,4 Z"
                fill="#34D399"
                stroke={INK}
                strokeWidth={3}
              />
              {/* Tiny sprouting translucent finger nubs */}
              <path d="M 18,-10 L 28,-16 M 22,-2 L 33,-4 M 18,6 L 28,10" fill="none" stroke="#A7F3D0" strokeWidth={4.2} />
              <circle cx={6} cy={-2} r={5} fill="#FEF08A" stroke="none" />
            </g>
          </g>
        ) : (
          <g>
            <path d="M 38,14 L 56,28 L 64,26 M 56,28 L 58,36" fill="none" stroke={INK} strokeWidth={10} />
            <path d="M 38,14 L 56,28 L 64,26 M 56,28 L 58,36" fill="none" stroke={pal.body} strokeWidth={5} />
          </g>
        )}

        {/* 6 Feathery External Gills */}
        <AxolotlSixGills pal={pal} frame={frame} spreadX={44} baseY={-30} gillScale={0.94} />

        {/* Wide Rounded Adorable Head */}
        <ellipse cx={0} cy={-28} rx={52} ry={38} fill={pal.body} />
        <path d="M -26,-54 Q 0,-62 26,-54" fill="none" stroke="#FFFFFF" strokeWidth={4.5} opacity={0.52} />
        {pal.spots.length > 0 && (
          <g stroke="none" opacity={0.62}>
            <circle cx={-24} cy={-44} r={6.5} fill={pal.spots[0]} />
            <circle cx={22} cy={-46} r={6} fill={pal.spots[1]} />
          </g>
        )}

        <AxolotlFace
          pal={pal}
          eyeSpread={21}
          eyeY={-32}
          eyeR={6.8}
          mouthY={-14}
          emotion={emotion}
          frame={frame}
          wink={wink}
          openGulp={isGulp}
        />

        {/* Vacuum Suction Vortex Lines & Tiny Shrimp being gulped in vacuum_gulp pose! */}
        {isGulp && (
          <g id="axolotl-vacuum-vortex" strokeLinecap="round">
            {[0, 1, 2].map((ri) => {
              const pull = ((frame * 2.2 + ri * 18) % 54);
              const rx = 24 + (54 - pull) * 0.45;
              return (
                <path
                  key={ri}
                  d={`M ${64 + 54 - pull},${-24 - ri * 6} Q ${38 + (54 - pull) * 0.5},${-14} ${14},${-10}`}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth={3.5}
                  strokeDasharray="10 8"
                  opacity={(0.4 + (pull / 54) * 0.5).toFixed(2)}
                />
              );
            })}
            <polygon points="22,-10 38,-18 38,-2" fill="#38BDF8" stroke="none" />
            {/* Comedic tiny orange shrimp flying into suction stream */}
            <g transform={`translate(${(118 - ((frame * 2.4) % 58)).toFixed(1)}, -16) rotate(-14)`}>
              <path d="M -10,0 C -8,-10 8,-10 12,0 C 8,6 -6,6 -10,0 Z" fill="#FB923C" stroke={INK} strokeWidth={2.5} />
              <circle cx={-5} cy={-2} r={2} fill={EYE_DARK} stroke="none" />
            </g>
          </g>
        )}
      </g>

      {/* Exclusive Protagonist Lotus Bud Cap (compact height -> top at y ≈ -96!) */}
      {accessory === "lotus_leaf_cap" && (
        <LotusLeafCapOverlay cx={-16} cy={-66} scale={0.82} rotateDeg={-14} frame={frame} />
      )}
    </g>
  );
};

/* ============================================================================
 * 2. PlatypusSilhouetteHero — Ep16 / Video 6 Teaser Hero (Thú mỏ vịt — UV Glow!)
 *    - Compact centered geometry: x in [-142..+142], y in [-78..+72] (0% overflow!)
 *    - Iconic flat wide duck bill, streamlined body, broad flat beaver tail,
 *      webbed feet (optional crimson venom spur highlight), neon blue-green
 *      UV biofluorescence (#2DD4BF / #38BDF8)!
 * ========================================================================== */

export const PlatypusSilhouetteHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  variant?: "uv_glow" | "silhouette" | "pastel";
  showUvBeam?: boolean;
  showElectroWaves?: boolean;
  showVenomSpur?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  variant = "uv_glow",
  showUvBeam = false,
  showElectroWaves = false,
  showVenomSpur = false,
}) => {
  const dir = flipX ? -1 : 1;
  const bob = Math.sin(frame * 0.075) * 5;
  const wavePulse = (frame * 1.8) % 44;

  const isUv = variant === "uv_glow";
  const isPastel = variant === "pastel";
  const bodyFill = isPastel ? "#92400E" : isUv ? "#0D9488" : "#1E293B";
  const bodyHighlight = isPastel ? "#B45309" : isUv ? "#2DD4BF" : "#334155";
  const billFill = isPastel ? "#475569" : isUv ? "#38BDF8" : "#0F172A";
  const strokeCol = isPastel ? INK : isUv ? "#5EEAD4" : "#38BDF8";
  const eyeCol = isPastel ? "#FFFFFF" : "#FEF08A";

  return (
    <g
      id="v24-platypus-silhouette-teaser"
      data-variant={variant}
      transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Optional Purple UV Light Beam shining from above (Beat 51) */}
      {showUvBeam && (
        <g id="platypus-uv-beam" stroke="none">
          <polygon points="-58,-155 58,-155 155,75 -155,75" fill="#A855F7" opacity={0.18} />
          <polygon points="-32,-155 32,-155 102,75 -102,75" fill="#C084FC" opacity={0.16} />
        </g>
      )}

      {/* 0-blur layered neon cyan-teal biofluorescence aura */}
      {isUv && (
        <g stroke="none">
          <ellipse cx={0} cy={2} rx={148} ry={84} fill="#2DD4BF" opacity={0.14} />
          <ellipse cx={0} cy={2} rx={116} ry={62} fill="#38BDF8" opacity={0.18} />
        </g>
      )}

      {/* Iconic Broad Flat Beaver-Like Paddle Tail (Left) */}
      <path
        d="M -46,8 C -86,2 -124,-6 -138,12 C -144,26 -124,42 -84,38 C -62,36 -48,28 -42,22 Z"
        fill={bodyFill}
        stroke={strokeCol}
        strokeWidth={4.5}
      />
      <path
        d="M -62,14 L -116,18 M -76,26 L -122,26"
        fill="none"
        stroke={bodyHighlight}
        strokeWidth={2.8}
        opacity={0.75}
      />

      {/* Webbed Front & Rear Feet */}
      <g stroke={strokeCol} strokeWidth={3.8} fill={billFill}>
        <path d="M -32,34 L -50,58 L -34,62 L -20,56 L -16,38 Z" />
        <path d="M 28,34 L 46,60 L 30,64 L 16,56 L 14,38 Z" />
      </g>

      {/* Optional Glowing Crimson Venom Spur Highlight on Rear Foot */}
      {showVenomSpur && (
        <g id="platypus-venom-spur-mark" transform="translate(-44, 52)">
          <circle cx={0} cy={0} r={18} fill="#EF4444" opacity={0.28} stroke="none" />
          <polygon points="-4,-2 -18,12 -2,8" fill="#EF4444" stroke="#FEF08A" strokeWidth={2.4} />
        </g>
      )}

      {/* Sleek Streamlined Mammal Body */}
      <path
        d="M -54,14 C -54,-26 -14,-46 34,-40 C 66,-36 86,-16 86,10 C 86,36 52,44 6,44 C -36,44 -54,32 -54,14 Z"
        fill={bodyFill}
        stroke={strokeCol}
        strokeWidth={4.8}
      />
      {/* Biofluorescent Dorsal Sheen */}
      <path
        d="M -34,-12 C -8,-30 30,-32 62,-18"
        fill="none"
        stroke={bodyHighlight}
        strokeWidth={7}
        opacity={0.72}
      />

      {/* Iconic Wide Flat Duck Bill (Right) */}
      <path
        d="M 78,-12 C 108,-18 136,-10 142,4 C 144,18 124,26 94,24 L 74,18 Z"
        fill={billFill}
        stroke={strokeCol}
        strokeWidth={4.4}
      />
      {/* Nostril dots & subtle bill groove */}
      <circle cx={114} cy={-2} r={2.8} fill={strokeCol} stroke="none" />
      <path d="M 86,10 Q 112,14 134,8" fill="none" stroke={strokeCol} strokeWidth={2.5} opacity={0.7} />

      {/* Sparkling Eye */}
      <circle cx={60} cy={-16} r={6.8} fill={eyeCol} stroke={INK} strokeWidth={2.2} />
      {isPastel && <circle cx={61.5} cy={-16} r={3.4} fill={EYE_DARK} stroke="none" />}
      <circle cx={58} cy={-18} r={2} fill="#FFFFFF" stroke="none" />

      {/* Optional Electro-Reception Radar Arcs radiating from Duck Bill (Beat 50) */}
      {showElectroWaves && (
        <g id="platypus-electro-radar" fill="none" stroke="#38BDF8" strokeWidth={3.6}>
          {[0, 1, 2].map((wi) => {
            const rad = 18 + ((wavePulse + wi * 16) % 48);
            const op = Math.max(0.15, 1 - rad / 66);
            return (
              <path
                key={wi}
                d={`M ${(132 + rad * 0.4).toFixed(1)},${(-rad * 0.65).toFixed(1)} A ${rad.toFixed(1)},${rad.toFixed(1)} 0 0,1 ${(132 + rad * 0.4).toFixed(1)},${(rad * 0.65).toFixed(1)}`}
                opacity={op.toFixed(2)}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 3. Secondary Lake & Comparison Sprites (0 blur, bold #1E293B stroke!)
 *    - CuteTilapiaFish: Invasive carp/tilapia predator (Beats 6 & 28)
 *    - CuteOrdinarySalamander: Land-dwelling adult salamander without gills (Beat 20)
 * ========================================================================== */

export const CuteTilapiaFish: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  silhouette?: boolean;
  mouthOpen?: boolean;
}> = ({ x, y, scale = 1, flipX = false, frame, silhouette = false, mouthOpen = false }) => {
  const dir = flipX ? -1 : 1;
  const wag = Math.sin(frame * 0.2) * 8;
  const bodyFill = silhouette ? "#0F172A" : "#64748B";
  const finFill = silhouette ? "#020617" : "#475569";
  const strokeCol = silhouette ? "#334155" : INK;

  return (
    <g
      id="animal-cute-tilapia-fish"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={strokeCol}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Tail fin */}
      <path d={`M -78,0 L -126,${(-38 + wag).toFixed(1)} L -112,0 L -126,${(38 + wag).toFixed(1)} Z`} fill={finFill} />
      {/* Spiny Invasive Tilapia Dorsal Fin */}
      <path d="M -54,-36 L -34,-68 L -14,-54 L 8,-72 L 28,-52 L 46,-62 L 54,-30 Z" fill={finFill} />
      <path d="M -22,38 L 12,64 L 28,36 Z" fill={finFill} />
      {/* Chunky Predator Body */}
      <path
        d={
          mouthOpen
            ? "M -84,0 C -62,-54 24,-60 94,-22 L 50,4 L 96,26 C 28,60 -58,52 -84,0 Z"
            : "M -84,0 C -62,-54 24,-60 96,0 C 24,60 -62,54 -84,0 Z"
        }
        fill={bodyFill}
      />
      {!silhouette && (
        <g stroke="#334155" strokeWidth={4} opacity={0.5}>
          <path d="M -38,-36 Q -44,0 -36,36" fill="none" />
          <path d="M -8,-44 Q -14,0 -6,42" fill="none" />
          <path d="M 22,-42 Q 16,0 24,38" fill="none" />
        </g>
      )}
      <circle cx={48} cy={-16} r={10} fill={silhouette ? "#EF4444" : "#FEF08A"} stroke={strokeCol} strokeWidth={3} />
      {!silhouette && <circle cx={51} cy={-16} r={4.5} fill={EYE_DARK} stroke="none" />}
    </g>
  );
};

export const CuteOrdinarySalamander: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const bob = Math.sin(frame * 0.08) * 3;
  return (
    <g
      id="animal-cute-ordinary-salamander"
      transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Sweeping terrestrial black-gold spotted salamander (NO external gills!) */}
      <path d="M -38,14 C -82,22 -114,4 -128,-16 C -98,-20 -66,0 -34,0 Z" fill="#1E293B" />
      {/* 4 Sturdy Land Legs */}
      <path d="M -22,18 L -32,46 L -40,48 M 28,18 L 38,46 L 46,48" fill="none" stroke={INK} strokeWidth={10} />
      <path d="M -22,18 L -32,46 L -40,48 M 28,18 L 38,46 L 46,48" fill="none" stroke="#334155" strokeWidth={5} />
      {/* Body + Smooth Land Head (No Gills) */}
      <path d="M -44,8 C -44,-18 14,-24 58,-12 C 84,-4 86,20 56,26 C 14,32 -44,28 -44,8 Z" fill="#1E293B" />
      {/* Bright Yellow Warning Spots */}
      <g fill="#FACC15" stroke="none">
        <circle cx={-18} cy={-4} r={7.5} />
        <circle cx={8} cy={-8} r={8.5} />
        <circle cx={34} cy={-4} r={7} />
        <circle cx={-48} cy={8} r={5.5} />
        <circle cx={-78} cy={6} r={4.5} />
      </g>
      <circle cx={66} cy={-2} r={5.2} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
      <circle cx={67.5} cy={-2} r={2.4} fill={EYE_DARK} stroke="none" />
      <path d="M 56,12 Q 70,18 80,10" fill="none" stroke="#94A3B8" strokeWidth={2.6} />
    </g>
  );
};
