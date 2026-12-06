import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  sanitizeAndValidateEpisode,
  VALID_EXPLAINER_PALETTES,
  VALID_KINETIC_HEADLINE_POSITIONS,
  VALID_KINETIC_HEADLINE_TONES,
  type ExplainerPaletteId,
  type KineticHeadlinePosition,
  type KineticHeadlineTone,
} from "../src/lib/v7/episodeJsonSchema";
import {
  resolveAutoSfxPlan,
  resolveV24BgmSegments,
  VALID_AUTO_SFX_FILES,
  VALID_V24_BGM_FILES,
  V24_BGM_DEFAULT_VOLUME,
  V24_BGM_FADE_FRAMES,
} from "../src/lib/v7/autoSfxPlanner";
import { KineticHeadlineLayer } from "../src/components/KineticHeadlineLayer";
import { CleanExplainerStage } from "../src/components/CleanExplainerStage";
import {
  CuteCat,
  CuteDog,
  CuteBird,
  CuteAnt,
  CuteLizard,
  CuteOctopus,
  CuteShark,
  CuteDolphin,
  CuteWoodFrog,
  CuteTardigrade,
  CuteMantisShrimp,
  CuteImmortalJelly,
  CuteAxolotl,
  CutePlatypus,
  CuteVampireSquid,
  type AnimalAccessoryType,
  type AnimalAgeVariant,
  type WoodFrogFreezeState,
  type TardigradeTunState,
  type CuteMantisPose,
  type CuteJellyPose,
  type CuteAxolotlPose,
  type CutePlatypusPose,
  type CuteVampireSquidPose,
} from "../src/components/AnimalSpriteKit";
import {
  CuteBombardierBeetle,
  type CuteBombardierBeetlePose,
} from "../src/components/BombardierBeetleSpriteKit";
import {
  UniversalAutoStage,
  shouldHideTopChapterBanner,
} from "../src/components/v7/UniversalAutoStage";
import { normalizeSubtitleDisplayText } from "../src/remotion/compositions/V7MovieComposition";
import { EPISODE_VISUAL_REGISTRY } from "../src/components/v7/episodeVisuals";

const FORBIDDEN_SVG_PATTERNS = [
  "<feGaussianBlur",
  "<feDropShadow",
  "<foreignObject",
  'filter="url(',
  "fonts.googleapis.com",
];

function assertZeroForbiddenSvg(markup: string, label: string) {
  for (const pat of FORBIDDEN_SVG_PATTERNS) {
    assert.ok(!markup.includes(pat), `${label} must not contain forbidden pattern: ${pat}`);
  }
}

test("V24 #1: All 9 SFX WAVs (< 80 KB) and 3 loopable BGM WAVs (< 400 KB) exist and are valid RIFF/WAVE", () => {
  const sfxDir = path.resolve(__dirname, "../public/sfx");
  const bgmDir = path.resolve(__dirname, "../public/bgm");

  assert.equal(VALID_AUTO_SFX_FILES.length, 9, "Must register all 9 Auto-SFX WAV files");
  for (const fn of VALID_AUTO_SFX_FILES) {
    const fp = path.join(sfxDir, fn);
    assert.ok(fs.existsSync(fp), `Missing SFX WAV: ${fn}`);
    const stat = fs.statSync(fp);
    assert.ok(stat.size > 44 && stat.size < 80 * 1024, `${fn} size (${stat.size}B) must be < 80KB`);
    const buf = fs.readFileSync(fp);
    assert.equal(buf.subarray(0, 4).toString("ascii"), "RIFF", `${fn} must start with RIFF`);
    assert.equal(buf.subarray(8, 12).toString("ascii"), "WAVE", `${fn} must contain WAVE`);
  }

  assert.equal(VALID_V24_BGM_FILES.length, 3, "Must register all 3 V24 BGM loop WAV files");
  for (const fn of VALID_V24_BGM_FILES) {
    const fp = path.join(bgmDir, fn);
    assert.ok(fs.existsSync(fp), `Missing BGM WAV: ${fn}`);
    const stat = fs.statSync(fp);
    assert.ok(stat.size > 1000 && stat.size < 400 * 1024, `${fn} size (${stat.size}B) must be < 400KB`);
    const buf = fs.readFileSync(fp);
    assert.equal(buf.subarray(0, 4).toString("ascii"), "RIFF", `${fn} must start with RIFF`);
    assert.equal(buf.subarray(8, 12).toString("ascii"), "WAVE", `${fn} must contain WAVE`);
  }
});

test("V24 #2: autoSfxPlanner resolves headline_pop, tick, heartbeat, sparkle, BGM segments, and keeps Ep 9 & Ep 10 100% identical", () => {
  const v24Ep = sanitizeAndValidateEpisode({
    title: "V24 Story-First Kinetic Test",
    slug: "v24_story_first_test",
    storyMode: "ANIMAL_POV",
    bgmEnabled: true,
    beats: [
      {
        id: "b1",
        text: "Đêm khuya lúc 22 giờ.",
        ttsText: "Đêm khuya lúc 22 giờ.",
        stageType: "CLEAN_EXPLAINER",
        explainerPalette: "LAVENDER_NIGHT",
        timeBadge: "22:00",
        bgmMood: "CURIOUS",
        actors: [],
      },
      {
        id: "b2",
        text: "Cùng mốc giờ 22 giờ nhưng có tiêu đề kinetic.",
        ttsText: "Cùng mốc giờ 22 giờ nhưng có tiêu đề kinetic.",
        stageType: "CLEAN_EXPLAINER",
        explainerPalette: "SKY_BLUE",
        timeBadge: "22:00",
        kineticHeadline: { text: "BÍ MẬT RUNG ĐỘNG", tone: "GOLD", delayFrames: 4 },
        bgmMood: "CURIOUS",
        actors: [],
      },
      {
        id: "b3",
        text: "Chuyển sang 3 giờ sáng căng thẳng.",
        ttsText: "Chuyển sang 3 giờ sáng căng thẳng.",
        stageType: "CLEAN_EXPLAINER",
        explainerPalette: "ALERT_CORAL",
        timeBadge: "03:00",
        kineticHeadline: { text: "NGUY HIỂM!", tone: "ALERT" },
        bgmMood: "TENSE",
        actors: [],
      },
      {
        id: "b4",
        text: "Khoảnh khắc tim đập thình thịch trong im lặng.",
        ttsText: "Khoảnh khắc tim đập thình thịch trong im lặng.",
        stageType: "CLEAN_EXPLAINER",
        sfxCue: "heartbeat",
        bgmMood: "SILENT",
        actors: [],
      },
      {
        id: "b5",
        text: "Vỡ òa ấm áp ở đoạn kết.",
        ttsText: "Vỡ òa ấm áp ở đoạn kết.",
        stageType: "CLEAN_EXPLAINER",
        explainerPalette: "WARM_CREAM",
        sfxCue: "sparkle",
        bgmMood: "EMOTIONAL",
        actors: [],
      },
    ],
  });

  const timeline = v24Ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));

  const sfxEvents = resolveAutoSfxPlan(timeline, 45, true);
  assert.equal(sfxEvents.length, 5);
  assert.equal(sfxEvents[0].cueId, "tick");
  assert.equal(sfxEvents[0].fileName, "tick_clock.wav");
  assert.equal(sfxEvents[0].volume, 0.2);

  assert.equal(sfxEvents[1].cueId, "headline_pop");
  assert.equal(sfxEvents[1].fileName, "headline_pop.wav");
  assert.equal(sfxEvents[1].volume, 0.18);
  assert.equal(sfxEvents[1].startFrame, 180 + 2 + 4);

  // Beat 3 changed timeBadge ("22:00" -> "03:00"), so tick has priority over headline_pop
  assert.equal(sfxEvents[2].cueId, "tick");
  assert.equal(sfxEvents[2].fileName, "tick_clock.wav");

  assert.equal(sfxEvents[3].cueId, "heartbeat");
  assert.equal(sfxEvents[3].fileName, "heartbeat_soft.wav");

  assert.equal(sfxEvents[4].cueId, "sparkle");
  assert.equal(sfxEvents[4].fileName, "sparkle_warm.wav");

  // BGM segments: disabled -> []
  assert.equal(resolveV24BgmSegments(timeline, 45, false).length, 0);

  // BGM segments: enabled -> CURIOUS(0..360), TENSE(360..540), SILENT skipped(540..720), EMOTIONAL(720..900)
  const bgmSegs = resolveV24BgmSegments(timeline, 45, true);
  assert.equal(bgmSegs.length, 3);
  assert.equal(bgmSegs[0].mood, "CURIOUS");
  assert.equal(bgmSegs[0].fileName, "bgm_curious.wav");
  assert.equal(bgmSegs[0].startFrame, 0);
  assert.equal(bgmSegs[0].durationFrames, 360);
  assert.equal(bgmSegs[0].volume, V24_BGM_DEFAULT_VOLUME);
  assert.equal(bgmSegs[0].fadeFrames, V24_BGM_FADE_FRAMES);

  assert.equal(bgmSegs[1].mood, "TENSE");
  assert.equal(bgmSegs[1].fileName, "bgm_tense.wav");
  assert.equal(bgmSegs[1].startFrame, 360);
  assert.equal(bgmSegs[1].durationFrames, 180);

  assert.equal(bgmSegs[2].mood, "EMOTIONAL");
  assert.equal(bgmSegs[2].fileName, "bgm_emotional.wav");
  assert.equal(bgmSegs[2].startFrame, 720);
  assert.equal(bgmSegs[2].durationFrames, 180);

  // V24 Emotional/Silent auto-pop suppression rule:
  // In ANIMAL_POV / HUMAN_ANIMAL_POV, beats with bgmMood=EMOTIONAL|SILENT MUST NOT auto-insert pop or headline_pop
  // (only fire explicit sfxCue like sparkle/heartbeat/tick/ding or timeBadge ticks).
  for (const mode of ["ANIMAL_POV", "HUMAN_ANIMAL_POV"] as const) {
    const emoEp = sanitizeAndValidateEpisode({
      title: `V24 Emotional Mute Test (${mode})`,
      slug: `v24_emo_mute_${mode.toLowerCase()}`,
      storyMode: mode,
      bgmEnabled: true,
      beats: [
        {
          id: "e1",
          text: "Cảnh mở đầu hồi cảm xúc có tiêu đề kinetic nhưng không đặt sfxCue.",
          ttsText: "Cảnh mở đầu hồi cảm xúc có tiêu đề kinetic nhưng không đặt sfxCue.",
          stageType: "CLEAN_EXPLAINER",
          explainerPalette: "LAVENDER_NIGHT",
          kineticHeadline: { text: "GIẤC MƠ CỦA TÔI", tone: "EMOTION" },
          bgmMood: "EMOTIONAL",
          actors: [],
        },
        {
          id: "e2",
          text: "Cảnh SVG full-screen trong hồi cảm xúc không đặt sfxCue.",
          ttsText: "Cảnh SVG full-screen trong hồi cảm xúc không đặt sfxCue.",
          stageType: "CLEAN_EXPLAINER",
          customVisual: "OCTO_DREAMING_SLEEP",
          visualStep: 0,
          fullScreenVisual: true,
          bgmMood: "EMOTIONAL",
          actors: [],
        },
        {
          id: "e3",
          text: "Khoảnh khắc lặng im có tiêu đề nhưng không đặt sfxCue.",
          ttsText: "Khoảnh khắc lặng im có tiêu đề nhưng không đặt sfxCue.",
          stageType: "CLEAN_EXPLAINER",
          kineticHeadline: { text: "LẶNG YÊN", tone: "ALERT" },
          bgmMood: "SILENT",
          actors: [],
        },
        {
          id: "e4",
          text: "Khoảnh khắc lặng im đặt tường minh heartbeat.",
          ttsText: "Khoảnh khắc lặng im đặt tường minh heartbeat.",
          stageType: "CLEAN_EXPLAINER",
          sfxCue: "heartbeat",
          bgmMood: "SILENT",
          actors: [],
        },
        {
          id: "e5",
          text: "Khoảnh khắc cảm xúc đặt tường minh sparkle.",
          ttsText: "Khoảnh khắc cảm xúc đặt tường minh sparkle.",
          stageType: "CLEAN_EXPLAINER",
          sfxCue: "sparkle",
          bgmMood: "EMOTIONAL",
          actors: [],
        },
        {
          id: "e6",
          text: "Khoảnh khắc cảm xúc đặt tường minh tick.",
          ttsText: "Khoảnh khắc cảm xúc đặt tường minh tick.",
          stageType: "CLEAN_EXPLAINER",
          sfxCue: "tick",
          bgmMood: "EMOTIONAL",
          actors: [],
        },
      ],
    });
    const emoTimeline = emoEp.beats.map((b, idx) => ({
      id: b.id,
      startFrame: idx * 180,
      durationFrames: 180,
      stageType: b.stageType,
      autoStageSpec: b,
    }));
    const emoEvents = resolveAutoSfxPlan(emoTimeline, 45, true, mode);
    assert.deepEqual(
      emoEvents.map((ev) => ({ id: ev.beatId, cue: ev.cueId })),
      [
        { id: "e4", cue: "heartbeat" },
        { id: "e5", cue: "sparkle" },
        { id: "e6", cue: "tick" },
      ],
      `${mode} must suppress auto pop/headline_pop on EMOTIONAL/SILENT beats while allowing explicit cues`
    );
  }

  // Zero-Regression on Episode 9 & Episode 10
  const v24OnlyCues = new Set(["headline_pop", "tick", "heartbeat", "sparkle"]);
  for (const epFile of [
    "tai_sao_meo_luon_tiep_dat_bang_4_chan_v23.json",
    "tai_sao_bach_tuoc_doi_mau_tang_hinh_v23.json",
  ]) {
    const raw = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../episodes", epFile), "utf8"));
    const ep = sanitizeAndValidateEpisode(raw);
    assert.equal(ep.storyMode, undefined, `${epFile} must keep default CLASSIC_HOST behavior`);
    assert.equal(ep.bgmEnabled, undefined, `${epFile} must keep bgmEnabled unset (false)`);

    const epTimeline = ep.beats.map((b, idx) => ({
      id: b.id,
      startFrame: idx * 200,
      durationFrames: 200,
      stageType: b.stageType,
      autoStageSpec: b,
    }));
    const epSfx = resolveAutoSfxPlan(epTimeline, 45, true);
    assert.ok(epSfx.length > 20, `${epFile} still emits full V23 Auto-SFX plan`);
    for (const ev of epSfx) {
      assert.ok(!v24OnlyCues.has(ev.cueId), `${epFile} must never unexpectedly trigger V24 cue ${ev.cueId}`);
      assert.ok(ev.volume >= 0.16 && ev.volume <= 0.26, `${epFile} SFX volume stays in 0.16-0.26`);
    }
    assert.equal(resolveV24BgmSegments(epTimeline, 45, ep.bgmEnabled ?? false).length, 0);
  }
});

test("V24 #3: Schema validates all V24 fields, suppresses HỒI X banner on ANIMAL_POV/HUMAN_ANIMAL_POV, and preserves Ep 8–10", () => {
  const animalEp = sanitizeAndValidateEpisode({
    title: "Kiến Tự Kể Chuyện",
    slug: "kien_tu_ke_chuyen",
    storyMode: "ANIMAL_POV",
    bgmEnabled: true,
    beats: [
      {
        id: "a1",
        chapterBanner: "HỒI 1: KHỞI ĐẦU",
        headerTitle: "HỒI 1: KHỞI ĐẦU",
        text: "Tôi là một chú kiến thợ nhỏ bé.",
        ttsText: "Tôi là một chú kiến thợ nhỏ bé.",
        stageType: "CLEAN_EXPLAINER",
        explainerPalette: "MINT_FRESH",
        timeBadge: "#1",
        kineticHeadline: {
          text: "SỨC MẠNH 50 LẦN",
          tone: "SUCCESS",
          subText: "Cơ bắp tý hon cực khỏe",
          position: "TOP_LEFT",
          delayFrames: 6,
          tiltDeg: -3,
        },
        bgmMood: "CURIOUS",
        visualCode: "ANT_SUPER_STRENGTH",
        actors: [],
      },
    ],
  });

  assert.equal(animalEp.storyMode, "ANIMAL_POV");
  assert.equal(animalEp.bgmEnabled, true);
  assert.equal(animalEp.beats[0].stageType, "CLEAN_EXPLAINER");
  assert.equal(animalEp.beats[0].explainerPalette, "MINT_FRESH");
  assert.equal(animalEp.beats[0].timeBadge, "#1");
  assert.equal(animalEp.beats[0].bgmMood, "CURIOUS");
  assert.equal(animalEp.beats[0].customVisual, "ANT_SUPER_STRENGTH");
  assert.equal(animalEp.beats[0].kineticHeadline?.text, "SỨC MẠNH 50 LẦN");
  assert.equal(animalEp.beats[0].kineticHeadline?.tone, "SUCCESS");
  assert.equal(animalEp.beats[0].kineticHeadline?.position, "TOP_LEFT");
  assert.equal(animalEp.beats[0].kineticHeadline?.delayFrames, 6);
  assert.equal(animalEp.beats[0].kineticHeadline?.tiltDeg, -3);
  // HỒI X banner automatically hidden for ANIMAL_POV
  assert.equal(animalEp.beats[0].chapterBanner, undefined);
  assert.equal(animalEp.beats[0].headerTitle, undefined);
  assert.equal(shouldHideTopChapterBanner(animalEp.beats[0], "ANIMAL_POV"), true);
  assert.equal(shouldHideTopChapterBanner(animalEp.beats[0], "HUMAN_ANIMAL_POV"), true);

  // Classic episode keeps chapterBanner intact
  const classicEp = sanitizeAndValidateEpisode({
    title: "Tập Cũ Classic",
    slug: "tap_cu_classic",
    beats: [
      {
        id: "c1",
        chapterBanner: "HỒI 1: BÍ ẨN",
        text: "Xin chào mọi người.",
        ttsText: "Xin chào mọi người.",
        stageType: "CITY_LIVING_ROOM",
        actors: [],
      },
    ],
  });
  assert.equal(classicEp.beats[0].chapterBanner, "HỒI 1: BÍ ẨN");
  assert.equal(shouldHideTopChapterBanner(classicEp.beats[0], "CLASSIC_HOST"), false);

  // Legacy episodes 8, 9, 10 still validate cleanly
  for (const fn of [
    "tai_sao_tieng_cao_bang_lam_noi_da_ga_v21.json",
    "tai_sao_meo_luon_tiep_dat_bang_4_chan_v23.json",
    "tai_sao_bach_tuoc_doi_mau_tang_hinh_v23.json",
  ]) {
    const ep = sanitizeAndValidateEpisode(
      JSON.parse(fs.readFileSync(path.resolve(__dirname, "../episodes", fn), "utf8"))
    );
    assert.ok(ep.beats.length >= 40, `${fn} validates cleanly with >= 40 beats`);
  }
});

test("V24 #4: KineticHeadlineLayer, CleanExplainerStage, and UniversalAutoStage render crisp 0-blur SVGs", () => {
  // 1. All 5 tones + 3 positions + auto font-size 52px when > 18 chars + timeBadge
  for (const tone of VALID_KINETIC_HEADLINE_TONES as readonly KineticHeadlineTone[]) {
    for (const position of VALID_KINETIC_HEADLINE_POSITIONS as readonly KineticHeadlinePosition[]) {
      const svg = renderToStaticMarkup(
        React.createElement(
          "svg",
          { viewBox: "0 0 1920 1080" },
          React.createElement(KineticHeadlineLayer, {
            headline: {
              text: "CHUỖI TIÊU ĐỀ DÀI HƠN 18 KÝ TỰ",
              tone,
              position,
              subText: "Phụ đề sắc nét 0-blur",
            },
            timeBadge: "-3 GIỜ",
            localFrame: 24,
            fps: 45,
          })
        )
      );
      assert.ok(svg.includes('id="layer-kinetic-headline"'), `Renders headline for ${tone}/${position}`);
      assert.ok(svg.includes('paint-order="stroke"'), "Uses paintOrder=stroke");
      assert.ok(svg.includes('stroke-width="14"'), "Uses 14px outline stroke");
      assert.ok(svg.includes('font-size="52"'), "Auto-shrinks long text (>18 chars) to 52px");
      assert.ok(svg.includes('id="layer-v24-time-badge"'), "Renders integrated timeBadge pill");
      assert.ok(svg.includes("-3 GIỜ"), "Displays timeBadge text");
      assertZeroForbiddenSvg(svg, `KineticHeadlineLayer(${tone}/${position})`);
    }
  }

  // 2. All 6 palettes of CleanExplainerStage
  for (const palette of VALID_EXPLAINER_PALETTES as readonly ExplainerPaletteId[]) {
    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CleanExplainerStage, { palette, frame: 30, uid: `test_${palette}` })
      )
    );
    assert.ok(svg.includes('id="stage-clean-explainer"'), `Renders CleanExplainerStage(${palette})`);
    assert.ok(svg.includes(`data-palette="${palette}"`), `Sets palette attribute ${palette}`);
    assert.ok(svg.includes('y="790"'), "Includes flat floor band at y=790");
    const circleCount = (svg.match(/<circle /g) || []).length;
    assert.equal(circleCount, 12, `CleanExplainerStage(${palette}) renders exactly 12 ambient dots`);
    assertZeroForbiddenSvg(svg, `CleanExplainerStage(${palette})`);
  }

  // 3. Integrated inside UniversalAutoStage without HOST_EXPLAIN white veil
  const ep = sanitizeAndValidateEpisode({
    title: "Clean Explainer Stage Integration",
    slug: "clean_explainer_integration",
    storyMode: "HUMAN_ANIMAL_POV",
    beats: [
      {
        id: "ce1",
        text: "Giải thích khoa học không làm đứng hình.",
        ttsText: "Giải thích khoa học không làm đứng hình.",
        stageType: "CLEAN_EXPLAINER",
        explainerPalette: "LAVENDER_NIGHT",
        timeBadge: "15 NĂM SAU",
        kineticHeadline: { text: "KHÔNG ĐỨNG HÌNH", tone: "INFO" },
        actors: [
          {
            preset: "BOY",
            slot: "LEFT",
            facing: "RIGHT",
            motion: "IDLE_TALK",
            expression: "HAPPY",
          },
        ],
      },
    ],
  });

  const stageSvg = renderToStaticMarkup(
    React.createElement(
      "svg",
      { viewBox: "0 0 1920 1080" },
      React.createElement(UniversalAutoStage, {
        spec: ep.beats[0],
        frame: 30,
        localFrame: 30,
        durationFrames: 180,
        u: 0.2,
        fps: 45,
      })
    )
  );
  assert.ok(stageSvg.includes('id="stage-clean-explainer"'), "UniversalAutoStage renders CLEAN_EXPLAINER");
  assert.ok(stageSvg.includes('id="layer-kinetic-headline"'), "UniversalAutoStage mounts KineticHeadlineLayer");
  assert.ok(stageSvg.includes('id="layer-v24-time-badge"'), "UniversalAutoStage mounts timeBadge");
  assert.ok(!stageSvg.includes('id="host-explain-white-veil"'), "CLEAN_EXPLAINER never mounts white host veil");
  assertZeroForbiddenSvg(stageSvg, "UniversalAutoStage(CLEAN_EXPLAINER)");
});

test("V24 #5: AnimalSpriteKit supports all 8 accessories & 3 ageVariants across all 8 species while keeping CuteOctopus #C4365D", () => {
  const accessories: readonly AnimalAccessoryType[] = [
    "tie_blue",
    "scarf_red",
    "flower_pink",
    "glasses_round",
    "cap_orange",
    "crown_gold",
    "bandana_green",
    "hat_black",
  ];
  const ageVariants: readonly AnimalAgeVariant[] = ["adult", "baby", "elder"];

  const speciesComponents = [
    { name: "CuteCat", Component: CuteCat },
    { name: "CuteDog", Component: CuteDog },
    { name: "CuteBird", Component: CuteBird },
    { name: "CuteAnt", Component: CuteAnt },
    { name: "CuteLizard", Component: CuteLizard },
    { name: "CuteOctopus", Component: CuteOctopus },
    { name: "CuteShark", Component: CuteShark },
    { name: "CuteDolphin", Component: CuteDolphin },
  ] as const;

  for (let i = 0; i < speciesComponents.length; i++) {
    const { name, Component } = speciesComponents[i];
    const accessory = accessories[i];
    for (const ageVariant of ageVariants) {
      const svg = renderToStaticMarkup(
        React.createElement(
          "svg",
          { viewBox: "0 0 1920 1080" },
          React.createElement(Component, {
            x: 960,
            y: 780,
            frame: 25,
            accessory,
            ageVariant,
          })
        )
      );
      assert.ok(
        svg.includes(`id="animal-accessory-${accessory}"`),
        `${name} renders accessory=${accessory}`
      );
      assert.ok(svg.includes('stroke="#1E293B"'), `${name} preserves #1E293B ink stroke`);
      assert.ok(svg.includes('stroke-width="4"'), `${name} preserves strokeWidth=4`);
      if (ageVariant === "elder") {
        assert.ok(svg.includes('stroke="#94A3B8"'), `${name}(elder) renders silver-gray #94A3B8 eyebrows`);
      }
      if (ageVariant === "baby") {
        assert.ok(svg.includes('opacity="0.62"'), `${name}(baby) renders richer rosy blush`);
      }
      assertZeroForbiddenSvg(svg, `${name}(${accessory}, ${ageVariant})`);
    }
  }

  // Verify default CuteOctopus stays locked to plum-red #C4365D with no accessory rendered by default
  const defaultOctoSvg = renderToStaticMarkup(
    React.createElement(
      "svg",
      { viewBox: "0 0 1920 1080" },
      React.createElement(CuteOctopus, { x: 960, y: 700, frame: 30 })
    )
  );
  assert.ok(defaultOctoSvg.includes("#C4365D"), "CuteOctopus default color remains locked to #C4365D");
  assert.ok(!defaultOctoSvg.includes("animal-accessory-"), "No accessory rendered when accessory is omitted");
});

test("V24 #6: Static source audit confirms 0 forbidden SVG filters/tags and Node v24 .ts ESM imports", () => {
  const filesToAudit = [
    "../src/components/KineticHeadlineLayer.tsx",
    "../src/components/CleanExplainerStage.tsx",
    "../src/components/AnimalSpriteKit.tsx",
    "../src/components/AudioSfxLayer.tsx",
    "../src/components/v7/UniversalAutoStage.tsx",
    "../src/components/v7/OctopusV24ExplainerKit.tsx",
    "../src/components/v7/HostExplainAndStageKits.tsx",
    "../src/components/v7/episodeVisuals/octopusCamoVisualsV24.tsx",
    "../src/lib/v7/autoSfxPlanner.ts",
    "../src/lib/v7/soundDesignEngine.ts",
  ];

  for (const rel of filesToAudit) {
    const abs = path.resolve(__dirname, rel);
    const src = fs.readFileSync(abs, "utf8");
    assertZeroForbiddenSvg(src, rel);
  }

  // Node v24 native ESM check: every relative import in autoSfxPlanner.ts & soundDesignEngine.ts must end with .ts
  for (const rel of ["../src/lib/v7/autoSfxPlanner.ts", "../src/lib/v7/soundDesignEngine.ts"]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    const relImports = [...src.matchAll(/from\s+["'](\.[^"']+)["']/g)].map((m) => m[1]);
    assert.ok(relImports.length > 0, `${rel} should have relative imports`);
    for (const imp of relImports) {
      assert.ok(imp.endsWith(".ts"), `${rel} relative import "${imp}" must explicitly end with .ts for Node v24 ESM`);
    }
  }
});

test("V24 #7: Episode 10 V24.0 (68 beats ANIMAL_POV, 0 HOST_EXPLAIN, 0 headline overlap on 14 V23 SVGs, 2 new SVGs, OctopusV24ExplainerKit & OceanStoryKit)", async () => {
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_bach_tuoc_doi_mau_tang_hinh_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_bach_tuoc_doi_mau_tang_hinh_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_bach_tuoc_doi_mau_tang_hinh_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_bach_tuoc_doi_mau_tang_hinh_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep10 V24 JSON must stay synced");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV", "Ep10 V24 must use storyMode=ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true, "Ep10 V24 must enable V24 Multi-Mood BGM");
  assert.equal(ep.sfxEnabled, true, "Ep10 V24 must enable Auto-SFX");
  assert.equal(ep.beats.length, 65, "Ep10 V24 must contain exactly 65 beats");

  // 0 unnatural digital clock times (HH:MM) anywhere in Ep10 V24 JSON!
  assert.ok(!/\b\d{2}:\d{2}\b/.test(rawText), "Ep10 V24 JSON must contain 0 digital clock timestamps (HH:MM)");
  assert.equal(ep.beats[0].timeBadge, "BÌNH MINH");
  assert.equal(ep.beats[7].timeBadge, "BUỔI SÁNG");
  assert.equal(ep.beats[15].timeBadge, "NẮNG LÊN CAO");
  assert.equal(ep.beats[20].timeBadge, "GIỮA TRƯA");
  assert.equal(ep.beats[23].timeBadge, "2016");
  assert.equal(ep.beats[31].timeBadge, undefined, "Beat 32 omits timeBadge");
  assert.equal(ep.beats[32].timeBadge, "BUỔI CHIỀU");
  assert.equal(ep.beats[35].timeBadge, undefined, "Beat 36 omits timeBadge");
  assert.equal(ep.beats[37].timeBadge, undefined, "Beat 38 omits timeBadge");
  assert.equal(ep.beats[40].timeBadge, "HOÀNG HÔN");
  assert.equal(ep.beats[44].timeBadge, "ĐÊM XUỐNG");
  assert.equal(ep.beats[45].timeBadge, undefined, "Beat 46 omits timeBadge");
  assert.equal(ep.beats[46].timeBadge, undefined, "Beat 47 omits timeBadge");
  assert.equal(ep.beats[47].timeBadge, undefined, "Beat 48 omits timeBadge");
  assert.equal(ep.beats[49].timeBadge, undefined, "Beat 50 omits timeBadge to avoid repeating 1 – 2 NĂM");
  assert.equal(ep.beats[57].timeBadge, "SÁNG HÔM SAU");
  // Beat 60: natural underwater ocean reef home scene (no OCTO_HUMAN_TECH poster card, but OCTO_HUMAN_TECH stays registered for Ep10 V23)
  assert.equal(ep.beats[59].stageType, "OCEAN_UNDERWATER");
  assert.equal(ep.beats[59].oceanDetail, "V24_OCEAN_REEF_HOME_SWIM");
  assert.equal(ep.beats[59].customVisual, undefined);
  assert.equal(ep.beats[59].kineticHeadline?.text, "NGÔI NHÀ DƯỚI BIỂN");
  assert.equal(ep.beats[59].kineticHeadline?.tone, "EMOTION");
  assert.equal(ep.beats[59].bgmMood, "EMOTIONAL");
  assert.equal(ep.beats[59].sfxCue, "none");
  assert.ok("OCTO_HUMAN_TECH" in EPISODE_VISUAL_REGISTRY, "OCTO_HUMAN_TECH must remain registered for Ep10 V23");
  // Beat 61-64 preserved; Beat 65 unified outro
  assert.equal(ep.beats[60].timeBadge, "NGÀY MỚI");
  assert.equal(ep.beats[64].kineticHeadline?.text, "HẸN GẶP LẠI!");
  assert.equal(ep.beats[64].kineticHeadline?.tone, "GOLD");
  assert.equal(ep.beats[64].bgmMood, "CURIOUS");
  assert.equal(ep.beats[64].sfxCue, "sparkle");

  // Emotional arc SFX cleanliness: mute pop/headline_pop on emotional beats, keep only heartbeat(49), tick(50,58), sparkle(47,55,59)
  const expectedMutedEmotional = new Set(["b46", "b48", "b51", "b52", "b53", "b54", "b56", "b57", "b60"]);
  for (const bid of expectedMutedEmotional) {
    const b = ep.beats.find((x) => x.id === bid);
    assert.equal(b?.sfxCue, "none", `${bid} in emotional arc must set sfxCue="none"`);
  }
  assert.equal(ep.beats.find((x) => x.id === "b49")?.sfxCue, "heartbeat");
  assert.equal(ep.beats.find((x) => x.id === "b50")?.sfxCue, "tick");
  assert.equal(ep.beats.find((x) => x.id === "b58")?.sfxCue, "tick");
  assert.equal(ep.beats.find((x) => x.id === "b47")?.sfxCue, "sparkle");
  assert.equal(ep.beats.find((x) => x.id === "b55")?.sfxCue, "sparkle");
  assert.equal(ep.beats.find((x) => x.id === "b59")?.sfxCue, "sparkle");

  const reusedV23Svgs = new Set([
    "OCTO_SPEED_VS_CHAMELEON",
    "OCTO_SKIN_PIXELS",
    "OCTO_3_SKIN_LAYERS",
    "OCTO_3D_PAPILLAE",
    "OCTO_BRAIN_TO_SKIN",
    "OCTO_HUMAN_VS_EYE",
    "OCTO_W_PUPIL_PRISM",
    "OCTO_SKIN_EYES",
    "OCTO_POLARIZED_LIGHT",
    "OCTO_COMMUNICATION_MOOD",
    "OCTO_MIMIC_MASTER",
    "OCTO_ENERGY_COST",
    "OCTO_DREAMING_SLEEP",
  ]);
  const seenReused = new Set<string>();
  const lifespanSteps = new Set<number>();
  const motherSteps = new Set<number>();

  let cleanExplainerStageCount = 0;
  let oceanStageCount = 0;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must NOT use HOST_EXPLAIN_OVERLAY`);
    assert.notEqual(beat.overlayMode, "HOST_EXPLAIN", `${beat.id} must NOT set overlayMode=HOST_EXPLAIN`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X chapterBanner in ANIMAL_POV`);
    assert.ok(beat.text.trim().length > 0 && beat.ttsText.trim().length > 0, `${beat.id} must have narration`);
    assert.ok(!/[0-9zZ]/.test(beat.ttsText), `${beat.id} ttsText must contain pure Vietnamese (no digits or z/Z): ${beat.ttsText}`);

    if (beat.customVisual) {
      assert.ok(
        beat.customVisual in EPISODE_VISUAL_REGISTRY,
        `${beat.id} customVisual "${beat.customVisual}" must exist in EPISODE_VISUAL_REGISTRY`
      );
      if (reusedV23Svgs.has(beat.customVisual)) {
        seenReused.add(beat.customVisual);
        assert.equal(
          beat.kineticHeadline,
          undefined,
          `${beat.id} (${beat.customVisual}) must NOT set kineticHeadline on reused V23 SVG`
        );
      }
      if (beat.customVisual === "OCTO_SHORT_LIFESPAN") {
        lifespanSteps.add(beat.visualStep ?? 0);
        assert.ok(beat.kineticHeadline?.text, `${beat.id} OCTO_SHORT_LIFESPAN should include kineticHeadline`);
      }
      if (beat.customVisual === "OCTO_MOTHER_SACRIFICE") {
        motherSteps.add(beat.visualStep ?? 0);
        assert.ok(beat.kineticHeadline?.text, `${beat.id} OCTO_MOTHER_SACRIFICE should include kineticHeadline`);
      }
    } else if (beat.stageType === "CLEAN_EXPLAINER") {
      cleanExplainerStageCount++;
      const svg = renderToStaticMarkup(
        React.createElement(
          "svg",
          { viewBox: "0 0 1920 1080" },
          React.createElement(UniversalAutoStage, {
            spec: beat,
            frame: 30,
            localFrame: 30,
            durationFrames: 180,
            u: 0.25,
            fps: 45,
          })
        )
      );
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} renders CleanExplainerStage`);
      assert.ok(svg.includes("octopus-v24-explainer-kit-"), `${beat.id} renders OctopusV24ExplainerKit foreground`);
      assert.ok(svg.includes("animal-cute-octopus-"), `${beat.id} renders foreground CuteOctopus`);
      assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
      assert.ok(!svg.includes('id="layer-host-explain-veil"'), `${beat.id} has no freeze veil`);
      if (beat.id === "b49" || beat.id === "b57") {
        assert.ok(!svg.includes(">?<"), `${beat.id} solemn beat must NOT show floating yellow '?' badge`);
      }
      if (beat.id === "b65") {
        assert.ok(svg.includes('id="octo-v24-outro-gentle-wave"'), "Beat 65 renders clean gentle outro without quiz cards");
        assert.ok(!svg.includes("Tàng hình chớp mắt") && !svg.includes("Mơ bằng màu sắc"), "Beat 65 omits quiz choice cards");
      }
      assertZeroForbiddenSvg(svg, `Ep10 V24 CLEAN_EXPLAINER ${beat.id}`);
    } else if (beat.stageType === "OCEAN_UNDERWATER") {
      oceanStageCount++;
      const svg = renderToStaticMarkup(
        React.createElement(
          "svg",
          { viewBox: "0 0 1920 1080" },
          React.createElement(UniversalAutoStage, {
            spec: beat,
            frame: 30,
            localFrame: 30,
            durationFrames: 180,
            u: 0.25,
            fps: 45,
          })
        )
      );
      assert.ok(svg.includes('id="stage-ocean-underwater"'), `${beat.id} renders OCEAN_UNDERWATER`);
      assert.ok(svg.includes("ocean-story-kit-V24_OCEAN_"), `${beat.id} renders upgraded OceanUnderwaterStoryKit`);
      assert.ok(!svg.includes("[Tuộc nói]") && !svg.includes("[Cá mập nói]"), `${beat.id} has no bracketed speaker tags`);
      if (beat.id === "b01" || beat.id === "b02" || beat.id === "b03" || beat.id === "b63") {
        assert.ok(svg.includes('id="octo-rock-camo-texture"'), `${beat.id} renders mossy stone camo texture`);
        assert.ok(svg.includes('stroke-opacity="0.45"'), `${beat.id} softens body stroke opacity to 0.45 in rock camo`);
      }
      if (beat.id === "b32") {
        assert.ok(svg.includes('id="v24-lunch-target-crab"'), "Beat 32 renders orange-red crab ahead of Tuộc");
      }
      assertZeroForbiddenSvg(svg, `Ep10 V24 OCEAN_UNDERWATER ${beat.id}`);
    }
  }

  assert.equal(seenReused.size, 13, "Must reuse 13 V23 OCTO_* SVGs (OCTO_HUMAN_TECH kept in registry for Ep10 V23)");
  assert.deepEqual([...lifespanSteps].sort(), [0, 1], "OCTO_SHORT_LIFESPAN must cover steps 0 & 1");
  assert.deepEqual([...motherSteps].sort(), [0, 1, 2], "OCTO_MOTHER_SACRIFICE must cover steps 0, 1 & 2");
  assert.equal(cleanExplainerStageCount, 13, "Must have all 13 non-SVG CLEAN_EXPLAINER beats");
  assert.equal(oceanStageCount, 20, "Must have all 20 OCEAN_UNDERWATER beats (including Beat 60 reef home swim)");

  // Verify continuous opening shark motion handoff Beat 1 end (x=1240) == Beat 2 start (x=1240) and Beat 2 end (x=920) == Beat 3 start (x=920)
  const extractSharkX = (beat: (typeof ep.beats)[number], localFrame: number): number => {
    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: localFrame,
          localFrame,
          durationFrames: 180,
          u: localFrame / 180,
          fps: 45,
        })
      )
    );
    const m = svg.match(/id="animal-cute-shark-swim" transform="translate\(([-0-9.]+),/);
    assert.ok(m, `Expected CuteShark transform on ${beat.id}`);
    return Number(m[1]);
  };
  assert.equal(extractSharkX(ep.beats[0], 180), extractSharkX(ep.beats[1], 0), "Shark Beat 1->2 handoff must be continuous");
  assert.equal(extractSharkX(ep.beats[1], 180), extractSharkX(ep.beats[2], 0), "Shark Beat 2->3 handoff must be continuous");

  // Render the 2 brand-new V24 SVGs across every step & verify content + 0 blur
  const ShortLifespanComp = EPISODE_VISUAL_REGISTRY.OCTO_SHORT_LIFESPAN;
  for (const s of [0, 1]) {
    const svg = renderToStaticMarkup(
      React.createElement(ShortLifespanComp, { progress: 0.5, frame: 30, fps: 45, step: s, visualStep: s })
    );
    assert.ok(svg.includes("1 – 2 NĂM"), `OCTO_SHORT_LIFESPAN step ${s} displays 1 – 2 NĂM`);
    assert.ok(svg.includes('id="animal-accessory-bandana_green"'), `OCTO_SHORT_LIFESPAN step ${s} shows Tuộc bandana_green`);
    assert.ok(!svg.includes(">?<"), `OCTO_SHORT_LIFESPAN step ${s} must NOT show floating yellow '?' badge`);
    assertZeroForbiddenSvg(svg, `OCTO_SHORT_LIFESPAN step ${s}`);
  }

  const MotherSacrificeComp = EPISODE_VISUAL_REGISTRY.OCTO_MOTHER_SACRIFICE;
  for (const s of [0, 1, 2]) {
    const svg = renderToStaticMarkup(
      React.createElement(MotherSacrificeComp, { progress: 0.5, frame: 36, fps: 45, step: s, visualStep: s })
    );
    assert.ok(svg.includes('id="animal-accessory-flower_pink"'), `OCTO_MOTHER_SACRIFICE step ${s} shows Mẹ Tuộc flower_pink`);
    assert.ok(svg.includes("#C4365D"), `OCTO_MOTHER_SACRIFICE step ${s} preserves plum-red #C4365D`);
    if (s === 2) {
      assert.ok(svg.includes('id="octo-v24-baby-octopuses"'), "OCTO_MOTHER_SACRIFICE step 2 renders baby octopuses");
      assert.ok(svg.includes('opacity="0.62"'), "OCTO_MOTHER_SACRIFICE step 2 renders baby ageVariant cheeks");
    }
    assertZeroForbiddenSvg(svg, `OCTO_MOTHER_SACRIFICE step ${s}`);
  }

  // Verify V24 Multi-Mood BGM segments (includes SILENT gap at Beat 49!) and Auto-SFX across all 65 beats
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const bgmSegs = resolveV24BgmSegments(timeline, 45, true);
  assert.ok(bgmSegs.length >= 6, "Ep10 V24 resolves multiple BGM mood segments with SILENT dramatic pause");
  assert.ok(bgmSegs.some((seg) => seg.mood === "TENSE"), "Includes TENSE BGM segments");
  assert.ok(bgmSegs.some((seg) => seg.mood === "CURIOUS"), "Includes CURIOUS BGM segments");
  assert.ok(bgmSegs.some((seg) => seg.mood === "EMOTIONAL"), "Includes EMOTIONAL BGM segments");
  const beat49Start = 48 * 180;
  assert.ok(
    bgmSegs.every((seg) => beat49Start < seg.startFrame || beat49Start >= seg.startFrame + seg.durationFrames),
    "Beat 49 (SILENT) has zero active BGM segment"
  );
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  assert.equal(sfxPlan.length, 56, "56 non-muted beats emit clean non-overlapping SFX cues (9 emotional beats muted)");
  for (const bid of expectedMutedEmotional) {
    assert.ok(
      sfxPlan.every((ev) => ev.beatId !== bid),
      `Muted emotional beat ${bid} must NOT emit any SFX event`
    );
  }

  // Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #8: Episode 11 Wood Frog (62 beats ANIMAL_POV, CuteWoodFrog, 5-season ForestWinterStage, 8 Full-Bleed Science Visuals, Ep12 Tardigrade Teaser, 0-pop emotional)", async () => {
  // 1. Static zero-blur/forbidden SVG audit on all new Episode 11 source files
  for (const rel of [
    "../src/components/ForestWinterStage.tsx",
    "../src/components/v7/FrogV24ExplainerKit.tsx",
    "../src/components/v7/episodeVisuals/woodFrogVisualsV24.tsx",
  ]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    assertZeroForbiddenSvg(src, rel);
  }

  // 2. CuteWoodFrog sprite renders all 3 freezeState modes + scarf_red + baby variant with 0 blur
  for (const freezeState of ["normal", "frosting", "frozen_solid"] as readonly WoodFrogFreezeState[]) {
    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CuteWoodFrog, {
          x: 820,
          y: 805,
          frame: 24,
          freezeState,
          accessory: "scarf_red",
          ageVariant: "adult",
        })
      )
    );
    assert.ok(svg.includes(`data-freeze-state="${freezeState}"`), `CuteWoodFrog renders freezeState=${freezeState}`);
    assert.ok(svg.includes('id="animal-accessory-scarf_red"'), "CuteWoodFrog renders scarf_red");
    assert.ok(svg.includes('stroke="#1E293B"'), "CuteWoodFrog preserves #1E293B stroke");
    assert.ok(svg.includes('stroke-width="4"'), "CuteWoodFrog preserves strokeWidth=4");
    if (freezeState === "normal") {
      assert.ok(svg.includes("#B4693E") && svg.includes("#FDE68A"), "Normal frog uses chestnut #B4693E + cream #FDE68A");
    }
    if (freezeState === "frozen_solid") {
      assert.ok(svg.includes('id="wood-frog-ice-crust"') && svg.includes('id="wood-frog-frozen-eyes"'), "Frozen frog renders ice crust & milky eyes");
    }
    assertZeroForbiddenSvg(svg, `CuteWoodFrog(${freezeState})`);
  }

  // 3. Load & verify Episode 11 JSON (synced studio + root copies)
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_ech_go_dong_bang_van_song_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_ech_go_dong_bang_van_song_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_ech_go_dong_bang_van_song_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_ech_go_dong_bang_van_song_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep11 V24 JSON must stay synced");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 62, "Ep11 must have exactly 62 beats");
  assert.ok(!/\b\d{2}:\d{2}\b/.test(rawText), "Ep11 JSON must contain 0 digital clock timestamps (HH:MM)");

  const expectedFrogVisuals = new Set([
    "FROG_CLINICAL_DEATH",
    "FROG_ICE_DANGER",
    "FROG_EXTRACELLULAR_FREEZE",
    "FROG_AUTUMN_CYCLES",
    "FROG_GLUCOSE_ANTIFREEZE",
    "FROG_ALASKA_EXTREME",
    "FROG_INSIDE_OUT_THAW",
    "FROG_VERNAL_POOL_RACE",
  ]);
  const seenVisuals = new Set<string>();
  const seenSeasons = new Set<string>();
  let forestStageCount = 0;
  let explainerKitCount = 0;
  let fullBleedVisualCount = 0;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length <= 21, `${beat.id} headline "${beat.kineticHeadline?.text}" must be <= 21 chars`);
    assert.ok(!/[0-9zZ—]/.test(beat.ttsText), `${beat.id} ttsText must be pure Vietnamese without digits, z/Z, or em-dash: ${beat.ttsText}`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 30,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assertZeroForbiddenSvg(svg, `Ep11 ${beat.id}`);

    if (beat.stageType === "FOREST_WINTER_STAGE") {
      forestStageCount++;
      assert.ok(beat.forestSeason, `${beat.id} specifies forestSeason`);
      seenSeasons.add(beat.forestSeason!);
      assert.ok(svg.includes('id="stage-forest-winter"'), `${beat.id} renders ForestWinterStage`);
      // Verify exact spring scenery & snow-free spring night & single-protagonist scarf rules
      const scarfCount = (svg.match(/id="animal-accessory-scarf_red"/g) || []).length;
      if (beat.id === "b45") {
        assert.equal(scarfCount, 1, "Beat 45 must render scarf_red ONLY on center protagonist frog");
        assert.ok(svg.includes('data-pine-snow="false"'), "Beat 45 (ĐÊM XUÂN) must have ZERO winter snow on pines");
      }
      if (beat.id === "b49") {
        assert.equal(scarfCount, 0, "Beat 49 baby froglets must NOT wear scarf_red");
      }
      if (beat.id === "b53") {
        assert.equal(scarfCount, 1, "Beat 53 must render scarf_red ONLY on adult protagonist frog (not babies)");
      }
      if (beat.id === "b06" || beat.id === "b32" || beat.id === "b39") {
        assert.ok(svg.includes('id="forest-spring-thaw-ground"'), `${beat.id} renders spring thaw earth & snow patches`);
        assert.ok(svg.includes('id="forest-spring-budding-twigs"'), `${beat.id} renders budding spring branches`);
        assert.ok(!svg.includes('id="forest-vernal-pool-'), `${beat.id} must NOT render blue pond under frog`);
      }
      if (beat.id === "b42") {
        assert.ok(svg.includes('id="forest-vernal-pool-right"'), "Beat 42 shifts vernal pool to right bank");
      }
      if (beat.id === "b44") {
        assert.ok(svg.includes('id="forest-b44-floating-frog"'), "Beat 44 floats frog half-submerged with ripples");
      }
      if (beat.id === "b20") {
        assert.ok(!svg.includes('id="forest-winter-sun"') && !svg.includes('id="forest-winter-moon"'), "Beat 20 hides static sky orb");
        assert.ok(svg.includes('id="forest-b20-cycle-orb"'), "Beat 20 displays single alternating Sun/Moon orb");
      }
    } else if (beat.customVisual) {
      fullBleedVisualCount++;
      assert.ok(expectedFrogVisuals.has(beat.customVisual), `${beat.id} uses expected FROG_* visual`);
      assert.ok(beat.customVisual in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay beneath full-bleed visual`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on FROG_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      if (beat.id === "b03") {
        assert.ok(svg.includes('id="frog-b03-icon-brain"') && svg.includes('id="frog-b03-icon-heart"'), "Beat 3 places organ icons along perimeter");
      }
      if (beat.id === "b23") {
        assert.ok(svg.includes("Glucose") && !svg.includes("glu-cô-zơ"), "Beat 23 SVG uses Glucose label");
      }
      if (beat.id === "b24") {
        assert.ok(svg.includes("2 – 10×"), "Beat 24 middle bar synced to 2 – 10×");
      }
      if (beat.id === "b26") {
        assert.ok(svg.includes("Glucose") && svg.includes("Urê") && !svg.includes("U-rê"), "Beat 26 SVG uses Glucose & Urê labels");
      }
      if (beat.id === "b30") {
        assert.ok(svg.includes('id="frog-b30-7month-calendar-strip"') && svg.includes("Th1") && svg.includes("Th7"), "Beat 30 renders 7-month horizontal strip Th1..Th7");
      }
      if (beat.id === "b34") {
        assert.ok(svg.includes('id="frog-b34-chest-heart-glow"'), "Beat 34 lowers compact warm heart to chest below chin");
      }
      if (beat.id === "b35") {
        assert.ok(svg.includes('id="frog-b35-curved-vessels"'), "Beat 35 renders organically curved branching blood vessels");
      }
      if (beat.id === "b43") {
        assert.ok(svg.includes('id="frog-b43-sleeping-mud-frog"'), "Beat 43 renders sleeping green mud frog with eyes & legs");
      }
    } else {
      explainerKitCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER");
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} renders CleanExplainerStage`);
      assert.ok(svg.includes("frog-v24-explainer-kit-"), `${beat.id} renders FrogV24ExplainerKit (never empty!)`);
      if (beat.id === "b17" || beat.id === "b27" || beat.id === "b33") {
        assert.ok(svg.includes(`id="frog-${beat.id}-caption-pill"`), `${beat.id} lifts caption pill safely above horizon (y <= 665)`);
      }
      if (beat.id === "b40") {
        assert.ok(svg.includes('id="frog-b40-sleeping-mud-frog"'), "Beat 40 renders sleeping green mud frog with eyes & legs");
      }
      if (beat.id === "b60" || beat.id === "b61") {
        assert.ok(svg.includes('id="v24-tardigrade-silhouette-teaser"'), `${beat.id} renders 8-legged Tardigrade teaser silhouette`);
      }
      if (beat.id === "b61") {
        assert.ok(svg.includes('id="v24-ep12-teaser-badge"') && svg.includes("TẬP 12"), "Beat 61 displays TẬP 12 badge");
      }
    }
    // Every Ep11 beat uses crisp 0-frame CUT to prevent overlapping KineticHeadlines
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);
  }

  // Verify Beat 3 & Beat 30 mute heartbeat ("none"), while Beat 2, 29, 35, 47, 50 retain heartbeat!
  assert.equal(ep.beats[2].sfxCue, "none", "Beat 3 (TIM NGỪNG ĐẬP!) must mute heartbeat");
  assert.equal(ep.beats[29].sfxCue, "none", "Beat 30 (7 THÁNG TIM NGỪNG ĐẬP) must mute heartbeat");
  for (const hbIdx of [1, 28, 34, 46, 49]) {
    assert.equal(ep.beats[hbIdx].sfxCue, "heartbeat", `Beat ${hbIdx + 1} retains heartbeat SFX`);
  }

  assert.equal(forestStageCount, 20, "Ep11 must have 20 FOREST_WINTER_STAGE beats");
  assert.equal(explainerKitCount, 23, "Ep11 must have 23 FrogV24ExplainerKit CLEAN_EXPLAINER beats");
  assert.equal(fullBleedVisualCount, 19, "Ep11 must have 19 full-bleed science visual beats");
  assert.equal(seenVisuals.size, 8, "All 8 FROG_* full-bleed science visuals are used");
  assert.equal(seenSeasons.size, 5, "All 5 forest seasons are covered");

  // 4. Verify zero pop/headline_pop SFX on ALL EMOTIONAL/SILENT beats (Beat 31 & Beats 41-55)
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }
  const bgmSegs = resolveV24BgmSegments(timeline, 45, true);
  for (const silentIdx of [30, 46]) {
    const f = silentIdx * 180;
    assert.ok(
      bgmSegs.every((seg) => f < seg.startFrame || f >= seg.startFrame + seg.durationFrames),
      `Beat ${silentIdx + 1} (SILENT) has zero active BGM`
    );
  }

  // 5. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep11 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #9: Episode 12 Tardigrade (62 beats ANIMAL_POV, CuteTardigrade, 5-env MossMicroStage, 8 Full-Bleed Science Visuals, Ep13 Mantis Shrimp Teaser, 0-pop emotional)", async () => {
  // 1. Static zero-blur/forbidden SVG audit on all new Episode 12 source files
  for (const rel of [
    "../src/components/TardigradeSpriteKit.tsx",
    "../src/components/MossMicroStage.tsx",
    "../src/components/v7/TardigradeV24ExplainerKit.tsx",
    "../src/components/v7/episodeVisuals/tardigradeVisualsV24.tsx",
  ]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    assertZeroForbiddenSvg(src, rel);
  }

  // 2. CuteTardigrade sprite renders all 3 tunState modes + exclusive scarf_yellow with 0 blur
  for (const tunState of ["active", "shrinking", "tun"] as readonly TardigradeTunState[]) {
    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CuteTardigrade, {
          x: 960,
          y: 780,
          frame: 24,
          tunState,
          accessory: tunState === "tun" ? "none" : "scarf_yellow",
        })
      )
    );
    assert.ok(svg.includes(`data-tun-state="${tunState}"`), `CuteTardigrade renders tunState=${tunState}`);
    assert.ok(svg.includes('stroke="#1E293B"'), "CuteTardigrade preserves #1E293B stroke");
    assert.ok(svg.includes('stroke-width="4"'), "CuteTardigrade preserves strokeWidth=4");
    if (tunState === "active") {
      assert.ok(svg.includes("#67E8F9") && svg.includes("#E0F2FE"), "Active tardigrade uses cyan #67E8F9 + #E0F2FE belly");
      assert.ok(svg.includes('id="animal-accessory-scarf_yellow"'), "Active protagonist renders scarf_yellow");
    }
    if (tunState === "tun") {
      assert.ok(svg.includes("#D97706") && svg.includes("#F59E0B"), "Tun barrel uses dry golden-sand #D97706/#F59E0B");
      assert.ok(!svg.includes('id="animal-accessory-scarf_yellow"'), "Dry tun barrel renders without scarf");
    }
    assertZeroForbiddenSvg(svg, `CuteTardigrade(${tunState})`);
  }

  // 3. Load & verify Episode 12 JSON (synced studio + root copies)
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_gau_nuoc_bat_tu_ngoai_vu_tru_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_gau_nuoc_bat_tu_ngoai_vu_tru_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_gau_nuoc_bat_tu_ngoai_vu_tru_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_gau_nuoc_bat_tu_ngoai_vu_tru_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep12 V24 JSON must stay synced");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 62, "Ep12 must have exactly 62 beats");
  assert.ok(!/\b\d{2}:\d{2}\b/.test(rawText), "Ep12 JSON must contain 0 digital clock timestamps (HH:MM)");

  const expectedTardiVisuals = new Set([
    "TARDI_SIZE_SCALE",
    "TARDI_TUN_TRANSFORM",
    "TARDI_GLASS_CELL",
    "TARDI_EXTREME_LIMITS",
    "TARDI_DSUP_SHIELD",
    "TARDI_SPACE_FOTON",
    "TARDI_30_YEARS_ICE",
    "TARDI_FRAGILE_TRUTH",
  ]);
  const expectedHiddenHorizonExplainerBeats = new Set([
    "b12", "b19", "b20", "b38", "b39",
    "b42", "b43", "b45", "b46", "b51", "b52",
    "b58", "b59", "b60", "b61",
  ]);
  const seenVisuals = new Set<string>();
  const seenEnvs = new Set<string>();
  let mossStageCount = 0;
  let explainerKitCount = 0;
  let fullBleedVisualCount = 0;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length <= 21, `${beat.id} headline "${beat.kineticHeadline?.text}" must be <= 21 chars`);
    assert.ok(!/[0-9zZ—]/.test(beat.ttsText), `${beat.id} ttsText must be pure Vietnamese without digits, z/Z, or em-dash: ${beat.ttsText}`);
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 30,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assertZeroForbiddenSvg(svg, `Ep12 ${beat.id}`);

    if (beat.stageType === "MOSS_MICRO_STAGE") {
      mossStageCount++;
      assert.ok(beat.mossEnv, `${beat.id} specifies mossEnv`);
      seenEnvs.add(beat.mossEnv!);
      assert.ok(svg.includes('id="stage-moss-micro"'), `${beat.id} renders MossMicroStage`);
      if (beat.id === "b34") {
        assert.ok(svg.includes('id="animal-cute-garden-snail"'), "Beat 34 renders crisp 2D Garden Snail");
      }
      if (beat.id === "b27") {
        assert.ok(svg.includes('id="moss-b27-antarctic-ice-block"') && svg.includes('id="moss-b27-zoom-link"'), "Beat 27 renders faceted ice block & direct moss zoom link");
      }
      if (beat.id === "b44") {
        const badgeMatch = svg.match(/id="layer-v24-time-badge"[\s\S]*?<rect[^>]*\swidth="(\d+)"/);
        assert.ok(badgeMatch && Number(badgeMatch[1]) > 420, "Beat 44 NHIỀU THÁNG KHÔ HẠN timeBadge auto-expands > 420px without clipping");
      }
      if (beat.id === "b47") {
        assert.ok(svg.includes('data-first-rain-dry="true"'), "Beat 47 keeps parched/barely damp moss ground on first raindrop");
        assert.ok(!svg.includes('id="moss-water-film-static"'), "Beat 47 must NOT show big blue water puddle yet");
      }
      if (beat.id === "b48") {
        assert.ok(svg.includes('data-first-rain-dry="false"') && svg.includes('id="moss-water-film-static"'), "Beat 48 restores lush wet green moss & water film");
      }
      if (beat.id === "b50" || beat.id === "b55") {
        const scarfCount = (svg.match(/id="animal-accessory-scarf_yellow"/g) || []).length;
        assert.equal(scarfCount, 1, `${beat.id} must render scarf_yellow ONLY on protagonist (peers accessory="none")`);
      }
    } else if (beat.customVisual) {
      fullBleedVisualCount++;
      assert.ok(expectedTardiVisuals.has(beat.customVisual), `${beat.id} uses expected TARDI_* visual`);
      assert.ok(beat.customVisual in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on TARDI_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      if (beat.id === "b03") {
        assert.ok(svg.includes("FOTON-M3"), "Beat 3 SVG displays FOTON-M3 label");
      }
      if (beat.id === "b06") {
        assert.ok(svg.includes('id="tardi-b06-sand-group"') && svg.includes('id="tardi-b06-tardi-group"'), "Beat 6 separates sand & tardigrade labels cleanly inside lens");
      }
      if (beat.id === "b13") {
        assert.ok(svg.includes('id="tardi-b13-inward-arrows"') && svg.includes("<polygon"), "Beat 13 renders inward arrows with clear triangular arrowheads");
      }
      if (beat.id === "b18") {
        assert.ok(svg.includes("THỦY TINH CAHS") && !svg.includes("CAHS GLASS"), "Beat 18 SVG uses Vietnamese THỦY TINH CAHS badge");
      }
      if (beat.id === "b21") {
        assert.ok(svg.includes("-200°C") && svg.includes("+150°C"), "Beat 21 SVG displays -200°C and +150°C");
      }
      if (beat.id === "b25") {
        assert.ok(svg.includes("Dsup") && svg.includes("ADN") && svg.includes('id="tardi-b25-deflected-rays"'), "Beat 25 SVG displays Dsup, ADN & non-overlapping deflected rays");
      }
      if (beat.id === "b29") {
        assert.equal((svg.match(/id="animal-accessory-scarf_yellow"/g) || []).length, 0, "Beat 29 Antarctic tardigrade must NOT wear scarf_yellow");
      }
      if (beat.id === "b33") {
        assert.ok(svg.includes('id="tardi-b33-overheat-warning"') && svg.includes("Quá nhiệt • Chết ngay"), "Beat 33 renders thermal shock overheat warning");
        assert.ok(!svg.includes('id="animal-cute-garden-snail"'), "Beat 33 must NOT spoil snail predator");
      }
      if (beat.id === "b41") {
        assert.ok(svg.includes('id="tardi-b41-title"'), "Beat 41 elevates continuous lifespan title cleanly above tardigrade");
      }
    } else {
      explainerKitCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER");
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} renders CleanExplainerStage`);
      assert.ok(svg.includes("v24-tardi-explain-"), `${beat.id} renders TardigradeV24ExplainerKit (never empty!)`);
      if (expectedHiddenHorizonExplainerBeats.has(beat.id)) {
        assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} diagram/space/teaser beat hides y=790 horizon`);
        assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      }
      if (beat.id === "b26") {
        const earlySvg = renderToStaticMarkup(
          React.createElement(
            "svg",
            { viewBox: "0 0 1920 1080" },
            React.createElement(UniversalAutoStage, { spec: beat, frame: 5, localFrame: 5, durationFrames: 180, u: 0.03, fps: 45 })
          )
        );
        assert.ok(earlySvg.includes("PHÁT HIỆN ĐOẠN ADN ĐỨT GÃY"), "Beat 26 early red pill shows PHÁT HIỆN ĐOẠN ADN ĐỨT GÃY");
        assert.ok(svg.includes("TỰ VÁ LIỀN MẠCH CHUỖI ADN ✓"), "Beat 26 healed green pill shows TỰ VÁ LIỀN MẠCH CHUỖI ADN ✓");
      }
      if (beat.id === "b30") {
        assert.ok(svg.includes('id="v24-tardi-b30-not-pill"') && svg.includes("KHÔNG HỀ!"), "Beat 30 separates KHÔNG HỀ! into distinct red pill below medal");
      }
      if (beat.id === "b35") {
        assert.ok(svg.includes('id="animal-cute-garden-snail"'), "Beat 35 renders crisp 2D Garden Snail");
      }
      if (beat.id === "b56") {
        assert.ok(svg.includes('id="v24-tardi-b56-shield"'), "Beat 56 renders broadened cyan shield enclosing TOP 1 HÀNH TINH");
      }
      if (beat.id === "b58" || beat.id === "b59" || beat.id === "b60" || beat.id === "b61") {
        assert.ok(svg.includes('id="v24-mantis-shrimp-silhouette-teaser"'), `${beat.id} renders neon rainbow Mantis Shrimp silhouette`);
      }
      if (beat.id === "b61") {
        assert.ok(svg.includes('id="v24-tardi-b61-badge"'), "Beat 61 renders enlarged circular badge enclosing TẬP SAU • KÊNH GÓC");
      }
    }
  }

  // Verify subtitle scientific spelling (Beat 22 Mariana; Beats 24, 25, 26, 39 ADN) while keeping ttsText 100% phonetic!
  assert.ok(ep.beats[21].text.includes("Mariana") && ep.beats[21].ttsText.includes("Ma ri a na"), "Beat 22 displays Mariana in subtitle while keeping Ma ri a na in ttsText");
  for (const adnIdx of [23, 24, 25, 38]) {
    assert.ok(
      ep.beats[adnIdx].text.includes("ADN") && ep.beats[adnIdx].ttsText.includes("A Đê En"),
      `Beat ${adnIdx + 1} displays ADN in subtitle while keeping A Đê En in ttsText`
    );
  }

  assert.equal(mossStageCount, 16, "Ep12 must have 16 MOSS_MICRO_STAGE beats");
  assert.equal(explainerKitCount, 27, "Ep12 must have 27 TardigradeV24ExplainerKit CLEAN_EXPLAINER beats");
  assert.equal(fullBleedVisualCount, 19, "Ep12 must have 19 full-bleed science visual beats");
  assert.equal(seenVisuals.size, 8, "All 8 TARDI_* full-bleed science visuals are used");
  assert.equal(seenEnvs.size, 5, "All 5 MossMicroStage environments are covered");

  // 4. Verify Beat 16, 31, 45 mute SFX ("none") + 0 pop/headline_pop on ALL EMOTIONAL/SILENT beats + SILENT BGM pauses
  for (const silentIdx of [15, 30, 44]) {
    assert.equal(ep.beats[silentIdx].sfxCue, "none", `Beat ${silentIdx + 1} suspended/silent scene must set sfxCue="none"`);
  }
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }
  const bgmSegs = resolveV24BgmSegments(timeline, 45, true);
  for (const silentIdx of [15, 30, 44]) {
    const f = silentIdx * 180;
    assert.ok(
      bgmSegs.every((seg) => f < seg.startFrame || f >= seg.startFrame + seg.durationFrames),
      `Beat ${silentIdx + 1} (SILENT) has zero active BGM`
    );
  }

  // 5. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep12 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #10: Episode 13 Mantis Shrimp (62 beats ANIMAL_POV, CuteMantisShrimp, 5-env CoralReefStage, 8 Full-Bleed Science Visuals, Ep12 crossover & Ep14 Immortal Jellyfish Teaser)", async () => {
  // 1. Static zero-blur/forbidden SVG audit on all new Episode 13 source files
  for (const rel of [
    "../src/components/MantisShrimpSpriteKit.tsx",
    "../src/components/CoralReefStage.tsx",
    "../src/components/v7/MantisV24ExplainerKit.tsx",
    "../src/components/v7/episodeVisuals/mantisVisualsV24.tsx",
  ]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    assertZeroForbiddenSvg(src, rel);
  }

  // 2. CuteMantisShrimp renders all 4 poses + exclusive headband_red + #1E293B strokeWidth=4 with 0 blur
  for (const pose of ["idle", "cocked", "punch", "soft"] as readonly CuteMantisPose[]) {
    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CuteMantisShrimp, {
          x: 960,
          y: 780,
          frame: 24,
          pose,
          accessory: "headband_red",
        })
      )
    );
    assert.ok(svg.includes(`data-pose="${pose}"`), `CuteMantisShrimp renders pose=${pose}`);
    assert.ok(svg.includes('id="animal-accessory-headband_red"'), `CuteMantisShrimp renders exclusive headband_red on pose=${pose}`);
    assert.ok(svg.includes('stroke="#1E293B"'), "CuteMantisShrimp preserves #1E293B stroke");
    assert.ok(svg.includes('stroke-width="4"'), "CuteMantisShrimp preserves strokeWidth=4");
    if (pose === "punch") {
      assert.ok(svg.includes('id="mantis-punch-speed-burst"'), "Punch pose renders orange-gold speed burst");
    }
    assertZeroForbiddenSvg(svg, `CuteMantisShrimp(${pose})`);
  }

  // 3. Load & verify Episode 13 JSON (synced studio + root copies)
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_tom_tich_dam_nhanh_nhu_vien_dan_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_tom_tich_dam_nhanh_nhu_vien_dan_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_tom_tich_dam_nhanh_nhu_vien_dan_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_tom_tich_dam_nhanh_nhu_vien_dan_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep13 V24 JSON must stay synced");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 62, "Ep13 must have exactly 62 beats");
  assert.ok(!/\b\d{2}:\d{2}\b/.test(rawText), "Ep13 JSON must contain 0 digital clock timestamps (HH:MM)");

  const expectedMantisVisuals = new Set([
    "MANTIS_PUNCH_SPEED",
    "MANTIS_CAVITATION",
    "MANTIS_SADDLE_SPRING",
    "MANTIS_ARMOR_SHIELD",
    "MANTIS_EYE_TWIST",
    "MANTIS_GLASS_BREAK",
    "MANTIS_MOLT_CYCLE",
    "MANTIS_JELLY_TEASER",
  ]);
  const expectedHiddenHorizonExplainerBeats = new Set([
    "b20", "b22", "b24", "b27", "b36", "b37", "b39", "b40", "b41",
    "b44", "b48", "b49", "b53", "b54", "b55", "b57", "b58", "b59",
  ]);
  const seenVisuals = new Set<string>();
  const seenEnvs = new Set<string>();
  let reefStageCount = 0;
  let explainerKitCount = 0;
  let fullBleedVisualCount = 0;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length <= 21, `${beat.id} headline "${beat.kineticHeadline?.text}" must be <= 21 chars`);
    assert.ok(!/[0-9zZ—]/.test(beat.ttsText), `${beat.id} ttsText must be pure Vietnamese without digits, z/Z, or em-dash: ${beat.ttsText}`);
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 30,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assertZeroForbiddenSvg(svg, `Ep13 ${beat.id}`);

    if (beat.stageType === "CORAL_REEF_STAGE") {
      reefStageCount++;
      assert.ok(beat.reefEnv, `${beat.id} specifies reefEnv`);
      seenEnvs.add(beat.reefEnv!);
      assert.ok(svg.includes('id="stage-coral-reef"'), `${beat.id} renders CoralReefStage`);
      if (beat.id === "b33" || beat.id === "b35") {
        assert.ok(svg.includes('id="mantis-burrow-rock-barricade"'), `${beat.id} renders tall 85% sealed coral rock barricade`);
      }
      if (beat.id === "b38") {
        const hbCount = (svg.match(/id="animal-accessory-headband_red"/g) || []).length;
        assert.equal(hbCount, 1, "Beat 38 rival duel must render headband_red ONLY on protagonist (rival accessory='none')");
        assert.ok(svg.includes('id="mantis-b38-rival-tail-shield"'), "Beat 38 rival presents armored tail shield into protagonist punch");
      }
      if (beat.id === "b52") {
        assert.ok(svg.includes('id="mantis-b52-wide-vista"') && svg.includes('id="mantis-b52-bioluminescent-motes"'), "Beat 52 renders distinct wide twilight pull-back vista with bioluminescent motes");
      }
    } else if (beat.customVisual) {
      fullBleedVisualCount++;
      assert.ok(expectedMantisVisuals.has(beat.customVisual), `${beat.id} uses expected MANTIS_* visual`);
      assert.ok(beat.customVisual in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on MANTIS_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      if (beat.id === "b03") assert.ok(svg.includes("~80 km/h"), "Beat 3 displays ~80 km/h");
      if (beat.id === "b04") assert.ok(svg.includes("~1.500 N"), "Beat 4 displays ~1.500 N");
      if (beat.id === "b06" || beat.id === "b07") assert.ok(svg.includes('data-direct-contact="true"'), `${beat.id} places punching club in direct contact with glass/acrylic wall`);
      if (beat.id === "b10") assert.ok(svg.includes("~4.400°C"), "Beat 10 displays ~4.400°C");
      if (beat.id === "b18") assert.ok(svg.includes("Bouligand"), "Beat 18 displays Bouligand label");
      if (beat.id === "b23") assert.ok(svg.includes("12–16"), "Beat 23 displays 12–16 color channels");
      if (beat.id === "b60") {
        assert.ok(svg.includes('id="v24-immortal-jellyfish-silhouette-teaser"'), "Beat 60 renders neon Immortal Jellyfish silhouette");
        assert.ok(svg.includes('id="v24-mantis-b60-ep14-badge"') && svg.includes("SỨA BẤT TỬ"), "Beat 60 displays SỨA BẤT TỬ circular badge");
      }
    } else {
      explainerKitCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER");
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} renders CleanExplainerStage`);
      assert.ok(svg.includes("v24-mantis-explain-"), `${beat.id} renders MantisV24ExplainerKit (never empty!)`);
      if (expectedHiddenHorizonExplainerBeats.has(beat.id)) {
        assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} diagram/crossover/teaser beat hides y=790 horizon`);
        assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      }
      if (beat.id === "b27") assert.ok(svg.includes('id="v24-mantis-b27-title"'), "Beat 27 lifts chart title cleanly above Rất tinh");
      if (beat.id === "b30") assert.ok(svg.includes('id="v24-mantis-b30-pedestal"') && svg.includes('width="320"'), "Beat 30 widens trophy pedestal to 320px for VÔ ĐỊCH ĐẠI DƯƠNG");
      if (beat.id === "b39") assert.ok(svg.includes('id="v24-mantis-b39-tail-label"'), "Beat 39 shifts GIÁP ĐUÔI label onto clean white background right of shield");
      if (beat.id === "b40") {
        const hbCount = (svg.match(/id="animal-accessory-headband_red"/g) || []).length;
        assert.equal(hbCount, 0, "Beat 40 mother mantis shrimp must NOT wear headband_red");
        assert.ok(svg.includes('id="mantis-b40-egg-cluster"'), "Beat 40 renders coral-pink egg cluster");
      }
      if (beat.id === "b44") {
        assert.ok(svg.includes('id="animal-cute-tardigrade-active"') && svg.includes('id="animal-accessory-scarf_yellow"'), "b44 reuses Ep12 CuteTardigrade(scarf_yellow)");
        assert.ok(svg.includes('scale(-1.240, 1.240)'), "b44 flips Mantis Shrimp left to face Tardigrade");
      }
      if (beat.id === "b54") {
        assert.ok(svg.includes('id="v24-mantis-b54-ghost-jelly"') && svg.includes('id="v24-immortal-jellyfish-silhouette-teaser"'), "Beat 54 renders translucent ghost jellyfish silhouette inside dashed ring");
      }
      if (beat.id === "b61") {
        assert.ok(svg.includes('id="v24-mantis-b61-hoac-badge"') && svg.includes("HOẶC") && !svg.includes(">OR<"), "Beat 61 displays Vietnamese HOẶC instead of OR");
        assert.ok(svg.includes('scale(-1.320, 1.320)'), "Beat 61 flips Tardigrade left to face Mantis Shrimp");
      }
      if (beat.id === "b57" || beat.id === "b59" || beat.id === "b62") {
        assert.ok(svg.includes('id="v24-immortal-jellyfish-silhouette-teaser"'), `${beat.id} renders neon Immortal Jellyfish teaser`);
      }
    }
  }

  assert.equal(reefStageCount, 14, "Ep13 must have 14 CORAL_REEF_STAGE beats");
  assert.equal(explainerKitCount, 28, "Ep13 must have 28 MantisV24ExplainerKit CLEAN_EXPLAINER beats");
  assert.equal(fullBleedVisualCount, 20, "Ep13 must have 20 full-bleed science visual beats");
  assert.equal(seenVisuals.size, 8, "All 8 MANTIS_* full-bleed science visuals are used");
  assert.equal(seenEnvs.size, 5, "All 5 CoralReefStage environments are covered");

  // 4. Verify Beat 31 & 45 SILENT + sfxCue="none", plus 0 pop/headline_pop on ALL EMOTIONAL/SILENT beats
  for (const silentIdx of [30, 44]) {
    assert.equal(ep.beats[silentIdx].bgmMood, "SILENT", `Beat ${silentIdx + 1} must use SILENT mood`);
    assert.equal(ep.beats[silentIdx].sfxCue, "none", `Beat ${silentIdx + 1} must set sfxCue="none"`);
  }
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }
  const bgmSegs = resolveV24BgmSegments(timeline, 45, true);
  for (const silentIdx of [30, 44]) {
    const f = silentIdx * 180;
    assert.ok(
      bgmSegs.every((seg) => f < seg.startFrame || f >= seg.startFrame + seg.durationFrames),
      `Beat ${silentIdx + 1} (SILENT) has zero active BGM`
    );
  }

  // 5. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep13 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #11: Episode 14 Immortal Jellyfish (62 beats ANIMAL_POV, 7-pose CuteImmortalJelly, 6-env DeepPelagicStage + cameraFraming, 8 Full-Bleed Science Visuals, Ep15 Axolotl Teaser, subtitle Mexico mapping & 0-pop emotional)", async () => {
  // 1. Static zero-blur/forbidden SVG audit on all new Episode 14 source files
  for (const rel of [
    "../src/components/ImmortalJellySpriteKit.tsx",
    "../src/components/DeepPelagicStage.tsx",
    "../src/components/v7/JellyV24ExplainerKit.tsx",
    "../src/components/v7/episodeVisuals/jellyVisualsV24.tsx",
  ]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    assertZeroForbiddenSvg(src, rel);
  }

  // 2. CuteImmortalJelly renders ALL 7 distinct poses + exclusive star_halo + #1E293B strokeWidth=3.5 with 0 blur
  const allPoses: readonly CuteJellyPose[] = [
    "front_float",
    "closeup_bell",
    "top_down",
    "panic_shrink",
    "cyst_glow",
    "polyp_sprout",
    "baby_medusa",
  ];
  for (const pose of allPoses) {
    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CuteImmortalJelly, {
          x: 960,
          y: 540,
          frame: 24,
          pose,
          accessory: "star_halo",
        })
      )
    );
    assert.ok(svg.includes(`data-pose="${pose}"`), `CuteImmortalJelly renders pose=${pose}`);
    assert.ok(svg.includes('id="animal-accessory-star_halo"'), `CuteImmortalJelly renders exclusive star_halo on pose=${pose}`);
    assert.ok(svg.includes('stroke="#1E293B"'), "CuteImmortalJelly preserves #1E293B stroke");
    assert.ok(svg.includes('stroke-width="3.5"'), "CuteImmortalJelly preserves strokeWidth=3.5");
    if (pose === "baby_medusa") {
      assert.ok(svg.includes('data-tentacle-count="8"'), "baby_medusa explicitly renders 8 newborn tentacles");
    }
    assertZeroForbiddenSvg(svg, `CuteImmortalJelly(${pose})`);
  }

  // 3. Subtitle display normalizer automatically maps "Mê Hi Cô" -> "Mexico" without touching ttsText
  assert.equal(
    normalizeSubtitleDisplayText("Ở hệ thống hồ cổ tại Mê Hi Cô, có một sinh vật nhỏ màu hồng."),
    "Ở hệ thống hồ cổ tại Mexico, có một sinh vật nhỏ màu hồng."
  );

  // 4. Load & verify Episode 14 JSON (synced studio + root copies)
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_sua_bat_tu_tua_nguoc_thoi_gian_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_sua_bat_tu_tua_nguoc_thoi_gian_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_sua_bat_tu_tua_nguoc_thoi_gian_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_sua_bat_tu_tua_nguoc_thoi_gian_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep14 V24 JSON must stay synced");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 62, "Ep14 must have exactly 62 beats");
  assert.ok(!/\b\d{2}:\d{2}\b/.test(rawText), "Ep14 JSON must contain 0 digital clock timestamps (HH:MM)");

  const expectedJellyVisuals = new Set([
    "JELLY_TINY_SCALE",
    "JELLY_LIFE_CYCLE",
    "JELLY_TRANSDIFF",
    "JELLY_LAB_KUBOTA",
    "JELLY_PREDATOR_WEB",
    "JELLY_NO_BRAIN_PARADOX",
    "JELLY_HUMAN_LIMIT",
    "JELLY_AXOLOTL_TEASER",
  ]);
  const seenVisuals = new Set<string>();
  const seenEnvs = new Set<string>();
  const seenFramings = new Set<string>();
  let pelagicStageCount = 0;
  let explainerKitCount = 0;
  let fullBleedVisualCount = 0;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length <= 21, `${beat.id} headline "${beat.kineticHeadline?.text}" must be <= 21 chars`);
    if (beat.timeBadge) {
      assert.ok(beat.timeBadge.length <= 16, `${beat.id} timeBadge "${beat.timeBadge}" must be <= 16 chars`);
    }
    assert.ok(beat.cameraFraming, `${beat.id} specifies cameraFraming`);
    seenFramings.add(beat.cameraFraming!);
    assert.ok(!/[0-9zZ—]/.test(beat.ttsText), `${beat.id} ttsText must be pure Vietnamese without digits, z/Z, or em-dash: ${beat.ttsText}`);
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 30,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assertZeroForbiddenSvg(svg, `Ep14 ${beat.id}`);

    if (beat.stageType === "DEEP_PELAGIC_STAGE") {
      pelagicStageCount++;
      assert.ok(beat.pelagicEnv, `${beat.id} specifies pelagicEnv`);
      seenEnvs.add(beat.pelagicEnv!);
      assert.ok(svg.includes('id="stage-deep-pelagic"'), `${beat.id} renders DeepPelagicStage`);
      assert.ok(svg.includes(`data-camera-framing="${beat.cameraFraming}"`), `${beat.id} wires cameraFraming into DeepPelagicStage`);
      // Exclusive star_halo rule: NEVER > 1 star_halo across clones/swarm beats (b16, b28, b41, b44)!
      if (beat.id === "b16" || beat.id === "b28" || beat.id === "b41" || beat.id === "b44") {
        const haloCount = (svg.match(/id="animal-accessory-star_halo"/g) || []).length;
        assert.equal(haloCount, 1, `${beat.id} must render star_halo ONLY on single protagonist (clones accessory="none")`);
      }
    } else if (beat.customVisual) {
      fullBleedVisualCount++;
      assert.ok(expectedJellyVisuals.has(beat.customVisual), `${beat.id} uses expected JELLY_* visual`);
      assert.ok(beat.customVisual in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on JELLY_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      if (beat.id === "b03") {
        assert.ok(svg.includes('id="jelly-b03-top-ruler"') && svg.includes('id="clip-jelly-tiny-s0-lens"'), "Beat 3 places ~4,5 MM ruler in dark pill above bell & clips jellyfish inside lens");
      }
      if (beat.id === "b04") {
        assert.ok(svg.includes('id="clip-jelly-tiny-s1-left"') && svg.includes('id="clip-jelly-tiny-s1-right"'), "Beat 4 clips both newborn & adult jellyfish inside their dark frames");
      }
      if (beat.id === "b07") {
        assert.ok(svg.includes('id="clip-jelly-lifecycle-s1-adult"'), "Beat 7 scales & clips adult jellyfish cleanly away from SỨA TRƯỞNG THÀNH label");
      }
      if (beat.id === "b13") {
        assert.ok(svg.includes('id="clip-jelly-lifecycle-s2-top"') && svg.includes('id="jelly-b13-bottom-pill"'), "Beat 13 clips top jellyfish inside circle & lowers bottom pill away from dashed ellipse");
      }
      if (beat.id === "b15") {
        assert.ok(svg.includes('id="clip-jelly-lab-s0-petri"'), "Beat 15 lifts & clips jellyfish inside petri dish circle");
      }
      if (beat.id === "b20") {
        assert.ok(svg.includes('id="clip-jelly-predator-s0-bigjelly"') && svg.includes('id="clip-jelly-predator-s0-prey"') && svg.includes('id="jelly-b20-prey-card"'), "Beat 20 lifts big jellyfish & widens bottom prey card with zero overlap");
      }
      if (beat.id === "b25") {
        assert.ok(svg.includes('id="clip-jelly-nobrain-s0-xray"'), "Beat 25 lifts & clips X-ray jellyfish inside dark card");
      }
      if (beat.id === "b27") {
        const haloCount = (svg.match(/id="animal-accessory-star_halo"/g) || []).length;
        assert.equal(haloCount, 1, "Beat 27 clone diagram must render star_halo ONLY on single original jellyfish");
        assert.ok(svg.includes('id="clip-jelly-nobrain-s1-old"') && svg.includes('id="clip-jelly-nobrain-s1-clones"'), "Beat 27 lifts & clips both original & 5 clones clear of labels");
      }
      if (beat.id === "b29") {
        assert.ok(svg.includes('id="clip-jelly-human-s0-left"'), "Beat 29 lifts & clips jellyfish inside dark box clear of SỨA BẤT TỬ");
      }
      if (beat.id === "b56") {
        assert.ok(svg.includes('id="clip-jelly-teaser-s0-left"') && svg.includes('id="clip-jelly-teaser-s0-right"'), "Beat 56 lifts & clips both jellyfish & axolotl strictly above card labels");
      }
      if (beat.id === "b58") {
        assert.ok(svg.includes('id="v24-axolotl-silhouette-teaser"') && svg.includes('id="v24-jelly-b58-ep15-badge"'), "Beat 58 renders Axolotl silhouette + Ep15 circular badge");
      }
    } else {
      explainerKitCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER");
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} renders CleanExplainerStage`);
      assert.ok(svg.includes("v24-jelly-explain-"), `${beat.id} renders JellyV24ExplainerKit (never empty!)`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon on JellyV24ExplainerKit`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      assert.ok(!/[⏪💬⏸]/.test(svg), `${beat.id} must render 0 color/unicode media emojis (use pure flat SVG vector icons)`);
      if (beat.id === "b24") {
        assert.ok(svg.includes('id="clip-jelly-b24-lab-circle"') && svg.includes('id="clip-jelly-b24-ocean-box"'), "Beat 24 lifts & clips lab jellyfish inside circle clear of pill");
      }
      if (beat.id === "b34") {
        assert.ok(svg.includes('id="clip-jelly-b34-left"') && svg.includes('id="clip-jelly-b34-right"'), "Beat 34 clips both warm & cool jellyfish strictly inside water boxes");
      }
      if (beat.id === "b36") {
        assert.ok(svg.includes('id="clip-jelly-b36-jelly"') && svg.includes('data-leading-icon="pause"') && svg.includes('data-leading-icon="rewind"'), "Beat 36 uses pure flat vector pause/rewind icons & clips jellyfish inside dark box");
      }
      if (beat.id === "b37") {
        assert.ok(svg.includes('id="clip-jelly-b37-mantis"') && svg.includes('id="clip-jelly-b37-jelly"'), "Beat 37 scales & clips both Mantis Shrimp & Immortal Jellyfish cleanly inside circles");
      }
      if (beat.id === "b38") {
        assert.ok(svg.includes('id="animal-cute-tardigrade-active"') && svg.includes('id="animal-cute-mantis-shrimp-punch"'), "Beat 38 crosses over Ep12 CuteTardigrade & Ep13 CuteMantisShrimp");
        assert.ok(svg.includes('id="clip-jelly-b38-jelly"') && svg.includes('id="clip-jelly-b38-mantis"'), "Beat 38 clips Jellyfish & Mantis Shrimp inside their column frames");
      }
      if (beat.id === "b43") {
        assert.ok(svg.includes('id="clip-jelly-b43-right-pan"'), "Beat 43 lifts & clips jellyfish strictly above right balance pan rim");
      }
      if (beat.id === "b54") {
        assert.ok(svg.includes('id="clip-jelly-b54-scan"') && svg.includes('id="axolotl-bio-scan-grid"'), "Beat 54 fits entire Axolotl tail inside blue bio-scan frame with clipPath");
      }
      if (beat.id === "b57") {
        assert.ok(svg.includes('id="clip-jelly-b57-left"') && svg.includes('id="clip-jelly-b57-right"'), "Beat 57 clips Jellyfish & Axolotl inside their circular medallions");
      }
      if (beat.id === "b59") {
        assert.ok(svg.includes('id="v24-jelly-b59-hoac-badge"') && svg.includes("HOẶC") && !svg.includes(">OR<"), "Beat 59 displays Vietnamese HOẶC instead of OR");
        assert.ok(svg.includes('id="clip-jelly-b59-left"') && svg.includes('id="clip-jelly-b59-right"'), "Beat 59 clips both Jellyfish & Axolotl strictly above choice pills");
      }
      if (beat.id === "b60") {
        assert.ok(svg.includes('id="clip-jelly-b60-left"') && svg.includes('id="clip-jelly-b60-right"') && svg.includes('data-leading-icon="comment"'), "Beat 60 clips medallions & replaces 💬 with flat vector comment icon");
      }
      if (beat.id === "b61") {
        assert.ok(svg.includes('data-leading-icon="comment"'), "Beat 61 replaces 💬 with flat vector comment icon");
      }
      if (beat.id === "b62") {
        assert.ok(svg.includes('id="clip-jelly-b62-left"') && svg.includes('id="clip-jelly-b62-right"'), "Beat 62 lifts & clips close-up Jellyfish & Axolotl cleanly inside circles");
      }
      if (beat.id === "b51" || beat.id === "b54" || beat.id === "b55" || beat.id === "b57" || beat.id === "b59" || beat.id === "b60" || beat.id === "b62") {
        assert.ok(svg.includes('id="v24-axolotl-silhouette-teaser"'), `${beat.id} renders glowing Axolotl silhouette teaser`);
      }
    }
  }

  // Verify Beat 50 Mexico subtitle spelling while keeping phonetic "Mê Hi Cô" in ttsText
  assert.ok(
    ep.beats[49].text.includes("Mexico") && ep.beats[49].ttsText.includes("Mê Hi Cô"),
    "Beat 50 displays Mexico in subtitle while keeping Mê Hi Cô in ttsText"
  );

  assert.equal(pelagicStageCount, 25, "Ep14 must have 25 DEEP_PELAGIC_STAGE beats");
  assert.equal(explainerKitCount, 19, "Ep14 must have 19 JellyV24ExplainerKit CLEAN_EXPLAINER beats");
  assert.equal(fullBleedVisualCount, 18, "Ep14 must have 18 full-bleed JELLY_* science visual beats");
  assert.equal(seenVisuals.size, 8, "All 8 JELLY_* full-bleed science visuals are used");
  assert.equal(seenEnvs.size, 6, "All 6 DeepPelagicStage environments are covered");
  assert.equal(seenFramings.size, 7, "All 7 anti-monotony cameraFraming values are covered");

  // 5. Verify Beat 31 & 45 SILENT + sfxCue="none", plus 0 pop/headline_pop on ALL EMOTIONAL/SILENT beats (even if explicit!)
  for (const silentIdx of [30, 44]) {
    assert.equal(ep.beats[silentIdx].bgmMood, "SILENT", `Beat ${silentIdx + 1} must use SILENT mood`);
    assert.equal(ep.beats[silentIdx].sfxCue, "none", `Beat ${silentIdx + 1} must set sfxCue="none"`);
  }
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }
  // Explicitly verify autoSfxPlanner suppresses auto pop/headline_pop on EMOTIONAL/SILENT beats without explicit sfxCue
  const { sfxCue: _drop1, timeBadge: _dropB1, ...emoSpec } = ep.beats[42];
  const { sfxCue: _drop2, timeBadge: _dropB2, ...silentSpec } = ep.beats[30];
  const guardedPlan = resolveAutoSfxPlan(
    [
      {
        id: "test_emo_auto",
        startFrame: 0,
        durationFrames: 180,
        bgmMood: "EMOTIONAL",
        autoStageSpec: { ...emoSpec, bgmMood: "EMOTIONAL" },
      },
      {
        id: "test_silent_auto",
        startFrame: 180,
        durationFrames: 180,
        bgmMood: "SILENT",
        autoStageSpec: { ...silentSpec, bgmMood: "SILENT" },
      },
    ],
    45,
    true,
    "ANIMAL_POV"
  );
  assert.ok(
    guardedPlan.every((ev) => ev.cueId !== "pop" && ev.cueId !== "headline_pop"),
    "autoSfxPlanner must strictly suppress auto pop/headline_pop on EMOTIONAL/SILENT beats"
  );

  const bgmSegs = resolveV24BgmSegments(timeline, 45, true);
  for (const silentIdx of [30, 44]) {
    const f = silentIdx * 180;
    assert.ok(
      bgmSegs.every((seg) => f < seg.startFrame || f >= seg.startFrame + seg.durationFrames),
      `Beat ${silentIdx + 1} (SILENT) has zero active BGM`
    );
  }

  // 6. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep14 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #12: Episode 15 Axolotl (62 beats ANIMAL_POV, 7-pose CuteAxolotl + wild_brown, 6-env XochimilcoLakeStage, 8 Full-Bleed Science Visuals, 5-species crossover, Ep16 Platypus Teaser, strict clipPath & 0 emojis)", async () => {
  // 1. Static zero-blur/forbidden SVG & zero-emoji audit on all new Episode 15 source files
  const FORBIDDEN_EMOJIS = /[⏪💬🔒🛡️🧬⏸]/u;
  for (const rel of [
    "../src/components/AxolotlSpriteKit.tsx",
    "../src/components/XochimilcoLakeStage.tsx",
    "../src/components/v7/AxolotlV24ExplainerKit.tsx",
    "../src/components/v7/episodeVisuals/axolotlVisualsV24.tsx",
  ]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    assertZeroForbiddenSvg(src, rel);
    assert.ok(!FORBIDDEN_EMOJIS.test(src), `${rel} must contain 0 forbidden color/unicode emojis`);
  }

  // 2. CuteAxolotl renders ALL 7 distinct poses + both pink & wild_brown morphs + exclusive lotus_leaf_cap + strokeWidth=3.5 with 0 blur
  const allAxoPoses: readonly CuteAxolotlPose[] = [
    "smile_float",
    "closeup_smile",
    "swim_side",
    "vacuum_gulp",
    "injured_calm",
    "blastema_glow",
    "top_down_swim",
  ];
  for (const pose of allAxoPoses) {
    for (const colorMorph of ["pink", "wild_brown"] as const) {
      const svg = renderToStaticMarkup(
        React.createElement(
          "svg",
          { viewBox: "0 0 1920 1080" },
          React.createElement(CuteAxolotl, {
            x: 960,
            y: 540,
            frame: 24,
            pose,
            colorMorph,
            accessory: colorMorph === "pink" ? "lotus_leaf_cap" : "none",
          })
        )
      );
      assert.ok(svg.includes(`data-pose="${pose}"`), `CuteAxolotl renders pose=${pose}`);
      assert.ok(svg.includes(`data-morph="${colorMorph}"`), `CuteAxolotl renders colorMorph=${colorMorph}`);
      assert.ok(svg.includes('stroke="#1E293B"'), "CuteAxolotl preserves #1E293B stroke");
      assert.ok(svg.includes('stroke-width="3.5"'), "CuteAxolotl preserves strokeWidth=3.5");
      if (colorMorph === "pink") {
        assert.ok(svg.includes('id="animal-accessory-lotus_leaf_cap"'), `CuteAxolotl renders exclusive lotus_leaf_cap on pose=${pose}`);
      } else {
        assert.ok(!svg.includes('id="animal-accessory-lotus_leaf_cap"'), "Wild brown axolotl must not render lotus_leaf_cap when accessory=none");
      }
      assertZeroForbiddenSvg(svg, `CuteAxolotl(${pose},${colorMorph})`);
    }
  }

  // 3. Subtitle display normalizer cleanly maps Axolotl / Mexico / Xochimilco
  assert.equal(
    normalizeSubtitleDisplayText("Tôi là Kỳ giông A Xô Lốt ở hồ cổ Xô Chi Min Cô tại Mê Hi Cô."),
    "Tôi là Kỳ giông Axolotl ở hồ cổ Xochimilco tại Mexico."
  );

  // 4. Load & verify Episode 15 JSON (synced studio + root copies)
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_ky_giong_axolotl_moc_lai_tim_nao_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_ky_giong_axolotl_moc_lai_tim_nao_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_ky_giong_axolotl_moc_lai_tim_nao_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_ky_giong_axolotl_moc_lai_tim_nao_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep15 V24 JSON must stay synced");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 62, "Ep15 must have exactly 62 beats");
  assert.ok(!/\b\d{2}:\d{2}\b/.test(rawText), "Ep15 JSON must contain 0 digital clock timestamps (HH:MM)");

  const expectedAxoVisuals = new Set([
    "AXO_REGROW_MAP",
    "AXO_SCAR_VS_BLASTEMA",
    "AXO_MACROPHAGE_SWITCH",
    "AXO_GENOME_32B",
    "AXO_WILD_VS_PET",
    "AXO_XOCHIMILCO_CRASH",
    "AXO_JELLY_VS_AXO",
    "AXO_PLATYPUS_TEASER",
  ]);
  const seenVisuals = new Set<string>();
  const seenEnvs = new Set<string>();
  const seenFramings = new Set<string>();
  let lakeStageCount = 0;
  let explainerKitCount = 0;
  let fullBleedVisualCount = 0;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length <= 26, `${beat.id} headline "${beat.kineticHeadline?.text}" must be concise`);
    if (beat.timeBadge) {
      assert.ok(beat.timeBadge.length <= 16, `${beat.id} timeBadge "${beat.timeBadge}" must be <= 16 chars`);
    }
    assert.ok(beat.cameraFraming, `${beat.id} specifies cameraFraming`);
    seenFramings.add(beat.cameraFraming!);
    assert.ok(!/[0-9zZ—]/.test(beat.ttsText), `${beat.id} ttsText must be pure Vietnamese without digits, z/Z, or em-dash: ${beat.ttsText}`);
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 30,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assertZeroForbiddenSvg(svg, `Ep15 ${beat.id}`);
    assert.ok(!FORBIDDEN_EMOJIS.test(svg), `Ep15 ${beat.id} rendered SVG must contain 0 forbidden emojis`);

    if (beat.stageType === "XOCHIMILCO_LAKE_STAGE") {
      lakeStageCount++;
      assert.ok(beat.lakeEnv, `${beat.id} specifies lakeEnv`);
      seenEnvs.add(beat.lakeEnv!);
      assert.ok(svg.includes('id="stage-xochimilco-lake"'), `${beat.id} renders XochimilcoLakeStage`);
      assert.ok(svg.includes(`data-camera-framing="${beat.cameraFraming}"`), `${beat.id} wires cameraFraming into XochimilcoLakeStage`);
      // Exclusive lotus_leaf_cap rule on wild peer scenes (b28: 0 protagonist, b44: exactly 1 protagonist!)
      if (beat.id === "b28") {
        const capCount = (svg.match(/id="animal-accessory-lotus_leaf_cap"/g) || []).length;
        assert.equal(capCount, 0, "Beat 28 wild brown axolotls must NOT wear lotus_leaf_cap");
      }
      if (beat.id === "b44") {
        const capCount = (svg.match(/id="animal-accessory-lotus_leaf_cap"/g) || []).length;
        assert.equal(capCount, 1, "Beat 44 must render lotus_leaf_cap ONLY on protagonist (wild peers accessory='none')");
      }
    } else if (beat.customVisual) {
      fullBleedVisualCount++;
      assert.ok(expectedAxoVisuals.has(beat.customVisual), `${beat.id} uses expected AXO_* visual`);
      assert.ok(beat.customVisual in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on AXO_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      if (beat.id === "b23") {
        const capCount = (svg.match(/id="animal-accessory-lotus_leaf_cap"/g) || []).length;
        assert.equal(capCount, 1, "Beat 23 wild brown comparison keeps lotus_leaf_cap ONLY on pink protagonist");
        assert.ok(svg.includes('id="clip-axo-wild-s0-pink"') && svg.includes('id="clip-axo-wild-s0-brown"'), "Beat 23 wraps both morphs in clipPath");
      }
      if (beat.id === "b34") {
        assert.ok(svg.includes('id="clip-axo-b34-jelly"') && svg.includes('id="clip-axo-b34-axo"'), "Beat 34 wraps Ep14 Jelly & Ep15 Axolotl in clipPath");
      }
      if (beat.id === "b52") {
        assert.ok(svg.includes('id="v24-platypus-silhouette-teaser"') && svg.includes('id="v24-axo-b52-ep16-badge"'), "Beat 52 renders UV Platypus silhouette + Ep16 circular badge");
      }
    } else {
      explainerKitCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER");
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} renders CleanExplainerStage`);
      assert.ok(svg.includes("v24-axo-explain-"), `${beat.id} renders AxolotlV24ExplainerKit (never empty!)`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon on AxolotlV24ExplainerKit`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      if (beat.id === "b30") {
        const capCount = (svg.match(/id="animal-accessory-lotus_leaf_cap"/g) || []).length;
        assert.equal(capCount, 0, "Beat 30 general lifespan comparison uses accessory='none' on both axolotls");
      }
      if (beat.id === "b38") {
        assert.ok(
          svg.includes('id="clip-axo-b38-frog"') &&
            svg.includes('id="clip-axo-b38-tardi"') &&
            svg.includes('id="clip-axo-b38-mantis"') &&
            svg.includes('id="clip-axo-b38-jelly"') &&
            svg.includes('id="clip-axo-b38-axo"'),
          "Beat 38 5-species crossover clips all 5 GÓC creatures inside circles"
        );
      }
      if (beat.id === "b39") {
        assert.ok(
          svg.includes('id="animal-cute-mantis-shrimp-punch"') &&
            svg.includes('id="animal-cute-immortal-jelly-front_float"') &&
            svg.includes('id="animal-cute-axolotl-blastema_glow"'),
          "Beat 39 crosses over Mantis Shrimp, Immortal Jellyfish & Axolotl"
        );
      }
      if (beat.id === "b53") {
        assert.ok(svg.includes('id="v24-axo-b53-hoac-badge"') && svg.includes("HOẶC") && !svg.includes(">OR<"), "Beat 53 displays Vietnamese HOẶC instead of OR");
      }
      if (beat.id === "b57" || beat.id === "b59") {
        assert.ok(svg.includes('data-leading-icon="comment"'), `${beat.id} renders pure flat vector comment icon instead of emoji`);
      }
      if (beat.id === "b49" || beat.id === "b50" || beat.id === "b51" || beat.id === "b53" || beat.id === "b54" || beat.id === "b57" || beat.id === "b61" || beat.id === "b62") {
        assert.ok(svg.includes('id="v24-platypus-silhouette-teaser"'), `${beat.id} renders UV-glowing Platypus teaser`);
      }
    }
  }

  // Verify subtitle scientific spelling vs phonetic ttsText separation
  assert.ok(ep.beats[1].text.includes("Axolotl") && ep.beats[1].ttsText.includes("A Xô Lốt"), "Beat 2 separates Axolotl (text) vs A Xô Lốt (ttsText)");
  assert.ok(
    ep.beats[23].text.includes("Xochimilco") &&
      ep.beats[23].text.includes("Mexico") &&
      ep.beats[23].ttsText.includes("Xô Chi Min Cô") &&
      ep.beats[23].ttsText.includes("Mê Hi Cô"),
    "Beat 24 separates Xochimilco/Mexico (text) vs Xô Chi Min Cô/Mê Hi Cô (ttsText)"
  );

  assert.equal(lakeStageCount, 21, "Ep15 must have 21 XOCHIMILCO_LAKE_STAGE beats");
  assert.equal(explainerKitCount, 24, "Ep15 must have 24 AxolotlV24ExplainerKit CLEAN_EXPLAINER beats");
  assert.equal(fullBleedVisualCount, 17, "Ep15 must have 17 full-bleed AXO_* science visual beats");
  assert.equal(seenVisuals.size, 8, "All 8 AXO_* full-bleed science visuals are used");
  assert.equal(seenEnvs.size, 6, "All 6 XochimilcoLakeStage environments are covered");
  assert.equal(seenFramings.size, 7, "All 7 anti-monotony cameraFraming values are covered");

  // 5. Verify Beat 29 & 43 SILENT + sfxCue="none", plus 0 pop/headline_pop on ALL EMOTIONAL/SILENT beats
  for (const silentIdx of [28, 42]) {
    assert.equal(ep.beats[silentIdx].bgmMood, "SILENT", `Beat ${silentIdx + 1} must use SILENT mood`);
    assert.equal(ep.beats[silentIdx].sfxCue, "none", `Beat ${silentIdx + 1} must set sfxCue="none"`);
  }
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }
  const bgmSegs = resolveV24BgmSegments(timeline, 45, true);
  for (const silentIdx of [28, 42]) {
    const f = silentIdx * 180;
    assert.ok(
      bgmSegs.every((seg) => f < seg.startFrame || f >= seg.startFrame + seg.durationFrames),
      `Beat ${silentIdx + 1} (SILENT) has zero active BGM`
    );
  }

  // 6. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep15 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #13: Episode 16 Platypus (56 beats ANIMAL_POV, 0 timeBadge, 7-pose CutePlatypus, 6-env AussieCreekStage, 11 Full-Bleed Science Visuals, dark subtitle band, Ep17 Mole-Rat Teaser, strict clipPath & 0 emojis)", async () => {
  // 1. Static zero-blur/forbidden SVG & zero-emoji audit on all new Episode 16 source files
  const FORBIDDEN_EMOJIS = /[⏪💬🔒🛡️🧬⏸⚡🔥💧🧪🦆]/u;
  for (const rel of [
    "../src/components/PlatypusSpriteKit.tsx",
    "../src/components/AussieCreekStage.tsx",
    "../src/components/v7/episodeVisuals/platypusVisualsV24.tsx",
  ]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    assertZeroForbiddenSvg(src, rel);
    assert.ok(!FORBIDDEN_EMOJIS.test(src), `${rel} must contain 0 forbidden color/unicode emojis`);
  }

  // 2. CutePlatypus renders ALL 7 distinct poses + exclusive eucalyptus_leaf_badge + strokeWidth=3.5 with 0 blur
  const allPlatyPoses: readonly CutePlatypusPose[] = [
    "curious_float",
    "closeup_bill",
    "blind_dive",
    "spur_defense",
    "uv_glow",
    "burrow_curl",
    "top_down_swim",
  ];
  for (const pose of allPlatyPoses) {
    const svgProtag = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CutePlatypus, {
          x: 960,
          y: 540,
          frame: 24,
          pose,
          accessory: "eucalyptus_leaf_badge",
        })
      )
    );
    assert.ok(svgProtag.includes(`data-pose="${pose}"`), `CutePlatypus renders pose=${pose}`);
    assert.ok(svgProtag.includes('id="animal-accessory-eucalyptus_leaf_badge"'), `CutePlatypus renders exclusive eucalyptus_leaf_badge on pose=${pose}`);
    assert.ok(svgProtag.includes('stroke-width="3.5"'), "CutePlatypus preserves strokeWidth=3.5");
    assertZeroForbiddenSvg(svgProtag, `CutePlatypus(${pose})`);

    const svgNoAcc = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CutePlatypus, {
          x: 960,
          y: 540,
          frame: 24,
          pose,
          accessory: "none",
        })
      )
    );
    assert.ok(!svgNoAcc.includes('id="animal-accessory-eucalyptus_leaf_badge"'), `Non-protagonist CutePlatypus(${pose}) must not render eucalyptus_leaf_badge`);
  }

  // 3. Subtitle display normalizer cleanly maps Ep16 scientific terms (including updated phờ rúc tô!)
  assert.equal(
    normalizeSubtitleDisplayText("Gioóc So, Mô Phin, Xi Ét Ai Rô, Sơ Li Tem Pồ, Niu Sao Uên, phờ rúc tô và đèn U Vê."),
    "George Shaw, Morphine, CSIRO, Shirley Temple, New South Wales, Fructose và đèn UV."
  );

  // 4. Load & verify Episode 16 JSON (synced studio + root copies)
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_thu_mo_vit_ky_la_nhat_hanh_tinh_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_thu_mo_vit_ky_la_nhat_hanh_tinh_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_thu_mo_vit_ky_la_nhat_hanh_tinh_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_thu_mo_vit_ky_la_nhat_hanh_tinh_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep16 V24 JSON must stay synced");
  assert.ok(!rawText.includes('"timeBadge"'), "Ep16 JSON must completely omit timeBadge on all 56 beats");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 56, "Ep16 must have exactly 56 beats");

  const expectedPlatyVisuals = new Set([
    "PLATY_1799_HOAX",
    "PLATY_ELECTRO_RADAR",
    "PLATY_VENOM_SPUR",
    "PLATY_EGG_MILK_LAB",
    "PLATY_WEIRD_ANATOMY",
    "PLATY_UV_GLOW",
    "PLATY_CRISIS_MAP",
    "PLATY_POWER_GRID",
    "PLATY_TEAM_5_SHOWCASE",
    "PLATY_MOLE_RAT_TEASER",
    "PLATY_OUTRO_POLL",
  ]);
  const seenVisuals = new Set<string>();
  const seenEnvs = new Set<string>();
  const seenCreekPoses = new Set<string>();
  let creekStageCount = 0;
  let fullBleedVisualCount = 0;
  let prevBeatPose: string | null = null;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.equal(beat.timeBadge, undefined, `${beat.id} must NOT define timeBadge`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length > 0, `${beat.id} must specify kineticHeadline`);
    assert.ok(beat.cameraFraming, `${beat.id} specifies cameraFraming`);
    assert.ok(!/[0-9zZ—]/.test(beat.ttsText), `${beat.id} ttsText must be pure Vietnamese without digits, z/Z, or em-dash: ${beat.ttsText}`);
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 30,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assert.ok(!svg.includes('id="layer-v24-time-badge"'), `${beat.id} must NEVER render top-left timeBadge pill`);
    assertZeroForbiddenSvg(svg, `Ep16 ${beat.id}`);
    assert.ok(!FORBIDDEN_EMOJIS.test(svg), `Ep16 ${beat.id} rendered SVG must contain 0 forbidden emojis`);

    if (beat.stageType === "AUSSIE_CREEK_STAGE") {
      creekStageCount++;
      assert.ok(beat.creekEnv, `${beat.id} specifies creekEnv`);
      seenEnvs.add(beat.creekEnv!);
      assert.ok(svg.includes('id="stage-aussie-creek"'), `${beat.id} renders AussieCreekStage`);
      assert.ok(svg.includes(`data-camera-framing="${beat.cameraFraming}"`), `${beat.id} wires cameraFraming into AussieCreekStage`);
      const poseMatch = svg.match(/id="animal-cute-platypus-([a-z_]+)"/);
      assert.ok(poseMatch, `${beat.id} renders CutePlatypus pose`);
      const poseName = poseMatch![1];
      seenCreekPoses.add(poseName);
      if (prevBeatPose !== null) {
        assert.notEqual(poseName, prevBeatPose, `${beat.id} must not repeat same CutePlatypus pose "${poseName}" on adjacent character beat`);
      }
      prevBeatPose = poseName;

      // Exclusive eucalyptus_leaf_badge check: 0 on museum specimen (b03) & mother belly zoom (b17); 1 on all protagonist scenes
      const badgeCount = (svg.match(/id="animal-accessory-eucalyptus_leaf_badge"/g) || []).length;
      if (beat.id === "b03" || beat.id === "b17") {
        assert.equal(badgeCount, 0, `${beat.id} non-protagonist/specimen must NOT wear eucalyptus_leaf_badge`);
      } else {
        assert.equal(badgeCount, 1, `${beat.id} protagonist must wear exactly 1 eucalyptus_leaf_badge`);
      }

      // Ep16 hotfix regression assertions on AUSSIE_CREEK_STAGE beats
      if (["b02", "b23", "b28", "b33", "b41", "b55"].includes(beat.id)) {
        assert.ok(
          svg.includes('id="aussie-creek-static-RIVER_SUNLIT-TOP_DOWN"'),
          `${beat.id} uses top_down_swim on RIVER_SUNLIT so it MUST render overhead top-down water backdrop`
        );
      }
      if (beat.id === "b07") {
        assert.ok(svg.includes('data-view="top-down"'), "Beat 7 synchronizes shrimp to top-down view");
        assert.ok(
          svg.includes('id="platypus-eyes-sealed"') && svg.includes('id="platypus-topdown-nostrils-sealed"'),
          "Beat 7 seals platypus eyes, ears & nostrils tightly shut"
        );
      }
      if (beat.id === "b17") {
        assert.ok(
          svg.includes('data-milk-zone="belly-only"') && svg.includes('id="platypus-belly-milk-groove"'),
          "Beat 17 places milk groove strictly on belly fur away from bill"
        );
      }
      if (beat.id === "b29") {
        assert.ok(svg.includes('id="platy-b29-grounded-drought"'), "Beat 29 grounds platypus right in shrinking puddle");
      }
      if (beat.id === "b32") {
        assert.ok(
          svg.includes('id="platy-b32-grounded-shelter"') &&
            svg.includes('data-bank-zone="left-dry-bank"') &&
            svg.includes("translate(445.0, 656.0)"),
          "Beat 32 grounds curled platypus on left dry cracked mud bank beside the blue puddle"
        );
      }
    } else {
      prevBeatPose = null;
      fullBleedVisualCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER", `${beat.id} uses CLEAN_EXPLAINER`);
      assert.ok(beat.customVisual && expectedPlatyVisuals.has(beat.customVisual), `${beat.id} uses registered PLATY_* visual (0 empty explainer beats!)`);
      assert.ok(beat.customVisual! in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual!);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on PLATY_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      assert.ok(svg.includes('id="platy-subtitle-contrast-band"'), `${beat.id} renders dark bottom contrast band for white subtitles`);

      if (beat.id === "b16") {
        assert.ok(
          svg.includes('id="platy-b16-top-left-card"') && svg.includes('id="platy-b16-center-card"'),
          "Beat 16 separates top cards and center Monotreme card with clean vertical clearance"
        );
      }
      if (beat.id === "b26") {
        const badgeCount = (svg.match(/id="animal-accessory-eucalyptus_leaf_badge"/g) || []).length;
        assert.equal(badgeCount, 0, "Beat 26 UV museum specimen comparison uses accessory='none' on BOTH frames");
        assert.ok(svg.includes('id="clip-platy-b26-normal"') && svg.includes('id="clip-platy-b26-uv"'), "Beat 26 wraps both platypus frames in clipPath");
      }
      if (beat.id === "b38") {
        assert.ok(
          svg.includes('id="clip-platy-b38-tardi"') &&
            svg.includes('id="clip-platy-b38-mantis"') &&
            svg.includes('id="clip-platy-b38-jelly"'),
          "Beat 38 clips all 3 trio medallions cleanly"
        );
        assert.ok(svg.includes("scale(0.520, 0.520)"), "Beat 38 reduces jellyfish scale ~15% to 0.52 inside medallion");
      }
      if (beat.id === "b39") {
        assert.ok(svg.includes('id="clip-platy-b39-axo"') && svg.includes('id="clip-platy-b39-platy"'), "Beat 39 clips both Axolotl and Platypus cards");
        const checkIcons = (svg.match(/data-leading-icon="check"/g) || []).length;
        assert.equal(checkIcons, 2, "Beat 39 syncs leading check icon on BOTH left & right hero pills");
      }
      if (beat.id === "b42") {
        assert.ok(svg.includes('id="clip-platy-b42-left"') && svg.includes('id="clip-platy-b42-right"') && svg.includes("HOẶC"), "Beat 42 clips both split frames and shows Vietnamese HOẶC");
        assert.ok(svg.includes('data-leading-icon="bolt"') && svg.includes('data-leading-icon="uv"'), "Beat 42 renders flat vector leading icons on BOTH choice pills");
      }
      if (beat.id === "b45") {
        assert.ok(svg.includes('id="platy-b45-flight-arrow"') && svg.includes("<polygon"), "Beat 45 renders visible golden flight arrowhead pointing into East Africa");
      }
      if (beat.id === "b46") {
        assert.ok(svg.includes('id="v24-mole-rat-silhouette-teaser"') && svg.includes('id="v24-platy-b46-ep17-badge"'), "Beat 46 renders Mole-Rat silhouette + wide Ep17 circular badge");
      }
      if (beat.id === "b47") {
        assert.ok(
          svg.includes('id="platy-b47-cancer-shield"') && svg.includes(">KHÁNG<") && svg.includes(">UNG THƯ<") && !svg.includes("KHÁNG U<"),
          "Beat 47 widens shield and renders full KHÁNG / UNG THƯ text"
        );
      }
      if (beat.id === "b48" || beat.id === "b49") {
        assert.ok(svg.includes('data-leading-icon="cross"') && !svg.includes("✕"), `${beat.id} places vector X icon at leading start of red pill instead of trailing ✕`);
      }
      if (beat.id === "b50") {
        assert.ok(svg.includes('id="platy-b50-acid-label"') && svg.includes('id="platy-b50-chili-label"'), "Beat 50 places AXIT & ỚT CAY labels cleanly outside beneath icons");
      }
    }
  }

  // Verify Ep16 hotfix VieNeu-TTS pronunciation updates
  assert.ok(ep.beats[17].ttsText.includes("pờ rô tê in"), "Beat 18 ttsText uses pờ rô tê in");
  assert.ok(ep.beats[18].ttsText.includes("pờ rô tê in"), "Beat 19 ttsText uses pờ rô tê in");
  assert.ok(ep.beats[26].ttsText.includes("tia U Vê, giúp tôi"), "Beat 27 ttsText adds pause comma after tia U Vê,");
  assert.ok(
    ep.beats[35].text.includes("Tạo hóa quá chiều chuộng tôi:") &&
      ep.beats[35].ttsText.includes("Tạo hóa quá chiều chuộng tôi:"),
    "Beat 36 uses chiều chuộng in both text and ttsText"
  );
  assert.ok(
    ep.beats[48].text.includes("đường Fructose") &&
      ep.beats[48].ttsText.includes("đường phờ rúc tô") &&
      !ep.beats[48].ttsText.includes("đường đường"),
    "Beat 49 uses đường phờ rúc tô in ttsText without duplicate words while preserving đường Fructose in text"
  );
  assert.equal(
    ep.beats[55].text,
    "Hẹn gặp lại bạn ở Tập 6, trong hành trình khám phá lòng đất Đông Phi. Tạm biệt và hẹn gặp lại!",
    "Beat 56 text uses clean outro wording"
  );
  assert.equal(
    ep.beats[55].ttsText,
    "Hẹn gặp lại bạn ở Tập sáu, trong hành trình khám phá lòng đất Đông Phi. Tạm biệt và hẹn gặp lại!",
    "Beat 56 ttsText uses clean Vietnamese outro wording"
  );

  assert.equal(creekStageCount, 27, "Ep16 must have 27 AUSSIE_CREEK_STAGE beats");
  assert.equal(fullBleedVisualCount, 29, "Ep16 must have 29 full-bleed PLATY_* science visual beats");
  assert.equal(seenVisuals.size, 11, "All 11 PLATY_* full-bleed science visuals are used");
  assert.equal(seenEnvs.size, 6, "All 6 AussieCreekStage environments are covered");
  assert.equal(seenCreekPoses.size, 7, "All 7 distinct CutePlatypus poses are covered");

  // 5. Verify 0 pop/headline_pop on ALL EMOTIONAL beats (Beats 29..32)
  for (const emoIdx of [28, 29, 30, 31]) {
    assert.equal(ep.beats[emoIdx].bgmMood, "EMOTIONAL", `Beat ${emoIdx + 1} must use EMOTIONAL mood`);
    assert.equal(ep.beats[emoIdx].sfxCue, "none", `Beat ${emoIdx + 1} must set sfxCue="none"`);
  }
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }

  // 6. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep16 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #14: Episode 18 Vampire Squid (52 beats ANIMAL_POV, 0 timeBadge, 7-pose CuteVampireSquid, 6-env AbyssOmzStage + auto Top-Down, 12 Full-Bleed Science Visuals, Ep19 Beetle Teaser, 4 QA fixes & 0 emojis)", async () => {
  // 1. Static zero-blur/forbidden SVG & zero-emoji audit on all Episode 18 source files
  const FORBIDDEN_EMOJIS = /[⏪💬🔒🛡️🧬⏸⚡🔥💧🧪🦆🦑🐙🍍💥]/u;
  for (const rel of [
    "../src/components/VampireSquidSpriteKit.tsx",
    "../src/components/AbyssOmzStage.tsx",
    "../src/components/v7/episodeVisuals/vampireSquidVisualsV24.tsx",
  ]) {
    const src = fs.readFileSync(path.resolve(__dirname, rel), "utf8");
    assertZeroForbiddenSvg(src, rel);
    assert.ok(!FORBIDDEN_EMOJIS.test(src), `${rel} must contain 0 forbidden color/unicode emojis`);
  }

  // 2. CuteVampireSquid renders ALL 7 distinct poses + exclusive biolum_pearl_pin + stroke="#0F172A" strokeWidth=3.5 with 0 blur
  const allVampPoses: readonly CuteVampireSquidPose[] = [
    "velvet_hover",
    "closeup_eyes",
    "top_down_glide",
    "filament_fish",
    "pineapple_cloak",
    "mucus_flash",
    "glow_stealth",
  ];
  for (const pose of allVampPoses) {
    const svgProtag = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CuteVampireSquid, {
          x: 960,
          y: 540,
          frame: 24,
          pose,
          accessory: "biolum_pearl_pin",
        })
      )
    );
    assert.ok(svgProtag.includes(`data-pose="${pose}"`), `CuteVampireSquid renders pose=${pose}`);
    assert.ok(svgProtag.includes('id="animal-accessory-biolum_pearl_pin"'), `CuteVampireSquid renders exclusive biolum_pearl_pin on pose=${pose}`);
    assert.ok(svgProtag.includes('stroke="#0F172A"') && svgProtag.includes('stroke-width="3.5"'), "CuteVampireSquid preserves stroke=#0F172A strokeWidth=3.5");
    assertZeroForbiddenSvg(svgProtag, `CuteVampireSquid(${pose})`);

    const svgNoAcc = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CuteVampireSquid, {
          x: 960,
          y: 540,
          frame: 24,
          pose,
          accessory: "none",
        })
      )
    );
    assert.ok(!svgNoAcc.includes('id="animal-accessory-biolum_pearl_pin"'), `Non-protagonist CuteVampireSquid(${pose}) must not render biolum_pearl_pin`);
  }

  // 3. Subtitle display normalizer cleanly maps Ep18 scientific terms
  assert.equal(
    normalizeSubtitleDisplayText("Các Chun, hê mô xi a nin, Em Ba Ri và hi đờ rô quy nôn."),
    "Carl Chun, Hemocyanin, MBARI và Hydroquinone."
  );

  // 4. Load & verify Episode 18 JSON (synced studio + root copies)
  const epStudioPath = path.resolve(__dirname, "../episodes/tai_sao_muc_ma_ca_rong_song_o_vung_chet_dai_duong_v24.json");
  const epRootPath = path.resolve(__dirname, "../../tai_sao_muc_ma_ca_rong_song_o_vung_chet_dai_duong_v24.json");
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_muc_ma_ca_rong_song_o_vung_chet_dai_duong_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_muc_ma_ca_rong_song_o_vung_chet_dai_duong_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep18 V24 JSON must stay synced");
  assert.ok(!rawText.includes('"timeBadge"'), "Ep18 JSON must completely omit timeBadge on all 52 beats");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 52, "Ep18 must have exactly 52 beats (QA-tightened 3-beat Outro)");

  const expectedVampVisuals = new Set([
    "VAMP_NAME_MYTH",
    "VAMP_EYE_RECORD",
    "VAMP_OMZ_BREATH",
    "VAMP_MARINE_SNOW",
    "VAMP_PINEAPPLE_DEFENSE",
    "VAMP_NEON_MUCUS",
    "VAMP_COUNTER_ILLUM",
    "VAMP_REPRO_CYCLE",
    "VAMP_CLIMATE_THREAT",
    "VAMP_TEAM_7_SHOWCASE",
    "VAMP_BEETLE_TEASER",
    "VAMP_OUTRO_POLL",
  ]);
  const seenVisuals = new Set<string>();
  const seenEnvs = new Set<string>();
  const seenAbyssPoses = new Set<string>();
  let abyssStageCount = 0;
  let fullBleedVisualCount = 0;
  let prevBeatPose: string | null = null;
  let prevExplainerPalette: string | null = null;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.equal(beat.timeBadge, undefined, `${beat.id} must NOT define timeBadge`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length > 0, `${beat.id} must specify kineticHeadline`);
    assert.ok(beat.cameraFraming, `${beat.id} specifies cameraFraming`);
    assert.ok(!/[0-9zZ—]/.test(beat.ttsText), `${beat.id} ttsText must be pure Vietnamese without digits, z/Z, or em-dash: ${beat.ttsText}`);
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 30,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assert.ok(!svg.includes('id="layer-v24-time-badge"'), `${beat.id} must NEVER render top-left timeBadge pill`);
    assertZeroForbiddenSvg(svg, `Ep18 ${beat.id}`);
    assert.ok(!FORBIDDEN_EMOJIS.test(svg), `Ep18 ${beat.id} rendered SVG must contain 0 forbidden emojis`);

    if (beat.stageType === "ABYSS_OMZ_STAGE") {
      prevExplainerPalette = null;
      abyssStageCount++;
      assert.ok(beat.abyssEnv, `${beat.id} specifies abyssEnv`);
      seenEnvs.add(beat.abyssEnv!);
      assert.ok(svg.includes('id="stage-abyss-omz"'), `${beat.id} renders AbyssOmzStage`);
      assert.ok(svg.includes(`data-camera-framing="${beat.cameraFraming}"`), `${beat.id} wires cameraFraming into AbyssOmzStage`);
      const poseMatch = svg.match(/id="animal-cute-vampire-squid-([a-z_]+)"/);
      assert.ok(poseMatch, `${beat.id} renders CuteVampireSquid pose`);
      const poseName = poseMatch![1];
      seenAbyssPoses.add(poseName);
      if (prevBeatPose !== null) {
        assert.notEqual(poseName, prevBeatPose, `${beat.id} must not repeat same CuteVampireSquid pose "${poseName}" on adjacent character beat`);
      }
      prevBeatPose = poseName;

      // Protagonist micro-prop strictly 1 per character scene
      const pinCount = (svg.match(/id="animal-accessory-biolum_pearl_pin"/g) || []).length;
      assert.equal(pinCount, 1, `${beat.id} protagonist must wear exactly 1 biolum_pearl_pin`);

      // Mandatory Top-Down background sync on ALL top_down_glide beats (b03, b14, b32, b51)
      if (poseName === "top_down_glide") {
        assert.ok(
          svg.includes('data-abyss-view="top-down"') && svg.includes(`id="abyss-omz-static-${beat.abyssEnv}-TOP_DOWN"`),
          `${beat.id} uses top_down_glide so ABYSS_OMZ_STAGE MUST render synchronized overhead top-down backdrop`
        );
      }
    } else {
      prevBeatPose = null;
      fullBleedVisualCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER", `${beat.id} uses CLEAN_EXPLAINER`);
      assert.ok(beat.explainerPalette, `${beat.id} specifies explainerPalette`);
      if (prevExplainerPalette !== null) {
        assert.notEqual(
          beat.explainerPalette,
          prevExplainerPalette,
          `${beat.id} must alternate explainerPalette with adjacent CLEAN_EXPLAINER beat (both ${beat.explainerPalette})`
        );
      }
      prevExplainerPalette = beat.explainerPalette!;

      assert.ok(beat.customVisual && expectedVampVisuals.has(beat.customVisual), `${beat.id} uses registered VAMP_* visual`);
      assert.ok(beat.customVisual! in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual!);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on VAMP_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      assert.ok(svg.includes('id="vamp-subtitle-contrast-band"'), `${beat.id} renders dark bottom contrast band for white subtitles`);

      if (beat.id === "b04" || beat.id === "b07" || beat.id === "b08" || beat.id === "b20" || beat.id === "b23") {
        const pinCount = (svg.match(/id="animal-accessory-biolum_pearl_pin"/g) || []).length;
        assert.equal(pinCount, 0, `${beat.id} anatomy/specimen/comparison visual must use accessory='none'`);
      }
      if (beat.id === "b23") {
        assert.ok(
          svg.includes('id="clip-vamp-b23-ordinary"') &&
            svg.includes('id="clip-vamp-b23-neon"') &&
            svg.includes('data-leading-icon="cross"') &&
            svg.includes('data-leading-icon="check"'),
          "Beat 23 wraps both SPLIT_SCREEN frames in clipPath and syncs leading icons"
        );
      }
      if (beat.id === "b29") {
        assert.ok(svg.includes('data-leading-icon="cross"') && svg.includes('data-leading-icon="check"'), "Beat 29 syncs leading icons on both lifecycle cards");
      }
      if (beat.id === "b39") {
        assert.ok(
          svg.includes('id="clip-vamp-b39-left"') &&
            svg.includes('id="clip-vamp-b39-right"') &&
            svg.includes('id="v24-vamp-b39-hoac-badge"') &&
            svg.includes('data-leading-icon="shield"') &&
            svg.includes('data-leading-icon="spark"'),
          "Beat 39 clips both split frames, shows Vietnamese HOẶC, and syncs leading icons"
        );
      }
      if (beat.id === "b42") {
        assert.ok(svg.includes('id="vamp-b42-flight-arrow"') && svg.includes("<polygon"), "Beat 42 renders visible flight arrowhead from 900m abyss to hot land");
      }
      if (beat.id === "b43") {
        assert.ok(
          svg.includes('id="v24-bombardier-beetle-silhouette-teaser"') &&
            svg.includes('id="v24-vamp-b43-ep19-badge"') &&
            svg.includes(">TẬP SAU<") &&
            svg.includes(">BỌ CÁNH CỨNG<") &&
            svg.includes(">PHÁO THỦ<"),
          "Beat 43 renders Bombardier Beetle silhouette + r>=125 circular badge with 3 clean lines"
        );
      }
      if (beat.id === "b44") {
        assert.ok(
          svg.includes(">HQ<") && !svg.includes(">H₁<"),
          "Beat 44 HYDROQUINONE tank circle uses accurate chemical symbol HQ (never H₁)"
        );
      }
      if (beat.id === "b48" || beat.id === "b49") {
        assert.ok(svg.includes("ẾCH GỖ ĐÓNG BĂNG") && svg.includes("SÊN BIỂN QUANG HỢP"), `${beat.id} renders Outro Poll candidates`);
      }
      if (beat.id === "b49") {
        assert.equal(beat.explainerPalette, "SKY_BLUE", "Beat 49 uses SKY_BLUE palette distinct from Beat 48 WARM_CREAM");
        assert.ok(
          svg.includes('data-palette="SKY_BLUE"') &&
            svg.includes('id="vamp-b49-sky-blue-backdrop"') &&
            svg.includes('id="vamp-subtitle-contrast-band"'),
          "Beat 49 renders unmistakable SKY_BLUE backdrop while preserving dark bottom subtitle contrast band"
        );
      }
    }
  }

  // Verify Beat 8 (VAMP_EYE_RECORD step 1) keeps BOTH sapphire-cyan & crimson eyes wide-open even on blink frame (64 + 43 = 107 % 110 >= 105)
  const b08BlinkFrameSvg = renderToStaticMarkup(
    React.createElement(
      "svg",
      { viewBox: "0 0 1920 1080" },
      React.createElement(UniversalAutoStage, {
        spec: ep.beats[7],
        frame: 64,
        localFrame: 64,
        durationFrames: 180,
        u: 0.35,
        fps: 45,
      })
    )
  );
  const openEyesOnBlinkFrame = (b08BlinkFrameSvg.match(/id="vamp-squid-eyes"/g) || []).length;
  assert.equal(
    openEyesOnBlinkFrame,
    2,
    "Beat 8 must pass disableBlink={true} to both comparison squids so cyan & crimson eyes stay wide-open on blink frames"
  );
  assert.ok(
    b08BlinkFrameSvg.includes('fill="#38BDF8"') && b08BlinkFrameSvg.includes('fill="#EF4444"'),
    "Beat 8 shows both sapphire-cyan (#38BDF8) and deep-crimson (#EF4444) open irises on blink frames"
  );

  // Verify Ep18 Render-1 QA & Final Hotfix TTS/subtitle fixes!
  assert.ok(ep.beats[3].ttsText.includes("Nhà thám hiểm Các Chun từng tưởng"), "Beat 4 ttsText updated with 'từng tưởng'");
  assert.ok(
    ep.beats[14].text.includes("dài ngoằng tôi vừa thả ra nhé!") &&
      ep.beats[14].ttsText.includes("dài ngoằng tôi vừa thả ra nhé!"),
    "Beat 15 text & ttsText updated to 'dài ngoằng tôi vừa thả ra nhé!'"
  );
  assert.equal(
    ep.beats[22].text,
    "Dưới đáy biển tối om, mực đen hoàn toàn vô dụng. Tôi bắn hẳn đám mây chất nhầy phát sáng kéo dài gần 10 phút!",
    "Beat 23 tightened subtitle matches QA spec"
  );
  assert.ok(
    ep.beats[36].ttsText.includes("nê ôn") && !ep.beats[36].ttsText.includes("nê ông"),
    "Beat 37 ttsText uses 'nê ôn'"
  );
  assert.ok(ep.beats[37].ttsText.includes("Tôm tích, con Sứa bất tử"), "Beat 38 ttsText adds 'con Sứa bất tử'");
  assert.ok(
    ep.beats[38].ttsText.includes("nê ôn") && !ep.beats[38].ttsText.includes("nê ông"),
    "Beat 39 ttsText uses 'nê ôn'"
  );
  assert.ok(ep.beats[39].ttsText.includes("còn nhân vật ở Tập tám mới đúng"), "Beat 40 ttsText adds 'ở Tập tám'");
  assert.equal(
    ep.beats[42].text,
    "Hắn chỉ nhỏ bằng đốt ngón tay, nhưng giấu hẳn một nhà máy chế tạo chất nổ ngay trong chiếc bụng bé xíu!",
    "Beat 43 tightened subtitle matches QA spec"
  );
  assert.ok(ep.beats[43].ttsText.includes("hi đờ rô quy nôn"), "Beat 44 ttsText uses hi đờ rô quy nôn");
  assert.equal(
    ep.beats[47].text,
    "Còn sau Bọ cánh cứng pháo thủ, bạn muốn kênh Hóa Ra Vậy khám phá loài vật kỳ dị nào cho Tập 9?",
    "Beat 48 text updated to 'loài vật kỳ dị nào'"
  );
  assert.equal(
    ep.beats[47].ttsText,
    "Còn sau Bọ cánh cứng pháo thủ, bạn muốn kênh Hóa Ra Vậy khám phá loài vật kỳ dị nào cho Tập chín?",
    "Beat 48 ttsText synced with text"
  );
  assert.ok(
    ep.beats[48].ttsText.includes("hoặc chọn hai") && !ep.beats[48].ttsText.includes("hay chọn hai"),
    "Beat 49 ttsText uses 'hoặc chọn hai'"
  );
  assert.equal(ep.beats[50].sfxCue, "none", "Beat 51 merged like/subscribe/bell beat mutes sfxCue");
  assert.equal(
    ep.beats[51].text,
    "Hẹn gặp lại bạn cùng Bọ cánh cứng pháo thủ ở Tập 8. Tạm biệt và hẹn gặp lại trên kênh Hóa Ra Vậy!",
    "Beat 52 outro matches QA spec"
  );

  assert.equal(abyssStageCount, 24, "Ep18 must have 24 ABYSS_OMZ_STAGE beats");
  assert.equal(fullBleedVisualCount, 28, "Ep18 must have 28 full-bleed VAMP_* science visual beats");
  assert.equal(seenVisuals.size, 12, "All 12 VAMP_* full-bleed science visuals are used");
  assert.equal(seenEnvs.size, 6, "All 6 AbyssOmzStage environments are covered");
  assert.equal(seenAbyssPoses.size, 7, "All 7 distinct CuteVampireSquid poses are covered");

  // 5. Verify 0 pop/headline_pop on ALL EMOTIONAL beats (Beat 32..34)
  for (const emoIdx of [31, 32, 33]) {
    assert.equal(ep.beats[emoIdx].bgmMood, "EMOTIONAL", `Beat ${emoIdx + 1} must use EMOTIONAL mood`);
    assert.equal(ep.beats[emoIdx].sfxCue, "none", `Beat ${emoIdx + 1} must set sfxCue="none"`);
  }
  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }

  // 6. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep18 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});

test("V24 #15: Episode 19 Bombardier Beetle (46 beats ANIMAL_POV, 0 timeBadge, 7-pose CuteBombardierBeetle, 6-env ForestFloorStage + auto Top-Down, 12 Full-Bleed Science Visuals, Ep20 Slug Teaser & 0 emojis)", async () => {
  const FORBIDDEN_EMOJIS = /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u;

  // 1. Verify all 7 CuteBombardierBeetle poses render cleanly with exclusive brass_goggles_pin & 0 forbidden SVG
  const allPoses: CuteBombardierBeetlePose[] = [
    "guard_stance",
    "closeup_turret",
    "top_down_sprint",
    "aim_swivel",
    "cannon_blast",
    "toad_escape",
    "armor_pride",
  ];
  for (const pose of allPoses) {
    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(CuteBombardierBeetle, {
          x: 960,
          y: 540,
          frame: 24,
          pose,
          accessory: "brass_goggles_pin",
        })
      )
    );
    assert.ok(svg.includes(`data-pose="${pose}"`), `CuteBombardierBeetle renders pose=${pose}`);
    assert.ok(
      svg.includes('id="animal-accessory-brass_goggles_pin"'),
      `CuteBombardierBeetle renders exclusive brass_goggles_pin on pose=${pose}`
    );
    assert.ok(svg.includes('stroke="#0F172A"'), "CuteBombardierBeetle uses #0F172A outline");
    assert.ok(svg.includes('stroke-width="3.5"'), "CuteBombardierBeetle uses strokeWidth=3.5");
    assertZeroForbiddenSvg(svg, `CuteBombardierBeetle(${pose})`);
    assert.ok(!FORBIDDEN_EMOJIS.test(svg), `CuteBombardierBeetle(${pose}) must contain 0 emojis`);
  }

  // 2. Verify disableBlink keeps eyes open even on exact blink frame (70 + 37 = 107 % 110 >= 105)
  const blinkOnSvg = renderToStaticMarkup(
    React.createElement(
      "svg",
      { viewBox: "0 0 1920 1080" },
      React.createElement(CuteBombardierBeetle, {
        x: 960,
        y: 540,
        frame: 70,
        pose: "guard_stance",
        disableBlink: false,
      })
    )
  );
  const blinkOffSvg = renderToStaticMarkup(
    React.createElement(
      "svg",
      { viewBox: "0 0 1920 1080" },
      React.createElement(CuteBombardierBeetle, {
        x: 960,
        y: 540,
        frame: 70,
        pose: "guard_stance",
        disableBlink: true,
      })
    )
  );
  assert.ok(!blinkOnSvg.includes('id="beetle-eyes"'), "Control check: frame=70 blinks when disableBlink=false");
  assert.ok(blinkOffSvg.includes('id="beetle-eyes"'), "disableBlink=true keeps beetle eyes wide-open on blink frames");

  // 3. Load & verify synced Episode 19 JSON (studio + root copies)
  const epStudioPath = path.resolve(
    __dirname,
    "../episodes/tai_sao_bo_canh_cung_phao_thu_ban_dung_dich_soi_100_do_v24.json"
  );
  const epRootPath = path.resolve(
    __dirname,
    "../../tai_sao_bo_canh_cung_phao_thu_ban_dung_dich_soi_100_do_v24.json"
  );
  assert.ok(fs.existsSync(epStudioPath), "Missing web-studio/episodes/tai_sao_bo_canh_cung_phao_thu_ban_dung_dich_soi_100_do_v24.json");
  assert.ok(fs.existsSync(epRootPath), "Missing synced root tai_sao_bo_canh_cung_phao_thu_ban_dung_dich_soi_100_do_v24.json");

  const rawText = fs.readFileSync(epStudioPath, "utf8");
  const rootText = fs.readFileSync(epRootPath, "utf8");
  assert.equal(rawText, rootText, "Root copy and web-studio copy of Ep19 V24 JSON must stay synced");
  assert.ok(!rawText.includes('"timeBadge"'), "Ep19 JSON must completely omit timeBadge on all 46 beats");

  const rawJson = JSON.parse(rawText);
  const ep = sanitizeAndValidateEpisode(rawJson);

  assert.equal(ep.storyMode, "ANIMAL_POV");
  assert.equal(ep.bgmEnabled, true);
  assert.equal(ep.sfxEnabled, true);
  assert.equal(ep.beats.length, 46, "Ep19 must have exactly 46 beats");

  const expectedBeetleVisuals = new Set([
    "BEETLE_SIZE_MYTH",
    "BEETLE_TWO_CHAMBERS",
    "BEETLE_BOILING_REACTION",
    "BEETLE_500_PULSES",
    "BEETLE_SELF_PROTECT",
    "BEETLE_270_TURRET",
    "BEETLE_TOAD_ESCAPE",
    "BEETLE_MIT_BIOMIMICRY",
    "BEETLE_HABITAT_LOSS",
    "BEETLE_POWER_SUMMARY",
    "BEETLE_SLUG_TEASER",
    "BEETLE_OUTRO_POLL",
  ]);
  const seenVisuals = new Set<string>();
  const seenEnvs = new Set<string>();
  const seenPoses = new Set<string>();
  let forestStageCount = 0;
  let fullBleedVisualCount = 0;
  let prevBeatPose: string | null = null;
  let prevExplainerPalette: string | null = null;

  for (const beat of ep.beats) {
    assert.notEqual(beat.stageType, "HOST_EXPLAIN_OVERLAY", `${beat.id} must not use HOST_EXPLAIN_OVERLAY`);
    assert.equal(beat.chapterBanner, undefined, `${beat.id} must hide HỒI X banner`);
    assert.equal(beat.timeBadge, undefined, `${beat.id} must NOT define timeBadge`);
    assert.ok(beat.kineticHeadline && beat.kineticHeadline.text.length > 0, `${beat.id} specifies kineticHeadline`);
    assert.ok(beat.cameraFraming, `${beat.id} specifies cameraFraming`);
    assert.ok(
      !/[0-9fjwzFJWZ—–]/.test(beat.ttsText),
      `${beat.id} ttsText must be pure Vietnamese without digits, f/j/w/z, or em-dash: ${beat.ttsText}`
    );
    assert.equal(beat.transitionIn, "CUT", `${beat.id} uses 0-frame CUT`);
    assert.equal(beat.transitionFrames, 0, `${beat.id} transitionFrames === 0`);

    const svg = renderToStaticMarkup(
      React.createElement(
        "svg",
        { viewBox: "0 0 1920 1080" },
        React.createElement(UniversalAutoStage, {
          spec: beat,
          frame: 70,
          localFrame: 30,
          durationFrames: 180,
          u: 0.25,
          fps: 45,
        })
      )
    );
    assert.ok(svg.includes('id="layer-kinetic-headline"'), `${beat.id} renders KineticHeadlineLayer`);
    assert.ok(!svg.includes('id="layer-v24-time-badge"'), `${beat.id} must NEVER render top-left timeBadge pill`);
    assertZeroForbiddenSvg(svg, `Ep19 ${beat.id}`);
    assert.ok(!FORBIDDEN_EMOJIS.test(svg), `Ep19 ${beat.id} rendered SVG must contain 0 forbidden emojis`);

    if (beat.stageType === "FOREST_FLOOR_STAGE") {
      prevExplainerPalette = null;
      forestStageCount++;
      assert.ok(beat.forestFloorEnv, `${beat.id} specifies forestFloorEnv`);
      seenEnvs.add(beat.forestFloorEnv!);
      assert.ok(svg.includes('id="stage-forest-floor"'), `${beat.id} renders ForestFloorStage`);
      assert.ok(svg.includes(`data-camera-framing="${beat.cameraFraming}"`), `${beat.id} wires cameraFraming into ForestFloorStage`);

      const poseMatch = svg.match(/id="animal-cute-bombardier-beetle-([a-z_]+)"/);
      assert.ok(poseMatch, `${beat.id} renders CuteBombardierBeetle pose`);
      const poseName = poseMatch![1];
      seenPoses.add(poseName);
      if (prevBeatPose !== null) {
        assert.notEqual(
          poseName,
          prevBeatPose,
          `${beat.id} must not repeat same CuteBombardierBeetle pose "${poseName}" on adjacent character beat`
        );
      }
      prevBeatPose = poseName;

      // Protagonist micro-prop strictly 1 per character scene
      const gogglesCount = (svg.match(/id="animal-accessory-brass_goggles_pin"/g) || []).length;
      assert.equal(gogglesCount, 1, `${beat.id} protagonist must wear exactly 1 brass_goggles_pin`);

      // Mandatory Top-Down background sync on ALL top_down_sprint beats (b02, b26, b45)
      if (poseName === "top_down_sprint") {
        assert.ok(
          svg.includes('data-forest-view="top-down"') &&
            svg.includes(`id="forest-floor-static-${beat.forestFloorEnv}-TOP_DOWN"`),
          `${beat.id} uses top_down_sprint so FOREST_FLOOR_STAGE MUST render synchronized overhead top-down backdrop`
        );
      }
    } else {
      prevBeatPose = null;
      fullBleedVisualCount++;
      assert.equal(beat.stageType, "CLEAN_EXPLAINER", `${beat.id} uses CLEAN_EXPLAINER`);
      assert.ok(beat.explainerPalette, `${beat.id} specifies explainerPalette`);
      if (prevExplainerPalette !== null) {
        assert.notEqual(
          beat.explainerPalette,
          prevExplainerPalette,
          `${beat.id} must alternate explainerPalette with adjacent CLEAN_EXPLAINER beat (both ${beat.explainerPalette})`
        );
      }
      prevExplainerPalette = beat.explainerPalette!;

      assert.ok(beat.customVisual && expectedBeetleVisuals.has(beat.customVisual), `${beat.id} uses registered BEETLE_* visual`);
      assert.ok(beat.customVisual! in EPISODE_VISUAL_REGISTRY, `${beat.id} visual registered in EPISODE_VISUAL_REGISTRY`);
      seenVisuals.add(beat.customVisual!);
      assert.ok(svg.includes('id="stage-clean-explainer"'), `${beat.id} mounts CleanExplainerStage underlay`);
      assert.ok(svg.includes('data-hide-horizon="true"'), `${beat.id} hides y=790 horizon line on BEETLE_* visual`);
      assert.ok(!svg.includes('y1="790"'), `${beat.id} must not render horizontal line at y=790`);
      assert.ok(svg.includes('id="beetle-subtitle-contrast-band"'), `${beat.id} renders dark bottom contrast band for white subtitles`);

      // Diagrams & comparison cards strictly accessory="none"
      const gogglesCount = (svg.match(/id="animal-accessory-brass_goggles_pin"/g) || []).length;
      assert.equal(gogglesCount, 0, `${beat.id} science diagram must use accessory='none'`);

      if (beat.id === "b06" || beat.id === "b07") {
        assert.ok(
          svg.includes(">HQ<") && svg.includes(">H₂O₂<") && !svg.includes(">H₁<"),
          `${beat.id} uses accurate chemical symbols HQ and H₂O₂ (never H₁)`
        );
      }
      if (beat.id === "b33") {
        assert.ok(
          svg.includes('id="clip-beetle-b33-left"') &&
            svg.includes('id="clip-beetle-b33-right"') &&
            svg.includes('id="v24-beetle-b33-hoac-badge"') &&
            svg.includes(">HOẶC<") &&
            !svg.includes(">OR<") &&
            svg.includes('data-leading-icon="bolt"') &&
            svg.includes('data-leading-icon="flame"'),
          "Beat 33 clips both split frames, shows Vietnamese HOẶC, and syncs leading icons"
        );
      }
      if (beat.id === "b36") {
        assert.ok(
          svg.includes('id="beetle-b36-journey-arrow"') && svg.includes("<polygon"),
          "Beat 36 renders visible journey arrowhead from Humid Forest to North American Marsh"
        );
      }
      if (beat.id === "b37") {
        assert.ok(
          svg.includes('id="v24-emerald-slug-silhouette-teaser"') &&
            svg.includes('id="v24-beetle-b37-ep20-badge"') &&
            svg.includes(">TẬP SAU<") &&
            svg.includes(">SÊN BIỂN<") &&
            svg.includes(">QUANG HỢP<"),
          "Beat 37 renders Emerald Sea Slug silhouette + r>=125 circular badge with 3 clean lines"
        );
      }
      if (beat.id === "b42" || beat.id === "b43") {
        assert.ok(
          svg.includes("ẾCH GỖ ĐÓNG BĂNG") && svg.includes("THẰN LẰN SỪNG TEXAS"),
          `${beat.id} renders Outro Poll candidates`
        );
      }
      if (beat.id === "b43") {
        assert.equal(beat.explainerPalette, "SKY_BLUE", "Beat 43 uses SKY_BLUE distinct from Beat 42 WARM_CREAM");
        assert.ok(
          svg.includes('data-palette="SKY_BLUE"') &&
            svg.includes('id="beetle-b43-sky-blue-backdrop"') &&
            svg.includes('id="beetle-subtitle-contrast-band"'),
          "Beat 43 renders unmistakable SKY_BLUE backdrop with dark bottom subtitle band"
        );
      }
    }
  }

  assert.equal(forestStageCount, 19, "Ep19 must have 19 FOREST_FLOOR_STAGE beats");
  assert.equal(fullBleedVisualCount, 27, "Ep19 must have 27 full-bleed BEETLE_* science visual beats");
  assert.equal(seenVisuals.size, 12, "All 12 BEETLE_* full-bleed science visuals are covered");
  assert.equal(seenEnvs.size, 6, "All 6 ForestFloorStage environments are covered");
  assert.equal(seenPoses.size, 7, "All 7 distinct CuteBombardierBeetle poses are covered");

  // 4. Verify 0 pop/headline_pop on ALL EMOTIONAL beats (Beat 27 & 28) & muted Beat 45
  for (const emoIdx of [26, 27]) {
    assert.equal(ep.beats[emoIdx].bgmMood, "EMOTIONAL", `Beat ${emoIdx + 1} must use EMOTIONAL mood`);
    assert.equal(ep.beats[emoIdx].sfxCue, "none", `Beat ${emoIdx + 1} must set sfxCue="none"`);
  }
  assert.equal(ep.beats[44].sfxCue, "none", "Beat 45 merged like/subscribe/bell beat mutes sfxCue");

  const timeline = ep.beats.map((b, idx) => ({
    id: b.id,
    startFrame: idx * 180,
    durationFrames: 180,
    stageType: b.stageType,
    autoStageSpec: b,
  }));
  const sfxPlan = resolveAutoSfxPlan(timeline, 45, true, ep.storyMode);
  for (const ev of sfxPlan) {
    const beat = ep.beats[ev.beatIndex];
    if (beat.bgmMood === "EMOTIONAL" || beat.bgmMood === "SILENT") {
      assert.notEqual(ev.cueId, "pop", `${beat.id} (${beat.bgmMood}) must NEVER play pop`);
      assert.notEqual(ev.cueId, "headline_pop", `${beat.id} (${beat.bgmMood}) must NEVER play headline_pop`);
    }
  }

  // 5. Run validate_episode.mjs programmatic validation -> must achieve 0 critical errors!
  const validatorMod = await import("../scripts/validate_episode.mjs");
  const registered = validatorMod.loadRegisteredCustomVisuals();
  const report = validatorMod.validateEpisodeData(rawJson, registered);
  assert.equal(report.errors.length, 0, `Ep19 validate_episode.mjs must report 0 errors: ${JSON.stringify(report.errors)}`);
});
