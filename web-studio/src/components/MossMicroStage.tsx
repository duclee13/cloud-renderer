import React from "react";
import { Easing, interpolate } from "remotion";
import { CuteTardigrade, CuteGardenSnail } from "./TardigradeSpriteKit";
import type { AutoTimeOfDay, MossDetailId, MossEnvId } from "../lib/v7/episodeJsonSchema";

const INK = "#1E293B";

export interface MossMicroStageProps {
  env?: MossEnvId;
  detail?: MossDetailId;
  timeOfDay?: AutoTimeOfDay;
  frame: number;
  localFrame: number;
  durationFrames: number;
  uid?: string;
}

/* ============================================================================
 * STATIC 3-LAYER MICRO-MOSS / SPACE / ICE BACKDROPS (React.memo — ZERO frame prop!)
 *   - 5 environments: SPACE_ORBIT, MOSS_WET, MOSS_DRY, ANTARCTIC_ICE, MOSS_RAIN
 *   - 0 blur, lightweight crisp vector particles for lean 1080p MP4 file sizes!
 * ========================================================================== */

const MossMicroBackdropStatic: React.FC<{
  env: MossEnvId;
  gradId: string;
  firstRainDryGround?: boolean;
}> = React.memo(({ env, gradId, firstRainDryGround = false }) => {
  if (env === "SPACE_ORBIT") {
    return (
      <g id="moss-micro-static-SPACE_ORBIT">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="65%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Lean crisp star field (14 stars — zero bitrate bloat!) */}
        {[
          { x: 145, y: 185, r: 3.5 },
          { x: 340, y: 295, r: 2.8 },
          { x: 560, y: 140, r: 4 },
          { x: 785, y: 260, r: 2.5 },
          { x: 1090, y: 175, r: 3.5 },
          { x: 1320, y: 290, r: 3 },
          { x: 1580, y: 150, r: 4 },
          { x: 1760, y: 310, r: 2.8 },
          { x: 230, y: 490, r: 3 },
          { x: 1690, y: 475, r: 3.5 },
          { x: 460, y: 420, r: 2.5 },
          { x: 1440, y: 410, r: 2.8 },
        ].map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E0F2FE" opacity={0.8} stroke="none" />
        ))}
        {/* Curved Glowing Blue Earth Arc below spacecraft hull */}
        <path
          d="M -120,1080 Q 960,590 2040,1080 Z"
          fill="#0284C7"
          stroke="#7DD3FC"
          strokeWidth={10}
        />
        <path
          d="M 80,1080 Q 960,655 1840,1080 Z"
          fill="#0369A1"
          stroke="none"
        />
        {/* Crisp stylized white cloud swirls on Earth */}
        <path d="M 480,900 Q 620,860 760,892 M 1120,880 Q 1280,850 1440,895" fill="none" stroke="#E0F2FE" strokeWidth={18} strokeLinecap="round" opacity={0.45} />
        {/* Metallic Spacecraft Exterior Hull Plate where the dry Tun rests */}
        <path
          d="M 410,742 L 1510,742 L 1600,842 L 320,842 Z"
          fill="#64748B"
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path d="M 445,758 L 1475,758" stroke="#CBD5E1" strokeWidth={4} opacity={0.7} />
        {/* Hull bolts */}
        {[490, 740, 1180, 1430].map((bx, i) => (
          <circle key={i} cx={bx} cy={792} r={8} fill="#334155" stroke="#94A3B8" strokeWidth={2.5} />
        ))}
      </g>
    );
  }

  if (env === "ANTARCTIC_ICE") {
    return (
      <g id="moss-micro-static-ANTARCTIC_ICE">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C4A6E" />
            <stop offset="55%" stopColor="#0369A1" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${gradId})`} stroke="none" />
        {/* Faceted Deep Antarctic Glacier Walls */}
        <polygon points="0,340 420,240 760,420 1180,260 1620,380 1920,280 1920,1080 0,1080" fill="#075985" opacity={0.55} />
        <polygon points="0,730 1920,730 1920,1080 0,1080" fill="#E0F2FE" opacity={0.22} />
        {/* Crisp Ice Crystal Facet Lines */}
        <path d="M 220,260 L 380,680 M 1560,240 L 1420,690 M 640,220 L 720,440" stroke="#BAE6FD" strokeWidth={3.5} opacity={0.35} />
      </g>
    );
  }

  // MOSS_WET, MOSS_DRY, MOSS_RAIN — 3-Layer Magnified Macro Moss World!
  const isDry = env === "MOSS_DRY";
  const isRain = env === "MOSS_RAIN";
  const isParchedGround = isDry || firstRainDryGround;
  const skyTop = isDry ? "#FEF08A" : isRain ? "#64748B" : "#BAE6FD";
  const skyBottom = isDry ? "#FDE68A" : isRain ? "#94A3B8" : "#E0F2FE";
  const farMoss = isDry ? "#CA8A04" : firstRainDryGround ? "#A16207" : isRain ? "#15803D" : "#22C55E";
  const midLeaf = isDry ? "#D97706" : firstRainDryGround ? "#B45309" : isRain ? "#16A34A" : "#4ADE80";
  const floorTop = isDry ? "#B45309" : firstRainDryGround ? "#92400E" : isRain ? "#166534" : "#15803D";
  const floorBot = isDry ? "#92400E" : firstRainDryGround ? "#78350F" : isRain ? "#14532D" : "#166534";

  return (
    <g id={`moss-micro-static-${env}`} data-first-rain-dry={firstRainDryGround ? "true" : "false"}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
      </defs>

      {/* Layer 1: Bright Macro Sky / Filtered Forest Light */}
      <rect x={0} y={0} width={1920} height={745} fill={`url(#${gradId})`} stroke="none" />
      {!isRain && (
        <g opacity={isDry ? 0.45 : 0.24} stroke="none">
          <polygon points="1180,0 1440,0 920,780 620,780" fill="#FEF9C3" />
          <polygon points="1500,0 1760,0 1320,780 1050,780" fill="#FEF08A" />
        </g>
      )}

      {/* Layer 2: Giant Magnified Moss Fronds & Leaf Stalks framing left & right */}
      <path
        d="M 0,620 Q 320,490 660,595 T 1340,565 T 1920,610 L 1920,760 L 0,760 Z"
        fill={farMoss}
        opacity={0.78}
        stroke="none"
      />
      {[
        { x: 140, rot: -16, s: 1.1 },
        { x: 340, rot: 12, s: 0.92 },
        { x: 1580, rot: -14, s: 0.96 },
        { x: 1780, rot: 18, s: 1.12 },
      ].map((lf, idx) => (
        <g key={idx} transform={`translate(${lf.x}, 745) rotate(${lf.rot}) scale(${lf.s})`}>
          <path d="M 0,0 C -36,-110 -26,-230 0,-305 C 26,-230 36,-110 0,0 Z" fill={midLeaf} stroke={INK} strokeWidth={3.5} />
          <line x1={0} y1={0} x2={0} y2={-275} stroke={floorTop} strokeWidth={3} opacity={0.75} />
        </g>
      ))}

      {/* Layer 3: Lush Macro Moss Cushion Floor (y=735..1080) */}
      <rect x={0} y={735} width={1920} height={345} fill={floorTop} stroke="none" />
      <path d="M 0,762 Q 480,726 960,750 T 1920,746 L 1920,1080 L 0,1080 Z" fill={floorBot} stroke="none" />
      <path d="M 0,742 Q 480,716 960,738 T 1920,734" fill="none" stroke={INK} strokeWidth={4} />

      {/* Glistening Thin Water Film on MOSS_WET / MOSS_RAIN (omitted on Beat 47 first drop while ground is still dry!) */}
      {!isParchedGround && (
        <g id="moss-water-film-static">
          <ellipse cx={960} cy={798} rx={680} ry={46} fill="#38BDF8" opacity={0.34} stroke="#7DD3FC" strokeWidth={3} />
          {/* Crisp glistening macro dewdrops */}
          {[
            { x: 430, y: 785, r: 16 },
            { x: 1460, y: 778, r: 18 },
            { x: 1320, y: 814, r: 12 },
            { x: 580, y: 816, r: 11 },
          ].map((d, i) => (
            <g key={i} transform={`translate(${d.x}, ${d.y})`}>
              <circle cx={0} cy={0} r={d.r} fill="#BAE6FD" fillOpacity={0.75} stroke="#0284C7" strokeWidth={2.5} />
              <circle cx={-d.r * 0.3} cy={-d.r * 0.3} r={d.r * 0.25} fill="#FFFFFF" stroke="none" />
            </g>
          ))}
        </g>
      )}

      {/* Dry Cracked Texture on MOSS_DRY and Beat 47 first-drop parched moss */}
      {isParchedGround && (
        <g stroke="#78350F" strokeWidth={3} fill="none" opacity={0.55}>
          <path d="M 520,790 L 580,810 L 630,788 M 1180,805 L 1250,785 L 1310,815 M 820,830 L 890,812 L 950,834" />
          {firstRainDryGround && (
            /* Subtle barely-damp moss patch right where the very first raindrop hits (no big puddle!) */
            <ellipse cx={920} cy={798} rx={78} ry={14} fill="#14532D" opacity={0.34} stroke="none" />
          )}
        </g>
      )}
    </g>
  );
});
MossMicroBackdropStatic.displayName = "MossMicroBackdropStatic";

/* ============================================================================
 * MAIN COMPONENT: MossMicroStage + 16 Continuous Tardigrade Story Beats
 * ========================================================================== */

export const MossMicroStage: React.FC<MossMicroStageProps> = ({
  env = "MOSS_WET",
  detail = "NONE",
  frame,
  localFrame,
  durationFrames,
  uid = "moss",
}) => {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `moss-micro-grad-${env}-${safeUid}`;
  const activeLocal = Math.max(0, localFrame);
  const safeDur = Math.max(1, durationFrames);
  const isBeat47FirstRain = detail === "TARDI_MOSS_B47_FIRST_RAIN_DROP";

  return (
    <g id="stage-moss-micro" data-env={env} data-detail={detail}>
      <MossMicroBackdropStatic env={env} gradId={gradId} firstRainDryGround={isBeat47FirstRain} />

      {/* Lean Rain Drops for MOSS_RAIN (only 10 crisp drops -> zero bitrate bloat!) */}
      {env === "MOSS_RAIN" && (
        <g id="moss-rain-drops" stroke="#BAE6FD" strokeWidth={4} strokeLinecap="round" opacity={0.72}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((ri) => {
            const rx = 240 + ri * 158;
            const ry = 180 + ((frame * 14 + ri * 95) % 620);
            return <line key={ri} x1={rx} y1={ry} x2={rx - 10} y2={ry + 34} />;
          })}
        </g>
      )}

      {/* BEAT 1 (SPACE_ORBIT): Dry Tun lying naked on spacecraft exterior hull above blue Earth */}
      {detail === "TARDI_MOSS_B01_SPACE_TUN" && (
        <CuteTardigrade x={960} y={748} scale={1.18} frame={frame} tunState="tun" accessory="none" />
      )}

      {/* BEAT 2 (SPACE_ORBIT): Continuous x=960, y=748 + harsh solar radiation rays & cold gauge */}
      {detail === "TARDI_MOSS_B02_SPACE_HAZARDS" && (
        <>
          {/* Sharp sweeping solar radiation rays */}
          <g stroke="#FACC15" strokeWidth={5} strokeLinecap="round" opacity={0.78}>
            {[0, 1, 2, 3].map((ri) => {
              const offset = ((frame * 12 + ri * 140) % 520);
              return <line key={ri} x1={380 + ri * 310 + offset * 0.2} y1={240 + offset * 0.6} x2={440 + ri * 310 + offset * 0.2} y2={350 + offset * 0.6} />;
            })}
          </g>
          {/* Compact Space Extreme Cold Readout (widened with generous >= 36px side padding!) */}
          <g transform="translate(1510, 345)">
            <rect x={-172} y={-48} width={344} height={96} rx={24} fill="#0F172A" stroke="#38BDF8" strokeWidth={3.5} />
            <text x={0} y={-8} textAnchor="middle" fill="#BAE6FD" fontSize={20} fontWeight={900} fontFamily="'Be Vietnam Pro', Arial, sans-serif">
              CHÂN KHÔNG
            </text>
            <text x={0} y={28} textAnchor="middle" fill="#F87171" fontSize={24} fontWeight={900} fontFamily="'Be Vietnam Pro', Arial, sans-serif">
              -200°C • BỨC XẠ
            </text>
          </g>
          <CuteTardigrade x={960} y={748} scale={1.18} frame={frame} tunState="tun" accessory="none" />
        </>
      )}

      {/* BEAT 9 (MOSS_WET): Leisurely stroll on sparkling wet moss toward green algae */}
      {detail === "TARDI_MOSS_B09_WET_STROLL" && (() => {
        const tx = interpolate(activeLocal, [0, safeDur], [680, 940], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {/* Plump green algae spheres ahead */}
            <circle cx={1160} cy={768} r={26} fill="#22C55E" stroke={INK} strokeWidth={3.5} />
            <circle cx={1210} cy={782} r={20} fill="#4ADE80" stroke={INK} strokeWidth={3} />
            <CuteTardigrade x={tx} y={792} scale={1.26} frame={frame} pose="walk" tunState="active" emotion="happy" accessory="scarf_yellow" />
          </>
        );
      })()}

      {/* BEAT 10 (MOSS_WET): Continuous x=940 -> sipping delicious green algae cell */}
      {detail === "TARDI_MOSS_B10_EAT_ALGAE" && (
        <>
          <circle cx={1088} cy={740} r={34} fill="#22C55E" stroke={INK} strokeWidth={4} />
          <circle cx={1078} cy={730} r={10} fill="#86EFAC" stroke="none" opacity={0.7} />
          <CuteTardigrade x={940} y={792} scale={1.26} frame={frame} pose="sip" tunState="active" emotion="happy" accessory="scarf_yellow" />
        </>
      )}

      {/* BEAT 11 (MOSS_DRY): Harsh sun evaporating moss water; surprised hero looks up */}
      {detail === "TARDI_MOSS_B11_SUN_DRIES_MOSS" && (
        <>
          {/* Rising heat evaporation ripples */}
          {[740, 940, 1140].map((ex, i) => (
            <path
              key={i}
              d={`M ${ex},${(680 - ((frame * 2.2 + i * 40) % 130)).toFixed(1)} Q ${ex - 16},${(640 - ((frame * 2.2 + i * 40) % 130)).toFixed(1)} ${ex},${(600 - ((frame * 2.2 + i * 40) % 130)).toFixed(1)}`}
              fill="none"
              stroke="#FEF08A"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.78}
            />
          ))}
          <CuteTardigrade x={940} y={792} scale={1.24} frame={frame} pose="walk" tunState="active" emotion="surprised" accessory="scarf_yellow" />
        </>
      )}

      {/* BEAT 16 (MOSS_DRY — SILENT): Motionless golden Tun resting like a grain of dry dust */}
      {detail === "TARDI_MOSS_B16_SILENT_TUN" && (
        <CuteTardigrade x={940} y={796} scale={1.16} frame={frame} tunState="tun" accessory="none" />
      )}

      {/* BEAT 27 (ANTARCTIC_ICE): Natural faceted Antarctic ice block + moss tuft + direct dashed magnifier link */}
      {detail === "TARDI_MOSS_B27_ANTARCTIC_BLOCK" && (
        <g id="moss-b27-antarctic-ice-block" transform="translate(920, 520)">
          {/* Natural beveled 0-blur Antarctic crystal ice block */}
          <polygon
            points="-275,-120 -205,-168 185,-162 272,-106 258,136 188,168 -216,164 -282,112"
            fill="#BAE6FD"
            fillOpacity={0.38}
            stroke="#E0F2FE"
            strokeWidth={6}
            strokeLinejoin="round"
          />
          {/* Crisp top crystal bevel facet */}
          <polygon
            points="-275,-120 -205,-168 185,-162 272,-106 168,-88 -195,-92"
            fill="#E0F2FE"
            fillOpacity={0.36}
            stroke="#FFFFFF"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          {/* Diagonal 0-blur glacial specular reflection bands */}
          <polygon points="-165,-146 -98,-146 -175,148 -232,148" fill="#FFFFFF" opacity={0.18} stroke="none" />
          <polygon points="48,-148 92,-148 16,152 -24,152" fill="#FFFFFF" opacity={0.15} stroke="none" />
          {/* Crisp internal frost fracture lines & trapped ice bubbles */}
          <path
            d="M -215,-54 L -150,-22 L -175,34 M 155,-74 L 204,-38 L 182,24 M -120,122 L -60,148"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth={3}
            opacity={0.62}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={-188} cy={62} r={7} fill="#E0F2FE" opacity={0.55} />
          <circle cx={196} cy={78} r={5.5} fill="#E0F2FE" opacity={0.55} />
          <circle cx={120} cy={-118} r={6} fill="#FFFFFF" opacity={0.55} />

          {/* Frozen moss tuft inside ice */}
          <ellipse cx={-12} cy={46} rx={148} ry={56} fill="#166534" stroke={INK} strokeWidth={4} />
          <ellipse cx={-45} cy={22} rx={78} ry={34} fill="#15803D" stroke="none" />
          {/* Subtle yellow target pin right at center of moss tuft */}
          <circle cx={-12} cy={38} r={14} fill="none" stroke="#FEF08A" strokeWidth={3.5} />
          <circle cx={-12} cy={38} r={4.5} fill="#FEF08A" stroke="none" />

          {/* Direct dashed connector line from center of moss tuft (-12, 38) right to zoomed Tun circle edge! */}
          <line
            id="moss-b27-zoom-link"
            x1={-12}
            y1={38}
            x2={292}
            y2={-22}
            stroke="#FEF08A"
            strokeWidth={4.5}
            strokeDasharray="10 8"
            strokeLinecap="round"
          />

          {/* Magnifier zoom circle on right showing tiny resting Tun (accessory="none") */}
          <g transform="translate(402, -25)">
            <circle cx={0} cy={0} r={112} fill="#0F172A" stroke="#FEF08A" strokeWidth={6} />
            <CuteTardigrade x={0} y={38} scale={1.1} frame={frame} tunState="tun" accessory="none" />
          </g>
        </g>
      )}

      {/* BEAT 34 (MOSS_WET): Slow-crawling hero while unmistakable crisp 2D Garden Snail looms right! */}
      {detail === "TARDI_MOSS_B34_SNAIL_SHADOW" && (() => {
        const tx = interpolate(activeLocal, [0, safeDur], [640, 770], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const sx = interpolate(activeLocal, [0, safeDur], [1390, 1210], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            <CuteTardigrade x={tx} y={794} scale={1.18} frame={frame} pose="walk" tunState="active" emotion="surprised" accessory="scarf_yellow" />
            <CuteGardenSnail x={sx} y={796} scale={1.48} flipX={true} frame={frame} />
          </>
        );
      })()}

      {/* BEAT 44 (MOSS_DRY): Gentle breeze rolling dry Tun across parched moss */}
      {detail === "TARDI_MOSS_B44_WIND_DRIFT" && (() => {
        const tunX = interpolate(activeLocal, [0, safeDur], [640, 1180], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            <g fill="none" stroke="#FEF3C7" strokeWidth={5} strokeLinecap="round" opacity={0.62}>
              <path d="M 380,620 Q 640,585 900,625 Q 1120,655 1360,610" />
              <path d="M 460,695 Q 720,670 980,700 Q 1200,720 1440,685" />
            </g>
            <CuteTardigrade x={tunX} y={794} scale={1.12} frame={frame} tunState="tun" accessory="none" />
          </>
        );
      })()}

      {/* BEAT 47 (MOSS_RAIN): Bright raindrop lands squarely on Tun -> luminous revival rings! */}
      {detail === "TARDI_MOSS_B47_FIRST_RAIN_DROP" && (() => {
        const dropY = interpolate(activeLocal, [0, 32], [290, 742], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.quad),
        });
        const hit = activeLocal >= 30;
        const ringT = interpolate(activeLocal, [30, 74], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <>
            {!hit && (
              <path
                d="M 0,-22 C 14,-4 15,14 0,22 C -15,14 -14,-4 0,-22 Z"
                transform={`translate(920, ${dropY.toFixed(1)})`}
                fill="#7DD3FC"
                stroke="#FFFFFF"
                strokeWidth={3}
              />
            )}
            <CuteTardigrade x={920} y={796} scale={1.18} frame={frame} tunState="tun" accessory="none" />
            {hit && (
              <g fill="none" stroke="#FEF08A" strokeWidth={4} opacity={(1 - ringT * 0.78).toFixed(2)}>
                <circle cx={920} cy={760} r={Number((28 + ringT * 115).toFixed(1))} />
                <circle cx={920} cy={760} r={Number((14 + ringT * 68).toFixed(1))} stroke="#7DD3FC" />
              </g>
            )}
          </>
        );
      })()}

      {/* BEAT 48 (MOSS_RAIN): Continuous at x=920 -> dry Tun hydrates smoothly back to bright aqua-cyan! */}
      {detail === "TARDI_MOSS_B48_GLASS_MELTS" && (() => {
        const hydrated = activeLocal >= 22;
        return (
          <>
            {[0, 1, 2, 3, 4].map((si) => (
              <path
                key={si}
                d="M 0,-11 L 3,-3 L 11,0 L 3,3 L 0,11 L -3,3 L -11,0 L -3,-3 Z"
                transform={`translate(${760 + si * 82}, ${(620 + Math.sin(frame * 0.1 + si) * 22).toFixed(1)})`}
                fill="#FEF08A"
                opacity={0.82}
              />
            ))}
            <CuteTardigrade
              x={920}
              y={794}
              scale={1.24}
              frame={frame}
              pose="walk"
              tunState={hydrated ? "active" : "shrinking"}
              emotion="happy"
              hideEmotionBadge={true}
              accessory={hydrated ? "scarf_yellow" : "none"}
            />
          </>
        );
      })()}

      {/* BEAT 49 (MOSS_WET): Continuous from Beat 48 -> 8 chubby legs stretching & walking happily */}
      {detail === "TARDI_MOSS_B49_EIGHT_LEGS_MOVE" && (() => {
        const tx = interpolate(activeLocal, [0, safeDur], [920, 1050], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <CuteTardigrade
            x={tx}
            y={792}
            scale={1.26}
            frame={frame}
            pose="walk"
            tunState="active"
            emotion="happy"
            hideEmotionBadge={true}
            accessory="scarf_yellow"
          />
        );
      })()}

      {/* BEAT 50 (MOSS_WET): Hero (scarf_yellow) eating algae while 2 companion tardigrades (accessory="none") swim back */}
      {detail === "TARDI_MOSS_B50_EAT_WITH_PEERS" && (
        <>
          <CuteTardigrade x={560} y={766} scale={0.82} frame={frame + 13} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="none" />
          <CuteTardigrade x={1340} y={768} scale={0.78} flipX={true} frame={frame + 27} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="none" />
          <circle cx={1088} cy={744} r={28} fill="#22C55E" stroke={INK} strokeWidth={3.5} />
          <CuteTardigrade x={940} y={794} scale={1.26} frame={frame} pose="sip" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="scarf_yellow" />
        </>
      )}

      {/* BEAT 53 (MOSS_WET): Post-rain sunlit proud smile */}
      {detail === "TARDI_MOSS_B53_STRONG_OWN_WAY" && (
        <CuteTardigrade x={940} y={792} scale={1.32} frame={frame} pose="wave" tunState="active" emotion="proud" hideEmotionBadge={true} accessory="scarf_yellow" />
      )}

      {/* BEAT 54 (MOSS_WET): Wider peaceful post-rain moss carpet */}
      {detail === "TARDI_MOSS_B54_BESIDE_YOU" && (
        <CuteTardigrade x={960} y={792} scale={0.96} frame={frame} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="scarf_yellow" />
      )}

      {/* BEAT 55 (MOSS_WET): Hidden thriving moss world — ONLY hero wears scarf_yellow; 4 peers strictly accessory="none"! */}
      {detail === "TARDI_MOSS_B55_HIDDEN_WORLD" && (
        <>
          <CuteTardigrade x={490} y={784} scale={0.82} frame={frame + 7} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="none" />
          <CuteTardigrade x={690} y={798} scale={0.76} flipX={true} frame={frame + 19} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="none" />
          <CuteTardigrade x={930} y={792} scale={1.18} frame={frame} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="scarf_yellow" />
          <CuteTardigrade x={1195} y={796} scale={0.8} flipX={true} frame={frame + 31} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="none" />
          <CuteTardigrade x={1405} y={782} scale={0.74} frame={frame + 43} pose="walk" tunState="active" emotion="happy" hideEmotionBadge={true} accessory="none" />
        </>
      )}
    </g>
  );
};
