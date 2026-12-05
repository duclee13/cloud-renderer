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
 * 1. CutePlatypus — Ornithorhynchus anatinus (Episode 16 / Video 5 Hóa Ra Vậy — V24.0)
 *    - Signature Palette:
 *      * Warm waterproof chocolate-brown fur (#6D4C3D / #4E342E), soft cream-tan
 *        belly (#D7B899), sleek rubbery slate duck bill (#475569 / #64748B),
 *        wide webbed feet, flat beaver-like tail, bold stroke="#1E293B" strokeWidth=3.5
 *      * UV Biofluorescence mode (pose="uv_glow"): fur shifts to luminous
 *        blue-green cyan-teal (#2DD4BF / #0D9488 / #99F6E4) under UV light!
 *    - Exclusive Micro-Prop: accessory = "eucalyptus_leaf_badge" | "none"
 *      (Pair of tiny mint-green Australian eucalyptus leaves tucked neatly beside
 *       the head crown — STRICTLY ONLY on protagonist; museum specimens, mothers,
 *       rivals, or reference sprites MUST pass accessory="none"!)
 *    - 7 Truly Distinct Poses / Angles (ANTI-MONOTONY):
 *      1. "curious_float":  Front-3/4 adorable float on water, slight curious head tilt
 *      2. "closeup_bill":   Macro close-up portrait highlighting rubbery bill + blue sensors
 *      3. "blind_dive":     Underwater dive with eyes, ears & nostrils SEALED SHUT + cyan radar waves
 *      4. "spur_defense":   Side defensive posture lifting hind foot showing sharp red-violet venomous spur
 *      5. "uv_glow":        Biofluorescent blue-green glow under purple UV light beam
 *      6. "burrow_curl":    Cozy curled posture inside earthen burrow (optional eggs or belly milk groove)
 *      7. "top_down_swim":  Overhead aerial view rowing wide webbed forepaws & steering flat tail
 *    - Strictly 0 blur, 0 drop-shadow, 0 foreignObject, compact predictable bounds!
 * ========================================================================== */

export type CutePlatypusPose =
  | "curious_float"
  | "closeup_bill"
  | "blind_dive"
  | "spur_defense"
  | "uv_glow"
  | "burrow_curl"
  | "top_down_swim";

export type PlatypusAccessoryType = "eucalyptus_leaf_badge" | "none";

export interface CutePlatypusProps {
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  pose?: CutePlatypusPose;
  emotion?: CreatureEmotion;
  /** Exclusive protagonist mint eucalyptus leaf badge; non-protagonists MUST pass "none" */
  accessory?: PlatypusAccessoryType;
  /** Show 2 ivory-white leathery eggs beside curled platypus (Beat 15) */
  showEggs?: boolean;
  /** Show glowing clean milk droplets beading on belly fur groove (Beat 17) */
  showMilkGroove?: boolean;
  /** Show puffed cheeks storing shrimp/worms (Beat 20) */
  puffedCheeks?: boolean;
  /** Show tiny glistening insulation air bubbles around double coat (Beat 23) */
  showAirBubbles?: boolean;
  /** Show overhead purple UV light beam cone (Beat 25, 56) */
  showUvBeam?: boolean;
  /** Show bright cyan electroreceptor sensor dots on bill (Beat 6, 8) */
  showBillSensors?: boolean;
  /** Playful raised brow / curious sparkles (Beat 43, 54) */
  curiousSparkles?: boolean;
  /** Gentle waving webbed forepaw (Beat 51, 56) */
  wavePaw?: boolean;
  /** Tightly sealed eyes, ears & nostrils for underwater blind diving (Beat 7 top_down_swim) */
  closedTight?: boolean;
}

/** Exclusive micro-prop: compact pair of mint-green Australian eucalyptus leaves (0 blur) */
const EucalyptusLeafBadgeOverlay: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  rotateDeg?: number;
  frame: number;
}> = ({ cx, cy, scale = 1, rotateDeg = -12, frame }) => {
  const sway = Math.sin(frame * 0.08) * 2.2;
  return (
    <g
      id="animal-accessory-eucalyptus_leaf_badge"
      transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${(rotateDeg + sway).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Tiny woody eucalyptus twig */}
      <path d="M -2,6 Q 0,-2 3,-6" fill="none" stroke="#78350F" strokeWidth={2.8} />
      {/* Left broader mint-green eucalyptus leaf */}
      <path d="M -2,2 C -18,-2 -24,-14 -14,-22 C -4,-18 2,-8 -2,2 Z" fill="#34D399" />
      <path d="M -4,-2 L -13,-15" fill="none" stroke="#065F46" strokeWidth={1.8} />
      {/* Right slender pale-mint eucalyptus leaf */}
      <path d="M 1,0 C 14,-4 22,-14 14,-21 C 5,-18 -1,-8 1,0 Z" fill="#6EE7B7" />
      <path d="M 3,-3 L 12,-14" fill="none" stroke="#047857" strokeWidth={1.8} />
      {/* Tiny dewdrop highlight */}
      <circle cx={-10} cy={-12} r={2.2} fill="#ECFDF5" stroke="none" />
    </g>
  );
};

interface PlatypusColors {
  furMain: string;
  furDark: string;
  furHighlight: string;
  belly: string;
  billMain: string;
  billLight: string;
  billStroke: string;
  webFoot: string;
  tailMain: string;
  tailStripe: string;
  cheek: string;
}

function getPlatypusPalette(isUv: boolean): PlatypusColors {
  if (isUv) {
    return {
      furMain: "#0D9488",
      furDark: "#0F766E",
      furHighlight: "#5EEAD4",
      belly: "#99F6E4",
      billMain: "#0EA5E9",
      billLight: "#7DD3FC",
      billStroke: "#2DD4BF",
      webFoot: "#14B8A6",
      tailMain: "#0F766E",
      tailStripe: "#5EEAD4",
      cheek: "#A7F3D0",
    };
  }
  return {
    furMain: "#6D4C3D",
    furDark: "#4E342E",
    furHighlight: "#8D6E63",
    belly: "#D7B899",
    billMain: "#475569",
    billLight: "#64748B",
    billStroke: INK,
    webFoot: "#5C4033",
    tailMain: "#5D4037",
    tailStripe: "#3E2723",
    cheek: "#FDA4AF",
  };
}

/** Expressive sparkling eyes for CutePlatypus (or sealed shut for blind_dive!) */
const PlatypusEyes: React.FC<{
  lx: number;
  rx: number;
  ey: number;
  r: number;
  frame: number;
  emotion?: CreatureEmotion;
  closedTight?: boolean;
  isUv?: boolean;
  raisedBrow?: boolean;
}> = ({ lx, rx, ey, r, frame, emotion = "happy", closedTight = false, isUv = false, raisedBrow = false }) => {
  const blinking = !closedTight && isAnimalBlinking(frame, 37);
  if (closedTight) {
    // Tightly sealed skin folds over eyes while blind-diving!
    return (
      <g id="platypus-eyes-sealed" fill="none" stroke={isUv ? "#CCFBF1" : INK} strokeWidth={3.8} strokeLinecap="round">
        <path d={`M ${lx - r * 1.15},${ey} Q ${lx},${ey + r * 0.9} ${lx + r * 1.15},${ey}`} />
        <path d={`M ${rx - r * 1.15},${ey} Q ${rx},${ey + r * 0.9} ${rx + r * 1.15},${ey}`} />
        {/* Sealed tiny ear-slit lines behind eyes */}
        <line x1={lx - r * 2.1} y1={ey + 3} x2={lx - r * 1.4} y2={ey + 1} strokeWidth={2.6} opacity={0.75} />
        <line x1={rx + r * 1.4} y1={ey + 1} x2={rx + r * 2.1} y2={ey + 3} strokeWidth={2.6} opacity={0.75} />
      </g>
    );
  }
  if (blinking || emotion === "sleepy") {
    return (
      <g fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round">
        <path d={`M ${lx - r},${ey} Q ${lx},${ey + r * 0.65} ${lx + r},${ey}`} />
        <path d={`M ${rx - r},${ey} Q ${rx},${ey + r * 0.65} ${rx + r},${ey}`} />
      </g>
    );
  }
  const pupilFill = isUv ? "#083344" : EYE_DARK;
  return (
    <g id="platypus-eyes-open">
      {/* Subtle warm eyelids / brows */}
      {raisedBrow && (
        <g fill="none" stroke={isUv ? "#CCFBF1" : "#3E2723"} strokeWidth={3} strokeLinecap="round">
          <path d={`M ${lx - r},${ey - r * 1.7} Q ${lx},${ey - r * 2.3} ${lx + r},${ey - r * 1.5}`} />
          <path d={`M ${rx - r},${ey - r * 1.5} Q ${rx},${ey - r * 2.1} ${rx + r},${ey - r * 1.6}`} />
        </g>
      )}
      {emotion === "scared" && (
        <g fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round">
          <line x1={lx - r} y1={ey - r * 1.2} x2={lx + r * 0.6} y2={ey - r * 1.8} />
          <line x1={rx - r * 0.6} y1={ey - r * 1.8} x2={rx + r} y2={ey - r * 1.2} />
        </g>
      )}
      {/* Left eye */}
      <circle cx={lx} cy={ey} r={r} fill={pupilFill} stroke="none" />
      <circle cx={lx - r * 0.3} cy={ey - r * 0.32} r={Math.max(2, r * 0.36)} fill="#FFFFFF" stroke="none" />
      <circle cx={lx + r * 0.28} cy={ey + r * 0.24} r={Math.max(1.2, r * 0.18)} fill={isUv ? "#5EEAD4" : "#FFFFFF"} stroke="none" />
      {/* Right eye */}
      <circle cx={rx} cy={ey} r={r} fill={pupilFill} stroke="none" />
      <circle cx={rx - r * 0.3} cy={ey - r * 0.32} r={Math.max(2, r * 0.36)} fill="#FFFFFF" stroke="none" />
      <circle cx={rx + r * 0.28} cy={ey + r * 0.24} r={Math.max(1.2, r * 0.18)} fill={isUv ? "#5EEAD4" : "#FFFFFF"} stroke="none" />
    </g>
  );
};

export const CutePlatypus: React.FC<CutePlatypusProps> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  pose = "curious_float",
  emotion = "happy",
  accessory = "none",
  showEggs = false,
  showMilkGroove = false,
  puffedCheeks = false,
  showAirBubbles = false,
  showUvBeam = false,
  showBillSensors = false,
  curiousSparkles = false,
  wavePaw = false,
  closedTight = false,
}) => {
  const dir = flipX ? -1 : 1;
  const isUv = pose === "uv_glow";
  const pal = getPlatypusPalette(isUv);
  const breathY = computeAnimalBreathScaleY(frame, 17);
  const bob = pose === "burrow_curl" || pose === "top_down_swim" ? 0 : Math.sin(frame * 0.075) * 6;
  const paddle = Math.sin(frame * 0.16) * 7;
  const radarPhase = (frame * 2.2) % 90;

  /* ==========================================================================
   * POSE 7: TOP_DOWN_SWIM — Aerial overhead view paddling webbed paws & flat tail
   * ======================================================================== */
  if (pose === "top_down_swim") {
    const tailWag = Math.sin(frame * 0.15) * 14;
    const armRow = Math.sin(frame * 0.18) * 12;
    return (
      <g
        id="animal-cute-platypus-top_down_swim"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Crisp expanding swimming wake ripples (0 blur) */}
        <g fill="none" stroke="#BAE6FD" strokeWidth={2.8} opacity={0.45}>
          <path d={`M -115,-42 Q -152,0 -115,42`} />
          <path d={`M -145,-62 Q -192,0 -145,62`} opacity={0.3} />
        </g>

        {/* Flat Broad Beaver Tail steering left */}
        <path
          d={`M -48,0 C -84,${(-26 + tailWag * 0.5).toFixed(1)} -144,${(-24 + tailWag).toFixed(1)} -156,${tailWag.toFixed(1)} C -144,${(24 + tailWag).toFixed(1)} -84,${(26 + tailWag * 0.5).toFixed(1)} -48,0 Z`}
          fill={pal.tailMain}
        />
        <path
          d={`M -72,${(-8 + tailWag * 0.3).toFixed(1)} L -132,${(8 + tailWag * 0.85).toFixed(1)} M -72,${(8 + tailWag * 0.3).toFixed(1)} L -132,${(-8 + tailWag * 0.85).toFixed(1)}`}
          fill="none"
          stroke={pal.tailStripe}
          strokeWidth={2.5}
          opacity={0.7}
        />

        {/* Rear Webbed Hind Feet */}
        <path d={`M -42,-36 C -64,-54 -76,-48 -68,-32 L -46,-24 Z`} fill={pal.webFoot} />
        <path d={`M -42,36 C -64,54 -76,48 -68,32 L -46,24 Z`} fill={pal.webFoot} />

        {/* Wide Rowing Webbed Front Flippers */}
        <path
          d={`M 26,-38 C ${(46 + armRow).toFixed(1)},-84 ${(16 + armRow * 0.6).toFixed(1)},-92 -6,-62 L 6,-36 Z`}
          fill={pal.webFoot}
        />
        <path
          d={`M 26,38 C ${(46 - armRow).toFixed(1)},84 ${(16 - armRow * 0.6).toFixed(1)},92 -6,62 L 6,36 Z`}
          fill={pal.webFoot}
        />

        {/* Streamlined Waterproof Chocolate-Brown Body */}
        <ellipse cx={0} cy={0} rx={76} ry={46} fill={pal.furMain} />
        <ellipse cx={-6} cy={0} rx={54} ry={28} fill={pal.furHighlight} opacity={0.45} stroke="none" />

        {/* Broad Sleek Rubbery Duck Bill facing right */}
        <path
          d="M 64,-22 C 98,-32 136,-24 140,0 C 136,24 98,32 64,22 Z"
          fill={pal.billMain}
        />
        <path d="M 74,-12 C 102,-18 124,-12 128,0 C 124,12 102,18 74,12" fill="none" stroke={pal.billLight} strokeWidth={3} opacity={0.8} />
        {/* Nostrils atop bill (tightly sealed slits when closedTight=true!) */}
        {closedTight ? (
          <g id="platypus-topdown-nostrils-sealed" stroke={EYE_DARK} strokeWidth={3.2} strokeLinecap="round">
            <line x1={112} y1={-7} x2={121} y2={-7} />
            <line x1={112} y1={7} x2={121} y2={7} />
          </g>
        ) : (
          <>
            <ellipse cx={116} cy={-7} rx={4} ry={2.4} fill={EYE_DARK} stroke="none" />
            <ellipse cx={116} cy={7} rx={4} ry={2.4} fill={EYE_DARK} stroke="none" />
          </>
        )}

        {/* Top-down eyes (or tightly sealed eye & ear folds when diving blind on Beat 7!) */}
        {closedTight ? (
          <g id="platypus-eyes-sealed" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round">
            {/* Tightly shut eyelid skin folds */}
            <path d="M 47,-19 Q 54,-13 61,-19" />
            <path d="M 47,19 Q 54,13 61,19" />
            {/* Tightly sealed ear slits behind eyes */}
            <line x1={34} y1={-25} x2={43} y2={-23} strokeWidth={2.8} opacity={0.85} />
            <line x1={34} y1={25} x2={43} y2={23} strokeWidth={2.8} opacity={0.85} />
          </g>
        ) : (
          <g id="platypus-eyes-open">
            <circle cx={54} cy={-18} r={5.5} fill={EYE_DARK} stroke="none" />
            <circle cx={56} cy={-20} r={2} fill="#FFFFFF" stroke="none" />
            <circle cx={54} cy={18} r={5.5} fill={EYE_DARK} stroke="none" />
            <circle cx={56} cy={16} r={2} fill="#FFFFFF" stroke="none" />
          </g>
        )}

        {/* Optional double-coat insulated air bubbles (Beat 23) */}
        {showAirBubbles && (
          <g id="platypus-coat-air-bubbles" fill="#E0F2FE" fillOpacity={0.7} stroke="#38BDF8" strokeWidth={2}>
            {[
              [-36, -50, 7],
              [4, -56, 5.5],
              [44, -46, 6.5],
              [-28, 52, 6],
              [14, 56, 7],
              [48, 44, 5],
            ].map(([bx, by, br], idx) => (
              <circle
                key={idx}
                cx={bx + Math.sin(frame * 0.12 + idx) * 4}
                cy={by + Math.cos(frame * 0.1 + idx) * 3}
                r={br}
              />
            ))}
          </g>
        )}

        {/* Exclusive Mint Eucalyptus Leaf Badge */}
        {accessory === "eucalyptus_leaf_badge" && (
          <EucalyptusLeafBadgeOverlay cx={26} cy={-16} scale={0.95} rotateDeg={-18} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 2: CLOSEUP_BILL — Macro Portrait Focusing on Rubbery Duck Bill & Sensors
   * ======================================================================== */
  if (pose === "closeup_bill") {
    const headTilt = Math.sin(frame * 0.05) * 2.2;
    const sensorPulse = 0.55 + 0.45 * Math.sin(frame * 0.18);
    return (
      <g
        id="animal-cute-platypus-closeup_bill"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) rotate(${headTilt.toFixed(2)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Rounded Plush Shoulders & Fluffy Fur Torso */}
        <path
          d="M -96,84 C -102,16 -72,-32 0,-36 C 72,-32 102,16 96,84 Z"
          fill={pal.furMain}
        />
        <ellipse cx={0} cy={52} rx={58} ry={34} fill={pal.belly} stroke="none" />

        {/* Big Adorable Round Head */}
        <ellipse cx={0} cy={-26} rx={84} ry={66} fill={pal.furMain} />
        {/* Soft highlight tuft on forehead */}
        <path d="M -22,-84 Q 0,-96 18,-82" fill="none" stroke={pal.furHighlight} strokeWidth={4} />

        {/* Optional Puffed Cheeks Full of Shrimp/Worms (Beat 20) */}
        {puffedCheeks && (
          <g id="platypus-puffed-cheeks">
            <circle cx={-66} cy={4} r={28} fill={pal.furHighlight} stroke={INK} strokeWidth={3.2} />
            <circle cx={66} cy={4} r={28} fill={pal.furHighlight} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={-66} cy={10} rx={14} ry={8} fill={pal.cheek} opacity={0.62} stroke="none" />
            <ellipse cx={66} cy={10} rx={14} ry={8} fill={pal.cheek} opacity={0.62} stroke="none" />
          </g>
        )}

        {/* Rosy pastel cheeks */}
        {!puffedCheeks && (
          <>
            <ellipse cx={-54} cy={-10} rx={13} ry={7.5} fill={pal.cheek} opacity={0.5} stroke="none" />
            <ellipse cx={54} cy={-10} rx={13} ry={7.5} fill={pal.cheek} opacity={0.5} stroke="none" />
          </>
        )}

        {/* Expressive Sparkling Eyes */}
        <PlatypusEyes lx={-34} rx={34} ey={-34} r={9.5} frame={frame} emotion={emotion} raisedBrow={curiousSparkles} />

        {/* Hero Macro Feature: Wide Soft Rubbery Duck Bill! */}
        <path
          d="M -46,-14 C -68,14 -64,52 0,56 C 64,52 68,14 46,-14 C 24,-22 -24,-22 -46,-14 Z"
          fill={pal.billMain}
        />
        {/* Soft rubbery specular sheen & lip groove */}
        <path d="M -38,-4 C -50,14 -44,36 0,40 C 44,36 50,14 38,-4" fill="none" stroke={pal.billLight} strokeWidth={4} opacity={0.85} />
        <path d="M -32,32 Q 0,44 32,32" fill="none" stroke={INK} strokeWidth={3.2} />
        {/* Pair of cute nostrils */}
        <ellipse cx={-13} cy={8} rx={4.5} ry={3} fill={EYE_DARK} stroke="none" />
        <ellipse cx={13} cy={8} rx={4.5} ry={3} fill={EYE_DARK} stroke="none" />

        {/* Glowing Cyan Electroreceptor Sensor Dots across rubbery bill! */}
        {(showBillSensors || true) && (
          <g id="platypus-bill-electro-dots" stroke="none" opacity={(showBillSensors ? sensorPulse : 0.45).toFixed(2)}>
            {[
              [-36, 12],
              [-24, 24],
              [-8, 28],
              [8, 28],
              [24, 24],
              [36, 12],
              [-28, 2],
              [28, 2],
              [0, 18],
            ].map(([dx, dy], i) => (
              <circle key={i} cx={dx} cy={dy} r={showBillSensors ? 3.8 : 2.6} fill={i % 2 === 0 ? "#38BDF8" : "#FACC15"} />
            ))}
          </g>
        )}

        {/* Curious Golden Sparkles / Question Motes (Beat 43, 54) */}
        {curiousSparkles && (
          <g id="platypus-curious-sparkles" stroke="none">
            {[
              [-112, -62],
              [114, -56],
              [98, 26],
            ].map(([sx, sy], i) => {
              const s = 0.78 + Math.sin(frame * 0.14 + i * 1.6) * 0.22;
              return (
                <g key={i} transform={`translate(${sx}, ${sy}) scale(${s.toFixed(2)})`}>
                  <path d="M 0,-12 L 3.5,-3.5 L 12,0 L 3.5,3.5 L 0,12 L -3.5,3.5 L -12,0 L -3.5,-3.5 Z" fill="#FACC15" />
                </g>
              );
            })}
          </g>
        )}

        {/* Exclusive Mint Eucalyptus Leaf Badge */}
        {accessory === "eucalyptus_leaf_badge" && (
          <EucalyptusLeafBadgeOverlay cx={-34} cy={-86} scale={1.08} rotateDeg={-18} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 3: BLIND_DIVE — Underwater Dive Eyes/Ears/Nostrils SEALED + Cyan Electro-Radar!
   * ======================================================================== */
  if (pose === "blind_dive") {
    return (
      <g
        id="animal-cute-platypus-blind_dive"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) rotate(10) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Expanding Cyan Electro-Reception Radar Arcs Radiating From Bill! */}
        <g id="platypus-blind-dive-radar" fill="none" stroke="#38BDF8">
          {[0, 30, 60].map((offset, idx) => {
            const rad = 42 + ((radarPhase + offset) % 90);
            const alpha = Math.max(0.15, 1 - (rad - 42) / 96);
            return (
              <path
                key={idx}
                d={`M ${(118 + rad * 0.55).toFixed(1)},${(-rad * 0.52).toFixed(1)} A ${rad.toFixed(1)},${rad.toFixed(1)} 0 0,1 ${(118 + rad * 0.55).toFixed(1)},${(rad * 0.52).toFixed(1)}`}
                strokeWidth={4.2}
                opacity={alpha.toFixed(2)}
              />
            );
          })}
        </g>

        {/* Flat Beaver Tail trailing left */}
        <path d="M -68,14 C -112,2 -156,12 -166,28 C -152,48 -108,52 -66,34 Z" fill={pal.tailMain} />
        <path d="M -90,22 L -144,32 M -92,34 L -142,20" fill="none" stroke={pal.tailStripe} strokeWidth={2.4} opacity={0.7} />

        {/* Streamlined Diving Body */}
        <ellipse cx={-6} cy={14} rx={78} ry={44} fill={pal.furMain} />
        <path d="M -52,32 Q -4,52 44,34" fill="none" stroke={pal.belly} strokeWidth={12} opacity={0.85} />

        {/* Swept Webbed Paws */}
        <path d={`M 18,38 C 6,66 ${(26 + paddle).toFixed(1)},74 44,50 Z`} fill={pal.webFoot} />
        <path d="M -52,34 C -68,56 -52,66 -34,44 Z" fill={pal.webFoot} />

        {/* Diving Head */}
        <ellipse cx={64} cy={0} rx={48} ry={38} fill={pal.furMain} />
        {/* Sealed Eyes + Ear Slit */}
        <PlatypusEyes lx={54} rx={78} ey={-6} r={7.5} frame={frame} closedTight={true} />

        {/* Extended Sleek Duck Bill with Sealed Nostrils + Glowing Sensor Grid */}
        <path
          d="M 96,-14 C 132,-18 162,-6 160,12 C 156,28 122,30 92,22 Z"
          fill={pal.billMain}
        />
        {/* Sealed nostril dashes */}
        <line x1={124} y1={-1} x2={132} y2={0} stroke={EYE_DARK} strokeWidth={3} />
        {/* Glowing cyan sensor nodes along bill rim */}
        <g stroke="none" fill="#38BDF8">
          <circle cx={114} cy={10} r={3.5} />
          <circle cx={130} cy={12} r={3.5} />
          <circle cx={146} cy={10} r={3.5} />
          <circle cx={122} cy={4} r={2.8} fill="#FACC15" />
          <circle cx={138} cy={4} r={2.8} fill="#FACC15" />
        </g>

        {/* Exclusive Mint Eucalyptus Leaf Badge */}
        {accessory === "eucalyptus_leaf_badge" && (
          <EucalyptusLeafBadgeOverlay cx={46} cy={-38} scale={0.92} rotateDeg={-22} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 4: SPUR_DEFENSE — Side Stance Lifting Hind Leg with Glowing Venom Spur!
   * ======================================================================== */
  if (pose === "spur_defense") {
    const spurPulse = 1 + Math.sin(frame * 0.2) * 0.14;
    return (
      <g
        id="animal-cute-platypus-spur_defense"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${(y + bob * 0.6).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Flat Beaver Tail arched behind */}
        <path d="M -56,16 C -98,-4 -148,0 -160,20 C -148,44 -98,48 -54,32 Z" fill={pal.tailMain} />
        <path d="M -82,16 L -136,28 M -84,28 L -134,14" fill="none" stroke={pal.tailStripe} strokeWidth={2.5} opacity={0.75} />

        {/* Body leaning alertly */}
        <ellipse cx={-2} cy={12} rx={78} ry={48} fill={pal.furMain} />
        <ellipse cx={6} cy={30} rx={52} ry={22} fill={pal.belly} stroke="none" />

        {/* Planted Front Webbed Paw */}
        <path d="M 30,44 C 24,68 48,74 62,56 L 52,42 Z" fill={pal.webFoot} />

        {/* Raised Rear Hind Foot Showing Sharp Venomous Ankle Spur! */}
        <g id="platypus-venom-spur-highlight" transform="translate(-44, 42) rotate(-18)">
          <path d="M -16,-6 C -34,14 -24,38 4,34 L 22,12 Z" fill={pal.webFoot} />
          {/* Pulsing Red-Violet Venom Warning Rings (0 blur) */}
          <g transform={`translate(-22, 18) scale(${spurPulse.toFixed(3)})`} stroke="none">
            <circle cx={0} cy={0} r={30} fill="#EF4444" opacity={0.22} />
            <circle cx={0} cy={0} r={19} fill="#A855F7" opacity={0.34} />
          </g>
          {/* Sharp Curved 1.5 cm Venomous Spur */}
          <path d="M -12,10 L -38,24 L -14,24 Z" fill="#FEF08A" stroke="#DC2626" strokeWidth={3.2} />
          <circle cx={-38} cy={24} r={4.5} fill="#EF4444" stroke="none" />
        </g>

        {/* Alert Head Turning Slightly Back */}
        <ellipse cx={66} cy={-16} rx={48} ry={40} fill={pal.furMain} />
        <PlatypusEyes lx={54} rx={82} ey={-22} r={7.5} frame={frame} emotion="scared" />

        {/* Rubbery Duck Bill */}
        <path d="M 98,-20 C 134,-22 158,-8 154,10 C 148,26 116,26 92,16 Z" fill={pal.billMain} />
        <path d="M 108,8 Q 130,14 148,6" fill="none" stroke={INK} strokeWidth={2.8} />

        {/* Exclusive Mint Eucalyptus Leaf Badge */}
        {accessory === "eucalyptus_leaf_badge" && (
          <EucalyptusLeafBadgeOverlay cx={50} cy={-56} scale={0.94} rotateDeg={-16} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 6: BURROW_CURL — Cozy Curled Posture in Earthen Burrow (Eggs / Milk Groove)
   * ======================================================================== */
  if (pose === "burrow_curl") {
    if (showMilkGroove) {
      // Beat 17 dedicated nursing-belly framing: mother's head & duck bill rest far upper-left
      // facing AWAY from her exposed warm cream abdomen so glowing milk beads strictly along
      // the belly fur grooves (> 94 local units away from bill — zero ambiguity with mouth!)
      return (
        <g
          id="animal-cute-platypus-burrow_curl"
          data-pose={pose}
          data-milk-zone="belly-only"
          transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
          stroke={INK}
          strokeWidth={STROKE_W}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Cozy Beaver Tail tucked gently behind lower-left hip */}
          <path d="M -78,24 C -114,56 -72,82 -14,74 C -46,60 -68,42 -68,18 Z" fill={pal.tailMain} />

          {/* Wide Curled Torso angled to expose soft warm cream belly on right */}
          <ellipse cx={18} cy={14} rx={92} ry={62} fill={pal.furMain} />
          <ellipse cx={32} cy={22} rx={68} ry={42} fill={pal.belly} stroke="none" />

          {/* Subtle soft belly-fur texture tufts framing the abdomen */}
          <g fill="none" stroke="#B08D6A" strokeWidth={2.4} opacity={0.65}>
            <path d="M -22,10 Q -12,18 -2,12" />
            <path d="M 68,6 Q 78,14 86,8" />
            <path d="M 10,52 Q 26,58 44,52" />
          </g>

          {/* Glowing Clean Milk Grooves & Droplets Beading Strictly on Belly Fur (x >= 2, y >= 14) */}
          <g id="platypus-belly-milk-groove">
            <path d="M -6,14 Q 32,28 72,12" fill="none" stroke="#F8FAFC" strokeWidth={7} opacity={0.88} />
            <path d="M 2,34 Q 34,48 68,32" fill="none" stroke="#E0F2FE" strokeWidth={5.5} opacity={0.82} />
            {[
              [4, 18],
              [26, 26],
              [48, 24],
              [66, 16],
              [18, 42],
              [46, 40],
            ].map(([mx, my], idx) => {
              const glow = 0.75 + Math.sin(frame * 0.14 + idx) * 0.25;
              return (
                <g key={idx} transform={`translate(${mx}, ${my})`} opacity={glow.toFixed(2)}>
                  <circle cx={0} cy={0} r={9} fill="#BAE6FD" opacity={0.35} stroke="none" />
                  <path d="M 0,-7 C 4,-1 5,2 5,4 A 5,5 0 1,1 -5,4 C -5,2 -4,-1 0,-7 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth={2} />
                </g>
              );
            })}
          </g>

          {/* Mother's Head Resting Comfortably Far Upper-Left, Facing LEFT Away From Belly */}
          <ellipse cx={-66} cy={-30} rx={44} ry={36} fill={pal.furMain} />
          <PlatypusEyes lx={-82} rx={-56} ey={-34} r={6.8} frame={frame} emotion="sleepy" />
          <ellipse cx={-84} cy={-20} rx={7} ry={4.5} fill={pal.cheek} opacity={0.48} stroke="none" />

          {/* Rubbery Duck Bill Pointing Far Left (x in [-140, -90], >= 94px away from belly milk!) */}
          <path d="M -98,-26 C -126,-28 -144,-14 -140,2 C -134,16 -108,16 -90,4 Z" fill={pal.billMain} />
          <ellipse cx={-120} cy={-10} rx={3.4} ry={2.2} fill={EYE_DARK} stroke="none" />

          {accessory === "eucalyptus_leaf_badge" && (
            <EucalyptusLeafBadgeOverlay cx={-64} cy={-68} scale={0.94} rotateDeg={-16} frame={frame} />
          )}
        </g>
      );
    }

    return (
      <g
        id="animal-cute-platypus-burrow_curl"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Cozy Curled Beaver Tail Wrapping Forward */}
        <path d="M -74,16 C -112,56 -48,86 18,68 C -16,58 -52,44 -58,10 Z" fill={pal.tailMain} />

        {/* Soft Curled Round Fur Body */}
        <ellipse cx={-6} cy={12} rx={84} ry={58} fill={pal.furMain} />
        {/* Warm Cream Belly Fur Patch */}
        <ellipse cx={8} cy={28} rx={56} ry={34} fill={pal.belly} stroke="none" />

        {/* Curled Head Resting Comfortably */}
        <ellipse cx={-44} cy={-26} rx={48} ry={40} fill={pal.furMain} />
        <PlatypusEyes lx={-58} rx={-30} ey={-30} r={7.2} frame={frame} emotion={emotion} />
        <ellipse cx={-64} cy={-16} rx={8} ry={5} fill={pal.cheek} opacity={0.48} stroke="none" />

        {/* Tucked Rubbery Duck Bill */}
        <path d="M -12,-24 C 18,-26 38,-10 34,8 C 28,24 2,24 -18,12 Z" fill={pal.billMain} />
        <ellipse cx={12} cy={-6} rx={3.5} ry={2.2} fill={EYE_DARK} stroke="none" />

        {/* Optional 2 Ivory-White Leathery Monotreme Eggs Nestled Warmly (Beat 15!) */}
        {showEggs && (
          <g id="platypus-burrow-eggs" transform="translate(56, 36)">
            <ellipse cx={-16} cy={8} rx={20} ry={24} transform="rotate(-10 -16 8)" fill="#FFFBEB" stroke={INK} strokeWidth={3.5} />
            <ellipse cx={-20} cy={0} rx={5} ry={8} fill="#FFFFFF" opacity={0.8} stroke="none" />
            <ellipse cx={20} cy={12} rx={19} ry={23} transform="rotate(14 20 12)" fill="#FEF3C7" stroke={INK} strokeWidth={3.5} />
            <ellipse cx={16} cy={4} rx={5} ry={8} fill="#FFFFFF" opacity={0.8} stroke="none" />
          </g>
        )}

        {/* Exclusive Mint Eucalyptus Leaf Badge (ONLY when accessory === "eucalyptus_leaf_badge"!) */}
        {accessory === "eucalyptus_leaf_badge" && (
          <EucalyptusLeafBadgeOverlay cx={-54} cy={-66} scale={0.94} rotateDeg={-16} frame={frame} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 1 & 5: CURIOUS_FLOAT & UV_GLOW — Iconic Front-3/4 Hero Platypus!
   * ======================================================================== */
  const headTilt = pose === "curious_float" ? -4 + Math.sin(frame * 0.06) * 2.5 : Math.sin(frame * 0.05) * 1.8;
  const waveAngle = wavePaw ? -36 + Math.sin(frame * 0.24) * 16 : 0;

  return (
    <g
      id={`animal-cute-platypus-${pose}`}
      data-pose={pose}
      transform={`translate(${x.toFixed(1)}, ${(y + bob).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
      stroke={isUv ? "#042F2E" : INK}
      strokeWidth={STROKE_W}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* UV Biofluorescence Overhead Cone & Concentric 0-Blur Glow Rings */}
      {isUv && (
        <g id="platypus-uv-biofluorescence-aura" stroke="none">
          {showUvBeam && (
            <polygon points="-76,-250 76,-250 185,115 -185,115" fill="#A855F7" opacity={0.14} />
          )}
          <circle cx={0} cy={0} r={144} fill="#2DD4BF" opacity={0.14} />
          <circle cx={0} cy={0} r={108} fill="#5EEAD4" opacity={0.16} />
          {/* Luminous teal-cyan dust motes */}
          {[
            [-112, -48],
            [116, -42],
            [-98, 52],
            [106, 48],
          ].map(([mx, my], idx) => (
            <circle
              key={idx}
              cx={mx}
              cy={my + Math.sin(frame * 0.1 + idx) * 8}
              r={4.5}
              fill={idx % 2 === 0 ? "#5EEAD4" : "#38BDF8"}
              opacity={0.75}
            />
          ))}
        </g>
      )}

      {/* Flat Beaver Tail Peeking Out Left */}
      <path d="M -52,22 C -98,10 -138,24 -144,44 C -132,64 -92,66 -50,48 Z" fill={pal.tailMain} />
      <path d="M -72,30 L -120,46 M -74,44 L -118,28" fill="none" stroke={pal.tailStripe} strokeWidth={2.5} opacity={0.7} />

      {/* Plump Waterproof Torso & Soft Belly */}
      <ellipse cx={0} cy={22} rx={76} ry={52} fill={pal.furMain} />
      <ellipse cx={6} cy={34} rx={52} ry={32} fill={pal.belly} stroke="none" />

      {/* Webbed Paws (right paw optionally waves cheerfully!) */}
      <path
        d={`M -48,46 C -76,${(58 + paddle * 0.5).toFixed(1)} -72,78 -44,72 L -28,54 Z`}
        fill={pal.webFoot}
      />
      <g transform={`translate(50, 44) rotate(${waveAngle.toFixed(1)})`}>
        <path
          d={`M -8,-4 C 24,${(4 - paddle * 0.5).toFixed(1)} 34,26 4,28 L -14,12 Z`}
          fill={pal.webFoot}
        />
        <line x1={4} y1={8} x2={20} y2={14} stroke={isUv ? "#5EEAD4" : "#3E2723"} strokeWidth={2.2} />
        <line x1={0} y1={14} x2={14} y2={22} stroke={isUv ? "#5EEAD4" : "#3E2723"} strokeWidth={2.2} />
      </g>

      {/* Tilted Curious Head Group */}
      <g transform={`translate(6, -26) rotate(${headTilt.toFixed(2)})`}>
        <ellipse cx={0} cy={0} rx={62} ry={48} fill={pal.furMain} />
        {isUv && (
          <path d="M -46,-16 C -38,-44 38,-44 46,-16" fill="none" stroke="#99F6E4" strokeWidth={4} opacity={0.75} />
        )}

        {/* Rosy Cheeks */}
        <ellipse cx={-38} cy={12} rx={10} ry={6} fill={pal.cheek} opacity={0.5} stroke="none" />
        <ellipse cx={38} cy={12} rx={10} ry={6} fill={pal.cheek} opacity={0.5} stroke="none" />

        {/* Expressive Eyes */}
        <PlatypusEyes lx={-24} rx={24} ey={-8} r={7.6} frame={frame} emotion={emotion} isUv={isUv} />

        {/* Iconic Flat Rubbery Duck Bill */}
        <path
          d="M -34,6 C -52,26 -46,52 0,54 C 46,52 52,26 34,6 C 18,0 -18,0 -34,6 Z"
          fill={pal.billMain}
          stroke={pal.billStroke}
          strokeWidth={STROKE_W}
        />
        <path d="M -26,14 C -36,28 -30,40 0,42 C 30,40 36,28 26,14" fill="none" stroke={pal.billLight} strokeWidth={3.2} opacity={0.85} />
        {/* Gentle happy smile contour */}
        <path d="M -22,36 Q 0,44 22,36" fill="none" stroke={isUv ? "#083344" : INK} strokeWidth={2.8} />
        <ellipse cx={-10} cy={21} rx={3.6} ry={2.4} fill={EYE_DARK} stroke="none" />
        <ellipse cx={10} cy={21} rx={3.6} ry={2.4} fill={EYE_DARK} stroke="none" />

        {/* Exclusive Mint Eucalyptus Leaf Badge */}
        {accessory === "eucalyptus_leaf_badge" && (
          <EucalyptusLeafBadgeOverlay cx={-28} cy={-44} scale={0.96} rotateDeg={-16} frame={frame} />
        )}
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. MoleRatSilhouetteHero — Ep17 / Video 6 Teaser Hero (Chuột chũi trụi lông)
 *    - Hairless wrinkled underground silhouette with iconic protruding external
 *      digging incisors, tiny eyes, golden rim highlight (0 blur, 0 emojis!)
 * ========================================================================== */

export const MoleRatSilhouetteHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  variant?: "silhouette" | "bright";
}> = ({ x, y, scale = 1, flipX = false, frame, variant = "silhouette" }) => {
  const dir = flipX ? -1 : 1;
  const dig = Math.sin(frame * 0.14) * 4;
  const isSil = variant === "silhouette";
  const bodyFill = isSil ? "#1E1B4B" : "#FBCFE8";
  const strokeCol = isSil ? "#FACC15" : INK;
  const wrinkleCol = isSil ? "#FDE047" : "#DB2777";

  return (
    <g
      id="v24-mole-rat-silhouette-teaser"
      data-variant={variant}
      transform={`translate(${x.toFixed(1)}, ${(y + dig * 0.6).toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 0-blur layered golden mystery aura */}
      {isSil && (
        <>
          <circle cx={0} cy={0} r={148} fill="#FACC15" opacity={0.1} stroke="none" />
          <circle cx={0} cy={0} r={108} fill="#F59E0B" opacity={0.14} stroke="none" />
        </>
      )}

      {/* Slender Hairless Tail */}
      <path d="M -82,12 C -122,22 -148,14 -162,-4" fill="none" stroke={strokeCol} strokeWidth={8} />

      {/* Stubby Digging Hind & Front Paws */}
      <path d="M -52,32 L -66,54 L -38,54 Z" fill={bodyFill} stroke={strokeCol} strokeWidth={4} />
      <path d={`M 36,30 L ${(52 + dig).toFixed(1)},54 L ${(24 + dig).toFixed(1)},54 Z`} fill={bodyFill} stroke={strokeCol} strokeWidth={4} />

      {/* Cylindrical Hairless Wrinkled Body */}
      <path
        d="M -88,6 C -84,-42 -24,-54 38,-46 C 88,-40 112,-14 108,16 C 102,42 54,46 -12,44 C -68,42 -92,30 -88,6 Z"
        fill={bodyFill}
        stroke={strokeCol}
        strokeWidth={4.5}
      />

      {/* Signature Skin Wrinkle Arcs */}
      <g fill="none" stroke={wrinkleCol} strokeWidth={3} opacity={0.65}>
        <path d="M -42,-34 Q -32,-4 -42,28" />
        <path d="M -12,-38 Q -2,-2 -12,32" />
        <path d="M 18,-36 Q 28,-2 18,30" />
      </g>

      {/* Iconic Pair of Protruding External Digging Incisors Outside the Lips! */}
      <g stroke={INK} strokeWidth={3.2}>
        <path d="M 98,6 L 124,-6 L 122,12 L 98,14 Z" fill="#FFFFFF" />
        <path d="M 98,18 L 120,28 L 112,34 L 94,24 Z" fill="#FEF9C3" />
      </g>

      {/* Tiny Bead Eye & Nose Tip */}
      <circle cx={72} cy={-12} r={5.5} fill={isSil ? "#FACC15" : EYE_DARK} stroke="none" />
      <circle cx={106} cy={-2} r={6} fill={isSil ? "#FB7185" : "#F472B6"} stroke={strokeCol} strokeWidth={2.5} />
    </g>
  );
};

/* ============================================================================
 * 3. Secondary Flat Vector Critters (Shrimp Prey, Bombardier Beetle, Vampire Squid)
 * ========================================================================== */

export const CuteCreekShrimp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  showElectricPulse?: boolean;
  /** Overhead aerial view matching top_down_swim platypus (Beat 7) */
  topDown?: boolean;
}> = ({ x, y, scale = 1, frame, showElectricPulse = true, topDown = false }) => {
  const pulse = 1 + Math.sin(frame * 0.2) * 0.16;
  if (topDown) {
    const wiggle = Math.sin(frame * 0.18) * 3;
    return (
      <g
        id="animal-cute-creek-shrimp"
        data-view="top-down"
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {showElectricPulse && (
          <g transform={`scale(${pulse.toFixed(3)})`} fill="none" stroke="#FACC15" strokeWidth={3.2}>
            <circle cx={0} cy={0} r={44} opacity={0.45} />
            <circle cx={0} cy={0} r={66} strokeDasharray="8 8" opacity={0.32} />
          </g>
        )}
        {/* Symmetrical top-down swimming legs */}
        <g fill="none" stroke="#FED7AA" strokeWidth={2.4}>
          <path d="M -8,-12 L -14,-24 M 4,-14 L 4,-26 M 16,-12 L 22,-22" />
          <path d="M -8,12 L -14,24 M 4,14 L 4,26 M 16,12 L 22,22" />
        </g>
        {/* Broad overhead tail fan */}
        <path
          d={`M -28,0 L -48,${(-15 + wiggle).toFixed(1)} L -43,0 L -48,${(15 + wiggle).toFixed(1)} Z`}
          fill="#EA580C"
        />
        {/* Segmented overhead shrimp carapace */}
        <ellipse cx={2} cy={0} rx={32} ry={14} fill="#FB923C" />
        <path d="M -12,-11 Q -8,0 -12,11 M 2,-13 Q 6,0 2,13 M 16,-11 Q 20,0 16,11" fill="none" stroke="#C2410C" strokeWidth={2.2} />
        {/* Symmetrical forward sweeping antennae */}
        <path d="M 30,-6 Q 48,-22 64,-18 M 30,6 Q 48,22 64,18" fill="none" stroke="#FED7AA" strokeWidth={2.4} />
        {/* Symmetrical top-down stalked eyes */}
        <circle cx={24} cy={-10} r={3.6} fill={EYE_DARK} stroke="none" />
        <circle cx={24} cy={10} r={3.6} fill={EYE_DARK} stroke="none" />
      </g>
    );
  }
  return (
    <g
      id="animal-cute-creek-shrimp"
      data-view="side"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {showElectricPulse && (
        <g transform={`scale(${pulse.toFixed(3)})`} fill="none" stroke="#FACC15" strokeWidth={3.2}>
          <circle cx={0} cy={0} r={42} opacity={0.45} />
          <circle cx={0} cy={0} r={64} strokeDasharray="8 8" opacity={0.32} />
        </g>
      )}
      <path d="M -32,8 C -26,-16 14,-20 34,-4 C 24,14 -14,18 -32,8 Z" fill="#FB923C" />
      <path d="M -32,8 L -48,18 L -42,4 L -50,-4 Z" fill="#EA580C" />
      <path d="M 32,-6 Q 52,-22 64,-14 M 30,-2 Q 52,-6 62,6" fill="none" stroke="#FED7AA" strokeWidth={2.4} />
      <circle cx={18} cy={-6} r={3.5} fill={EYE_DARK} stroke="none" />
    </g>
  );
};

export const CuteBombardierBeetle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const puff = 0.85 + Math.sin(frame * 0.18) * 0.15;
  return (
    <g
      id="animal-cute-bombardier-beetle"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Boiling 100°C Defense Spray Jet */}
      <g transform={`translate(-62, 2) scale(${puff.toFixed(2)})`} stroke="none">
        <path d="M 0,0 L -64,-34 L -52,0 L -64,34 Z" fill="#FACC15" opacity={0.42} />
        <circle cx={-48} cy={-16} r={14} fill="#FEF08A" opacity={0.85} />
        <circle cx={-60} cy={2} r={18} fill="#FFFFFF" opacity={0.9} />
        <circle cx={-46} cy={18} r={13} fill="#F97316" opacity={0.8} />
      </g>
      {/* 6 Beetle Legs */}
      <g fill="none" stroke="#C2410C" strokeWidth={4.2}>
        <path d="M -18,-26 L -34,-48 M 6,-28 L 8,-52 M 30,-22 L 46,-42" />
        <path d="M -18,26 L -34,48 M 6,28 L 8,52 M 30,22 L 46,42" />
      </g>
      {/* Metallic Blue-Navy Elytra Abdomen */}
      <ellipse cx={-10} cy={0} rx={48} ry={34} fill="#1E3A8A" />
      <line x1={-56} y1={0} x2={34} y2={0} stroke="#60A5FA" strokeWidth={3} />
      {/* Bright Orange Thorax & Head */}
      <ellipse cx={42} cy={0} rx={22} ry={20} fill="#F97316" />
      <circle cx={64} cy={0} r={14} fill="#FB923C" />
      <path d="M 74,-8 Q 92,-22 102,-14 M 74,8 Q 92,22 102,14" fill="none" stroke="#C2410C" strokeWidth={3} />
      <circle cx={68} cy={-5} r={3.5} fill={EYE_DARK} stroke="none" />
      <circle cx={68} cy={5} r={3.5} fill={EYE_DARK} stroke="none" />
    </g>
  );
};

export const CuteVampireSquid: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const floatY = Math.sin(frame * 0.1) * 5;
  const glow = 0.65 + Math.sin(frame * 0.16) * 0.35;
  return (
    <g
      id="animal-cute-vampire-squid"
      transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Ear-like Mantle Fins */}
      <path d="M -42,-44 C -74,-62 -76,-30 -44,-22 Z" fill="#9F1239" />
      <path d="M 42,-44 C 74,-62 76,-30 44,-22 Z" fill="#9F1239" />
      {/* Cloaked Deep-Sea Crimson Mantle & Webbed Umbrella Arms */}
      <path d="M 0,-74 C 48,-70 58,-18 68,46 C 44,34 22,56 0,44 C -22,56 -44,34 -68,46 C -58,-18 -48,-70 0,-74 Z" fill="#881337" />
      <path d="M -52,32 Q 0,10 52,32" fill="none" stroke="#FB7185" strokeWidth={3} opacity={0.65} />
      {/* Glowing Cyan Deep-Sea Photophore Spots */}
      <g stroke="none" fill="#38BDF8" opacity={glow.toFixed(2)}>
        <circle cx={-38} cy={22} r={5.5} />
        <circle cx={-16} cy={30} r={5} />
        <circle cx={16} cy={30} r={5} />
        <circle cx={38} cy={22} r={5.5} />
        <circle cx={0} cy={-48} r={4.5} />
      </g>
      {/* Bright Sapphire-Blue Deep-Sea Eyes */}
      <circle cx={-20} cy={-14} r={11} fill="#38BDF8" stroke={INK} strokeWidth={3} />
      <circle cx={20} cy={-14} r={11} fill="#38BDF8" stroke={INK} strokeWidth={3} />
      <circle cx={-20} cy={-14} r={5} fill={EYE_DARK} stroke="none" />
      <circle cx={20} cy={-14} r={5} fill={EYE_DARK} stroke="none" />
      <circle cx={-23} cy={-17} r={2.5} fill="#FFFFFF" stroke="none" />
      <circle cx={17} cy={-17} r={2.5} fill="#FFFFFF" stroke="none" />
    </g>
  );
};
