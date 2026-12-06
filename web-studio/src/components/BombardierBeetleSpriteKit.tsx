import React from "react";
import {
  computeAnimalBreathScaleY,
  isAnimalBlinking,
  type CreatureEmotion,
} from "./AnimalSpriteKit";

/**
 * BOMBARDIER BEETLE SPRITE KIT — EPISODE 19 / VIDEO 7 KÊNH HÓA RA VẬY (Engine V24.0)
 * "Tôi Nhỏ Bằng Đốt Ngón Tay... Nhưng Bụng Chứa Pháo Hóa Học Sôi 100°C Bắn 500 Phát/Giây!"
 *
 * Strictly Zero-Defect V24.0:
 * - Pure flat 2D vector SVG (stroke="#0F172A", strokeWidth=3.5, 0 blur, 0 drop-shadow, 0 foreignObject, 0 emojis)
 * - Protagonist `CuteBombardierBeetle`:
 *     • Vibrant amber-orange head & thorax (#F59E0B / #D97706)
 *     • Deep metallic royal-blue armored elytra (#1D4ED8 / #1E3A8A) with sapphire specular highlights
 *     • 6 agile jointed legs, lively big expressive eyes, refined rear swivel artillery nozzle
 *     • Exclusive protagonist micro-prop: `accessory="brass_goggles_pin"` (compact brass artillery goggles on brow)
 *       -> ONLY the main protagonist wears it; anatomical diagrams, clones & rivals MUST pass `accessory="none"`.
 *     • 7 distinct poses:
 *       1. guard_stance   2. closeup_turret   3. top_down_sprint   4. aim_swivel
 *       5. cannon_blast   6. toad_escape      7. armor_pride
 *     • Supports `disableBlink?: boolean` so close-up comparison/anatomy cards keep eyes wide-open 100%.
 * - Supporting flat-vector creatures:
 *     • `EmeraldSeaSlugHero` (*Elysia chlorotica* — Ep 20 / Video 8 Teaser hero!)
 *     • `CuteTexasHornedLizard` (Outro Poll candidate #2: Thằn lằn sừng Texas)
 *     • `CuteForestToad` (Swamp ambush & Kobe 2018 stomach-escape rival)
 *     • `CuteGiantSpider` & `CuteFireAnt` (Forest floor standoff & 270° turret targets)
 */

const INK = "#0F172A";
const STROKE_W = 3.5;
const EYE_DARK = "#0B1120";

export type CuteBombardierBeetlePose =
  | "guard_stance"
  | "closeup_turret"
  | "top_down_sprint"
  | "aim_swivel"
  | "cannon_blast"
  | "toad_escape"
  | "armor_pride";

export type BombardierBeetleAccessoryType = "brass_goggles_pin" | "none";

export interface CuteBombardierBeetleProps {
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  pose?: CuteBombardierBeetlePose;
  emotion?: CreatureEmotion;
  /** Exclusive protagonist brass artillery goggles on forehead; diagrams/specimens MUST pass "none" */
  accessory?: BombardierBeetleAccessoryType;
  /** Disable automatic blink cycle so eyes remain wide-open on comparison/anatomy cards */
  disableBlink?: boolean;
  /** Playful raised brows / sparkles */
  curiousSparkles?: boolean;
  /** Enthusiastic waving front leg (Beat 41) */
  waveLeg?: boolean;
}

/** Exclusive protagonist micro-prop: compact brass artillery goggles worn neatly on brow (0 blur) */
const BrassGogglesPinOverlay: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  rotateDeg?: number;
}> = ({ cx, cy, scale = 1, rotateDeg = 0 }) => (
  <g
    id="animal-accessory-brass_goggles_pin"
    transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${rotateDeg.toFixed(1)}) scale(${scale.toFixed(3)})`}
    stroke={INK}
    strokeWidth={2.4}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Leather-brown strap */}
    <path d="M -26,0 Q 0,-5 26,0" fill="none" stroke="#78350F" strokeWidth={4.2} />
    {/* Bridge */}
    <line x1={-4} y1={0} x2={4} y2={0} stroke="#B45309" strokeWidth={3.2} />
    {/* Left & Right Brass Rim Lenses */}
    {[-12, 12].map((lx, idx) => (
      <g key={idx}>
        <circle cx={lx} cy={0} r={9.5} fill="#F59E0B" stroke={INK} strokeWidth={2.4} />
        <circle cx={lx} cy={0} r={6.4} fill="#38BDF8" stroke="#92400E" strokeWidth={1.6} />
        <circle cx={lx - 2.2} cy={-2.2} r={2.2} fill="#E0F2FE" stroke="none" />
      </g>
    ))}
  </g>
);

/** Expressive bright beetle eyes with optional disableBlink */
const BeetleEyes: React.FC<{
  lx: number;
  rx: number;
  ey: number;
  r: number;
  frame: number;
  emotion?: CreatureEmotion;
  disableBlink?: boolean;
  raisedBrow?: boolean;
}> = ({
  lx,
  rx,
  ey,
  r,
  frame,
  emotion = "happy",
  disableBlink = false,
  raisedBrow = false,
}) => {
  const blinking = !disableBlink && emotion !== "scared" && isAnimalBlinking(frame, 37);

  if (blinking || emotion === "sleepy") {
    return (
      <g fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round">
        <path d={`M ${lx - r * 0.85},${ey} Q ${lx},${ey + r * 0.55} ${lx + r * 0.85},${ey}`} />
        <path d={`M ${rx - r * 0.85},${ey} Q ${rx},${ey + r * 0.55} ${rx + r * 0.85},${ey}`} />
      </g>
    );
  }

  return (
    <g id="beetle-eyes">
      {raisedBrow && (
        <g fill="none" stroke="#78350F" strokeWidth={3.2} strokeLinecap="round">
          <path d={`M ${lx - r * 0.8},${ey - r * 1.25} Q ${lx},${ey - r * 1.75} ${lx + r * 0.8},${ey - r * 1.2}`} />
          <path d={`M ${rx - r * 0.8},${ey - r * 1.2} Q ${rx},${ey - r * 1.75} ${rx + r * 0.8},${ey - r * 1.25}`} />
        </g>
      )}
      {emotion === "scared" && (
        <g fill="none" stroke="#78350F" strokeWidth={3.2} strokeLinecap="round">
          <path d={`M ${lx - r * 0.9},${ey - r * 1.0} L ${lx + r * 0.7},${ey - r * 1.45}`} />
          <path d={`M ${rx - r * 0.7},${ey - r * 1.45} L ${rx + r * 0.9},${ey - r * 1.0}`} />
        </g>
      )}
      {[lx, rx].map((ex, i) => (
        <g key={i}>
          <circle cx={ex} cy={ey} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <circle cx={ex + (i === 0 ? 1.5 : -1.5)} cy={ey} r={r * 0.62} fill={EYE_DARK} stroke="none" />
          <circle cx={ex - r * 0.25} cy={ey - r * 0.28} r={Math.max(2.4, r * 0.28)} fill="#FFFFFF" stroke="none" />
          <circle cx={ex + r * 0.26} cy={ey + r * 0.26} r={Math.max(1.4, r * 0.14)} fill="#FEF08A" stroke="none" />
        </g>
      ))}
    </g>
  );
};

export const CuteBombardierBeetle: React.FC<CuteBombardierBeetleProps> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  frame,
  pose = "guard_stance",
  emotion = "happy",
  accessory = "none",
  disableBlink = false,
  curiousSparkles = false,
  waveLeg = false,
}) => {
  const dir = flipX ? -1 : 1;
  const breathY = computeAnimalBreathScaleY(frame, 19);
  const antBob = Math.sin(frame * 0.16) * 6;
  const legStride = Math.sin(frame * 0.36) * 14;
  const blastPulse = 0.84 + Math.sin(frame * 0.45) * 0.16;

  /* ==========================================================================
   * POSE 3: TOP_DOWN_SPRINT — True Overhead Aerial View Sprinting Zig-Zag!
   * ======================================================================== */
  if (pose === "top_down_sprint") {
    const zigYaw = Math.sin(frame * 0.16) * 7.5;
    return (
      <g
        id="animal-cute-bombardier-beetle-top_down_sprint"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${zigYaw.toFixed(2)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Soft flat ground shadow beneath sprinting beetle */}
        <ellipse cx={0} cy={14} rx={58} ry={88} fill="#020617" opacity={0.28} stroke="none" />

        {/* 6 Nimble Overhead Jointed Legs (Alternating Tripod Sprint Gait) */}
        <g fill="none" stroke="#D97706" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
          {/* Front pair */}
          <path d={`M -28,-44 L -64,${(-70 + legStride).toFixed(1)} L -84,${(-92 + legStride).toFixed(1)}`} />
          <path d={`M 28,-44 L 64,${(-70 - legStride).toFixed(1)} L 84,${(-92 - legStride).toFixed(1)}`} />
          {/* Middle pair */}
          <path d={`M -36,0 L -78,${(-4 - legStride * 0.8).toFixed(1)} L -98,${(10 - legStride * 0.8).toFixed(1)}`} />
          <path d={`M 36,0 L 78,${(-4 + legStride * 0.8).toFixed(1)} L 98,${(10 + legStride * 0.8).toFixed(1)}`} />
          {/* Rear pair */}
          <path d={`M -34,42 L -74,${(64 + legStride).toFixed(1)} L -90,${(94 + legStride).toFixed(1)}`} />
          <path d={`M 34,42 L 74,${(64 - legStride).toFixed(1)} L 90,${(94 - legStride).toFixed(1)}`} />
        </g>
        {/* Crisp ink outline over legs */}
        <g fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M -28,-44 L -64,${(-70 + legStride).toFixed(1)} L -84,${(-92 + legStride).toFixed(1)}`} />
          <path d={`M 28,-44 L 64,${(-70 - legStride).toFixed(1)} L 84,${(-92 - legStride).toFixed(1)}`} />
          <path d={`M -36,0 L -78,${(-4 - legStride * 0.8).toFixed(1)} L -98,${(10 - legStride * 0.8).toFixed(1)}`} />
          <path d={`M 36,0 L 78,${(-4 + legStride * 0.8).toFixed(1)} L 98,${(10 + legStride * 0.8).toFixed(1)}`} />
          <path d={`M -34,42 L -74,${(64 + legStride).toFixed(1)} L -90,${(94 + legStride).toFixed(1)}`} />
          <path d={`M 34,42 L 74,${(64 - legStride).toFixed(1)} L 90,${(94 - legStride).toFixed(1)}`} />
        </g>

        {/* Rear Abdominal Artillery Nozzle Tip */}
        <path d="M -14,76 L -9,98 L 9,98 L 14,76 Z" fill="#334155" />
        <ellipse cx={0} cy={97} rx={8} ry={4} fill="#F97316" />

        {/* Metallic Royal-Blue Armored Wing-Case (Elytra) Seen From Above */}
        <path
          d="M 0,-24 C 42,-22 52,18 46,60 C 40,80 18,90 0,90 C -18,90 -40,80 -46,60 C -52,18 -42,-22 0,-24 Z"
          fill="#1D4ED8"
        />
        {/* Deep cobalt lower sheen + longitudinal ribbed grooves */}
        <path d="M -38,52 C -26,78 26,78 38,52 C 34,74 16,86 0,86 C -16,86 -34,74 -38,52 Z" fill="#1E3A8A" stroke="none" />
        <line x1={0} y1={-24} x2={0} y2={90} stroke={INK} strokeWidth={3.2} />
        <path d="M -22,-6 Q -28,32 -18,68" fill="none" stroke="#60A5FA" strokeWidth={3.5} opacity={0.62} />
        <path d="M 22,-6 Q 28,32 18,68" fill="none" stroke="#60A5FA" strokeWidth={3.5} opacity={0.62} />

        {/* Amber-Orange Pronotum (Thorax Shield) */}
        <path d="M -28,-22 C -34,-44 -20,-64 0,-64 C 20,-64 34,-44 28,-22 C 14,-16 -14,-16 -28,-22 Z" fill="#F59E0B" />
        <ellipse cx={0} cy={-44} rx={14} ry={10} fill="#FDE68A" opacity={0.5} stroke="none" />

        {/* Sweeping Antennae Forward */}
        <path d={`M -14,-80 Q -36,${(-106 - antBob * 0.5).toFixed(1)} -48,${(-122 - antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4} />
        <path d={`M 14,-80 Q 36,${(-106 + antBob * 0.5).toFixed(1)} 48,${(-122 + antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4} />
        <circle cx={-48} cy={-122 - antBob} r={4.5} fill="#F59E0B" />
        <circle cx={48} cy={-122 + antBob} r={4.5} fill="#F59E0B" />

        {/* Vibrant Amber-Orange Head Seen From Above */}
        <ellipse cx={0} cy={-74} rx={24} ry={20} fill="#F59E0B" />
        {/* Big Alert Eyes Peeking Forward */}
        <circle cx={-15} cy={-82} r={7.5} fill="#FFFFFF" stroke={INK} strokeWidth={2.6} />
        <circle cx={-15} cy={-84} r={4.2} fill={EYE_DARK} stroke="none" />
        <circle cx={-17} cy={-86} r={1.8} fill="#FFFFFF" stroke="none" />
        <circle cx={15} cy={-82} r={7.5} fill="#FFFFFF" stroke={INK} strokeWidth={2.6} />
        <circle cx={15} cy={-84} r={4.2} fill={EYE_DARK} stroke="none" />
        <circle cx={13} cy={-86} r={1.8} fill="#FFFFFF" stroke="none" />

        {/* Exclusive Brass Artillery Goggles Resting on Brow */}
        {accessory === "brass_goggles_pin" && (
          <BrassGogglesPinOverlay cx={0} cy={-66} scale={0.86} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 2: CLOSEUP_TURRET — Macro Feature on Swivel Abdominal Cannon & Deflector Plate!
   * ======================================================================== */
  if (pose === "closeup_turret") {
    const swivel = Math.sin(frame * 0.14) * 18;
    const steamFlicker = 0.55 + Math.sin(frame * 0.32) * 0.45;
    return (
      <g
        id="animal-cute-bombardier-beetle-closeup_turret"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Supporting Rear Legs Planted Firmly */}
        <path d="M -52,32 L -74,72 L -96,86" fill="none" stroke="#D97706" strokeWidth={10} />
        <path d="M -52,32 L -74,72 L -96,86" fill="none" stroke={INK} strokeWidth={3} />
        <path d="M -4,44 L -12,82 L -30,96" fill="none" stroke="#D97706" strokeWidth={10} />
        <path d="M -4,44 L -12,82 L -30,96" fill="none" stroke={INK} strokeWidth={3} />

        {/* Front Amber-Orange Thorax & Looking-Back Confident Head */}
        <ellipse cx={-78} cy={-10} rx={36} ry={30} fill="#F59E0B" />
        <circle cx={-106} cy={-34} r={24} fill="#F59E0B" />
        <path d={`M -114,-56 Q -132,${(-82 - antBob * 0.5).toFixed(1)} -144,${(-90 - antBob * 0.5).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4} />
        <BeetleEyes lx={-114} rx={-96} ey={-38} r={7} frame={frame} emotion="happy" disableBlink={disableBlink} />
        {accessory === "brass_goggles_pin" && (
          <BrassGogglesPinOverlay cx={-102} cy={-54} scale={0.72} rotateDeg={-14} />
        )}

        {/* Prominent Metallic Royal-Blue Armored Elytra Arching Right */}
        <path
          d="M -62,-42 C -14,-68 48,-54 78,-12 C 88,6 82,36 52,48 C 12,62 -46,50 -64,22 Z"
          fill="#1D4ED8"
        />
        <path d="M -40,-34 Q 18,-48 62,-12" fill="none" stroke="#60A5FA" strokeWidth={6} opacity={0.62} />
        <path d="M -48,26 Q 16,44 64,24" fill="none" stroke="#1E3A8A" strokeWidth={7} opacity={0.7} />

        {/* Articulated Swivel Abdominal Cannon & Precision Deflector Plate! */}
        <g id="beetle-swivel-turret-nozzle" transform={`translate(76, 10) rotate(${swivel.toFixed(1)})`}>
          {/* Segmented flexible abdominal turret ring */}
          <path d="M -12,-24 C 14,-22 30,-16 42,-10 L 42,14 C 30,20 14,26 -12,26 Z" fill="#1E293B" />
          <line x1={8} y1={-20} x2={8} y2={22} stroke="#475569" strokeWidth={3} />
          <line x1={22} y1={-16} x2={22} y2={18} stroke="#475569" strokeWidth={3} />
          {/* Precision Curved Brass-Orange Deflector Plate */}
          <path d="M 38,-22 Q 66,-18 76,-6 Q 58,-2 40,-8 Z" fill="#F59E0B" stroke={INK} strokeWidth={3} />
          {/* Precision Round Artillery Nozzle Rim */}
          <ellipse cx={44} cy={2} rx={10} ry={14} fill="#334155" stroke={INK} strokeWidth={3.2} />
          <ellipse cx={46} cy={2} rx={5.5} ry={9} fill="#EA580C" stroke="none" />
          <ellipse cx={47} cy={2} rx={2.8} ry={5} fill="#FEF08A" stroke="none" />
          {/* Subtle glowing ready-to-fire targeting arc + tiny heat wisps (0 blur) */}
          <path
            d="M 64,-24 A 34,34 0 0,1 64,28"
            fill="none"
            stroke="#FACC15"
            strokeWidth={3.2}
            strokeDasharray="6 6"
            opacity={steamFlicker.toFixed(2)}
          />
          <circle cx={68} cy={-4} r={5} fill="#FFF7ED" stroke="#FB923C" strokeWidth={2} opacity={steamFlicker.toFixed(2)} />
          <circle cx={82} cy={4} r={3.8} fill="#FEF08A" stroke="none" opacity={steamFlicker.toFixed(2)} />
        </g>
      </g>
    );
  }

  /* ==========================================================================
   * POSE 4: AIM_SWIVEL — Tactical Side-Angle Curving Tail Turret Forward Toward Threat!
   * ======================================================================== */
  if (pose === "aim_swivel") {
    const aimTilt = Math.sin(frame * 0.14) * 5;
    return (
      <g
        id="animal-cute-bombardier-beetle-aim_swivel"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx={0} cy={88} rx={78} ry={16} fill="#020617" opacity={0.28} stroke="none" />

        {/* Agile Planted Battle Legs */}
        <g fill="none" stroke="#D97706" strokeWidth={8} strokeLinecap="round">
          <path d="M -38,24 L -62,62 L -84,84" />
          <path d="M -4,30 L -14,68 L -32,86" />
          <path d="M 32,26 L 44,64 L 68,84" />
          <path d="M 52,16 L 76,50 L 96,76" />
        </g>
        <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
          <path d="M -38,24 L -62,62 L -84,84" />
          <path d="M -4,30 L -14,68 L -32,86" />
          <path d="M 32,26 L 44,64 L 68,84" />
          <path d="M 52,16 L 76,50 L 96,76" />
        </g>

        {/* Metallic Royal-Blue Shell Tilted Forward */}
        <path
          d="M -68,14 C -68,-38 -16,-60 36,-38 C 66,-24 78,4 64,28 C 36,48 -42,46 -68,14 Z"
          fill="#1D4ED8"
        />
        <path d="M -44,-24 Q 4,-44 46,-18" fill="none" stroke="#60A5FA" strokeWidth={5} opacity={0.62} />

        {/* Curved Tactical Abdomen Tip Swiveling Up & Right Toward Target! */}
        <g transform={`translate(-66, 8) rotate(${(-24 + aimTilt).toFixed(1)})`}>
          <path d="M 10,-16 C -16,-34 -34,-54 -14,-74 C -2,-84 18,-78 30,-66 L 20,-48 C 6,-56 -4,-52 2,-36 Z" fill="#1E293B" />
          {/* Aiming Deflector & Nozzle Pointed Right */}
          <ellipse cx={28} cy={-58} rx={9} ry={12} fill="#334155" />
          <ellipse cx={30} cy={-58} rx={4.5} ry={7} fill="#F97316" stroke="none" />
          {/* Crisp Aiming Reticle Line (0 blur) */}
          <line x1={46} y1={-58} x2={114} y2={-64} stroke="#FACC15" strokeWidth={3} strokeDasharray="8 7" opacity={0.85} />
          <circle cx={124} cy={-65} r={11} fill="none" stroke="#F97316" strokeWidth={3} />
          <circle cx={124} cy={-65} r={3.5} fill="#FACC15" stroke="none" />
        </g>

        {/* Amber-Orange Thorax & Determined Head Facing Right */}
        <ellipse cx={54} cy={-8} rx={26} ry={24} fill="#F59E0B" />
        <circle cx={78} cy={-32} r={26} fill="#F59E0B" />
        <path d={`M 88,-54 Q 108,${(-78 - antBob * 0.6).toFixed(1)} 124,${(-86 - antBob * 0.6).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4} />
        <path d={`M 74,-56 Q 88,${(-84 + antBob * 0.4).toFixed(1)} 102,${(-96 + antBob * 0.4).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4} />
        <BeetleEyes lx={68} rx={90} ey={-34} r={8.5} frame={frame} emotion={emotion} disableBlink={disableBlink} />
        <path d="M 74,-16 Q 84,-12 94,-17" fill="none" stroke="#78350F" strokeWidth={3} />

        {accessory === "brass_goggles_pin" && (
          <BrassGogglesPinOverlay cx={76} cy={-56} scale={0.78} rotateDeg={10} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 5: CANNON_BLAST — Firing Rapid-Pulse White-Orange Boiling Steam Jet!
   * ======================================================================== */
  if (pose === "cannon_blast") {
    const recoil = Math.sin(frame * 0.55) * 4;
    const pulseShift = (frame * 7) % 48;
    return (
      <g
        id="animal-cute-bombardier-beetle-cannon_blast"
        data-pose={pose}
        transform={`translate(${(x - recoil).toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx={-28} cy={88} rx={72} ry={15} fill="#020617" opacity={0.28} stroke="none" />

        {/* Explosive Pulsed White-Orange 100°C Boiling Jet Blasting Right! (0 blur) */}
        <g id="beetle-boiling-cannon-jet" transform="translate(34, -8)">
          {/* Outer hot orange pressure cone */}
          <path
            d={`M 0,0 L ${(176 * blastPulse).toFixed(1)},-64 C ${(206 * blastPulse).toFixed(1)},-24 ${(206 * blastPulse).toFixed(1)},24 ${(176 * blastPulse).toFixed(1)},64 Z`}
            fill="#F97316"
            opacity={0.34}
            stroke="none"
          />
          {/* Inner incandescent yellow-white steam core */}
          <path
            d={`M 0,0 L ${(138 * blastPulse).toFixed(1)},-36 C ${(162 * blastPulse).toFixed(1)},-12 ${(162 * blastPulse).toFixed(1)},12 ${(138 * blastPulse).toFixed(1)},36 Z`}
            fill="#FEF08A"
            opacity={0.72}
            stroke="none"
          />
          {/* Rapid-fire discrete 500-pulse steam rings & puffs! */}
          {[0, 1, 2, 3].map((idx) => {
            const px = 26 + idx * 42 + pulseShift * 0.65;
            const pr = 11 + idx * 8;
            return (
              <g key={idx} transform={`translate(${px.toFixed(1)}, ${(idx % 2 === 0 ? -4 : 4)})`}>
                <ellipse cx={0} cy={0} rx={pr * 0.55} ry={pr} fill="none" stroke="#FFF7ED" strokeWidth={4} opacity={0.85} />
                <circle cx={6} cy={idx % 2 === 0 ? -pr * 0.55 : pr * 0.55} r={6 + idx * 2} fill="#FFFFFF" stroke="#FB923C" strokeWidth={2.4} />
              </g>
            );
          })}
          {/* Crisp spark darts */}
          <polygon points="108,-46 132,-56 118,-34" fill="#FACC15" stroke="none" />
          <polygon points="122,42 146,52 128,28" fill="#FB923C" stroke="none" />
        </g>

        {/* Braced Legs Resisting Cannon Recoil */}
        <g fill="none" stroke="#D97706" strokeWidth={8} strokeLinecap="round">
          <path d="M -86,20 L -108,58 L -126,82" />
          <path d="M -52,28 L -62,66 L -78,86" />
          <path d="M -16,28 L -10,66 L 10,86" />
          <path d="M 10,20 L 24,56 L 44,78" />
        </g>
        <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
          <path d="M -86,20 L -108,58 L -126,82" />
          <path d="M -52,28 L -62,66 L -78,86" />
          <path d="M -16,28 L -10,66 L 10,86" />
          <path d="M 10,20 L 24,56 L 44,78" />
        </g>

        {/* Metallic Royal-Blue Armored Shell Positioned Rear-Right */}
        <path
          d="M -64,-24 C -32,-54 22,-48 38,-14 C 46,6 34,34 2,38 C -36,42 -68,26 -64,-24 Z"
          fill="#1D4ED8"
        />
        <path d="M -44,-22 Q -6,-40 24,-14" fill="none" stroke="#60A5FA" strokeWidth={5} opacity={0.62} />
        {/* Firing Artillery Nozzle */}
        <ellipse cx={36} cy={-8} rx={10} ry={14} fill="#334155" />
        <ellipse cx={38} cy={-8} rx={5.5} ry={8.5} fill="#FEF08A" stroke="#F97316" strokeWidth={2.2} />

        {/* Amber-Orange Front Thorax & Confident Head Looking Over Shoulder */}
        <ellipse cx={-74} cy={-4} rx={26} ry={24} fill="#F59E0B" />
        <circle cx={-98} cy={-28} r={26} fill="#F59E0B" />
        <path d={`M -108,-50 Q -128,${(-74 - antBob * 0.5).toFixed(1)} -140,${(-84 - antBob * 0.5).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4} />
        <path d={`M -92,-52 Q -104,${(-80 + antBob * 0.5).toFixed(1)} -114,${(-92 + antBob * 0.5).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4} />
        <BeetleEyes lx={-108} rx={-88} ey={-30} r={8.5} frame={frame} emotion="happy" disableBlink={disableBlink} />
        <path d="M -104,-12 Q -94,-5 -84,-13" fill="none" stroke="#78350F" strokeWidth={3} />

        {accessory === "brass_goggles_pin" && (
          <BrassGogglesPinOverlay cx={-96} cy={-52} scale={0.78} rotateDeg={-10} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 6: TOAD_ESCAPE — Victorious Survivor With Slime Drops & Raised Fist!
   * ======================================================================== */
  if (pose === "toad_escape") {
    const cheerLift = Math.sin(frame * 0.18) * 6;
    return (
      <g
        id="animal-cute-bombardier-beetle-toad_escape"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx={0} cy={92} rx={68} ry={15} fill="#020617" opacity={0.28} stroke="none" />

        {/* Planted Lower Legs + Raised Victorious Right Front Leg! */}
        <g fill="none" stroke="#D97706" strokeWidth={8.5} strokeLinecap="round">
          <path d="M -42,26 L -64,62 L -56,88" />
          <path d="M 42,26 L 64,62 L 56,88" />
          <path d="M -48,-6 L -82,12 L -74,38" />
          {/* Raised heroic victory leg! */}
          <path d={`M 48,-10 L 82,${(-42 - cheerLift).toFixed(1)} L 98,${(-72 - cheerLift).toFixed(1)}`} />
        </g>
        <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
          <path d="M -42,26 L -64,62 L -56,88" />
          <path d="M 42,26 L 64,62 L 56,88" />
          <path d="M -48,-6 L -82,12 L -74,38" />
          <path d={`M 48,-10 L 82,${(-42 - cheerLift).toFixed(1)} L 98,${(-72 - cheerLift).toFixed(1)}`} />
        </g>

        {/* Metallic Royal-Blue Shell Flanking Behind Torso */}
        <path d="M -58,48 C -72,-12 -46,-54 0,-54 C 46,-54 72,-12 58,48 C 36,68 -36,68 -58,48 Z" fill="#1D4ED8" />
        <path d="M -44,-26 Q -56,8 -42,40" fill="none" stroke="#60A5FA" strokeWidth={5} opacity={0.58} />
        <path d="M 44,-26 Q 56,8 42,40" fill="none" stroke="#60A5FA" strokeWidth={5} opacity={0.58} />

        {/* Amber-Orange Proud Front Thorax & Head */}
        <ellipse cx={0} cy={14} rx={42} ry={40} fill="#F59E0B" />
        <ellipse cx={0} cy={16} rx={26} ry={26} fill="#FCD34D" opacity={0.55} stroke="none" />
        <circle cx={0} cy={-44} r={34} fill="#F59E0B" />

        {/* Subtle Flat Translucent Toad-Slime Droplets (0 blur!) */}
        <g id="beetle-toad-slime-drops" fill="#6EE7B7" stroke="#059669" strokeWidth={2}>
          <path d="M -52,-8 Q -60,8 -52,18 Q -44,8 -52,-8 Z" />
          <path d="M 44,18 Q 37,32 44,40 Q 51,32 44,18 Z" />
          <circle cx={26} cy={-62} r={5.5} />
          <circle cx={-34} cy={38} r={4.8} />
        </g>

        {/* Sweeping Antennae */}
        <path d={`M -16,-74 Q -40,${(-100 - antBob * 0.5).toFixed(1)} -56,${(-108 - antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4.2} />
        <path d={`M 16,-74 Q 40,${(-100 + antBob * 0.5).toFixed(1)} 56,${(-108 + antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4.2} />
        <circle cx={-56} cy={-108 - antBob} r={5} fill="#F59E0B" />
        <circle cx={56} cy={-108 + antBob} r={5} fill="#F59E0B" />

        {/* Radiant Triumph Eyes & Big Grin */}
        <BeetleEyes lx={-14} rx={14} ey={-44} r={10} frame={frame} emotion="happy" disableBlink={disableBlink} raisedBrow={true} />
        <path d="M -13,-24 Q 0,-12 13,-24" fill="none" stroke="#78350F" strokeWidth={3.4} />

        {/* Victory Sparkle Stars Around Raised Arm */}
        <g fill="#FACC15" stroke="none">
          <path d="M 108,-82 L 111,-74 L 119,-71 L 111,-68 L 108,-60 L 105,-68 L 97,-71 L 105,-74 Z" />
          <path d="M -78,-62 L -76,-56 L -70,-54 L -76,-52 L -78,-46 L -80,-52 L -86,-54 L -80,-56 Z" />
        </g>

        {accessory === "brass_goggles_pin" && (
          <BrassGogglesPinOverlay cx={0} cy={-74} scale={0.94} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 7: ARMOR_PRIDE — Crossing Front Legs & Flexing Metallic Heat-Shield Elytra!
   * ======================================================================== */
  if (pose === "armor_pride") {
    const waveAng = Math.sin(frame * 0.28) * 16;
    const gleam = 0.6 + Math.sin(frame * 0.16) * 0.4;
    return (
      <g
        id="animal-cute-bombardier-beetle-armor_pride"
        data-pose={pose}
        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
        stroke={INK}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx={0} cy={92} rx={68} ry={15} fill="#020617" opacity={0.28} stroke="none" />

        {/* Strong Stance Legs */}
        <g fill="none" stroke="#D97706" strokeWidth={8.5} strokeLinecap="round">
          <path d="M -38,32 L -56,66 L -50,90" />
          <path d="M 38,32 L 56,66 L 50,90" />
          <path d="M -46,16 L -74,46 L -82,76" />
          <path d="M 46,16 L 74,46 L 82,76" />
        </g>
        <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
          <path d="M -38,32 L -56,66 L -50,90" />
          <path d="M 38,32 L 56,66 L 50,90" />
          <path d="M -46,16 L -74,46 L -82,76" />
          <path d="M 46,16 L 74,46 L 82,76" />
        </g>

        {/* Broad Flared Metallic Royal-Blue Heat-Shield Elytra! */}
        <path d="M -24,-34 C -74,-34 -88,18 -64,58 C -36,68 -14,58 -8,34 Z" fill="#1D4ED8" />
        <path d="M 24,-34 C 74,-34 88,18 64,58 C 36,68 14,58 8,34 Z" fill="#1D4ED8" />
        <path d="M -56,-10 Q -68,18 -50,42" fill="none" stroke="#60A5FA" strokeWidth={5.5} opacity={0.72} />
        <path d="M 56,-10 Q 68,18 50,42" fill="none" stroke="#60A5FA" strokeWidth={5.5} opacity={0.72} />
        {/* Metallic Armor Sparkle Glints */}
        <g fill="#E0F2FE" stroke="none" opacity={gleam.toFixed(2)}>
          <path d="M -62,-6 L -59,1 L -52,4 L -59,7 L -62,14 L -65,7 L -72,4 L -65,1 Z" />
          <path d="M 62,10 L 65,17 L 72,20 L 65,23 L 62,30 L 59,23 L 52,20 L 59,17 Z" />
        </g>

        {/* Amber-Orange Chest & Confident Head */}
        <ellipse cx={0} cy={14} rx={42} ry={40} fill="#F59E0B" />
        <ellipse cx={0} cy={16} rx={26} ry={24} fill="#FDE68A" opacity={0.55} stroke="none" />

        {/* Crossed Confident Front Arms (or Waving Right Arm if waveLeg=true!) */}
        {waveLeg ? (
          <g>
            <path d="M -38,0 L -12,18 L 16,12" fill="none" stroke="#D97706" strokeWidth={9} />
            <path d="M -38,0 L -12,18 L 16,12" fill="none" stroke={INK} strokeWidth={2.6} />
            <g transform={`translate(38, -2) rotate(${(-24 + waveAng).toFixed(1)})`}>
              <path d="M 0,0 L 34,-28 L 48,-52" fill="none" stroke="#D97706" strokeWidth={9} />
              <path d="M 0,0 L 34,-28 L 48,-52" fill="none" stroke={INK} strokeWidth={2.6} />
            </g>
          </g>
        ) : (
          <g>
            <path d="M -40,2 L -6,22 L 24,8" fill="none" stroke="#D97706" strokeWidth={9} />
            <path d="M -40,2 L -6,22 L 24,8" fill="none" stroke={INK} strokeWidth={2.6} />
            <path d="M 40,2 L 6,22 L -24,8" fill="none" stroke="#D97706" strokeWidth={9} />
            <path d="M 40,2 L 6,22 L -24,8" fill="none" stroke={INK} strokeWidth={2.6} />
          </g>
        )}

        <circle cx={0} cy={-44} r={34} fill="#F59E0B" />
        <path d={`M -16,-74 Q -40,${(-100 - antBob * 0.5).toFixed(1)} -56,${(-108 - antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4.2} />
        <path d={`M 16,-74 Q 40,${(-100 + antBob * 0.5).toFixed(1)} 56,${(-108 + antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4.2} />
        <circle cx={-56} cy={-108 - antBob} r={5} fill="#F59E0B" />
        <circle cx={56} cy={-108 + antBob} r={5} fill="#F59E0B" />

        <BeetleEyes lx={-14} rx={14} ey={-44} r={10} frame={frame} emotion={emotion} disableBlink={disableBlink} raisedBrow={curiousSparkles} />
        <path d="M -11,-24 Q 2,-16 14,-25" fill="none" stroke="#78350F" strokeWidth={3.4} />

        {accessory === "brass_goggles_pin" && (
          <BrassGogglesPinOverlay cx={0} cy={-74} scale={0.94} />
        )}
      </g>
    );
  }

  /* ==========================================================================
   * POSE 1: GUARD_STANCE — Default Iconic Front Hero Standing Proud on Forest Floor!
   * ======================================================================== */
  return (
    <g
      id="animal-cute-bombardier-beetle-guard_stance"
      data-pose={pose}
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${(scale * breathY).toFixed(3)})`}
      stroke={INK}
      strokeWidth={STROKE_W}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx={0} cy={92} rx={68} ry={15} fill="#020617" opacity={0.28} stroke="none" />

      {/* 6 Nimble Jointed Legs */}
      <g fill="none" stroke="#D97706" strokeWidth={8.5} strokeLinecap="round">
        {/* Rear pair */}
        <path d="M -38,34 L -60,68 L -56,90" />
        <path d="M 38,34 L 60,68 L 56,90" />
        {/* Middle pair */}
        <path d="M -46,16 L -78,44 L -88,74" />
        <path d="M 46,16 L 78,44 L 88,74" />
        {/* Front pair */}
        <path d="M -42,-4 L -72,14 L -66,42" />
        <path d="M 42,-4 L 72,14 L 66,42" />
      </g>
      <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
        <path d="M -38,34 L -60,68 L -56,90" />
        <path d="M 38,34 L 60,68 L 56,90" />
        <path d="M -46,16 L -78,44 L -88,74" />
        <path d="M 46,16 L 78,44 L 88,74" />
        <path d="M -42,-4 L -72,14 L -66,42" />
        <path d="M 42,-4 L 72,14 L 66,42" />
      </g>

      {/* Rear Peeking Turret Nozzle */}
      <path d="M -12,56 L -8,72 L 8,72 L 12,56 Z" fill="#334155" />
      <ellipse cx={0} cy={71} rx={7} ry={3.5} fill="#F97316" />

      {/* Metallic Royal-Blue Armored Wing-Case Flanking Body */}
      <path d="M -58,48 C -72,-14 -46,-54 0,-54 C 46,-54 72,-14 58,48 C 36,68 -36,68 -58,48 Z" fill="#1D4ED8" />
      <path d="M -44,-24 Q -56,10 -42,42" fill="none" stroke="#60A5FA" strokeWidth={5.2} opacity={0.62} />
      <path d="M 44,-24 Q 56,10 42,42" fill="none" stroke="#60A5FA" strokeWidth={5.2} opacity={0.62} />

      {/* Vibrant Amber-Orange Thorax & Head */}
      <ellipse cx={0} cy={14} rx={42} ry={40} fill="#F59E0B" />
      <ellipse cx={0} cy={18} rx={26} ry={24} fill="#FCD34D" opacity={0.55} stroke="none" />
      <circle cx={0} cy={-44} r={34} fill="#F59E0B" />

      {/* Expressive Bobbing Antennae */}
      <path d={`M -16,-74 Q -40,${(-100 - antBob * 0.5).toFixed(1)} -56,${(-108 - antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4.2} />
      <path d={`M 16,-74 Q 40,${(-100 + antBob * 0.5).toFixed(1)} 56,${(-108 + antBob).toFixed(1)}`} fill="none" stroke="#B45309" strokeWidth={4.2} />
      <circle cx={-56} cy={-108 - antBob} r={5} fill="#F59E0B" />
      <circle cx={56} cy={-108 + antBob} r={5} fill="#F59E0B" />

      {/* Lively Big Eyes & Friendly Determined Smile */}
      <BeetleEyes lx={-14} rx={14} ey={-44} r={10} frame={frame} emotion={emotion} disableBlink={disableBlink} raisedBrow={curiousSparkles} />
      {emotion === "scared" ? (
        <path d="M -11,-20 Q 0,-29 11,-20" fill="none" stroke="#78350F" strokeWidth={3.2} />
      ) : (
        <path d="M -12,-24 Q 0,-14 12,-24" fill="none" stroke="#78350F" strokeWidth={3.4} />
      )}

      {/* Optional Curious Sparkles */}
      {curiousSparkles && (
        <g fill="#FACC15" stroke="none">
          <path d="M 52,-68 L 55,-60 L 63,-57 L 55,-54 L 52,-46 L 49,-54 L 41,-57 L 49,-60 Z" />
          <circle cx={-54} cy={-64} r={4.5} />
        </g>
      )}

      {/* Exclusive Protagonist Brass Artillery Goggles */}
      {accessory === "brass_goggles_pin" && (
        <BrassGogglesPinOverlay cx={0} cy={-74} scale={0.94} />
      )}
    </g>
  );
};

/* ============================================================================
 * 2. EmeraldSeaSlugHero — Ep 20 / Video 8 Teaser Hero (*Elysia chlorotica*)
 *    Leaf-shaped emerald solar sea slug stealing chloroplasts to photosynthesize!
 * ========================================================================== */

export const EmeraldSeaSlugHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  variant?: "silhouette" | "bright";
  disableBlink?: boolean;
}> = ({ x, y, scale = 1, frame, variant = "bright", disableBlink = false }) => {
  const ripple = Math.sin(frame * 0.12) * 5;
  const isSil = variant === "silhouette";
  const bodyFill = isSil ? "#064E3B" : "#10B981";
  const wingFill = isSil ? "#065F46" : "#34D399";
  const veinStroke = isSil ? "#34D399" : "#047857";
  const strokeCol = isSil ? "#34D399" : INK;
  const blinking = !disableBlink && isAnimalBlinking(frame, 53);

  return (
    <g
      id={isSil ? "v24-emerald-slug-silhouette-teaser" : "v24-emerald-slug-hero"}
      transform={`translate(${x.toFixed(1)}, ${(y + ripple * 0.5).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={strokeCol}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Subtle 0-blur emerald solar halo */}
      <ellipse cx={0} cy={4} rx={118} ry={66} fill="#34D399" opacity={isSil ? 0.22 : 0.14} stroke="none" />

      {/* Leaf-Shaped Ruffled Parapodia (Wing-Like Green Leaf Body!) */}
      <path
        d={`M -102,12 C -94,-42 -42,-66 18,-54 C 66,-44 100,-12 108,8 C 96,36 58,56 4,58 C -48,60 -92,42 -102,12 Z`}
        fill={wingFill}
      />
      {/* Central Emerald Leaf Spine & Delicate Solar Chloroplast Veins */}
      <path
        d="M -78,10 C -54,-22 10,-28 74,4 C 44,32 -28,36 -78,10 Z"
        fill={bodyFill}
      />
      <path d="M -86,10 Q 8,2 96,8" fill="none" stroke={veinStroke} strokeWidth={3.6} />
      {[-44, -12, 22, 52].map((vx, i) => (
        <g key={i} stroke={veinStroke} strokeWidth={2.6} fill="none">
          <path d={`M ${vx},6 Q ${vx + 12},-18 ${vx + 22},-32`} />
          <path d={`M ${vx},10 Q ${vx + 10},28 ${vx + 20},40`} />
        </g>
      ))}
      {/* Luminous Chloroplast Energy Dots Along Leaf Margin */}
      <g fill="#A7F3D0" stroke="none">
        {[-60, -28, 6, 40, 72].map((cx, i) => (
          <React.Fragment key={i}>
            <circle cx={cx} cy={-26 + (i % 2) * 8} r={4.2} opacity={0.85} />
            <circle cx={cx - 4} cy={30 - (i % 2) * 6} r={3.8} opacity={0.78} />
          </React.Fragment>
        ))}
      </g>

      {/* Cute Rounded Slug Head & Twin Rhinophore Ear-Stalks on Left Front */}
      <path d={`M -88,-6 Q -108,${(-36 - ripple).toFixed(1)} -118,${(-46 - ripple).toFixed(1)}`} fill="none" stroke={strokeCol} strokeWidth={7} />
      <path d={`M -88,-6 Q -108,${(-36 - ripple).toFixed(1)} -118,${(-46 - ripple).toFixed(1)}`} fill="none" stroke={wingFill} strokeWidth={3.5} />
      <path d={`M -74,-16 Q -84,${(-46 + ripple).toFixed(1)} -92,${(-58 + ripple).toFixed(1)}`} fill="none" stroke={strokeCol} strokeWidth={7} />
      <path d={`M -74,-16 Q -84,${(-46 + ripple).toFixed(1)} -92,${(-58 + ripple).toFixed(1)}`} fill="none" stroke={wingFill} strokeWidth={3.5} />
      <ellipse cx={-82} cy={4} rx={24} ry={20} fill={bodyFill} />

      {/* Bright Expressive Eyes (or Glowing Silhouette Eyes) */}
      {blinking && !isSil ? (
        <path d="M -94,2 Q -88,8 -82,2" fill="none" stroke={INK} strokeWidth={3} />
      ) : (
        <g>
          <circle cx={-90} cy={-2} r={6.5} fill={isSil ? "#A7F3D0" : "#FFFFFF"} stroke={strokeCol} strokeWidth={2.2} />
          {!isSil && <circle cx={-91} cy={-2} r={3.6} fill={EYE_DARK} stroke="none" />}
          <circle cx={-92.5} cy={-4} r={1.8} fill="#FFFFFF" stroke="none" />
        </g>
      )}
      {!isSil && <path d="M -96,12 Q -88,18 -80,12" fill="none" stroke="#064E3B" strokeWidth={2.8} />}
    </g>
  );
};

/* ============================================================================
 * 3. CuteTexasHornedLizard — Outro Poll Candidate #2 (Thằn lằn sừng Texas)
 * ========================================================================== */

export const CuteTexasHornedLizard: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  disableBlink?: boolean;
}> = ({ x, y, scale = 1, frame, disableBlink = false }) => {
  const pulse = Math.sin(frame * 0.14) * 3;
  const blinking = !disableBlink && isAnimalBlinking(frame, 61);
  return (
    <g
      id="animal-cute-texas-horned-lizard"
      transform={`translate(${x.toFixed(1)}, ${(y + pulse * 0.5).toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Short Tapered Spiny Tail */}
      <path d="M 52,18 Q 92,22 108,8 Q 92,36 52,32 Z" fill="#C2410C" />
      {/* 4 Sturdy Desert Legs */}
      <path d="M -42,32 L -60,58 L -74,60" fill="none" stroke="#B45309" strokeWidth={9} />
      <path d="M -42,32 L -60,58 L -74,60" fill="none" stroke={INK} strokeWidth={2.6} />
      <path d="M 38,32 L 56,58 L 70,60" fill="none" stroke="#B45309" strokeWidth={9} />
      <path d="M 38,32 L 56,58 L 70,60" fill="none" stroke={INK} strokeWidth={2.6} />

      {/* Broad Flat Armored Desert Oval Body with Fringe Spikes */}
      <ellipse cx={6} cy={18} rx={62} ry={34} fill="#D97706" />
      <ellipse cx={6} cy={22} rx={44} ry={20} fill="#FDE68A" opacity={0.62} stroke="none" />
      {/* Iconic Back Pattern Spots & Fringe Spines */}
      {[-34, -10, 14, 38].map((sx, idx) => (
        <g key={idx}>
          <polygon points={`${sx - 5},-14 ${sx},-26 ${sx + 5},-14`} fill="#9A3412" stroke={INK} strokeWidth={2} />
          <ellipse cx={sx} cy={8 + (idx % 2) * 8} rx={7} ry={5} fill="#9A3412" opacity={0.75} stroke="none" />
        </g>
      ))}

      {/* Crown of Desert Horns on Head! */}
      <g fill="#FDE68A" stroke={INK} strokeWidth={2.6}>
        <polygon points="-66,-22 -78,-48 -56,-28" />
        <polygon points="-50,-28 -54,-56 -40,-30" />
        <polygon points="-34,-26 -30,-52 -24,-24" />
      </g>
      {/* Armored Head Facing Left */}
      <ellipse cx={-56} cy={-4} rx={32} ry={24} fill="#EA580C" />

      {/* Fierce-Cute Eye + Subtle Crimson Micro-Squirt Spark! */}
      {blinking ? (
        <path d="M -72,-6 Q -64,0 -56,-6" fill="none" stroke={INK} strokeWidth={3} />
      ) : (
        <g>
          <circle cx={-64} cy={-8} r={9.5} fill="#FEF08A" stroke={INK} strokeWidth={2.6} />
          <circle cx={-66} cy={-8} r={5} fill={EYE_DARK} stroke="none" />
          <circle cx={-68} cy={-10.5} r={2.2} fill="#FFFFFF" stroke="none" />
          {/* Tiny Ruby Blood-Squirt Defense Arc Hint */}
          <path d="M -76,-10 Q -94,-18 -108,-12" fill="none" stroke="#EF4444" strokeWidth={3.5} strokeDasharray="6 5" />
          <circle cx={-112} cy={-10} r={4} fill="#EF4444" stroke="none" />
        </g>
      )}
      <path d="M -82,6 Q -68,12 -52,6" fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/* ============================================================================
 * 4. CuteForestToad & CuteGiantSpider & CuteFireAnt — Forest Floor Rivals!
 * ========================================================================== */

export const CuteForestToad: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame: number;
  mode?: "silhouette" | "hungry" | "gagging";
}> = ({ x, y, scale = 1, flipX = false, frame, mode = "hungry" }) => {
  const dir = flipX ? -1 : 1;
  const throat = 1 + Math.sin(frame * 0.18) * 0.08;
  const isSil = mode === "silhouette";
  const bodyFill = isSil ? "#0F172A" : "#4D7C0F";
  const bellyFill = isSil ? "#1E293B" : "#D9F99D";
  const strokeCol = isSil ? "#334155" : INK;

  return (
    <g
      id={`creature-forest-toad-${mode}`}
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={strokeCol}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Plump Swamp Toad Body */}
      <ellipse cx={0} cy={14} rx={88} ry={58} fill={bodyFill} />
      <ellipse cx={-14} cy={30} rx={58} ry={34 * throat} fill={bellyFill} stroke="none" />
      {/* Wart Spots (non-silhouette) */}
      {!isSil && (
        <g fill="#365314" stroke="none" opacity={0.65}>
          <circle cx={34} cy={-8} r={8} />
          <circle cx={52} cy={14} r={6} />
          <circle cx={14} cy={-20} r={7} />
        </g>
      )}
      {/* Sturdy Hind & Front Legs */}
      <path d="M 38,48 Q 74,42 78,70 L 42,72 Z" fill={bodyFill} />
      <path d="M -42,46 L -54,72 L -74,72" fill="none" stroke={bodyFill} strokeWidth={12} />
      <path d="M -42,46 L -54,72 L -74,72" fill="none" stroke={strokeCol} strokeWidth={3} />

      {/* Big Bulging Toad Eyes on Top */}
      <circle cx={-38} cy={-40} r={19} fill={bodyFill} />
      <circle cx={-12} cy={-44} r={18} fill={bodyFill} />
      {mode === "gagging" ? (
        <g stroke="#FEF08A" strokeWidth={3.6} fill="none">
          <path d="M -45,-46 L -31,-34 M -31,-46 L -45,-34" />
          <path d="M -19,-50 L -5,-38 M -5,-50 L -19,-38" />
        </g>
      ) : (
        <g>
          <circle cx={-38} cy={-40} r={11} fill={isSil ? "#FACC15" : "#FEF08A"} stroke={strokeCol} strokeWidth={2.5} />
          <circle cx={-40} cy={-40} r={5.2} fill={EYE_DARK} stroke="none" />
          <circle cx={-12} cy={-44} r={10} fill={isSil ? "#FACC15" : "#FEF08A"} stroke={strokeCol} strokeWidth={2.5} />
          <circle cx={-14} cy={-44} r={4.8} fill={EYE_DARK} stroke="none" />
        </g>
      )}

      {/* Wide Toad Mouth (Open Gagging vs Hungry Closed/Tongue) */}
      {mode === "gagging" ? (
        <ellipse cx={-66} cy={8} rx={22} ry={26} fill="#991B1B" stroke={INK} strokeWidth={3.5} />
      ) : (
        <path d="M -84,8 Q -56,18 -24,10" fill="none" stroke={strokeCol} strokeWidth={4} />
      )}
    </g>
  );
};

export const CuteGiantSpider: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  silhouette?: boolean;
}> = ({ x, y, scale = 1, frame, silhouette = false }) => {
  const wiggle = Math.sin(frame * 0.16) * 5;
  const bodyCol = silhouette ? "#0F172A" : "#312E81";
  const strokeCol = silhouette ? "#475569" : INK;
  return (
    <g
      id="creature-giant-spider"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}
      stroke={strokeCol}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 8 Looming Spider Legs */}
      {[-1, 1].map((side) => (
        <g key={side} fill="none" stroke={strokeCol} strokeWidth={5.5}>
          <path d={`M ${side * 16},-8 L ${side * 58},${(-46 + wiggle).toFixed(1)} L ${side * 96},${(-10 + wiggle).toFixed(1)}`} />
          <path d={`M ${side * 20},2 L ${side * 68},${(-24 - wiggle).toFixed(1)} L ${side * 108},${(18 - wiggle).toFixed(1)}`} />
          <path d={`M ${side * 20},14 L ${side * 66},${(6 + wiggle).toFixed(1)} L ${side * 102},${(46 + wiggle).toFixed(1)}`} />
          <path d={`M ${side * 16},24 L ${side * 52},${(32 - wiggle).toFixed(1)} L ${side * 82},${(66 - wiggle).toFixed(1)}`} />
        </g>
      ))}
      <ellipse cx={0} cy={22} rx={36} ry={30} fill={bodyCol} />
      <circle cx={0} cy={-10} r={22} fill={bodyCol} />
      {/* Glowing Predator Eyes */}
      <g fill="#F87171" stroke="none">
        <circle cx={-8} cy={-14} r={4.5} />
        <circle cx={8} cy={-14} r={4.5} />
        <circle cx={-15} cy={-8} r={2.8} />
        <circle cx={15} cy={-8} r={2.8} />
      </g>
    </g>
  );
};

export const CuteFireAnt: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
}> = ({ x, y, scale = 1, flipX = false }) => {
  const dir = flipX ? -1 : 1;
  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      stroke={INK}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g fill="none" stroke="#991B1B" strokeWidth={4}>
        <path d="M -10,6 L -22,22" />
        <path d="M 4,6 L 0,24" />
        <path d="M 18,6 L 26,22" />
      </g>
      <ellipse cx={26} cy={4} rx={16} ry={12} fill="#B91C1C" />
      <ellipse cx={2} cy={4} rx={12} ry={9} fill="#DC2626" />
      <circle cx={-18} cy={0} r={12} fill="#EF4444" />
      <path d="M -24,-10 Q -34,-22 -40,-20" fill="none" stroke={INK} strokeWidth={2.4} />
      <circle cx={-22} cy={-2} r={3.2} fill="#FFFFFF" stroke="none" />
      <circle cx={-23} cy={-2} r={1.8} fill={EYE_DARK} stroke="none" />
    </g>
  );
};
