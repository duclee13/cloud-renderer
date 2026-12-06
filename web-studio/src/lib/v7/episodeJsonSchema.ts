/**
 * EPISODE JSON SCHEMA V17.0 — Universal JSON Auto-Factory
 * Định nghĩa chuẩn AutoEpisodeSpec + sanitizeAndValidateEpisode(rawJson)
 * Thuần erasable TypeScript (tương thích trực tiếp Node.js 24 .mjs lẫn Remotion TSX).
 */

export type AutoStageType =
  | "COUNTRYSIDE_YARD"
  | "SIMPLE_GRASS_FIELD"
  | "BEDROOM_INDOOR"
  | "CITY_STREET"
  | "CITY_LIVING_ROOM"
  | "CITY_STREET_PARK"
  | "SCHOOL_CLASSROOM"
  | "HOME_KITCHEN"
  | "FOREST_PARK"
  | "FOREST_WINTER_STAGE"
  | "MOSS_MICRO_STAGE"
  | "CORAL_REEF_STAGE"
  | "DEEP_PELAGIC_STAGE"
  | "XOCHIMILCO_LAKE_STAGE"
  | "AUSSIE_CREEK_STAGE"
  | "ABYSS_OMZ_STAGE"
  | "FOREST_FLOOR_STAGE"
  | "OCEAN_UNDERWATER"
  | "BACKYARD_BALCONY_PET"
  | "SCIENCE_LAB_ROOM"
  | "DOCTOR_CLINIC"
  | "WATER_POND_OCEAN"
  | "UNDERGROUND_EARTH_CUTAWAY"
  | "SPACE_COSMOS"
  | "ANECHOIC_CHAMBER"
  | "EXPLAINER_POLKA_DOT"
  | "HOST_EXPLAIN_OVERLAY"
  | "CLEAN_EXPLAINER";

export type AutoTimeOfDay = "DAY" | "SUNSET" | "NIGHT";
export type AutoWeather = "CLEAR" | "RAIN" | "STORM" | "FLOOD";
export type AutoTransitionIn = "CROSSFADE" | "CUT";
export type V24BgmMood = "CURIOUS" | "TENSE" | "EMOTIONAL" | "SILENT";
export type AutoBgmMood = "BGM_STORY_CALM" | "BGM_TENSE_PULSE" | "BGM_WARM_OUTRO" | V24BgmMood;
export type StoryMode = "CLASSIC_HOST" | "ANIMAL_POV" | "HUMAN_ANIMAL_POV";
export type KineticHeadlineTone = "GOLD" | "ALERT" | "SUCCESS" | "INFO" | "EMOTION";
export type KineticHeadlinePosition = "TOP_CENTER" | "TOP_LEFT" | "TOP_RIGHT";
export interface KineticHeadlineSpec {
  text: string;
  tone?: KineticHeadlineTone;
  subText?: string;
  position?: KineticHeadlinePosition;
  delayFrames?: number;
  tiltDeg?: number;
}
export type ExplainerPaletteId =
  | "SKY_BLUE"
  | "WARM_CREAM"
  | "LAVENDER_NIGHT"
  | "MINT_FRESH"
  | "ALERT_CORAL"
  | "SOFT_SLATE";
export type AutoVoiceTone =
  | "HOOK_INTRIGUE"
  | "CALM_STORY"
  | "TENSE_CLIMAX"
  | "SLOW_EMOTIONAL"
  | "STEP_BY_STEP_SUSPENSE"
  | "CHAPTER_ANNOUNCE";

export type AutoActorPreset = "BOY" | "GRANDPA" | "GRANDMA" | "DOCTOR" | "NEIGHBOR" | "CUSTOM";

export type ActorHairStyle =
  | "NONE"
  | "CURLY_SHORT"
  | "NEAT_SHORT"
  | "BOB"
  | "BUN"
  | "PONYTAIL"
  | "SIDE_GRAY";

export type ActorOutfitStyle =
  | "STICK"
  | "TSHIRT"
  | "POLO"
  | "CARDIGAN"
  | "VEST"
  | "LAB_COAT"
  | "SCHOOL_UNIFORM";

export type ActorGlassesStyle = "NONE" | "ROUND" | "RECT";

export type ActorAppearanceProp = "NONE" | "NOTEBOOK" | "BOOK" | "PHONE";

export interface ActorAppearanceSpec {
  scale?: number;
  hairStyle?: ActorHairStyle;
  hairColor?: string;
  outfitStyle?: ActorOutfitStyle;
  outfitColor?: string;
  glasses?: ActorGlassesStyle;
  mustache?: boolean;
  prop?: ActorAppearanceProp;
}
export type AutoActorSlot = "LEFT" | "CENTER" | "RIGHT";
export type AutoActorFacing = "LEFT" | "RIGHT";

export type AutoActorMotion =
  | "WALK_IN"
  | "RUN_CHASE"
  | "WAVE"
  | "THINK_STROLL"
  | "POINT_AT"
  | "JUMP_SHOCK"
  | "HOP_PAIN"
  | "SIT_OBSERVE"
  | "SLEEP_BED"
  | "CELEBRATE"
  | "APPROACH_OTHER"
  | "IDLE_TALK";

/** V18.0: 18 tư thế hành động 60fps chi tiết cho Keyframe Action Timeline ("Nhất Cử Nhất Động") */
export type ActionPoseV18 =
  | "WALK"
  | "RUN"
  | "TURN_AROUND"
  | "CROUCH_LOOK"
  | "REACH_GRAB"
  | "POINT_UP"
  | "POINT_FORWARD"
  | "SCRATCH_HEAD"
  | "FACEPALM"
  | "JUMP_BACK"
  | "ARMS_UP_CHEER"
  | "SIP_DRINK"
  | "WRITE_NOTE"
  | "SWEEP_LIGHT"
  | "PAT_SHOULDER"
  | "STRETCH_YAWN"
  | "LIE_SLEEP"
  | "SHIVER_PANIC"
  | "TALK_GESTURE"
  | "NOD_SMILE";

export interface ActorKeyframe {
  fromPct: number; // 0..1
  toPct: number;   // 0..1
  startX: number;  // 180..1740
  endX: number;    // 180..1740
  facing: AutoActorFacing;
  pose: ActionPoseV18;
  expression: AutoActorExpression;
  handProp?: AutoHandProp;
  shiver?: boolean;
}

export interface AutoCameraSpec {
  fromScale?: number; // 0.85..1.6 (mặc định 1.0)
  toScale?: number;   // 0.85..1.6 (mặc định 1.03)
  focusX?: number;    // 160..1760 (mặc định 960)
  focusY?: number;    // 120..920 (mặc định 520)
}

export type AutoPropId =
  | "NONE"
  | "ALARM_CLOCK_RINGING"
  | "SODA_CAN_FIZZ"
  | "COFFEE_STEAM"
  | "BRAIN_GLOW"
  | "NEURON_SIGNAL"
  | "BATTERY_LOW"
  | "BUG_SWARM"
  | "HEART_BEAT"
  | "THERMOMETER_HOT"
  | "GHOST_SHADOW"
  | "SOUND_WAVES"
  | "EARTH_CUTAWAY"
  | "NOTEBOOK_OPEN"
  | "MOON_STARS"
  | "WATER_RIPPLE"
  | "TROPHY_STAR";

export type AutoActorExpression =
  | "HAPPY"
  | "CURIOUS"
  | "SURPRISED"
  | "SHOCKED"
  | "SCARED"
  | "WORRIED"
  | "TIRED"
  | "PROUD"
  | "ANGRY"
  | "THINKING";

export type AutoHandProp =
  | "NONE"
  | "STICK"
  | "POINTER"
  | "MAGNIFYING_GLASS"
  | "BUCKET"
  | "NOTEBOOK"
  | "BOOK"
  | "PHONE"
  | "FLASHLIGHT"
  | "CUP_SODA"
  | "NET";

export type AutoPropAnimation = "FLOAT" | "PULSE" | "BOUNCE" | "SPIN" | "SHAKE" | "NONE";

/** V22.2: Khóa bảng nghiên cứu động theo chủ đề cho bối cảnh SCIENCE_LAB_ROOM / HOST_EXPLAIN_OVERLAY */
export type KnownLabBoardId =
  | "DEFAULT"
  | "ACOUSTICS_VOICE"
  | "ITCH_NEUROLOGY"
  | "MIRROR_NEURONS_YAWN"
  | "ACOUSTICS_CRINGE_ALARM"
  | "CAT_RIGHTING_PHYSICS"
  | "OCTOPUS_INVISIBLE_CAMO"
  | "WATER_SKIN"
  | "ONION_CHEM"
  | "SLEEP_BRAIN";
export type LabBoardId = KnownLabBoardId | (string & {});

/** V22.3: Chi tiết sân quê bổ trợ cho cảnh đời sống COUNTRYSIDE_YARD (tùy chọn, tương thích ngược 100%) */
export type CountrysideYardDetailId =
  | "MOSQUITO_FLY"
  | "SCRATCH_SPARK"
  | "SWELL_BUMP"
  | "ICE_TOWEL"
  | "PORCH_FAN";

/** V22.5–V22.7: Chi tiết phụ trợ cho SCHOOL_CLASSROOM (chai nước bàn học, sóng cào bảng, viết phấn nghiêng 45 độ, khoảng sàn outro) */
export type ClassroomDetailId =
  | "NONE"
  | "DESK_WATER_BOTTLE"
  | "CHALK_SCRATCH_WAVE"
  | "CHALK_WRITE_45DEG"
  | "OUTRO_OPEN_FLOOR";

/** V22.7: Chi tiết phụ trợ cho HOME_KITCHEN (bàn ăn tối bò bít tết, sóng rít nĩa cọ đĩa sứ) */
export type KitchenDetailId =
  | "NONE"
  | "DINNER_STEAK"
  | "FORK_SCRAPE_WAVE";

/** V22.5–V23.5: Chi tiết phụ trợ cho CITY_LIVING_ROOM (thú cưng chó/mèo hoặc khoảng sàn outro thoáng) */
export type LivingRoomDetailId =
  | "NONE"
  | "DOG_REST"
  | "DOG_YAWN"
  | "DAD_PET_DOG"
  | "DOG_WAG"
  | "CAT_RUG"
  | "CAT_ALERT"
  | "CAT_STAND"
  | "CAT_SOFA"
  | "OUTRO_OPEN_FLOOR";

/** V23.0: Chi tiết phụ trợ cho BACKYARD_BALCONY_PET (ghế gỗ, đệm êm, mèo Mướp trượt/xoay/ngồi, lưới an toàn ban công) */
export type BalconyDetailId =
  | "NONE"
  | "CAT_CHAIR_SLIP"
  | "CAT_MIDAIR_FLIP"
  | "CAT_CUSHION_SIT"
  | "CAT_PET_HAPPY"
  | "SAFETY_NET_STAND"
  | "SAFETY_NET_SIT"
  | "OUTRO_OPEN_FLOOR";

/** V23.5–V24.0: Chi tiết phụ trợ cho OCEAN_UNDERWATER & CLEAN_EXPLAINER chủ đề Bạch tuộc (Tập 10 V23 + V24 ANIMAL_POV) */
export type OceanDetailId =
  | "NONE"
  | "OCTO_CRAWL_REEF"
  | "OCTO_SHARK_ARRIVE"
  | "OCTO_ROCK_CAMO"
  | "OCTO_PROUD_RETURN"
  | "OCTO_CORAL_MAGIC"
  | "OCTO_SHARK_FRIENDLY"
  | "OCTO_OUTRO_WAVE"
  // V24.0 OCEAN_UNDERWATER Story-First Animal POV scenes
  | "V24_OCEAN_DAWN_SHARK_OVERHEAD"
  | "V24_OCEAN_SHARK_CLOSE_PASS"
  | "V24_OCEAN_SHARK_SWIMS_PAST"
  | "V24_OCEAN_ROCK_REVEAL_TUOC"
  | "V24_OCEAN_MORNING_CRAWL"
  | "V24_OCEAN_HARSH_SUN_REEF"
  | "V24_OCEAN_LUNCH_HUNT"
  | "V24_OCEAN_TERRITORIAL_RIVAL"
  | "V24_OCEAN_PEACE_PALE_PASS"
  | "V24_OCEAN_BLUE_RING_STOP"
  | "V24_OCEAN_ADMIRE_MIMIC"
  | "V24_OCEAN_SUNSET_TIRED_CAVE"
  | "V24_OCEAN_NIGHT_SLEEP_CAVE"
  | "V24_OCEAN_DAWN_WAKE"
  | "V24_OCEAN_MORNING_PROUD_GLOW"
  | "V24_OCEAN_REEF_HOME_SWIM"
  | "V24_OCEAN_ELDER_CHAT"
  | "V24_OCEAN_NEW_DAY_FISH"
  | "V24_OCEAN_FAST_MORPH_ROCK"
  | "V24_OCEAN_ROCK_CUTE_WINK"
  | "V24_OCEAN_FINAL_REVEAL_WAVE"
  // V24.0 CLEAN_EXPLAINER OctopusV24ExplainerKit scenes
  | "V24_EXPLAIN_INTRO_WAVE"
  | "V24_EXPLAIN_COLORBLIND_GRAY"
  | "V24_EXPLAIN_CAMO_PROUD"
  | "V24_EXPLAIN_BLUE_MYSTERY"
  | "V24_EXPLAIN_THINKING_CHIN"
  | "V24_EXPLAIN_EYES_CLOSED_SENSE"
  | "V24_EXPLAIN_LOW_BATTERY"
  | "V24_EXPLAIN_NIGHT_DREAM"
  | "V24_EXPLAIN_SILENT_TRUTH"
  | "V24_EXPLAIN_MOTHER_MEMORY"
  | "V24_EXPLAIN_MOTHER_FADE"
  | "V24_EXPLAIN_LOOK_UP_LIGHTS"
  | "V24_EXPLAIN_OUTRO_CHOICE";

/** V24.0 Tập 11: 5 sắc thái mùa cho bối cảnh rừng phương Bắc FOREST_WINTER_STAGE */
export type ForestSeasonId =
  | "DEEP_WINTER"
  | "AUTUMN"
  | "EARLY_WINTER"
  | "SPRING_THAW"
  | "SUMMER";

/** V24.0 Tập 11: Chi tiết sân khấu FOREST_WINTER_STAGE (20 cảnh) & CLEAN_EXPLAINER FrogV24ExplainerKit (23 cảnh) */
export type ForestDetailId =
  | "NONE"
  // FOREST_WINTER_STAGE continuous story scenes
  | "FROG_FOREST_B01_FROZEN_STONE"
  | "FROG_FOREST_B02_BOOT_NEAR_MISS"
  | "FROG_FOREST_B06_SPRING_REVIVE"
  | "FROG_FOREST_B09_AUTUMN_PREP"
  | "FROG_FOREST_B13_FIRST_FROST"
  | "FROG_FOREST_B20_FREEZE_THAW_CYCLE"
  | "FROG_FOREST_B28_BLIZZARD"
  | "FROG_FOREST_B31_ABSOLUTE_SILENCE"
  | "FROG_FOREST_B32_SPRING_SUNLIGHT"
  | "FROG_FOREST_B39_RUSH_FORWARD"
  | "FROG_FOREST_B42_FIRST_TO_POOL"
  | "FROG_FOREST_B44_SAFE_NO_FISH"
  | "FROG_FOREST_B45_SPRING_CHORUS"
  | "FROG_FOREST_B49_BABIES_ON_LAND"
  | "FROG_FOREST_B53_PROUD_WATCH"
  | "FROG_FOREST_B54_MOSS_ROCK_REST"
  | "FROG_FOREST_B55_LEAVES_FALL_AGAIN"
  | "FROG_FOREST_B56_PREPARE_AGAIN"
  | "FROG_FOREST_B57_SEE_YOU_SPRING"
  | "FROG_FOREST_B58_STILL_ALIVE"
  // CLEAN_EXPLAINER FrogV24ExplainerKit scenes
  | "V24_FROG_EXPLAIN_B05_NOT_DEAD"
  | "V24_FROG_EXPLAIN_B07_NORTH_MAP"
  | "V24_FROG_EXPLAIN_B08_SNOWFLAKE_MYSTERY"
  | "V24_FROG_EXPLAIN_B10_WATER_NEEDLES"
  | "V24_FROG_EXPLAIN_B14_EMBRACE_FREEZE"
  | "V24_FROG_EXPLAIN_B17_SLOW_FREEZE"
  | "V24_FROG_EXPLAIN_B18_WAIT_HOW"
  | "V24_FROG_EXPLAIN_B19_ANTIFREEZE_BREW"
  | "V24_FROG_EXPLAIN_B25_HUMAN_VS_FROG"
  | "V24_FROG_EXPLAIN_B27_CELL_HYDRATED"
  | "V24_FROG_EXPLAIN_B33_THAW_RISK"
  | "V24_FROG_EXPLAIN_B36_FIRST_BREATH"
  | "V24_FROG_EXPLAIN_B38_CLEANUP_SUGAR"
  | "V24_FROG_EXPLAIN_B40_MUD_VS_SURFACE"
  | "V24_FROG_EXPLAIN_B41_SHORT_SUMMER"
  | "V24_FROG_EXPLAIN_B47_SILENT_RIPPLE"
  | "V24_FROG_EXPLAIN_B50_SURVIVAL_70PCT"
  | "V24_FROG_EXPLAIN_B51_LIFESPAN_3Y"
  | "V24_FROG_EXPLAIN_B52_THREE_WAGERS"
  | "V24_FROG_EXPLAIN_B59_TOUGHER_CREATURE"
  | "V24_FROG_EXPLAIN_B60_TARDIGRADE_TEASER"
  | "V24_FROG_EXPLAIN_B61_TARDIGRADE_SPACE"
  | "V24_FROG_EXPLAIN_B62_OUTRO_WAVE";

/** V24.0 Tập 12: 5 môi trường vi mô cho bối cảnh rêu / vũ trụ MOSS_MICRO_STAGE */
export type MossEnvId =
  | "SPACE_ORBIT"
  | "MOSS_WET"
  | "MOSS_DRY"
  | "ANTARCTIC_ICE"
  | "MOSS_RAIN";

/** V24.0 Tập 12: Chi tiết sân khấu MOSS_MICRO_STAGE (16 cảnh) & CLEAN_EXPLAINER TardigradeV24ExplainerKit (27 cảnh) */
export type MossDetailId =
  | "NONE"
  // MOSS_MICRO_STAGE continuous story scenes (16 beats)
  | "TARDI_MOSS_B01_SPACE_TUN"
  | "TARDI_MOSS_B02_SPACE_HAZARDS"
  | "TARDI_MOSS_B09_WET_STROLL"
  | "TARDI_MOSS_B10_EAT_ALGAE"
  | "TARDI_MOSS_B11_SUN_DRIES_MOSS"
  | "TARDI_MOSS_B16_SILENT_TUN"
  | "TARDI_MOSS_B27_ANTARCTIC_BLOCK"
  | "TARDI_MOSS_B34_SNAIL_SHADOW"
  | "TARDI_MOSS_B44_WIND_DRIFT"
  | "TARDI_MOSS_B47_FIRST_RAIN_DROP"
  | "TARDI_MOSS_B48_GLASS_MELTS"
  | "TARDI_MOSS_B49_EIGHT_LEGS_MOVE"
  | "TARDI_MOSS_B50_EAT_WITH_PEERS"
  | "TARDI_MOSS_B53_STRONG_OWN_WAY"
  | "TARDI_MOSS_B54_BESIDE_YOU"
  | "TARDI_MOSS_B55_HIDDEN_WORLD"
  // CLEAN_EXPLAINER TardigradeV24ExplainerKit scenes (27 beats)
  | "V24_TARDI_EXPLAIN_B05_HELLO"
  | "V24_TARDI_EXPLAIN_B08_MYSTERY"
  | "V24_TARDI_EXPLAIN_B12_DEHYDRATE_DEATH"
  | "V24_TARDI_EXPLAIN_B19_WATER_REVIVES"
  | "V24_TARDI_EXPLAIN_B20_NO_WATER_ARMOR"
  | "V24_TARDI_EXPLAIN_B26_DNA_REPAIR"
  | "V24_TARDI_EXPLAIN_B30_NOT_IMMORTAL"
  | "V24_TARDI_EXPLAIN_B31_IRONIC_TRUTH"
  | "V24_TARDI_EXPLAIN_B35_LOST_TO_SNAIL"
  | "V24_TARDI_EXPLAIN_B36_EASY_PREY"
  | "V24_TARDI_EXPLAIN_B37_SHIELD_NOT_SWORD"
  | "V24_TARDI_EXPLAIN_B38_SPACE_ACCIDENT"
  | "V24_TARDI_EXPLAIN_B39_DRY_SAVES_ALL"
  | "V24_TARDI_EXPLAIN_B40_THE_COST"
  | "V24_TARDI_EXPLAIN_B42_PAUSE_TIME"
  | "V24_TARDI_EXPLAIN_B43_LONG_SLEEP"
  | "V24_TARDI_EXPLAIN_B45_SLEEP_FOREVER"
  | "V24_TARDI_EXPLAIN_B46_LUCKY_WAKE"
  | "V24_TARDI_EXPLAIN_B51_500M_YEARS"
  | "V24_TARDI_EXPLAIN_B52_5_EXTINCTIONS"
  | "V24_TARDI_EXPLAIN_B56_DEFENSE_ONLY"
  | "V24_TARDI_EXPLAIN_B57_OPPOSITE_FOE"
  | "V24_TARDI_EXPLAIN_B58_MANTIS_SILHOUETTE"
  | "V24_TARDI_EXPLAIN_B59_BULLET_PUNCH"
  | "V24_TARDI_EXPLAIN_B60_BOILING_BUBBLE"
  | "V24_TARDI_EXPLAIN_B61_EP13_BADGE"
  | "V24_TARDI_EXPLAIN_B62_OUTRO_WAVE";

/** V24.0 Tập 13: 5 môi trường rạn san hô cho bối cảnh CORAL_REEF_STAGE */
export type ReefEnvId =
  | "REEF_SUNLIT"
  | "REEF_HUNTER"
  | "CAVITATION_FLASH"
  | "BURROW_MOLT"
  | "DEEP_TWILIGHT";

/** V24.0 Tập 13: Chi tiết sân khấu CORAL_REEF_STAGE (14 cảnh) & CLEAN_EXPLAINER MantisV24ExplainerKit (28 cảnh) */
export type ReefDetailId =
  | "NONE"
  // CORAL_REEF_STAGE continuous story scenes (14 beats)
  | "MANTIS_REEF_B01_BOXER_STARE"
  | "MANTIS_REEF_B02_FLASH_PUNCH"
  | "MANTIS_REEF_B15_SLINGSHOT_STALK"
  | "MANTIS_REEF_B21_SWIVEL_EYES"
  | "MANTIS_REEF_B29_TARGET_LOCK"
  | "MANTIS_REEF_B33_SEAL_BURROW"
  | "MANTIS_REEF_B35_PREDATOR_PASS"
  | "MANTIS_REEF_B38_RIVAL_DUEL"
  | "MANTIS_REEF_B43_BURROW_DUSK"
  | "MANTIS_REEF_B46_DAWN_GUARDIAN"
  | "MANTIS_REEF_B47_SHARK_VS_TINY"
  | "MANTIS_REEF_B50_QUIET_HOME"
  | "MANTIS_REEF_B51_KEEP_DISTANCE"
  | "MANTIS_REEF_B52_OCEAN_MYSTERY"
  // CLEAN_EXPLAINER MantisV24ExplainerKit scenes (28 beats)
  | "V24_MANTIS_EXPLAIN_B05_HELLO"
  | "V24_MANTIS_EXPLAIN_B08_MISS_STILL_HIT"
  | "V24_MANTIS_EXPLAIN_B16_WHY_NO_BREAK"
  | "V24_MANTIS_EXPLAIN_B20_BIOMIMICRY"
  | "V24_MANTIS_EXPLAIN_B22_TRINOCULAR_EYE"
  | "V24_MANTIS_EXPLAIN_B24_UV_POLARIZED"
  | "V24_MANTIS_EXPLAIN_B25_RAINBOW_MYTH"
  | "V24_MANTIS_EXPLAIN_B27_BEE_BUTTERFLY"
  | "V24_MANTIS_EXPLAIN_B30_CRACKED_TROPHY"
  | "V24_MANTIS_EXPLAIN_B31_WEAKEST_MOMENT"
  | "V24_MANTIS_EXPLAIN_B36_FRESH_CLUBS"
  | "V24_MANTIS_EXPLAIN_B37_LONELY_TERRITORY"
  | "V24_MANTIS_EXPLAIN_B39_TAIL_SANDBAG"
  | "V24_MANTIS_EXPLAIN_B40_MOTHER_EGGS"
  | "V24_MANTIS_EXPLAIN_B41_LIFESPAN_3_6Y"
  | "V24_MANTIS_EXPLAIN_B42_BRIGHT_BRIEF"
  | "V24_MANTIS_EXPLAIN_B44_TARDI_VS_MANTIS"
  | "V24_MANTIS_EXPLAIN_B45_ALL_IN_STRIKE"
  | "V24_MANTIS_EXPLAIN_B48_THREE_WONDERS"
  | "V24_MANTIS_EXPLAIN_B49_400M_YEARS"
  | "V24_MANTIS_EXPLAIN_B53_THIRD_PATH"
  | "V24_MANTIS_EXPLAIN_B54_TRANSPARENT_GLOW"
  | "V24_MANTIS_EXPLAIN_B55_REVERSE_CLOCK"
  | "V24_MANTIS_EXPLAIN_B57_BECOME_BABY"
  | "V24_MANTIS_EXPLAIN_B58_INFINITE_LOOP"
  | "V24_MANTIS_EXPLAIN_B59_JELLY_MYSTERY"
  | "V24_MANTIS_EXPLAIN_B61_WHICH_SIDE"
  | "V24_MANTIS_EXPLAIN_B62_OUTRO_WAVE";

/** V24.0 Tập 14: 6 môi trường đại dương đa chiều sâu cho bối cảnh DEEP_PELAGIC_STAGE */
export type PelagicEnvId =
  | "OPEN_PELAGIC"
  | "MICRO_ZOOM"
  | "SEABED_ROCK"
  | "SHIP_BALLAST"
  | "PREDATOR_DANGER"
  | "BIOLUM_NIGHT";

/** V24.0 Tập 14: Chuẩn đa dạng hóa góc máy Anti-Monotony cho mỗi beat */
export type CameraFramingId =
  | "EXTREME_CLOSEUP"
  | "WIDE_OCEAN"
  | "TOP_DOWN"
  | "OVER_SHOULDER_POV"
  | "SPLIT_SCREEN"
  | "SILHOUETTE_DRAMATIC"
  | "FULL_BLEED_SCIENCE";

/** V24.0 Tập 14: Chi tiết sân khấu DEEP_PELAGIC_STAGE (25 cảnh) & CLEAN_EXPLAINER JellyV24ExplainerKit (19 cảnh) */
export type PelagicDetailId =
  | "NONE"
  // DEEP_PELAGIC_STAGE continuous cinematic story scenes (25 beats)
  | "JELLY_PELAGIC_B01_CLOSEUP_BELL"
  | "JELLY_PELAGIC_B02_WIDE_TINY"
  | "JELLY_PELAGIC_B05_TOP_DOWN_MICRO"
  | "JELLY_PELAGIC_B08_SHRINK_CLOCK"
  | "JELLY_PELAGIC_B09_SINK_CYST"
  | "JELLY_PELAGIC_B12_POLYP_SPROUT"
  | "JELLY_PELAGIC_B16_SHIP_BALLAST"
  | "JELLY_PELAGIC_B18_WINK_DOUBT"
  | "JELLY_PELAGIC_B19_PREDATOR_SHADOWS"
  | "JELLY_PELAGIC_B21_FISH_LUNGE"
  | "JELLY_PELAGIC_B23_SNAIL_APPROACH"
  | "JELLY_PELAGIC_B26_NERVE_NET"
  | "JELLY_PELAGIC_B28_MIRROR_CLONES"
  | "JELLY_PELAGIC_B31_SOLITUDE_SILENT"
  | "JELLY_PELAGIC_B32_PLANKTON_HUNT"
  | "JELLY_PELAGIC_B33_OCEAN_CURRENT"
  | "JELLY_PELAGIC_B35_STORM_DESCENT"
  | "JELLY_PELAGIC_B39_BIOLUM_GLOW"
  | "JELLY_PELAGIC_B40_ROCK_RIPPLE"
  | "JELLY_PELAGIC_B41_BABY_ASCENT"
  | "JELLY_PELAGIC_B42_SUNBEAM_RISE"
  | "JELLY_PELAGIC_B44_GALAXY_SWARM"
  | "JELLY_PELAGIC_B45_WARM_MEMORY"
  | "JELLY_PELAGIC_B46_DAWN_DRIFT"
  | "JELLY_PELAGIC_B47_SHIFT_TO_LAKE"
  // CLEAN_EXPLAINER JellyV24ExplainerKit scenes (19 beats)
  | "V24_JELLY_EXPLAIN_B24_LAB_VS_OCEAN"
  | "V24_JELLY_EXPLAIN_B34_WARM_VS_COOL"
  | "V24_JELLY_EXPLAIN_B36_NOT_HIBERNATION"
  | "V24_JELLY_EXPLAIN_B37_FOUR_SURVIVORS"
  | "V24_JELLY_EXPLAIN_B38_DEFENSE_ATTACK_RESET"
  | "V24_JELLY_EXPLAIN_B43_BALANCE_SCALE"
  | "V24_JELLY_EXPLAIN_B48_ERASE_VS_MYSTERY"
  | "V24_JELLY_EXPLAIN_B49_REGROW_ORGANS"
  | "V24_JELLY_EXPLAIN_B50_MEXICO_LAKE"
  | "V24_JELLY_EXPLAIN_B51_AXOLOTL_REVEAL"
  | "V24_JELLY_EXPLAIN_B52_REGROW_LIMB"
  | "V24_JELLY_EXPLAIN_B53_REGROW_HEART_BRAIN"
  | "V24_JELLY_EXPLAIN_B54_NO_SCAR_SCAN"
  | "V24_JELLY_EXPLAIN_B55_ENDANGERED"
  | "V24_JELLY_EXPLAIN_B57_MEDICINE_KEY"
  | "V24_JELLY_EXPLAIN_B59_WHICH_CHOICE"
  | "V24_JELLY_EXPLAIN_B60_COMMENT_BADGES"
  | "V24_JELLY_EXPLAIN_B61_SUGGEST_NEXT"
  | "V24_JELLY_EXPLAIN_B62_OUTRO_WAVE";

/** V24.0 Tập 15: 6 môi trường hồ cổ Mexico đa chiều sâu cho bối cảnh XOCHIMILCO_LAKE_STAGE */
export type LakeEnvId =
  | "LAKE_SUNLIT"
  | "CANAL_MURKY"
  | "MICRO_CELL_LAB"
  | "AZTEC_TWILIGHT"
  | "AQUARIUM_TANK"
  | "BIO_GLOW_NIGHT";

/** V24.0 Tập 15: Chi tiết sân khấu XOCHIMILCO_LAKE_STAGE (21 cảnh) & CLEAN_EXPLAINER AxolotlV24ExplainerKit (24 cảnh) */
export type LakeDetailId =
  | "NONE"
  // XOCHIMILCO_LAKE_STAGE continuous cinematic story scenes (21 beats)
  | "AXO_LAKE_B01_CLOSEUP_SMILE"
  | "AXO_LAKE_B02_SWIM_BABY"
  | "AXO_LAKE_B03_TOP_GILLS"
  | "AXO_LAKE_B06_FISH_BITE"
  | "AXO_LAKE_B09_BLASTEMA_24H"
  | "AXO_LAKE_B14_POSITION_MAP"
  | "AXO_LAKE_B19_ETERNAL_BABY"
  | "AXO_LAKE_B21_VACUUM_GULP"
  | "AXO_LAKE_B22_AQUARIUM_STAR"
  | "AXO_LAKE_B24_CHINAMPAS_DUSK"
  | "AXO_LAKE_B28_INVASIVE_FISH"
  | "AXO_LAKE_B29_SILENT_WATER"
  | "AXO_LAKE_B31_CANAL_RESTORE"
  | "AXO_LAKE_B33_LOTUS_HOPE"
  | "AXO_LAKE_B40_TINY_TEACHER"
  | "AXO_LAKE_B41_GENTLE_POWER"
  | "AXO_LAKE_B43_WOUNDS_HEAL"
  | "AXO_LAKE_B44_MORNING_SMILE"
  | "AXO_LAKE_B45_LEAVE_MEXICO"
  | "AXO_LAKE_B55_THANK_YOU"
  | "AXO_LAKE_B56_DIVE_LOTUS"
  // CLEAN_EXPLAINER AxolotlV24ExplainerKit scenes (24 beats)
  | "V24_AXO_EXPLAIN_B13_HUMAN_MACROPHAGES"
  | "V24_AXO_EXPLAIN_B17_HEART_REGROW"
  | "V24_AXO_EXPLAIN_B18_SPINE_BRAIN"
  | "V24_AXO_EXPLAIN_B20_SALAMANDER_VS_AXO"
  | "V24_AXO_EXPLAIN_B30_LIFESPAN_5_VS_15"
  | "V24_AXO_EXPLAIN_B32_GOOD_NEWS_2025"
  | "V24_AXO_EXPLAIN_B36_WHY_HUMANS_CANT"
  | "V24_AXO_EXPLAIN_B37_EVOLUTION_SCALE"
  | "V24_AXO_EXPLAIN_B38_FIVE_POWERS"
  | "V24_AXO_EXPLAIN_B39_THREE_MIRACLES"
  | "V24_AXO_EXPLAIN_B42_WATER_DROP_SAVE"
  | "V24_AXO_EXPLAIN_B47_THREE_PARTS_PUZZLE"
  | "V24_AXO_EXPLAIN_B48_EGG_LAYING_MAMMAL"
  | "V24_AXO_EXPLAIN_B49_VENOM_SPUR"
  | "V24_AXO_EXPLAIN_B50_ELECTRO_HUNT"
  | "V24_AXO_EXPLAIN_B51_UV_GLOW_PLATYPUS"
  | "V24_AXO_EXPLAIN_B53_REGROW_OR_UV"
  | "V24_AXO_EXPLAIN_B54_PROTECT_BOTH"
  | "V24_AXO_EXPLAIN_B57_CHOOSE_COMMENT"
  | "V24_AXO_EXPLAIN_B58_MOST_SHOCKING"
  | "V24_AXO_EXPLAIN_B59_SUGGEST_NEXT"
  | "V24_AXO_EXPLAIN_B60_LIKE_BUTTON"
  | "V24_AXO_EXPLAIN_B61_SUBSCRIBE_GOC"
  | "V24_AXO_EXPLAIN_B62_OUTRO_WAVE";

/** V24.0 Tập 16 (Video 5 Hóa Ra Vậy): 6 môi trường sông suối nước Úc đa chiều sâu cho AUSSIE_CREEK_STAGE */
export type CreekEnvId =
  | "RIVER_SUNLIT"
  | "MUSEUM_1799"
  | "DARK_RIVERBED"
  | "UV_NIGHT_LAB"
  | "RIVERBANK_BURROW"
  | "DROUGHT_BASIN";

/** V24.0 Tập 16: 27 cảnh nhân vật CutePlatypus trên sân khấu AUSSIE_CREEK_STAGE */
export type CreekDetailId =
  | "NONE"
  | "PLATY_CREEK_B01_CURIOUS_FLOAT"
  | "PLATY_CREEK_B02_TOP_SWIM"
  | "PLATY_CREEK_B03_MUSEUM_1799"
  | "PLATY_CREEK_B06_CLOSEUP_BILL"
  | "PLATY_CREEK_B07_DARK_DIVE"
  | "PLATY_CREEK_B08_BLIND_RADAR"
  | "PLATY_CREEK_B11_SPUR_WARN"
  | "PLATY_CREEK_B15_BURROW_EGGS"
  | "PLATY_CREEK_B17_MILK_SWEAT"
  | "PLATY_CREEK_B20_PUFFED_CHEEKS"
  | "PLATY_CREEK_B23_COLD_COAT"
  | "PLATY_CREEK_B24_NIGHT_WAIT"
  | "PLATY_CREEK_B25_UV_BOOM"
  | "PLATY_CREEK_B28_ANCIENT_FERN"
  | "PLATY_CREEK_B29_DROUGHT_HOME"
  | "PLATY_CREEK_B32_BUSHFIRE_SHELTER"
  | "PLATY_CREEK_B33_RESCUE_CREEK"
  | "PLATY_CREEK_B35_ONE_OF_A_KIND"
  | "PLATY_CREEK_B37_TEAM_INTRO"
  | "PLATY_CREEK_B40_DONT_JUDGE"
  | "PLATY_CREEK_B41_EVOLUTION_MASTER"
  | "PLATY_CREEK_B43_WAIT_RIVAL"
  | "PLATY_CREEK_B44_TUNNEL_PORTAL"
  | "PLATY_CREEK_B51_SEE_YOU_EP6"
  | "PLATY_CREEK_B54_SURPRISE_COMMENT"
  | "PLATY_CREEK_B55_THANK_SWIM"
  | "PLATY_CREEK_B56_UV_OUTRO";

/** V24.0 Tập 18 (Video 7 Hóa Ra Vậy): 6 môi trường biển sâu 600–900m đa chiều sâu cho ABYSS_OMZ_STAGE */
export type AbyssEnvId =
  | "TWILIGHT_DEPTHS"
  | "OMZ_DEAD_ZONE"
  | "MARINE_SNOW_DRIFT"
  | "PREDATOR_AMBUSH"
  | "NEON_CLOUD_ESCAPE"
  | "ANCIENT_OCEAN_FLOOR";

/** V24.0 Tập 18: 24 cảnh nhân vật CuteVampireSquid trên sân khấu ABYSS_OMZ_STAGE */
export type AbyssDetailId =
  | "NONE"
  | "VAMP_ABYSS_B01_VELVET_HOVER"
  | "VAMP_ABYSS_B02_CLOSEUP_EYES"
  | "VAMP_ABYSS_B03_TOP_DOWN_CLOAK"
  | "VAMP_ABYSS_B06_LIVING_FOSSIL"
  | "VAMP_ABYSS_B09_DARK_VISION"
  | "VAMP_ABYSS_B10_OMZ_HOME"
  | "VAMP_ABYSS_B14_OMZ_SAFE_GLIDE"
  | "VAMP_ABYSS_B15_FILAMENT_FISH"
  | "VAMP_ABYSS_B18_GENTLE_EATER"
  | "VAMP_ABYSS_B19_PINEAPPLE_AMBUSH"
  | "VAMP_ABYSS_B22_NEON_CLOUD"
  | "VAMP_ABYSS_B25_STEALTH_LIGHTS"
  | "VAMP_ABYSS_B28_LIFECYCLE_TWIST"
  | "VAMP_ABYSS_B31_SNOW_CLEANER"
  | "VAMP_ABYSS_B32_MICROPLASTIC_GLIDE"
  | "VAMP_ABYSS_B34_SAD_EYES_PLASTIC"
  | "VAMP_ABYSS_B36_GENTLE_TRUTH"
  | "VAMP_ABYSS_B38_TEAM7_NEON"
  | "VAMP_ABYSS_B40_WAIT_RIVAL"
  | "VAMP_ABYSS_B41_SURFACE_GLOW"
  | "VAMP_ABYSS_B47_SEE_YOU_EP8"
  | "VAMP_ABYSS_B50_SURPRISE_COMMENT"
  | "VAMP_ABYSS_B51_LIKE_SUB_BELL"
  | "VAMP_ABYSS_B52_NEON_OUTRO";

/** V24.0 Tập 19: 6 môi trường thảm rừng ẩm & phòng lab cho FOREST_FLOOR_STAGE */
export type ForestFloorEnvId =
  | "SUNLIT_FOREST_FLOOR"
  | "NIGHT_UNDERGROWTH"
  | "PREDATOR_STANDOFF"
  | "BLAST_SMOKE_ZONE"
  | "TOAD_SWAMP_EDGE"
  | "BIOMIMICRY_LAB";

/** V24.0 Tập 19: 19 cảnh nhân vật CuteBombardierBeetle trên sân khấu FOREST_FLOOR_STAGE */
export type ForestFloorDetailId =
  | "NONE"
  | "BEETLE_B01_GUARD_INTRO"
  | "BEETLE_B02_TOP_DOWN_SPRINT"
  | "BEETLE_B05_SPIDER_STANDOFF"
  | "BEETLE_B10_CANNON_BLAST"
  | "BEETLE_B11_WHY_NO_BURN"
  | "BEETLE_B15_CLOSEUP_TURRET"
  | "BEETLE_B18_TOAD_AMBUSH"
  | "BEETLE_B22_TOAD_ESCAPE"
  | "BEETLE_B23_MIT_BLUEPRINT"
  | "BEETLE_B26_CROP_GUARDIAN"
  | "BEETLE_B27_EMOTIONAL_THREAT"
  | "BEETLE_B30_SMALL_BUT_MIGHTY"
  | "BEETLE_B32_TEAM7_BLAST"
  | "BEETLE_B34_WAIT_EP8"
  | "BEETLE_B35_EMERALD_PORTAL"
  | "BEETLE_B41_SEE_YOU_EP8"
  | "BEETLE_B44_COMMENT_GLOW"
  | "BEETLE_B45_LIKE_SUB_BELL"
  | "BEETLE_B46_WARM_OUTRO";

/** V23.0: Chủ đề giao diện bảng nghiên cứu cho HOST_EXPLAIN_OVERLAY (mặc định LAB_WHITEBOARD) */
export type HostBoardTheme = "LAB_WHITEBOARD" | "NATURE_FIELD_BOARD";

/** V23.0–V24.0: Ghi đè hiệu ứng âm thanh Auto-SFX trên từng beat (hoặc "none" để tắt cục bộ) */
export type AutoSfxCueId =
  | "pop"
  | "whoosh_in"
  | "whoosh_out"
  | "ding"
  | "alert"
  | "headline_pop"
  | "tick"
  | "heartbeat"
  | "sparkle"
  | "none";

/** V22.5–V23.5: Điểm nhấn nổi bật trên bảng trắng / sổ tay thiên nhiên trong HOST_EXPLAIN_OVERLAY */
export type HostBoardHighlightId =
  | "NONE"
  | "LEFT"
  | "CENTER"
  | "RIGHT"
  | "YAWN_TAG"
  | "OXYGEN_MYTH"
  | "TWO_TYPES"
  | "LAUGH_YAWN"
  | "NOT_COLD"
  | "BRAKE"
  | "CRINGE_IMAGINE"
  | "EAR_AMPLIFIER"
  | "BRAIN_ALARM"
  | "MUSIC_TRICK"
  | "WHY_IMMUNE"
  | "CRINGE_TIPS"
  | "CAT_MYSTERY_70Y"
  | "CAT_ANGULAR_MOMENTUM"
  | "CAT_TAIL_QUESTION"
  | "CAT_WARNING_9LIVES"
  | "CAT_EXPLORE_OTHER"
  | "OCTO_COLORBLIND_PARADOX"
  | "OCTO_DREAM_CLOUD"
  | "OCTO_BATTERY_DRAIN"
  | "SUMMARY";

export interface AutoActorSpec {
  preset: AutoActorPreset;
  appearance?: ActorAppearanceSpec;
  slot: AutoActorSlot;
  facing: AutoActorFacing;
  motion: AutoActorMotion;
  expression: AutoActorExpression;
  handProp?: AutoHandProp;
  bubble?: string;
  /** V18.0: Tỷ lệ thời điểm hiện/ẩn bóng thoại trong cảnh (0..1, mặc định 0.15 -> 0.90) */
  bubbleStartPct?: number;
  bubbleEndPct?: number;
  shiver?: boolean;
  /** V22.3: Khi true trên COUNTRYSIDE_YARD / SCHOOL_CLASSROOM / CITY_LIVING_ROOM -> nhân vật ngồi gập gối khít ghế/bàn/sofa */
  seated?: boolean;
  /** V22.4: Khi true -> khóa đồng tử mắt ở chính giữa (dx=0, dy=0) nhìn thẳng trực diện vào camera */
  lookAtCamera?: boolean;
  /** V22.5: Khi true -> nhân vật há miệng ngáp rõ ràng kèm sóng ngáp mềm bay nhẹ */
  yawning?: boolean;
  /** V22.5: Ghi đè trục y mặt sàn cục bộ cho nhân vật (vd: Host tại y=760/770) */
  groundY?: number;
  /** V18.0: Chuỗi Keyframe Action Timeline diễn xuất liên hoàn 60fps (nếu bỏ trống -> dùng motion/slot V17 cũ) */
  timeline?: ActorKeyframe[];
}

export interface AutoCustomPropSpec {
  label?: string;
  x: number; // 100..1820
  y: number; // 120..820
  scale?: number; // 0.4..2.4
  animation: AutoPropAnimation;
  svgInner: string; // An toàn bên trong viewBox="0 0 200 200"
}

export interface AutoCalloutSpec {
  text: string;
  x?: number;
  y?: number;
}

export interface AutoEpisodeBeat {
  id: string;
  actTitle?: string;
  headerTitle?: string;
  /** V20.0: Tiêu đề đầu mỗi Hồi hiển thị ở tầng trên cùng (map đồng bộ với headerTitle) */
  chapterBanner?: string;
  text: string;
  ttsText: string;
  stageType: AutoStageType;
  /** V22.2: Bảng nghiên cứu động theo chủ đề cho SCIENCE_LAB_ROOM (vd: "ACOUSTICS_VOICE", "ITCH_NEUROLOGY") */
  labBoard?: LabBoardId;
  /** V22.3: Chi tiết sân quê bổ trợ cho COUNTRYSIDE_YARD (muỗi bay, tia gãi, nốt sưng, khăn đá, quạt máy) */
  yardDetail?: CountrysideYardDetailId;
  /** V22.5–V22.7: Chi tiết lớp học bổ trợ cho SCHOOL_CLASSROOM (chai nước bàn học, sóng cào bảng, phấn 45 độ, sàn outro) */
  classroomDetail?: ClassroomDetailId;
  /** V22.7: Chi tiết phòng bếp bổ trợ cho HOME_KITCHEN (bàn ăn tối bò bít tết, sóng rít nĩa cọ đĩa sứ) */
  kitchenDetail?: KitchenDetailId;
  /** V22.5–V23.0: Chi tiết phòng khách bổ trợ cho CITY_LIVING_ROOM (chó/mèo cưng trên thảm/sofa) */
  livingRoomDetail?: LivingRoomDetailId;
  /** V23.0: Chi tiết sân hiên bổ trợ cho BACKYARD_BALCONY_PET (ghế gỗ, đệm êm, mèo Mướp, lưới an toàn) */
  balconyDetail?: BalconyDetailId;
  /** V23.5: Chi tiết đáy biển bổ trợ cho OCEAN_UNDERWATER (Tập 10 — Bạch tuộc Tuộc & Cá mập hiền) */
  oceanDetail?: OceanDetailId;
  /** V23.5: Bóng thoại gọn (<= 10 từ) cho sinh vật biển trong OCEAN_UNDERWATER */
  oceanBubble?: string;
  /** V23.5: Sinh vật đang nói trong OCEAN_UNDERWATER ("OCTOPUS" | "SHARK") */
  oceanSpeaker?: "OCTOPUS" | "SHARK";
  /** V24.0 Tập 11: Sắc thái mùa cho FOREST_WINTER_STAGE ("DEEP_WINTER" | "AUTUMN" | "EARLY_WINTER" | "SPRING_THAW" | "SUMMER") */
  forestSeason?: ForestSeasonId;
  /** V24.0 Tập 11: Chi tiết sân khấu FOREST_WINTER_STAGE & CLEAN_EXPLAINER (FrogV24ExplainerKit) */
  forestDetail?: ForestDetailId;
  /** V24.0 Tập 12: Sắc thái môi trường vi mô cho MOSS_MICRO_STAGE ("SPACE_ORBIT" | "MOSS_WET" | "MOSS_DRY" | "ANTARCTIC_ICE" | "MOSS_RAIN") */
  mossEnv?: MossEnvId;
  /** V24.0 Tập 12: Chi tiết sân khấu MOSS_MICRO_STAGE & CLEAN_EXPLAINER (TardigradeV24ExplainerKit) */
  mossDetail?: MossDetailId;
  /** V24.0 Tập 13: Sắc thái rạn san hô cho CORAL_REEF_STAGE ("REEF_SUNLIT" | "REEF_HUNTER" | "CAVITATION_FLASH" | "BURROW_MOLT" | "DEEP_TWILIGHT") */
  reefEnv?: ReefEnvId;
  /** V24.0 Tập 13: Chi tiết sân khấu CORAL_REEF_STAGE & CLEAN_EXPLAINER (MantisV24ExplainerKit) */
  reefDetail?: ReefDetailId;
  /** V24.0 Tập 14: 6 môi trường đại dương sâu cho DEEP_PELAGIC_STAGE */
  pelagicEnv?: PelagicEnvId;
  /** V24.0 Tập 14: Chi tiết sân khấu DEEP_PELAGIC_STAGE & CLEAN_EXPLAINER (JellyV24ExplainerKit) */
  pelagicDetail?: PelagicDetailId;
  /** V24.0 Tập 15: 6 môi trường hồ cổ Mexico cho XOCHIMILCO_LAKE_STAGE */
  lakeEnv?: LakeEnvId;
  /** V24.0 Tập 15: Chi tiết sân khấu XOCHIMILCO_LAKE_STAGE & CLEAN_EXPLAINER (AxolotlV24ExplainerKit) */
  lakeDetail?: LakeDetailId;
  /** V24.0 Tập 16: 6 môi trường sông suối nước Úc cho AUSSIE_CREEK_STAGE */
  creekEnv?: CreekEnvId;
  /** V24.0 Tập 16: Chi tiết 27 cảnh trên sân khấu AUSSIE_CREEK_STAGE */
  creekDetail?: CreekDetailId;
  /** V24.0 Tập 18: 6 môi trường biển sâu 600–900m cho ABYSS_OMZ_STAGE */
  abyssEnv?: AbyssEnvId;
  /** V24.0 Tập 18: Chi tiết 24 cảnh trên sân khấu ABYSS_OMZ_STAGE */
  abyssDetail?: AbyssDetailId;
  /** V24.0 Tập 19: 6 môi trường thảm rừng ẩm & phòng lab cho FOREST_FLOOR_STAGE */
  forestFloorEnv?: ForestFloorEnvId;
  /** V24.0 Tập 19: Chi tiết 19 cảnh trên sân khấu FOREST_FLOOR_STAGE */
  forestFloorDetail?: ForestFloorDetailId;
  /** V24.0 Tập 14: Góc máy điện ảnh Anti-Monotony cho mỗi beat */
  cameraFraming?: CameraFramingId;
  /** V22.5: Chế độ Freeze-Frame Host giải thích (phủ màn trắng sữa 0.84 phẳng lên nền freezeStage) */
  overlayMode?: "HOST_EXPLAIN";
  /** V22.5: Bối cảnh đời thường đứng yên làm nền cho HOST_EXPLAIN_OVERLAY (vd: SCHOOL_CLASSROOM, CITY_LIVING_ROOM) */
  freezeStage?: AutoStageType;
  /** V22.5: Frame tĩnh cố định cho bối cảnh freezeStage (mặc định 90) */
  freezeFrame?: number;
  /** V22.5: Điểm nhấn/huy hiệu ngữ cảnh trên bảng trắng trong HOST_EXPLAIN_OVERLAY */
  hostBoardHighlight?: HostBoardHighlightId;
  /** V23.0: Giao diện bảng trong HOST_EXPLAIN_OVERLAY ("LAB_WHITEBOARD" mặc định | "NATURE_FIELD_BOARD") */
  boardTheme?: HostBoardTheme;
  /** V23.0: Tiêu đề phụ tùy chỉnh cho bảng Sổ Tay Thiên Nhiên (NATURE_FIELD_BOARD) */
  natureBoardTitle?: string;
  /** V23.0–V24.0: Ghi đè hiệu ứng Auto-SFX của beat (hoặc "none" để tắt cục bộ) */
  sfxCue?: AutoSfxCueId;
  /** V24.0: Chế độ kể chuyện đồng bộ từ cấp tập ("CLASSIC_HOST" | "ANIMAL_POV" | "HUMAN_ANIMAL_POV") */
  storyMode?: StoryMode;
  /** V24.0: Chữ tiêu đề nổi bật sắc nét 0-blur (thay bảng trắng ở các tập Story-First) */
  kineticHeadline?: KineticHeadlineSpec;
  /** V24.0: Thẻ mốc thời gian / số thứ tự góc trên trái (vd: "22:00", "03:00", "-3 GIỜ", "#1") */
  timeBadge?: string;
  /** V24.0: Bảng màu gradient sạch cho stageType="CLEAN_EXPLAINER" */
  explainerPalette?: ExplainerPaletteId;
  /** V22.4: Khi true -> phủ lớp hồi tưởng (Flashback Overlay SVG phẳng: kem/sepia mờ, khung viền trắng 4 cạnh, tag "Hồi tưởng") */
  flashback?: boolean;
  timeOfDay: AutoTimeOfDay;
  weather: AutoWeather;
  transitionIn: AutoTransitionIn;
  transitionFrames: number;
  pauseAfterSec: number;
  bgmMood: AutoBgmMood;
  voiceTone?: AutoVoiceTone;
  /** V17.2: Đạo cụ vector chuyên nghiệp 60fps chọn từ 16 mẫu chuẩn (thay thế hoàn toàn svgInner thô của AI) */
  visualProp?: AutoPropId;
  /** V19.0: Khóa component hoạt họa minh họa riêng cho beat trong EPISODE_VISUAL_REGISTRY */
  customVisual?: string;
  /** V20.1: Bước diễn tiến (0, 1, 2...) cho hoạt họa customVisual trên các cảnh liên tiếp */
  visualStep?: number;
  /** V20.0: Khi true cùng customVisual hợp lệ -> render hoạt họa tràn toàn màn hình 1920x1080 */
  fullScreenVisual?: boolean;
  /** V18.0: Điều khiển Camera Zoom & Tâm lấy nét mượt 60fps cho toàn sân khấu */
  camera?: AutoCameraSpec;
  actors: AutoActorSpec[];
  customProps: AutoCustomPropSpec[];
  callout?: AutoCalloutSpec;
}

export interface AutoEpisodeSpec {
  title: string;
  slug: string;
  topic?: string;
  /** V24.0: Chế độ kể chuyện ("CLASSIC_HOST" mặc định | "ANIMAL_POV" | "HUMAN_ANIMAL_POV") */
  storyMode?: StoryMode;
  /** V24.0: Bật/tắt nhạc nền Multi-Mood BGM V24 từ public/bgm/ (mặc định false để Tập 1–10 không đổi) */
  bgmEnabled?: boolean;
  /** V22.2: Bảng nghiên cứu mặc định cấp tập cho các cảnh SCIENCE_LAB_ROOM (beat có thể ghi đè riêng) */
  labBoard?: LabBoardId;
  /** V23.0: Giao diện bảng mặc định cấp tập cho HOST_EXPLAIN_OVERLAY (mặc định LAB_WHITEBOARD) */
  boardTheme?: HostBoardTheme;
  /** V23.0: Bật/tắt toàn bộ lớp Auto-SFX cấp tập (mặc định true) */
  sfxEnabled?: boolean;
  beats: AutoEpisodeBeat[];
}

export const VALID_STAGE_TYPES: readonly AutoStageType[] = [
  "COUNTRYSIDE_YARD",
  "SIMPLE_GRASS_FIELD",
  "BEDROOM_INDOOR",
  "CITY_STREET",
  "CITY_LIVING_ROOM",
  "CITY_STREET_PARK",
  "SCHOOL_CLASSROOM",
  "HOME_KITCHEN",
  "FOREST_PARK",
  "FOREST_WINTER_STAGE",
  "MOSS_MICRO_STAGE",
  "CORAL_REEF_STAGE",
  "DEEP_PELAGIC_STAGE",
  "XOCHIMILCO_LAKE_STAGE",
  "AUSSIE_CREEK_STAGE",
  "ABYSS_OMZ_STAGE",
  "FOREST_FLOOR_STAGE",
  "OCEAN_UNDERWATER",
  "BACKYARD_BALCONY_PET",
  "SCIENCE_LAB_ROOM",
  "DOCTOR_CLINIC",
  "WATER_POND_OCEAN",
  "UNDERGROUND_EARTH_CUTAWAY",
  "SPACE_COSMOS",
  "ANECHOIC_CHAMBER",
  "EXPLAINER_POLKA_DOT",
  "HOST_EXPLAIN_OVERLAY",
  "CLEAN_EXPLAINER",
];

export const VALID_TIME_OF_DAY: readonly AutoTimeOfDay[] = ["DAY", "SUNSET", "NIGHT"];
export const VALID_WEATHER: readonly AutoWeather[] = ["CLEAR", "RAIN", "STORM", "FLOOD"];
export const VALID_TRANSITION_IN: readonly AutoTransitionIn[] = ["CROSSFADE", "CUT"];
export const VALID_BGM_MOOD: readonly AutoBgmMood[] = [
  "BGM_STORY_CALM",
  "BGM_TENSE_PULSE",
  "BGM_WARM_OUTRO",
  "CURIOUS",
  "TENSE",
  "EMOTIONAL",
  "SILENT",
];
export const VALID_STORY_MODES: readonly StoryMode[] = ["CLASSIC_HOST", "ANIMAL_POV", "HUMAN_ANIMAL_POV"];
export const VALID_KINETIC_HEADLINE_TONES: readonly KineticHeadlineTone[] = [
  "GOLD",
  "ALERT",
  "SUCCESS",
  "INFO",
  "EMOTION",
];
export const VALID_KINETIC_HEADLINE_POSITIONS: readonly KineticHeadlinePosition[] = [
  "TOP_CENTER",
  "TOP_LEFT",
  "TOP_RIGHT",
];
export const VALID_EXPLAINER_PALETTES: readonly ExplainerPaletteId[] = [
  "SKY_BLUE",
  "WARM_CREAM",
  "LAVENDER_NIGHT",
  "MINT_FRESH",
  "ALERT_CORAL",
  "SOFT_SLATE",
];
export const VALID_VOICE_TONE: readonly AutoVoiceTone[] = [
  "HOOK_INTRIGUE",
  "CALM_STORY",
  "TENSE_CLIMAX",
  "SLOW_EMOTIONAL",
  "STEP_BY_STEP_SUSPENSE",
  "CHAPTER_ANNOUNCE",
];
export const VALID_ACTOR_PRESETS: readonly AutoActorPreset[] = [
  "BOY",
  "GRANDPA",
  "GRANDMA",
  "DOCTOR",
  "NEIGHBOR",
  "CUSTOM",
];
export const VALID_HAIR_STYLES: readonly ActorHairStyle[] = [
  "NONE",
  "CURLY_SHORT",
  "NEAT_SHORT",
  "BOB",
  "BUN",
  "PONYTAIL",
  "SIDE_GRAY",
];
export const VALID_OUTFIT_STYLES: readonly ActorOutfitStyle[] = [
  "STICK",
  "TSHIRT",
  "POLO",
  "CARDIGAN",
  "VEST",
  "LAB_COAT",
  "SCHOOL_UNIFORM",
];
export const VALID_GLASSES_STYLES: readonly ActorGlassesStyle[] = ["NONE", "ROUND", "RECT"];
export const VALID_APPEARANCE_PROPS: readonly ActorAppearanceProp[] = ["NONE", "NOTEBOOK", "BOOK", "PHONE"];
export const VALID_ACTOR_SLOTS: readonly AutoActorSlot[] = ["LEFT", "CENTER", "RIGHT"];
export const VALID_ACTOR_FACING: readonly AutoActorFacing[] = ["LEFT", "RIGHT"];
export const VALID_ACTOR_MOTIONS: readonly AutoActorMotion[] = [
  "WALK_IN",
  "RUN_CHASE",
  "WAVE",
  "THINK_STROLL",
  "POINT_AT",
  "JUMP_SHOCK",
  "HOP_PAIN",
  "SIT_OBSERVE",
  "SLEEP_BED",
  "CELEBRATE",
  "APPROACH_OTHER",
  "IDLE_TALK",
];

export const VALID_ACTION_POSES_V18: readonly ActionPoseV18[] = [
  "WALK",
  "RUN",
  "TURN_AROUND",
  "CROUCH_LOOK",
  "REACH_GRAB",
  "POINT_UP",
  "POINT_FORWARD",
  "SCRATCH_HEAD",
  "FACEPALM",
  "JUMP_BACK",
  "ARMS_UP_CHEER",
  "SIP_DRINK",
  "WRITE_NOTE",
  "SWEEP_LIGHT",
  "PAT_SHOULDER",
  "STRETCH_YAWN",
  "LIE_SLEEP",
  "SHIVER_PANIC",
  "TALK_GESTURE",
  "NOD_SMILE",
];

export const VALID_AUTO_PROP_IDS: readonly AutoPropId[] = [
  "NONE",
  "ALARM_CLOCK_RINGING",
  "SODA_CAN_FIZZ",
  "COFFEE_STEAM",
  "BRAIN_GLOW",
  "NEURON_SIGNAL",
  "BATTERY_LOW",
  "BUG_SWARM",
  "HEART_BEAT",
  "THERMOMETER_HOT",
  "GHOST_SHADOW",
  "SOUND_WAVES",
  "EARTH_CUTAWAY",
  "NOTEBOOK_OPEN",
  "MOON_STARS",
  "WATER_RIPPLE",
  "TROPHY_STAR",
];
export const VALID_ACTOR_EXPRESSIONS: readonly AutoActorExpression[] = [
  "HAPPY",
  "CURIOUS",
  "SURPRISED",
  "SHOCKED",
  "SCARED",
  "WORRIED",
  "TIRED",
  "PROUD",
  "ANGRY",
  "THINKING",
];
export const VALID_HAND_PROPS: readonly AutoHandProp[] = [
  "NONE",
  "STICK",
  "POINTER",
  "MAGNIFYING_GLASS",
  "BUCKET",
  "NOTEBOOK",
  "BOOK",
  "PHONE",
  "FLASHLIGHT",
  "CUP_SODA",
  "NET",
];
export const VALID_PROP_ANIMATIONS: readonly AutoPropAnimation[] = [
  "FLOAT",
  "PULSE",
  "BOUNCE",
  "SPIN",
  "SHAKE",
  "NONE",
];

const SAFE_SVG_TAGS = new Set(["path", "circle", "ellipse", "rect", "line", "polygon", "polyline", "g"]);
const SAFE_SVG_ATTRS = new Set([
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "width",
  "height",
  "points",
  "fill",
  "fill-opacity",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-dasharray",
  "stroke-opacity",
  "opacity",
  "transform",
]);

function clampNum(val: unknown, min: number, max: number, fallback: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function normalizeUpperKey(val: unknown): string {
  return String(val ?? "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

function matchEnum<T extends string>(
  raw: unknown,
  validList: readonly T[],
  fallback: T,
  aliases?: Record<string, T>
): T {
  const key = normalizeUpperKey(raw);
  if (!key) return fallback;
  if ((validList as readonly string[]).includes(key)) return key as T;
  if (aliases && aliases[key]) return aliases[key];
  // Tìm khớp một phần gần nhất theo từ khóa
  for (const v of validList) {
    if (key.includes(v) || v.includes(key)) return v;
  }
  if (aliases) {
    for (const [aliasKey, mapped] of Object.entries(aliases)) {
      if (key.includes(aliasKey)) return mapped;
    }
  }
  return fallback;
}

export function slugifyVietnamese(input: string): string {
  return String(input || "auto_episode")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 64) || "auto_episode";
}

/**
 * Làm sạch tuyệt đối `svgInner` do AI sinh ra:
 * - Chặn 100% <script>, <style>, <foreignObject>, <iframe>, <image>, <use>, javascript:, on* event handlers.
 * - Chỉ giữ lại các thẻ hình học SVG an toàn: path, circle, ellipse, rect, line, polygon, polyline, g
 *   với tập thuộc tính hình học/màu sắc an toàn (viewBox 0..200).
 */
export function sanitizeSvgInner(rawSvg: unknown): string {
  if (typeof rawSvg !== "string" || !rawSvg.trim()) return "";

  let cleaned = rawSvg
    // Xóa comment và thẻ nguy hiểm kèm toàn bộ nội dung bên trong
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|foreignObject|iframe|object|embed|applet|meta|link|title|desc)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|foreignObject|iframe|object|embed|applet|meta|link|image|use)\b[^>]*\/?>/gi, "")
    // Bóc vỏ <svg ...>...</svg> nếu AI lỡ bọc thêm lớp ngoài
    .replace(/<\/?svg\b[^>]*>/gi, "");

  // Chỉ giữ lại các thẻ hình học nằm trong whitelist SAFE_SVG_TAGS cùng thuộc tính an toàn
  const outParts: string[] = [];
  const tagRegex = /<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)([^>]*)>/g;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(cleaned)) !== null) {
    const isClose = match[1] === "/";
    const tagName = match[2].toLowerCase();
    const rawAttrChunk = match[3] || "";

    if (!SAFE_SVG_TAGS.has(tagName)) {
      continue;
    }

    if (isClose) {
      outParts.push(`</${tagName}>`);
      continue;
    }

    const isSelfClosing = /\/\s*$/.test(rawAttrChunk);
    const attrSource = isSelfClosing ? rawAttrChunk.replace(/\/\s*$/, "") : rawAttrChunk;
    const safeAttrs: string[] = [];

    const attrRegex = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let attrMatch: RegExpExecArray | null;
    while ((attrMatch = attrRegex.exec(attrSource)) !== null) {
      const attrName = attrMatch[1].toLowerCase();
      const attrVal = (attrMatch[2] ?? attrMatch[3] ?? "").trim();

      if (attrName.startsWith("on")) continue;
      if (!SAFE_SVG_ATTRS.has(attrName)) continue;
      // Chặn javascript:, vbscript:, data:, url(...), expression(...)
      if (/(?:javascript|vbscript|data)\s*:|expression\s*\(|url\s*\(/i.test(attrVal)) continue;

      const escapedVal = attrVal.replace(/"/g, "&quot;").replace(/[<>]/g, "");
      safeAttrs.push(`${attrName}="${escapedVal}"`);
    }

    const attrStr = safeAttrs.length > 0 ? ` ${safeAttrs.join(" ")}` : "";
    outParts.push(`<${tagName}${attrStr}${isSelfClosing ? " /" : ""}>`);
  }

  // Đóng tự động các thẻ <g> lỡ quên đóng để không làm gãy SVG DOM
  let openG = 0;
  for (const part of outParts) {
    if (/^<g(\s|>)/.test(part) && !/\/>$/.test(part)) openG++;
    else if (part === "</g>") openG = Math.max(0, openG - 1);
  }
  while (openG > 0) {
    outParts.push("</g>");
    openG--;
  }

  return outParts.join("").trim();
}

const STAGE_ALIASES: Record<string, AutoStageType> = {
  YARD: "COUNTRYSIDE_YARD",
  VILLAGE: "COUNTRYSIDE_YARD",
  HOME_YARD: "COUNTRYSIDE_YARD",
  GARDEN: "SIMPLE_GRASS_FIELD",
  PARK: "SIMPLE_GRASS_FIELD",
  FIELD: "SIMPLE_GRASS_FIELD",
  MEADOW: "SIMPLE_GRASS_FIELD",
  BEDROOM: "BEDROOM_INDOOR",
  ROOM: "BEDROOM_INDOOR",
  INDOOR: "BEDROOM_INDOOR",
  CITY: "CITY_STREET",
  STREET: "CITY_STREET",
  ROAD: "CITY_STREET",
  TOWN: "CITY_STREET",
  LIVING_ROOM: "CITY_LIVING_ROOM",
  APARTMENT: "CITY_LIVING_ROOM",
  LOUNGE: "CITY_LIVING_ROOM",
  STREET_PARK: "CITY_STREET_PARK",
  CITY_PARK: "CITY_STREET_PARK",
  URBAN_PARK: "CITY_STREET_PARK",
  SIDEWALK: "CITY_STREET_PARK",
  CLASSROOM: "SCHOOL_CLASSROOM",
  SCHOOL: "SCHOOL_CLASSROOM",
  CLASS: "SCHOOL_CLASSROOM",
  KITCHEN: "HOME_KITCHEN",
  DINING_ROOM: "HOME_KITCHEN",
  DINING: "HOME_KITCHEN",
  FOREST: "FOREST_PARK",
  FOREST_PARK_BACKDROP: "FOREST_PARK",
  NATURE_PARK: "FOREST_PARK",
  WOODS: "FOREST_PARK",
  UNDERWATER: "OCEAN_UNDERWATER",
  DEEP_OCEAN: "OCEAN_UNDERWATER",
  OCEAN_UNDERWATER_BACKDROP: "OCEAN_UNDERWATER",
  SEAFLOOR: "OCEAN_UNDERWATER",
  BALCONY: "BACKYARD_BALCONY_PET",
  BACKYARD: "BACKYARD_BALCONY_PET",
  PATIO: "BACKYARD_BALCONY_PET",
  PET_BALCONY: "BACKYARD_BALCONY_PET",
  LAB: "SCIENCE_LAB_ROOM",
  LABORATORY: "SCIENCE_LAB_ROOM",
  SCIENCE_LAB: "SCIENCE_LAB_ROOM",
  CLINIC: "DOCTOR_CLINIC",
  HOSPITAL: "DOCTOR_CLINIC",
  MEDICAL: "DOCTOR_CLINIC",
  POND: "WATER_POND_OCEAN",
  OCEAN: "WATER_POND_OCEAN",
  SEA: "WATER_POND_OCEAN",
  LAKE: "WATER_POND_OCEAN",
  RIVER: "WATER_POND_OCEAN",
  WATER: "WATER_POND_OCEAN",
  UNDERGROUND: "UNDERGROUND_EARTH_CUTAWAY",
  EARTH: "UNDERGROUND_EARTH_CUTAWAY",
  SOIL: "UNDERGROUND_EARTH_CUTAWAY",
  TUNNEL: "UNDERGROUND_EARTH_CUTAWAY",
  SPACE: "SPACE_COSMOS",
  COSMOS: "SPACE_COSMOS",
  GALAXY: "SPACE_COSMOS",
  UNIVERSE: "SPACE_COSMOS",
  ANECHOIC: "ANECHOIC_CHAMBER",
  QUIET_ROOM: "ANECHOIC_CHAMBER",
  SILENT_ROOM: "ANECHOIC_CHAMBER",
  SOUNDPROOF: "ANECHOIC_CHAMBER",
  SOUNDPROOF_ROOM: "ANECHOIC_CHAMBER",
  CHAMBER: "ANECHOIC_CHAMBER",
  EXPLAINER: "EXPLAINER_POLKA_DOT",
  POLKA: "EXPLAINER_POLKA_DOT",
  DIAGRAM: "EXPLAINER_POLKA_DOT",
  INFOGRAPHIC: "EXPLAINER_POLKA_DOT",
};

const MOTION_ALIASES: Record<string, AutoActorMotion> = {
  WALK: "WALK_IN",
  ENTER: "WALK_IN",
  RUN: "RUN_CHASE",
  CHASE: "RUN_CHASE",
  SPRINT: "RUN_CHASE",
  GREET: "WAVE",
  HELLO: "WAVE",
  THINK: "THINK_STROLL",
  STROLL: "THINK_STROLL",
  PONDER: "THINK_STROLL",
  POINT: "POINT_AT",
  EXPLAIN: "POINT_AT",
  JUMP: "JUMP_SHOCK",
  SHOCK: "JUMP_SHOCK",
  STARTLE: "JUMP_SHOCK",
  HOP: "HOP_PAIN",
  PAIN: "HOP_PAIN",
  OUCH: "HOP_PAIN",
  SIT: "SIT_OBSERVE",
  OBSERVE: "SIT_OBSERVE",
  WATCH: "SIT_OBSERVE",
  SLEEP: "SLEEP_BED",
  BED: "SLEEP_BED",
  CHEER: "CELEBRATE",
  HAPPY_JUMP: "CELEBRATE",
  APPROACH: "APPROACH_OTHER",
  TOUCH_SHOULDER: "APPROACH_OTHER",
  PAT_SHOULDER: "APPROACH_OTHER",
  HAND_OVER: "APPROACH_OTHER",
  GIVE: "APPROACH_OTHER",
  COMFORT: "APPROACH_OTHER",
  COME_CLOSE: "APPROACH_OTHER",
  IDLE: "IDLE_TALK",
  TALK: "IDLE_TALK",
  STAND: "IDLE_TALK",
};

const VISUAL_PROP_ALIASES: Record<string, AutoPropId> = {
  CLOCK: "ALARM_CLOCK_RINGING",
  ALARM: "ALARM_CLOCK_RINGING",
  TIME: "ALARM_CLOCK_RINGING",
  SODA: "SODA_CAN_FIZZ",
  CAN: "SODA_CAN_FIZZ",
  DRINK: "SODA_CAN_FIZZ",
  COFFEE: "COFFEE_STEAM",
  TEA: "COFFEE_STEAM",
  CUP: "COFFEE_STEAM",
  BRAIN: "BRAIN_GLOW",
  MIND: "BRAIN_GLOW",
  NEURON: "NEURON_SIGNAL",
  SYNAPSE: "NEURON_SIGNAL",
  NERVE: "NEURON_SIGNAL",
  BATTERY: "BATTERY_LOW",
  ENERGY: "BATTERY_LOW",
  TIRED_BATTERY: "BATTERY_LOW",
  BUG: "BUG_SWARM",
  INSECT: "BUG_SWARM",
  MOSQUITO: "BUG_SWARM",
  ANT: "BUG_SWARM",
  HEART: "HEART_BEAT",
  PULSE: "HEART_BEAT",
  THERMOMETER: "THERMOMETER_HOT",
  FEVER: "THERMOMETER_HOT",
  TEMP: "THERMOMETER_HOT",
  HOT: "THERMOMETER_HOT",
  GHOST: "GHOST_SHADOW",
  SHADOW: "GHOST_SHADOW",
  HALLUCINATION: "GHOST_SHADOW",
  SOUND: "SOUND_WAVES",
  AUDIO: "SOUND_WAVES",
  VOICE: "SOUND_WAVES",
  EARTH: "EARTH_CUTAWAY",
  PLANET: "EARTH_CUTAWAY",
  WORLD: "EARTH_CUTAWAY",
  NOTEBOOK: "NOTEBOOK_OPEN",
  BOOK: "NOTEBOOK_OPEN",
  DIARY: "NOTEBOOK_OPEN",
  MOON: "MOON_STARS",
  STAR: "MOON_STARS",
  NIGHT_SKY: "MOON_STARS",
  WATER: "WATER_RIPPLE",
  WAVE: "WATER_RIPPLE",
  DROP: "WATER_RIPPLE",
  TROPHY: "TROPHY_STAR",
  AWARD: "TROPHY_STAR",
};

function inferVisualPropFromLegacyLabel(labelOrText: string): AutoPropId {
  const s = (labelOrText || "").toLowerCase();
  if (!s) return "NONE";
  if (/đồng hồ|báo thức|2:00|giờ sáng|kim giờ/.test(s)) return "ALARM_CLOCK_RINGING";
  if (/cà phê|trà nóng|cốc nóng|khói/.test(s)) return "COFFEE_STEAM";
  if (/nước ngọt|lon nước|có ga|soda/.test(s)) return "SODA_CAN_FIZZ";
  if (/tế bào thần kinh|nơ-ron|neuron|xung điện/.test(s)) return "NEURON_SIGNAL";
  if (/não|trí nhớ|đầu óc/.test(s)) return "BRAIN_GLOW";
  if (/pin|cạn sức|năng lượng/.test(s)) return "BATTERY_LOW";
  if (/muỗi|bọ|côn trùng|kiến|ong|ve/.test(s)) return "BUG_SWARM";
  if (/tim|nhịp đập|mạch/.test(s)) return "HEART_BEAT";
  if (/nhiệt kế|sốt|nóng/.test(s)) return "THERMOMETER_HOT";
  if (/ảo giác|bóng đen|hoa mắt|chập chờn/.test(s)) return "GHOST_SHADOW";
  if (/sóng âm|tiếng kêu|âm thanh/.test(s)) return "SOUND_WAVES";
  if (/trái đất|địa cầu|lòng đất/.test(s)) return "EARTH_CUTAWAY";
  if (/sổ tay|ghi chép|nhật ký|trang giấy/.test(s)) return "NOTEBOOK_OPEN";
  if (/trăng|sao/.test(s)) return "MOON_STARS";
  if (/mặt nước|giọt nước|sóng nước/.test(s)) return "WATER_RIPPLE";
  if (/ngôi sao|chiến thắng|cúp/.test(s)) return "TROPHY_STAR";
  return "NONE";
}

const EXPRESSION_ALIASES: Record<string, AutoActorExpression> = {
  SMILE: "HAPPY",
  JOY: "HAPPY",
  EXCITED: "HAPPY",
  INQUISITIVE: "CURIOUS",
  WONDER: "CURIOUS",
  AMAZED: "SURPRISED",
  ASTONISHED: "SURPRISED",
  ANXIOUS: "WORRIED",
  NERVOUS: "WORRIED",
  CONCERNED: "WORRIED",
  AFRAID: "SCARED",
  FEAR: "SCARED",
  PANIC: "SCARED",
  SLEEPY: "TIRED",
  EXHAUSTED: "TIRED",
  CONFIDENT: "PROUD",
  MAD: "ANGRY",
  FURIOUS: "ANGRY",
  THINK: "THINKING",
  CONFUSED: "THINKING",
};

const PRESET_ALIASES: Record<string, AutoActorPreset> = {
  KID: "BOY",
  CHILD: "BOY",
  PROTAGONIST: "BOY",
  NARRATOR: "BOY",
  OLD_MAN: "GRANDPA",
  GRANDFATHER: "GRANDPA",
  OLD_WOMAN: "GRANDMA",
  GRANDMOTHER: "GRANDMA",
  SCIENTIST: "DOCTOR",
  MEDIC: "DOCTOR",
  FRIEND: "NEIGHBOR",
  MAN: "NEIGHBOR",
};

const HAND_PROP_ALIASES: Record<string, AutoHandProp> = {
  TWIG: "STICK",
  BRANCH: "STICK",
  MAGNIFIER: "MAGNIFYING_GLASS",
  GLASS: "MAGNIFYING_GLASS",
  LOUPE: "MAGNIFYING_GLASS",
  PAIL: "BUCKET",
  TEXTBOOK: "BOOK",
  DIARY: "NOTEBOOK",
  SMARTPHONE: "PHONE",
  MOBILE: "PHONE",
  TORCH: "FLASHLIGHT",
  LIGHT: "FLASHLIGHT",
  SODA: "CUP_SODA",
  CUP: "CUP_SODA",
  COFFEE: "CUP_SODA",
  DRINK: "CUP_SODA",
  DIP_NET: "NET",
  BUTTERFLY_NET: "NET",
};

const ANIM_ALIASES: Record<string, AutoPropAnimation> = {
  HOVER: "FLOAT",
  BOB: "FLOAT",
  DRIFT: "FLOAT",
  GLOW: "PULSE",
  BEAT: "PULSE",
  HOP: "BOUNCE",
  JUMP: "BOUNCE",
  ROTATE: "SPIN",
  TURN: "SPIN",
  VIBRATE: "SHAKE",
  WIGGLE: "SHAKE",
  STATIC: "NONE",
};

const ROBOTIC_BUBBLE_PATTERNS: readonly RegExp[] = [
  /^cười(?=$|[\s.!?,…:;])/i,
  /^khóc(?=$|[\s.!?,…:;])/i,
  /^đang\s+(đi|chạy|ngồi|đứng|nhìn|nghĩ|suy\s+nghĩ|cười|khóc|ngủ|ăn|uống)(?=$|[\s.!?,…:;])/i,
  /^suy\s+nghĩ(?=$|[\s.!?,…:;])/i,
  /^ngạc\s+nhiên(?=$|[\s.!?,…:;])/i,
  /^sợ\s+quá(?=$|[\s.!?,…:;])/i,
  /^lo\s+lắng(?=$|[\s.!?,…:;])/i,
  /^giật\s+mình(?=$|[\s.!?,…:;])/i,
  /^thở\s+dài(?=$|[\s.!?,…:;])/i,
  /^gật\s+đầu(?=$|[\s.!?,…:;])/i,
  /^lắc\s+đầu(?=$|[\s.!?,…:;])/i,
  /^vui\s+quá\s+đi(?=$|[\s.!?,…:;])/i,
  /^buồn\s+quá\s+đi(?=$|[\s.!?,…:;])/i,
  /^(ha\s*ha+|hi\s*hi+|hu\s*hu+|he\s*he+)[.!?…\s]*$/i,
  /^\*.*\*$/,
  /^\(.*\)$/,
  /^[.!?…\s-]+$/,
];

/**
 * V17.2–V22.5: Lọc bỏ bóng thoại sáo rỗng / mô tả hành động / quá dài (> 10 từ) để giữ lời thoại đời thường tự nhiên (hỗ trợ tự xuống 2 dòng).
 */
export function sanitizeSpeechBubble(rawBubble: unknown): string | undefined {
  if (typeof rawBubble !== "string") return undefined;
  const cleaned = rawBubble
    .trim()
    .replace(/^["'“”]+|["'“”]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return undefined;

  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length > 10) return undefined;

  for (const pattern of ROBOTIC_BUBBLE_PATTERNS) {
    if (pattern.test(cleaned)) return undefined;
  }

  return cleaned.slice(0, 84);
}

const ACTION_POSE_V18_ALIASES: Record<string, ActionPoseV18> = {
  WALK_IN: "WALK",
  STROLL: "WALK",
  RUN_CHASE: "RUN",
  SPRINT: "RUN",
  TURN: "TURN_AROUND",
  LOOK_BACK: "TURN_AROUND",
  CROUCH: "CROUCH_LOOK",
  SQUAT_LOOK: "CROUCH_LOOK",
  INSPECT: "CROUCH_LOOK",
  GRAB: "REACH_GRAB",
  REACH: "REACH_GRAB",
  PICK_UP: "REACH_GRAB",
  POINT_SKY: "POINT_UP",
  IDEA: "POINT_UP",
  POINT: "POINT_FORWARD",
  POINT_AT: "POINT_FORWARD",
  SCRATCH: "SCRATCH_HEAD",
  CONFUSED: "SCRATCH_HEAD",
  SLAP_FOREHEAD: "FACEPALM",
  OH_NO: "FACEPALM",
  JUMP_SHOCK: "JUMP_BACK",
  STARTLE: "JUMP_BACK",
  RECOIL: "JUMP_BACK",
  CELEBRATE: "ARMS_UP_CHEER",
  CHEER: "ARMS_UP_CHEER",
  SIP: "SIP_DRINK",
  DRINK: "SIP_DRINK",
  WRITE: "WRITE_NOTE",
  JOT_DOWN: "WRITE_NOTE",
  FLASHLIGHT_SWEEP: "SWEEP_LIGHT",
  SWEEP: "SWEEP_LIGHT",
  SHINE_LIGHT: "SWEEP_LIGHT",
  PAT: "PAT_SHOULDER",
  COMFORT: "PAT_SHOULDER",
  YAWN: "STRETCH_YAWN",
  STRETCH: "STRETCH_YAWN",
  SLEEP: "LIE_SLEEP",
  SLEEP_BED: "LIE_SLEEP",
  PANIC: "SHIVER_PANIC",
  SHIVER: "SHIVER_PANIC",
  TALK: "TALK_GESTURE",
  SPEAK: "TALK_GESTURE",
  GESTURE: "TALK_GESTURE",
  CHAT: "TALK_GESTURE",
  EXPLAIN_HANDS: "TALK_GESTURE",
  IDLE: "TALK_GESTURE",
  STAND: "TALK_GESTURE",
  STANDING: "TALK_GESTURE",
  NOD: "NOD_SMILE",
  AGREE: "NOD_SMILE",
  SMILE_NOD: "NOD_SMILE",
  CALM_SMILE: "NOD_SMILE",
  LISTEN_SMILE: "NOD_SMILE",
};

function sanitizeActorKeyframe(
  raw: any,
  fallbackX: number,
  fallbackFacing: AutoActorFacing,
  fallbackExpr: AutoActorExpression
): ActorKeyframe {
  const fromPct = Number(clampNum(raw?.fromPct, 0, 1, 0).toFixed(3));
  const rawTo = clampNum(raw?.toPct, fromPct, 1, 1);
  const toPct = Number(Math.max(fromPct, rawTo).toFixed(3));
  const startX = Math.round(clampNum(raw?.startX, 180, 1740, fallbackX));
  const endX = Math.round(clampNum(raw?.endX, 180, 1740, startX));
  const facing = matchEnum(raw?.facing, VALID_ACTOR_FACING, fallbackFacing);
  const defaultPose: ActionPoseV18 = Math.abs(endX - startX) < 10 ? "TALK_GESTURE" : "WALK";
  const pose = matchEnum(raw?.pose, VALID_ACTION_POSES_V18, defaultPose, ACTION_POSE_V18_ALIASES);
  const expression = matchEnum(raw?.expression, VALID_ACTOR_EXPRESSIONS, fallbackExpr, EXPRESSION_ALIASES);
  const handProp = raw?.handProp !== undefined
    ? matchEnum(raw.handProp, VALID_HAND_PROPS, "NONE", HAND_PROP_ALIASES)
    : undefined;
  const shiver = raw?.shiver !== undefined ? Boolean(raw.shiver) : undefined;

  return {
    fromPct,
    toPct,
    startX,
    endX,
    facing,
    pose,
    expression,
    ...(handProp !== undefined ? { handProp } : {}),
    ...(shiver !== undefined ? { shiver } : {}),
  };
}

function sanitizeCamera(raw: any): AutoCameraSpec | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const hasAny =
    raw.fromScale !== undefined ||
    raw.toScale !== undefined ||
    raw.focusX !== undefined ||
    raw.focusY !== undefined;
  if (!hasAny) return undefined;

  return {
    fromScale: Number(clampNum(raw.fromScale, 0.85, 1.6, 1.0).toFixed(3)),
    toScale: Number(clampNum(raw.toScale, 0.85, 1.6, 1.03).toFixed(3)),
    focusX: Math.round(clampNum(raw.focusX, 160, 1760, 960)),
    focusY: Math.round(clampNum(raw.focusY, 120, 920, 520)),
  };
}

export function isValidHexColor(raw: unknown): raw is string {
  return typeof raw === "string" && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(raw.trim());
}

export function sanitizeActorAppearance(raw: unknown): ActorAppearanceSpec | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const r = raw as Record<string, unknown>;
  const out: ActorAppearanceSpec = {};

  if (r.scale !== undefined && r.scale !== null && Number.isFinite(Number(r.scale))) {
    out.scale = Number(clampNum(r.scale, 0.5, 1.4, 1.0).toFixed(3));
  }
  if (r.hairStyle !== undefined && r.hairStyle !== null && String(r.hairStyle).trim() !== "") {
    out.hairStyle = matchEnum(r.hairStyle, VALID_HAIR_STYLES, "NEAT_SHORT");
  }
  if (r.hairColor !== undefined && r.hairColor !== null && String(r.hairColor).trim() !== "") {
    out.hairColor = isValidHexColor(r.hairColor) ? r.hairColor.trim() : "#1E293B";
  }
  if (r.outfitStyle !== undefined && r.outfitStyle !== null && String(r.outfitStyle).trim() !== "") {
    out.outfitStyle = matchEnum(r.outfitStyle, VALID_OUTFIT_STYLES, "STICK");
  }
  if (r.outfitColor !== undefined && r.outfitColor !== null && String(r.outfitColor).trim() !== "") {
    if (isValidHexColor(r.outfitColor)) {
      out.outfitColor = r.outfitColor.trim();
    }
  }
  if (r.glasses !== undefined && r.glasses !== null && String(r.glasses).trim() !== "") {
    out.glasses = matchEnum(r.glasses, VALID_GLASSES_STYLES, "NONE");
  }
  if (r.mustache !== undefined && r.mustache !== null) {
    out.mustache = Boolean(r.mustache);
  }
  if (r.prop !== undefined && r.prop !== null && String(r.prop).trim() !== "") {
    out.prop = matchEnum(r.prop, VALID_APPEARANCE_PROPS, "NONE");
  }

  return Object.keys(out).length > 0 ? out : undefined;
}

function sanitizeActor(raw: any, index: number, totalActors = 2): AutoActorSpec {
  const appearance = sanitizeActorAppearance(raw?.appearance);
  const rawPresetStr = typeof raw?.preset === "string" ? raw.preset.trim() : "";
  const fallbackPreset: AutoActorPreset = appearance && !rawPresetStr ? "CUSTOM" : "BOY";
  const preset = matchEnum(raw?.preset, VALID_ACTOR_PRESETS, fallbackPreset, PRESET_ALIASES);
  const defaultSlot: AutoActorSlot =
    totalActors >= 3
      ? index === 0
        ? "LEFT"
        : index === 1
        ? "CENTER"
        : "RIGHT"
      : index === 0
      ? "LEFT"
      : "RIGHT";
  const slot = matchEnum(raw?.slot, VALID_ACTOR_SLOTS, defaultSlot);
  const defaultFacing: AutoActorFacing = slot === "RIGHT" ? "LEFT" : "RIGHT";
  const facing = matchEnum(raw?.facing, VALID_ACTOR_FACING, defaultFacing);
  const motion = matchEnum(raw?.motion, VALID_ACTOR_MOTIONS, "IDLE_TALK", MOTION_ALIASES);
  const expression = matchEnum(raw?.expression, VALID_ACTOR_EXPRESSIONS, "HAPPY", EXPRESSION_ALIASES);
  const explicitHandProp =
    raw?.handProp !== undefined && String(raw.handProp).trim() !== ""
      ? matchEnum(raw.handProp, VALID_HAND_PROPS, "NONE", HAND_PROP_ALIASES)
      : undefined;
  const handProp: AutoHandProp =
    explicitHandProp && explicitHandProp !== "NONE"
      ? explicitHandProp
      : appearance?.prop && appearance.prop !== "NONE"
      ? appearance.prop
      : explicitHandProp ?? "NONE";
  const bubbleClean = sanitizeSpeechBubble(raw?.bubble);
  const shiver = Boolean(raw?.shiver);
  const seated = Boolean(raw?.seated);
  const lookAtCamera = Boolean(raw?.lookAtCamera);
  const yawning = Boolean(raw?.yawning);
  const groundY =
    raw?.groundY !== undefined && raw?.groundY !== null && Number.isFinite(Number(raw.groundY))
      ? Math.round(clampNum(raw.groundY, 640, 920, 840))
      : undefined;

  const hasBubbleWindow = raw?.bubbleStartPct !== undefined || raw?.bubbleEndPct !== undefined;
  const bubbleStartPct = hasBubbleWindow
    ? Number(clampNum(raw?.bubbleStartPct, 0, 0.95, 0.15).toFixed(3))
    : undefined;
  const bubbleEndPct = hasBubbleWindow
    ? Number(clampNum(raw?.bubbleEndPct, Math.min(1, (bubbleStartPct ?? 0.15) + 0.05), 1, 0.9).toFixed(3))
    : undefined;

  const defaultSlotX = slot === "LEFT" ? 490 : slot === "RIGHT" ? 1390 : 960;
  let timeline: ActorKeyframe[] | undefined;
  if (Array.isArray(raw?.timeline) && raw.timeline.length > 0) {
    timeline = raw.timeline
      .slice(0, 12)
      .map((kf: any) => sanitizeActorKeyframe(kf, defaultSlotX, facing, expression))
      .sort((a: ActorKeyframe, b: ActorKeyframe) => a.fromPct - b.fromPct);
  }

  return {
    preset,
    ...(appearance ? { appearance } : {}),
    slot,
    facing,
    motion,
    expression,
    ...(handProp !== "NONE" ? { handProp } : { handProp: "NONE" }),
    ...(bubbleClean ? { bubble: bubbleClean } : {}),
    ...(bubbleStartPct !== undefined ? { bubbleStartPct } : {}),
    ...(bubbleEndPct !== undefined ? { bubbleEndPct } : {}),
    ...(shiver ? { shiver: true } : {}),
    ...(seated ? { seated: true } : {}),
    ...(lookAtCamera ? { lookAtCamera: true } : {}),
    ...(yawning ? { yawning: true } : {}),
    ...(groundY !== undefined ? { groundY } : {}),
    ...(timeline ? { timeline } : {}),
  };
}

function sanitizeCustomProp(raw: any): AutoCustomPropSpec | null {
  if (!raw || typeof raw !== "object") return null;
  const svgInner = sanitizeSvgInner(raw.svgInner);
  if (!svgInner) return null;

  const label = typeof raw.label === "string" ? raw.label.trim().slice(0, 36) : undefined;
  const x = Math.round(clampNum(raw.x, 100, 1820, 960));
  const y = Math.round(clampNum(raw.y, 120, 820, 460));
  const scale = Number(clampNum(raw.scale, 0.4, 2.4, 1.0).toFixed(2));
  const animation = matchEnum(raw.animation, VALID_PROP_ANIMATIONS, "FLOAT", ANIM_ALIASES);

  return {
    ...(label ? { label } : {}),
    x,
    y,
    scale,
    animation,
    svgInner,
  };
}

function sanitizeLabBoardId(raw: unknown): LabBoardId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_")
    .replace(/[^A-Z0-9_]/g, "")
    .slice(0, 48);
  return norm ? (norm as LabBoardId) : undefined;
}

const VALID_YARD_DETAILS: readonly CountrysideYardDetailId[] = [
  "MOSQUITO_FLY",
  "SCRATCH_SPARK",
  "SWELL_BUMP",
  "ICE_TOWEL",
  "PORCH_FAN",
];

function sanitizeYardDetailId(raw: unknown): CountrysideYardDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_YARD_DETAILS as readonly string[]).includes(norm)
    ? (norm as CountrysideYardDetailId)
    : undefined;
}

const VALID_CLASSROOM_DETAILS: readonly ClassroomDetailId[] = [
  "NONE",
  "DESK_WATER_BOTTLE",
  "CHALK_SCRATCH_WAVE",
  "CHALK_WRITE_45DEG",
  "OUTRO_OPEN_FLOOR",
];
const VALID_KITCHEN_DETAILS: readonly KitchenDetailId[] = [
  "NONE",
  "DINNER_STEAK",
  "FORK_SCRAPE_WAVE",
];
const VALID_LIVING_ROOM_DETAILS: readonly LivingRoomDetailId[] = [
  "NONE",
  "DOG_REST",
  "DOG_YAWN",
  "DAD_PET_DOG",
  "DOG_WAG",
  "CAT_RUG",
  "CAT_ALERT",
  "CAT_STAND",
  "CAT_SOFA",
  "OUTRO_OPEN_FLOOR",
];
const VALID_BALCONY_DETAILS: readonly BalconyDetailId[] = [
  "NONE",
  "CAT_CHAIR_SLIP",
  "CAT_MIDAIR_FLIP",
  "CAT_CUSHION_SIT",
  "CAT_PET_HAPPY",
  "SAFETY_NET_STAND",
  "SAFETY_NET_SIT",
  "OUTRO_OPEN_FLOOR",
];
const VALID_OCEAN_DETAILS: readonly OceanDetailId[] = [
  "NONE",
  "OCTO_CRAWL_REEF",
  "OCTO_SHARK_ARRIVE",
  "OCTO_ROCK_CAMO",
  "OCTO_PROUD_RETURN",
  "OCTO_CORAL_MAGIC",
  "OCTO_SHARK_FRIENDLY",
  "OCTO_OUTRO_WAVE",
  "V24_OCEAN_DAWN_SHARK_OVERHEAD",
  "V24_OCEAN_SHARK_CLOSE_PASS",
  "V24_OCEAN_SHARK_SWIMS_PAST",
  "V24_OCEAN_ROCK_REVEAL_TUOC",
  "V24_OCEAN_MORNING_CRAWL",
  "V24_OCEAN_HARSH_SUN_REEF",
  "V24_OCEAN_LUNCH_HUNT",
  "V24_OCEAN_TERRITORIAL_RIVAL",
  "V24_OCEAN_PEACE_PALE_PASS",
  "V24_OCEAN_BLUE_RING_STOP",
  "V24_OCEAN_ADMIRE_MIMIC",
  "V24_OCEAN_SUNSET_TIRED_CAVE",
  "V24_OCEAN_NIGHT_SLEEP_CAVE",
  "V24_OCEAN_DAWN_WAKE",
  "V24_OCEAN_MORNING_PROUD_GLOW",
  "V24_OCEAN_REEF_HOME_SWIM",
  "V24_OCEAN_ELDER_CHAT",
  "V24_OCEAN_NEW_DAY_FISH",
  "V24_OCEAN_FAST_MORPH_ROCK",
  "V24_OCEAN_ROCK_CUTE_WINK",
  "V24_OCEAN_FINAL_REVEAL_WAVE",
  "V24_EXPLAIN_INTRO_WAVE",
  "V24_EXPLAIN_COLORBLIND_GRAY",
  "V24_EXPLAIN_CAMO_PROUD",
  "V24_EXPLAIN_BLUE_MYSTERY",
  "V24_EXPLAIN_THINKING_CHIN",
  "V24_EXPLAIN_EYES_CLOSED_SENSE",
  "V24_EXPLAIN_LOW_BATTERY",
  "V24_EXPLAIN_NIGHT_DREAM",
  "V24_EXPLAIN_SILENT_TRUTH",
  "V24_EXPLAIN_MOTHER_MEMORY",
  "V24_EXPLAIN_MOTHER_FADE",
  "V24_EXPLAIN_LOOK_UP_LIGHTS",
  "V24_EXPLAIN_OUTRO_CHOICE",
];
export const VALID_FOREST_SEASONS: readonly ForestSeasonId[] = [
  "DEEP_WINTER",
  "AUTUMN",
  "EARLY_WINTER",
  "SPRING_THAW",
  "SUMMER",
];
const VALID_FOREST_DETAILS: readonly ForestDetailId[] = [
  "NONE",
  "FROG_FOREST_B01_FROZEN_STONE",
  "FROG_FOREST_B02_BOOT_NEAR_MISS",
  "FROG_FOREST_B06_SPRING_REVIVE",
  "FROG_FOREST_B09_AUTUMN_PREP",
  "FROG_FOREST_B13_FIRST_FROST",
  "FROG_FOREST_B20_FREEZE_THAW_CYCLE",
  "FROG_FOREST_B28_BLIZZARD",
  "FROG_FOREST_B31_ABSOLUTE_SILENCE",
  "FROG_FOREST_B32_SPRING_SUNLIGHT",
  "FROG_FOREST_B39_RUSH_FORWARD",
  "FROG_FOREST_B42_FIRST_TO_POOL",
  "FROG_FOREST_B44_SAFE_NO_FISH",
  "FROG_FOREST_B45_SPRING_CHORUS",
  "FROG_FOREST_B49_BABIES_ON_LAND",
  "FROG_FOREST_B53_PROUD_WATCH",
  "FROG_FOREST_B54_MOSS_ROCK_REST",
  "FROG_FOREST_B55_LEAVES_FALL_AGAIN",
  "FROG_FOREST_B56_PREPARE_AGAIN",
  "FROG_FOREST_B57_SEE_YOU_SPRING",
  "FROG_FOREST_B58_STILL_ALIVE",
  "V24_FROG_EXPLAIN_B05_NOT_DEAD",
  "V24_FROG_EXPLAIN_B07_NORTH_MAP",
  "V24_FROG_EXPLAIN_B08_SNOWFLAKE_MYSTERY",
  "V24_FROG_EXPLAIN_B10_WATER_NEEDLES",
  "V24_FROG_EXPLAIN_B14_EMBRACE_FREEZE",
  "V24_FROG_EXPLAIN_B17_SLOW_FREEZE",
  "V24_FROG_EXPLAIN_B18_WAIT_HOW",
  "V24_FROG_EXPLAIN_B19_ANTIFREEZE_BREW",
  "V24_FROG_EXPLAIN_B25_HUMAN_VS_FROG",
  "V24_FROG_EXPLAIN_B27_CELL_HYDRATED",
  "V24_FROG_EXPLAIN_B33_THAW_RISK",
  "V24_FROG_EXPLAIN_B36_FIRST_BREATH",
  "V24_FROG_EXPLAIN_B38_CLEANUP_SUGAR",
  "V24_FROG_EXPLAIN_B40_MUD_VS_SURFACE",
  "V24_FROG_EXPLAIN_B41_SHORT_SUMMER",
  "V24_FROG_EXPLAIN_B47_SILENT_RIPPLE",
  "V24_FROG_EXPLAIN_B50_SURVIVAL_70PCT",
  "V24_FROG_EXPLAIN_B51_LIFESPAN_3Y",
  "V24_FROG_EXPLAIN_B52_THREE_WAGERS",
  "V24_FROG_EXPLAIN_B59_TOUGHER_CREATURE",
  "V24_FROG_EXPLAIN_B60_TARDIGRADE_TEASER",
  "V24_FROG_EXPLAIN_B61_TARDIGRADE_SPACE",
  "V24_FROG_EXPLAIN_B62_OUTRO_WAVE",
];
const VALID_HOST_HIGHLIGHTS: readonly HostBoardHighlightId[] = [
  "NONE",
  "LEFT",
  "CENTER",
  "RIGHT",
  "YAWN_TAG",
  "OXYGEN_MYTH",
  "TWO_TYPES",
  "LAUGH_YAWN",
  "NOT_COLD",
  "BRAKE",
  "CRINGE_IMAGINE",
  "EAR_AMPLIFIER",
  "BRAIN_ALARM",
  "MUSIC_TRICK",
  "WHY_IMMUNE",
  "CRINGE_TIPS",
  "CAT_MYSTERY_70Y",
  "CAT_ANGULAR_MOMENTUM",
  "CAT_TAIL_QUESTION",
  "CAT_WARNING_9LIVES",
  "CAT_EXPLORE_OTHER",
  "OCTO_COLORBLIND_PARADOX",
  "OCTO_DREAM_CLOUD",
  "OCTO_BATTERY_DRAIN",
  "SUMMARY",
];

function sanitizeClassroomDetailId(raw: unknown): ClassroomDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_CLASSROOM_DETAILS as readonly string[]).includes(norm)
    ? (norm as ClassroomDetailId)
    : undefined;
}

function sanitizeKitchenDetailId(raw: unknown): KitchenDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_KITCHEN_DETAILS as readonly string[]).includes(norm)
    ? (norm as KitchenDetailId)
    : undefined;
}

function sanitizeLivingRoomDetailId(raw: unknown): LivingRoomDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_LIVING_ROOM_DETAILS as readonly string[]).includes(norm)
    ? (norm as LivingRoomDetailId)
    : undefined;
}

function sanitizeBalconyDetailId(raw: unknown): BalconyDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_BALCONY_DETAILS as readonly string[]).includes(norm)
    ? (norm as BalconyDetailId)
    : undefined;
}

function sanitizeOceanDetailId(raw: unknown): OceanDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_OCEAN_DETAILS as readonly string[]).includes(norm)
    ? (norm as OceanDetailId)
    : undefined;
}

function sanitizeForestSeasonId(raw: unknown): ForestSeasonId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_FOREST_SEASONS as readonly string[]).includes(norm)
    ? (norm as ForestSeasonId)
    : undefined;
}

function sanitizeForestDetailId(raw: unknown): ForestDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_FOREST_DETAILS as readonly string[]).includes(norm)
    ? (norm as ForestDetailId)
    : undefined;
}

const VALID_MOSS_ENVS: readonly MossEnvId[] = [
  "SPACE_ORBIT",
  "MOSS_WET",
  "MOSS_DRY",
  "ANTARCTIC_ICE",
  "MOSS_RAIN",
];
const VALID_MOSS_DETAILS: readonly MossDetailId[] = [
  "NONE",
  "TARDI_MOSS_B01_SPACE_TUN",
  "TARDI_MOSS_B02_SPACE_HAZARDS",
  "TARDI_MOSS_B09_WET_STROLL",
  "TARDI_MOSS_B10_EAT_ALGAE",
  "TARDI_MOSS_B11_SUN_DRIES_MOSS",
  "TARDI_MOSS_B16_SILENT_TUN",
  "TARDI_MOSS_B27_ANTARCTIC_BLOCK",
  "TARDI_MOSS_B34_SNAIL_SHADOW",
  "TARDI_MOSS_B44_WIND_DRIFT",
  "TARDI_MOSS_B47_FIRST_RAIN_DROP",
  "TARDI_MOSS_B48_GLASS_MELTS",
  "TARDI_MOSS_B49_EIGHT_LEGS_MOVE",
  "TARDI_MOSS_B50_EAT_WITH_PEERS",
  "TARDI_MOSS_B53_STRONG_OWN_WAY",
  "TARDI_MOSS_B54_BESIDE_YOU",
  "TARDI_MOSS_B55_HIDDEN_WORLD",
  "V24_TARDI_EXPLAIN_B05_HELLO",
  "V24_TARDI_EXPLAIN_B08_MYSTERY",
  "V24_TARDI_EXPLAIN_B12_DEHYDRATE_DEATH",
  "V24_TARDI_EXPLAIN_B19_WATER_REVIVES",
  "V24_TARDI_EXPLAIN_B20_NO_WATER_ARMOR",
  "V24_TARDI_EXPLAIN_B26_DNA_REPAIR",
  "V24_TARDI_EXPLAIN_B30_NOT_IMMORTAL",
  "V24_TARDI_EXPLAIN_B31_IRONIC_TRUTH",
  "V24_TARDI_EXPLAIN_B35_LOST_TO_SNAIL",
  "V24_TARDI_EXPLAIN_B36_EASY_PREY",
  "V24_TARDI_EXPLAIN_B37_SHIELD_NOT_SWORD",
  "V24_TARDI_EXPLAIN_B38_SPACE_ACCIDENT",
  "V24_TARDI_EXPLAIN_B39_DRY_SAVES_ALL",
  "V24_TARDI_EXPLAIN_B40_THE_COST",
  "V24_TARDI_EXPLAIN_B42_PAUSE_TIME",
  "V24_TARDI_EXPLAIN_B43_LONG_SLEEP",
  "V24_TARDI_EXPLAIN_B45_SLEEP_FOREVER",
  "V24_TARDI_EXPLAIN_B46_LUCKY_WAKE",
  "V24_TARDI_EXPLAIN_B51_500M_YEARS",
  "V24_TARDI_EXPLAIN_B52_5_EXTINCTIONS",
  "V24_TARDI_EXPLAIN_B56_DEFENSE_ONLY",
  "V24_TARDI_EXPLAIN_B57_OPPOSITE_FOE",
  "V24_TARDI_EXPLAIN_B58_MANTIS_SILHOUETTE",
  "V24_TARDI_EXPLAIN_B59_BULLET_PUNCH",
  "V24_TARDI_EXPLAIN_B60_BOILING_BUBBLE",
  "V24_TARDI_EXPLAIN_B61_EP13_BADGE",
  "V24_TARDI_EXPLAIN_B62_OUTRO_WAVE",
];

function sanitizeMossEnvId(raw: unknown): MossEnvId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_MOSS_ENVS as readonly string[]).includes(norm)
    ? (norm as MossEnvId)
    : undefined;
}

function sanitizeMossDetailId(raw: unknown): MossDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_MOSS_DETAILS as readonly string[]).includes(norm)
    ? (norm as MossDetailId)
    : undefined;
}

const VALID_REEF_ENVS: readonly ReefEnvId[] = [
  "REEF_SUNLIT",
  "REEF_HUNTER",
  "CAVITATION_FLASH",
  "BURROW_MOLT",
  "DEEP_TWILIGHT",
];
const VALID_REEF_DETAILS: readonly ReefDetailId[] = [
  "NONE",
  "MANTIS_REEF_B01_BOXER_STARE",
  "MANTIS_REEF_B02_FLASH_PUNCH",
  "MANTIS_REEF_B15_SLINGSHOT_STALK",
  "MANTIS_REEF_B21_SWIVEL_EYES",
  "MANTIS_REEF_B29_TARGET_LOCK",
  "MANTIS_REEF_B33_SEAL_BURROW",
  "MANTIS_REEF_B35_PREDATOR_PASS",
  "MANTIS_REEF_B38_RIVAL_DUEL",
  "MANTIS_REEF_B43_BURROW_DUSK",
  "MANTIS_REEF_B46_DAWN_GUARDIAN",
  "MANTIS_REEF_B47_SHARK_VS_TINY",
  "MANTIS_REEF_B50_QUIET_HOME",
  "MANTIS_REEF_B51_KEEP_DISTANCE",
  "MANTIS_REEF_B52_OCEAN_MYSTERY",
  "V24_MANTIS_EXPLAIN_B05_HELLO",
  "V24_MANTIS_EXPLAIN_B08_MISS_STILL_HIT",
  "V24_MANTIS_EXPLAIN_B16_WHY_NO_BREAK",
  "V24_MANTIS_EXPLAIN_B20_BIOMIMICRY",
  "V24_MANTIS_EXPLAIN_B22_TRINOCULAR_EYE",
  "V24_MANTIS_EXPLAIN_B24_UV_POLARIZED",
  "V24_MANTIS_EXPLAIN_B25_RAINBOW_MYTH",
  "V24_MANTIS_EXPLAIN_B27_BEE_BUTTERFLY",
  "V24_MANTIS_EXPLAIN_B30_CRACKED_TROPHY",
  "V24_MANTIS_EXPLAIN_B31_WEAKEST_MOMENT",
  "V24_MANTIS_EXPLAIN_B36_FRESH_CLUBS",
  "V24_MANTIS_EXPLAIN_B37_LONELY_TERRITORY",
  "V24_MANTIS_EXPLAIN_B39_TAIL_SANDBAG",
  "V24_MANTIS_EXPLAIN_B40_MOTHER_EGGS",
  "V24_MANTIS_EXPLAIN_B41_LIFESPAN_3_6Y",
  "V24_MANTIS_EXPLAIN_B42_BRIGHT_BRIEF",
  "V24_MANTIS_EXPLAIN_B44_TARDI_VS_MANTIS",
  "V24_MANTIS_EXPLAIN_B45_ALL_IN_STRIKE",
  "V24_MANTIS_EXPLAIN_B48_THREE_WONDERS",
  "V24_MANTIS_EXPLAIN_B49_400M_YEARS",
  "V24_MANTIS_EXPLAIN_B53_THIRD_PATH",
  "V24_MANTIS_EXPLAIN_B54_TRANSPARENT_GLOW",
  "V24_MANTIS_EXPLAIN_B55_REVERSE_CLOCK",
  "V24_MANTIS_EXPLAIN_B57_BECOME_BABY",
  "V24_MANTIS_EXPLAIN_B58_INFINITE_LOOP",
  "V24_MANTIS_EXPLAIN_B59_JELLY_MYSTERY",
  "V24_MANTIS_EXPLAIN_B61_WHICH_SIDE",
  "V24_MANTIS_EXPLAIN_B62_OUTRO_WAVE",
];

function sanitizeReefEnvId(raw: unknown): ReefEnvId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_REEF_ENVS as readonly string[]).includes(norm)
    ? (norm as ReefEnvId)
    : undefined;
}

function sanitizeReefDetailId(raw: unknown): ReefDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_REEF_DETAILS as readonly string[]).includes(norm)
    ? (norm as ReefDetailId)
    : undefined;
}

export const VALID_PELAGIC_ENVS: readonly PelagicEnvId[] = [
  "OPEN_PELAGIC",
  "MICRO_ZOOM",
  "SEABED_ROCK",
  "SHIP_BALLAST",
  "PREDATOR_DANGER",
  "BIOLUM_NIGHT",
];

export const VALID_CAMERA_FRAMINGS: readonly CameraFramingId[] = [
  "EXTREME_CLOSEUP",
  "WIDE_OCEAN",
  "TOP_DOWN",
  "OVER_SHOULDER_POV",
  "SPLIT_SCREEN",
  "SILHOUETTE_DRAMATIC",
  "FULL_BLEED_SCIENCE",
];

const VALID_PELAGIC_DETAILS: readonly PelagicDetailId[] = [
  "NONE",
  "JELLY_PELAGIC_B01_CLOSEUP_BELL",
  "JELLY_PELAGIC_B02_WIDE_TINY",
  "JELLY_PELAGIC_B05_TOP_DOWN_MICRO",
  "JELLY_PELAGIC_B08_SHRINK_CLOCK",
  "JELLY_PELAGIC_B09_SINK_CYST",
  "JELLY_PELAGIC_B12_POLYP_SPROUT",
  "JELLY_PELAGIC_B16_SHIP_BALLAST",
  "JELLY_PELAGIC_B18_WINK_DOUBT",
  "JELLY_PELAGIC_B19_PREDATOR_SHADOWS",
  "JELLY_PELAGIC_B21_FISH_LUNGE",
  "JELLY_PELAGIC_B23_SNAIL_APPROACH",
  "JELLY_PELAGIC_B26_NERVE_NET",
  "JELLY_PELAGIC_B28_MIRROR_CLONES",
  "JELLY_PELAGIC_B31_SOLITUDE_SILENT",
  "JELLY_PELAGIC_B32_PLANKTON_HUNT",
  "JELLY_PELAGIC_B33_OCEAN_CURRENT",
  "JELLY_PELAGIC_B35_STORM_DESCENT",
  "JELLY_PELAGIC_B39_BIOLUM_GLOW",
  "JELLY_PELAGIC_B40_ROCK_RIPPLE",
  "JELLY_PELAGIC_B41_BABY_ASCENT",
  "JELLY_PELAGIC_B42_SUNBEAM_RISE",
  "JELLY_PELAGIC_B44_GALAXY_SWARM",
  "JELLY_PELAGIC_B45_WARM_MEMORY",
  "JELLY_PELAGIC_B46_DAWN_DRIFT",
  "JELLY_PELAGIC_B47_SHIFT_TO_LAKE",
  "V24_JELLY_EXPLAIN_B24_LAB_VS_OCEAN",
  "V24_JELLY_EXPLAIN_B34_WARM_VS_COOL",
  "V24_JELLY_EXPLAIN_B36_NOT_HIBERNATION",
  "V24_JELLY_EXPLAIN_B37_FOUR_SURVIVORS",
  "V24_JELLY_EXPLAIN_B38_DEFENSE_ATTACK_RESET",
  "V24_JELLY_EXPLAIN_B43_BALANCE_SCALE",
  "V24_JELLY_EXPLAIN_B48_ERASE_VS_MYSTERY",
  "V24_JELLY_EXPLAIN_B49_REGROW_ORGANS",
  "V24_JELLY_EXPLAIN_B50_MEXICO_LAKE",
  "V24_JELLY_EXPLAIN_B51_AXOLOTL_REVEAL",
  "V24_JELLY_EXPLAIN_B52_REGROW_LIMB",
  "V24_JELLY_EXPLAIN_B53_REGROW_HEART_BRAIN",
  "V24_JELLY_EXPLAIN_B54_NO_SCAR_SCAN",
  "V24_JELLY_EXPLAIN_B55_ENDANGERED",
  "V24_JELLY_EXPLAIN_B57_MEDICINE_KEY",
  "V24_JELLY_EXPLAIN_B59_WHICH_CHOICE",
  "V24_JELLY_EXPLAIN_B60_COMMENT_BADGES",
  "V24_JELLY_EXPLAIN_B61_SUGGEST_NEXT",
  "V24_JELLY_EXPLAIN_B62_OUTRO_WAVE",
];

function sanitizePelagicEnvId(raw: unknown): PelagicEnvId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_PELAGIC_ENVS as readonly string[]).includes(norm)
    ? (norm as PelagicEnvId)
    : undefined;
}

function sanitizePelagicDetailId(raw: unknown): PelagicDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_PELAGIC_DETAILS as readonly string[]).includes(norm)
    ? (norm as PelagicDetailId)
    : undefined;
}

export const VALID_LAKE_ENVS: readonly LakeEnvId[] = [
  "LAKE_SUNLIT",
  "CANAL_MURKY",
  "MICRO_CELL_LAB",
  "AZTEC_TWILIGHT",
  "AQUARIUM_TANK",
  "BIO_GLOW_NIGHT",
];

const VALID_LAKE_DETAILS: readonly LakeDetailId[] = [
  "NONE",
  "AXO_LAKE_B01_CLOSEUP_SMILE",
  "AXO_LAKE_B02_SWIM_BABY",
  "AXO_LAKE_B03_TOP_GILLS",
  "AXO_LAKE_B06_FISH_BITE",
  "AXO_LAKE_B09_BLASTEMA_24H",
  "AXO_LAKE_B14_POSITION_MAP",
  "AXO_LAKE_B19_ETERNAL_BABY",
  "AXO_LAKE_B21_VACUUM_GULP",
  "AXO_LAKE_B22_AQUARIUM_STAR",
  "AXO_LAKE_B24_CHINAMPAS_DUSK",
  "AXO_LAKE_B28_INVASIVE_FISH",
  "AXO_LAKE_B29_SILENT_WATER",
  "AXO_LAKE_B31_CANAL_RESTORE",
  "AXO_LAKE_B33_LOTUS_HOPE",
  "AXO_LAKE_B40_TINY_TEACHER",
  "AXO_LAKE_B41_GENTLE_POWER",
  "AXO_LAKE_B43_WOUNDS_HEAL",
  "AXO_LAKE_B44_MORNING_SMILE",
  "AXO_LAKE_B45_LEAVE_MEXICO",
  "AXO_LAKE_B55_THANK_YOU",
  "AXO_LAKE_B56_DIVE_LOTUS",
  "V24_AXO_EXPLAIN_B13_HUMAN_MACROPHAGES",
  "V24_AXO_EXPLAIN_B17_HEART_REGROW",
  "V24_AXO_EXPLAIN_B18_SPINE_BRAIN",
  "V24_AXO_EXPLAIN_B20_SALAMANDER_VS_AXO",
  "V24_AXO_EXPLAIN_B30_LIFESPAN_5_VS_15",
  "V24_AXO_EXPLAIN_B32_GOOD_NEWS_2025",
  "V24_AXO_EXPLAIN_B36_WHY_HUMANS_CANT",
  "V24_AXO_EXPLAIN_B37_EVOLUTION_SCALE",
  "V24_AXO_EXPLAIN_B38_FIVE_POWERS",
  "V24_AXO_EXPLAIN_B39_THREE_MIRACLES",
  "V24_AXO_EXPLAIN_B42_WATER_DROP_SAVE",
  "V24_AXO_EXPLAIN_B47_THREE_PARTS_PUZZLE",
  "V24_AXO_EXPLAIN_B48_EGG_LAYING_MAMMAL",
  "V24_AXO_EXPLAIN_B49_VENOM_SPUR",
  "V24_AXO_EXPLAIN_B50_ELECTRO_HUNT",
  "V24_AXO_EXPLAIN_B51_UV_GLOW_PLATYPUS",
  "V24_AXO_EXPLAIN_B53_REGROW_OR_UV",
  "V24_AXO_EXPLAIN_B54_PROTECT_BOTH",
  "V24_AXO_EXPLAIN_B57_CHOOSE_COMMENT",
  "V24_AXO_EXPLAIN_B58_MOST_SHOCKING",
  "V24_AXO_EXPLAIN_B59_SUGGEST_NEXT",
  "V24_AXO_EXPLAIN_B60_LIKE_BUTTON",
  "V24_AXO_EXPLAIN_B61_SUBSCRIBE_GOC",
  "V24_AXO_EXPLAIN_B62_OUTRO_WAVE",
];

function sanitizeLakeEnvId(raw: unknown): LakeEnvId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_LAKE_ENVS as readonly string[]).includes(norm)
    ? (norm as LakeEnvId)
    : undefined;
}

function sanitizeLakeDetailId(raw: unknown): LakeDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_LAKE_DETAILS as readonly string[]).includes(norm)
    ? (norm as LakeDetailId)
    : undefined;
}

export const VALID_CREEK_ENVS: readonly CreekEnvId[] = [
  "RIVER_SUNLIT",
  "MUSEUM_1799",
  "DARK_RIVERBED",
  "UV_NIGHT_LAB",
  "RIVERBANK_BURROW",
  "DROUGHT_BASIN",
];

const VALID_CREEK_DETAILS: readonly CreekDetailId[] = [
  "NONE",
  "PLATY_CREEK_B01_CURIOUS_FLOAT",
  "PLATY_CREEK_B02_TOP_SWIM",
  "PLATY_CREEK_B03_MUSEUM_1799",
  "PLATY_CREEK_B06_CLOSEUP_BILL",
  "PLATY_CREEK_B07_DARK_DIVE",
  "PLATY_CREEK_B08_BLIND_RADAR",
  "PLATY_CREEK_B11_SPUR_WARN",
  "PLATY_CREEK_B15_BURROW_EGGS",
  "PLATY_CREEK_B17_MILK_SWEAT",
  "PLATY_CREEK_B20_PUFFED_CHEEKS",
  "PLATY_CREEK_B23_COLD_COAT",
  "PLATY_CREEK_B24_NIGHT_WAIT",
  "PLATY_CREEK_B25_UV_BOOM",
  "PLATY_CREEK_B28_ANCIENT_FERN",
  "PLATY_CREEK_B29_DROUGHT_HOME",
  "PLATY_CREEK_B32_BUSHFIRE_SHELTER",
  "PLATY_CREEK_B33_RESCUE_CREEK",
  "PLATY_CREEK_B35_ONE_OF_A_KIND",
  "PLATY_CREEK_B37_TEAM_INTRO",
  "PLATY_CREEK_B40_DONT_JUDGE",
  "PLATY_CREEK_B41_EVOLUTION_MASTER",
  "PLATY_CREEK_B43_WAIT_RIVAL",
  "PLATY_CREEK_B44_TUNNEL_PORTAL",
  "PLATY_CREEK_B51_SEE_YOU_EP6",
  "PLATY_CREEK_B54_SURPRISE_COMMENT",
  "PLATY_CREEK_B55_THANK_SWIM",
  "PLATY_CREEK_B56_UV_OUTRO",
];

function sanitizeCreekEnvId(raw: unknown): CreekEnvId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_CREEK_ENVS as readonly string[]).includes(norm)
    ? (norm as CreekEnvId)
    : undefined;
}

function sanitizeCreekDetailId(raw: unknown): CreekDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_CREEK_DETAILS as readonly string[]).includes(norm)
    ? (norm as CreekDetailId)
    : undefined;
}

export const VALID_ABYSS_ENVS: readonly AbyssEnvId[] = [
  "TWILIGHT_DEPTHS",
  "OMZ_DEAD_ZONE",
  "MARINE_SNOW_DRIFT",
  "PREDATOR_AMBUSH",
  "NEON_CLOUD_ESCAPE",
  "ANCIENT_OCEAN_FLOOR",
];

const VALID_ABYSS_DETAILS: readonly AbyssDetailId[] = [
  "NONE",
  "VAMP_ABYSS_B01_VELVET_HOVER",
  "VAMP_ABYSS_B02_CLOSEUP_EYES",
  "VAMP_ABYSS_B03_TOP_DOWN_CLOAK",
  "VAMP_ABYSS_B06_LIVING_FOSSIL",
  "VAMP_ABYSS_B09_DARK_VISION",
  "VAMP_ABYSS_B10_OMZ_HOME",
  "VAMP_ABYSS_B14_OMZ_SAFE_GLIDE",
  "VAMP_ABYSS_B15_FILAMENT_FISH",
  "VAMP_ABYSS_B18_GENTLE_EATER",
  "VAMP_ABYSS_B19_PINEAPPLE_AMBUSH",
  "VAMP_ABYSS_B22_NEON_CLOUD",
  "VAMP_ABYSS_B25_STEALTH_LIGHTS",
  "VAMP_ABYSS_B28_LIFECYCLE_TWIST",
  "VAMP_ABYSS_B31_SNOW_CLEANER",
  "VAMP_ABYSS_B32_MICROPLASTIC_GLIDE",
  "VAMP_ABYSS_B34_SAD_EYES_PLASTIC",
  "VAMP_ABYSS_B36_GENTLE_TRUTH",
  "VAMP_ABYSS_B38_TEAM7_NEON",
  "VAMP_ABYSS_B40_WAIT_RIVAL",
  "VAMP_ABYSS_B41_SURFACE_GLOW",
  "VAMP_ABYSS_B47_SEE_YOU_EP8",
  "VAMP_ABYSS_B50_SURPRISE_COMMENT",
  "VAMP_ABYSS_B51_LIKE_SUB_BELL",
  "VAMP_ABYSS_B52_NEON_OUTRO",
];

function sanitizeAbyssEnvId(raw: unknown): AbyssEnvId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_ABYSS_ENVS as readonly string[]).includes(norm)
    ? (norm as AbyssEnvId)
    : undefined;
}

function sanitizeAbyssDetailId(raw: unknown): AbyssDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_ABYSS_DETAILS as readonly string[]).includes(norm)
    ? (norm as AbyssDetailId)
    : undefined;
}

export const VALID_FOREST_FLOOR_ENVS: readonly ForestFloorEnvId[] = [
  "SUNLIT_FOREST_FLOOR",
  "NIGHT_UNDERGROWTH",
  "PREDATOR_STANDOFF",
  "BLAST_SMOKE_ZONE",
  "TOAD_SWAMP_EDGE",
  "BIOMIMICRY_LAB",
];

const VALID_FOREST_FLOOR_DETAILS: readonly ForestFloorDetailId[] = [
  "NONE",
  "BEETLE_B01_GUARD_INTRO",
  "BEETLE_B02_TOP_DOWN_SPRINT",
  "BEETLE_B05_SPIDER_STANDOFF",
  "BEETLE_B10_CANNON_BLAST",
  "BEETLE_B11_WHY_NO_BURN",
  "BEETLE_B15_CLOSEUP_TURRET",
  "BEETLE_B18_TOAD_AMBUSH",
  "BEETLE_B22_TOAD_ESCAPE",
  "BEETLE_B23_MIT_BLUEPRINT",
  "BEETLE_B26_CROP_GUARDIAN",
  "BEETLE_B27_EMOTIONAL_THREAT",
  "BEETLE_B30_SMALL_BUT_MIGHTY",
  "BEETLE_B32_TEAM7_BLAST",
  "BEETLE_B34_WAIT_EP8",
  "BEETLE_B35_EMERALD_PORTAL",
  "BEETLE_B41_SEE_YOU_EP8",
  "BEETLE_B44_COMMENT_GLOW",
  "BEETLE_B45_LIKE_SUB_BELL",
  "BEETLE_B46_WARM_OUTRO",
];

function sanitizeForestFloorEnvId(raw: unknown): ForestFloorEnvId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_FOREST_FLOOR_ENVS as readonly string[]).includes(norm)
    ? (norm as ForestFloorEnvId)
    : undefined;
}

function sanitizeForestFloorDetailId(raw: unknown): ForestFloorDetailId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_FOREST_FLOOR_DETAILS as readonly string[]).includes(norm)
    ? (norm as ForestFloorDetailId)
    : undefined;
}

function sanitizeCameraFramingId(raw: unknown): CameraFramingId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_CAMERA_FRAMINGS as readonly string[]).includes(norm)
    ? (norm as CameraFramingId)
    : undefined;
}

function sanitizeHostBoardHighlightId(raw: unknown): HostBoardHighlightId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_HOST_HIGHLIGHTS as readonly string[]).includes(norm)
    ? (norm as HostBoardHighlightId)
    : undefined;
}

const VALID_BOARD_THEMES: readonly HostBoardTheme[] = ["LAB_WHITEBOARD", "NATURE_FIELD_BOARD"];
const VALID_SFX_CUES: readonly AutoSfxCueId[] = [
  "pop",
  "whoosh_in",
  "whoosh_out",
  "ding",
  "alert",
  "headline_pop",
  "tick",
  "heartbeat",
  "sparkle",
  "none",
];

function sanitizeHostBoardTheme(raw: unknown): HostBoardTheme | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_BOARD_THEMES as readonly string[]).includes(norm)
    ? (norm as HostBoardTheme)
    : undefined;
}

function sanitizeAutoSfxCueId(raw: unknown): AutoSfxCueId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toLowerCase().replace(/[\s-]+/g, "_");
  return (VALID_SFX_CUES as readonly string[]).includes(norm)
    ? (norm as AutoSfxCueId)
    : undefined;
}

function sanitizeStoryMode(raw: unknown): StoryMode | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_STORY_MODES as readonly string[]).includes(norm)
    ? (norm as StoryMode)
    : undefined;
}

function sanitizeExplainerPalette(raw: unknown): ExplainerPaletteId | undefined {
  if (typeof raw !== "string") return undefined;
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, "_");
  return (VALID_EXPLAINER_PALETTES as readonly string[]).includes(norm)
    ? (norm as ExplainerPaletteId)
    : undefined;
}

function sanitizeKineticHeadline(raw: unknown): KineticHeadlineSpec | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as Record<string, unknown>;
  const text = typeof obj.text === "string" ? obj.text.trim().slice(0, 64) : "";
  if (!text) return undefined;

  const rawTone = typeof obj.tone === "string" ? obj.tone.trim().toUpperCase() : "";
  const tone = (VALID_KINETIC_HEADLINE_TONES as readonly string[]).includes(rawTone)
    ? (rawTone as KineticHeadlineTone)
    : undefined;

  const subText =
    typeof obj.subText === "string" && obj.subText.trim()
      ? obj.subText.trim().slice(0, 84)
      : undefined;

  const rawPos = typeof obj.position === "string" ? obj.position.trim().toUpperCase().replace(/[\s-]+/g, "_") : "";
  const position = (VALID_KINETIC_HEADLINE_POSITIONS as readonly string[]).includes(rawPos)
    ? (rawPos as KineticHeadlinePosition)
    : undefined;

  const delayFrames =
    obj.delayFrames !== undefined && obj.delayFrames !== null && Number.isFinite(Number(obj.delayFrames))
      ? Math.max(0, Math.min(90, Math.round(Number(obj.delayFrames))))
      : undefined;

  const tiltDeg =
    obj.tiltDeg !== undefined && obj.tiltDeg !== null && Number.isFinite(Number(obj.tiltDeg))
      ? Number(clampNum(obj.tiltDeg, -12, 12, -2).toFixed(1))
      : undefined;

  return {
    text,
    ...(tone ? { tone } : {}),
    ...(subText ? { subText } : {}),
    ...(position ? { position } : {}),
    ...(delayFrames !== undefined ? { delayFrames } : {}),
    ...(tiltDeg !== undefined ? { tiltDeg } : {}),
  };
}

/**
 * Chuẩn hóa, tự sửa enum sai lệch và làm sạch tuyệt đối kịch bản JSON từ AI thành AutoEpisodeSpec hợp lệ 100%.
 */
export function sanitizeAndValidateEpisode(rawJson: unknown, fallbackTopic = "Chuyện Khoa Học Đời Sống"): AutoEpisodeSpec {
  const root: any = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
  if (!root || typeof root !== "object") {
    throw new Error("Episode JSON không hợp lệ (không phải object).");
  }

  const rawTitle = typeof root.title === "string" && root.title.trim() ? root.title.trim() : fallbackTopic;
  const rawSlug = typeof root.slug === "string" && root.slug.trim() ? slugifyVietnamese(root.slug) : slugifyVietnamese(rawTitle);
  const episodeStoryMode = sanitizeStoryMode(root.storyMode);
  const episodeBgmEnabled = typeof root.bgmEnabled === "boolean" ? root.bgmEnabled : undefined;
  const hideStoryChapterBanner =
    episodeStoryMode === "ANIMAL_POV" || episodeStoryMode === "HUMAN_ANIMAL_POV";
  const episodeLabBoard = sanitizeLabBoardId(root.labBoard);
  const episodeBoardTheme = sanitizeHostBoardTheme(root.boardTheme);
  const episodeSfxEnabled = typeof root.sfxEnabled === "boolean" ? root.sfxEnabled : undefined;
  const rawBeats: any[] = Array.isArray(root.beats) ? root.beats : [];
  if (rawBeats.length === 0) {
    throw new Error("Episode JSON phải chứa ít nhất 1 beat trong mảng beats[].");
  }

  const sanitizedBeats: AutoEpisodeBeat[] = rawBeats.map((rb, idx) => {
    const id = typeof rb?.id === "string" && rb.id.trim() ? rb.id.trim() : `beat_${String(idx + 1).padStart(2, "0")}`;
    const text = String(rb?.text ?? rb?.narrationText ?? "").trim() || `Phân cảnh số ${idx + 1}.`;
    const ttsText = String(rb?.ttsText ?? text).trim() || text;
    const actTitle = typeof rb?.actTitle === "string" && rb.actTitle.trim() ? rb.actTitle.trim().slice(0, 64) : undefined;
    const explicitlyBlankBanner =
      typeof rb?.chapterBanner === "string" && rb.chapterBanner.trim() === "";
    const rawChapterBanner =
      typeof rb?.chapterBanner === "string" && rb.chapterBanner.trim()
        ? rb.chapterBanner.trim().slice(0, 64)
        : undefined;
    const rawHeaderTitle =
      typeof rb?.headerTitle === "string" && rb.headerTitle.trim()
        ? rb.headerTitle.trim().slice(0, 64)
        : undefined;
    // V20.0–V20.1 & V24.0: Đồng bộ chapterBanner <-> headerTitle; tự động ẩn banner HỒI X khi storyMode là ANIMAL_POV / HUMAN_ANIMAL_POV
    const chapterBanner =
      explicitlyBlankBanner || hideStoryChapterBanner ? undefined : rawChapterBanner ?? rawHeaderTitle;
    const headerTitle =
      explicitlyBlankBanner || hideStoryChapterBanner ? undefined : rawHeaderTitle ?? rawChapterBanner;

    const stageType = matchEnum(rb?.stageType, VALID_STAGE_TYPES, "SIMPLE_GRASS_FIELD", STAGE_ALIASES);
    const labBoard =
      sanitizeLabBoardId(rb?.labBoard) ??
      (stageType === "SCIENCE_LAB_ROOM" || stageType === "HOST_EXPLAIN_OVERLAY" ? episodeLabBoard : undefined);
    const yardDetail = sanitizeYardDetailId(rb?.yardDetail);
    const classroomDetail = sanitizeClassroomDetailId(rb?.classroomDetail);
    const kitchenDetail = sanitizeKitchenDetailId(rb?.kitchenDetail);
    const livingRoomDetail = sanitizeLivingRoomDetailId(rb?.livingRoomDetail);
    const balconyDetail = sanitizeBalconyDetailId(rb?.balconyDetail);
    const oceanDetail = sanitizeOceanDetailId(rb?.oceanDetail);
    const forestSeason = sanitizeForestSeasonId(rb?.forestSeason ?? rb?.season);
    const forestDetail = sanitizeForestDetailId(rb?.forestDetail ?? rb?.frogDetail);
    const mossEnv = sanitizeMossEnvId(rb?.mossEnv ?? rb?.env);
    const mossDetail = sanitizeMossDetailId(rb?.mossDetail ?? rb?.tardiDetail);
    const reefEnv = sanitizeReefEnvId(rb?.reefEnv ?? rb?.env);
    const reefDetail = sanitizeReefDetailId(rb?.reefDetail ?? rb?.mantisDetail);
    const pelagicEnv = sanitizePelagicEnvId(rb?.pelagicEnv ?? rb?.env);
    const pelagicDetail = sanitizePelagicDetailId(rb?.pelagicDetail ?? rb?.jellyDetail);
    const lakeEnv = sanitizeLakeEnvId(rb?.lakeEnv ?? rb?.env);
    const lakeDetail = sanitizeLakeDetailId(rb?.lakeDetail ?? rb?.axoDetail);
    const creekEnv = sanitizeCreekEnvId(rb?.creekEnv ?? rb?.env);
    const creekDetail = sanitizeCreekDetailId(rb?.creekDetail ?? rb?.platyDetail);
    const abyssEnv = sanitizeAbyssEnvId(rb?.abyssEnv ?? rb?.env);
    const abyssDetail = sanitizeAbyssDetailId(rb?.abyssDetail ?? rb?.vampDetail);
    const forestFloorEnv = sanitizeForestFloorEnvId(rb?.forestFloorEnv ?? rb?.env);
    const forestFloorDetail = sanitizeForestFloorDetailId(rb?.forestFloorDetail ?? rb?.beetleDetail);
    const cameraFraming = sanitizeCameraFramingId(rb?.cameraFraming);
    const oceanBubble =
      typeof rb?.oceanBubble === "string" && rb.oceanBubble.trim()
        ? rb.oceanBubble.trim().slice(0, 96)
        : undefined;
    const oceanSpeaker: "OCTOPUS" | "SHARK" | undefined =
      typeof rb?.oceanSpeaker === "string" && rb.oceanSpeaker.trim().toUpperCase() === "SHARK"
        ? "SHARK"
        : typeof rb?.oceanSpeaker === "string" && rb.oceanSpeaker.trim().toUpperCase() === "OCTOPUS"
        ? "OCTOPUS"
        : undefined;
    const overlayMode =
      normalizeUpperKey(rb?.overlayMode) === "HOST_EXPLAIN" || stageType === "HOST_EXPLAIN_OVERLAY"
        ? ("HOST_EXPLAIN" as const)
        : undefined;
    const freezeStage =
      typeof rb?.freezeStage === "string" && rb.freezeStage.trim()
        ? matchEnum(rb.freezeStage, VALID_STAGE_TYPES, "SCHOOL_CLASSROOM", STAGE_ALIASES)
        : undefined;
    const freezeFrame =
      rb?.freezeFrame !== undefined && rb?.freezeFrame !== null && Number.isFinite(Number(rb.freezeFrame))
        ? Math.max(0, Math.round(Number(rb.freezeFrame)))
        : undefined;
    const hostBoardHighlight = sanitizeHostBoardHighlightId(rb?.hostBoardHighlight);
    const boardTheme =
      sanitizeHostBoardTheme(rb?.boardTheme) ??
      (overlayMode ? episodeBoardTheme : undefined);
    const natureBoardTitle =
      typeof rb?.natureBoardTitle === "string" && rb.natureBoardTitle.trim()
        ? rb.natureBoardTitle.trim().slice(0, 72)
        : undefined;
    const sfxCue = sanitizeAutoSfxCueId(rb?.sfxCue);
    const kineticHeadline = sanitizeKineticHeadline(rb?.kineticHeadline);
    const timeBadge =
      typeof rb?.timeBadge === "string" && rb.timeBadge.trim()
        ? rb.timeBadge.trim().slice(0, 32)
        : undefined;
    const explainerPalette = sanitizeExplainerPalette(rb?.explainerPalette ?? rb?.cleanTheme);
    const beatStoryMode = sanitizeStoryMode(rb?.storyMode) ?? (episodeStoryMode && episodeStoryMode !== "CLASSIC_HOST" ? episodeStoryMode : undefined);
    const flashback = rb?.flashback === true ? true : undefined;
    const timeOfDay = matchEnum(rb?.timeOfDay, VALID_TIME_OF_DAY, "DAY");
    const weather = matchEnum(rb?.weather, VALID_WEATHER, "CLEAR");
    const defaultTransition: AutoTransitionIn = idx === 0 ? "CUT" : "CROSSFADE";
    const transitionIn = matchEnum(rb?.transitionIn, VALID_TRANSITION_IN, defaultTransition);
    const transitionFrames =
      transitionIn === "CUT" ? 0 : Math.round(clampNum(rb?.transitionFrames, 0, 60, 30));
    const pauseAfterSec = Number(clampNum(rb?.pauseAfterSec, 0.1, 1.5, 0.4).toFixed(2));
    const defaultMood: AutoBgmMood =
      idx >= Math.floor(rawBeats.length * 0.75)
        ? "BGM_WARM_OUTRO"
        : idx >= Math.floor(rawBeats.length * 0.5)
        ? "BGM_TENSE_PULSE"
        : "BGM_STORY_CALM";
    const bgmMood = matchEnum(rb?.bgmMood, VALID_BGM_MOOD, defaultMood);
    const voiceTone = rb?.voiceTone
      ? matchEnum(rb.voiceTone, VALID_VOICE_TONE, "CALM_STORY")
      : bgmMood === "BGM_TENSE_PULSE" || bgmMood === "TENSE"
      ? "TENSE_CLIMAX"
      : idx === 0
      ? "HOOK_INTRIGUE"
      : bgmMood === "BGM_WARM_OUTRO" || bgmMood === "EMOTIONAL"
      ? "SLOW_EMOTIONAL"
      : "CALM_STORY";

    // V18.3: Hỗ trợ tối đa 3 nhân vật cùng lúc trên sân khấu (vd: hai ông cháu đi gặp bác sĩ)
    const rawActors = Array.isArray(rb?.actors) ? rb.actors.slice(0, 3) : [];
    const actors = rawActors.map((a: any, aIdx: number) => sanitizeActor(a, aIdx, rawActors.length));

    // V17.2: Ưu tiên visualProp chuẩn 16 mẫu vector 60fps; nếu JSON cũ có customProps.label thì tự ánh xạ sang visualProp và BỎ hẳn svgInner thô
    let visualProp: AutoPropId = matchEnum(rb?.visualProp, VALID_AUTO_PROP_IDS, "NONE", VISUAL_PROP_ALIASES);
    if (visualProp === "NONE" && Array.isArray(rb?.customProps) && rb.customProps.length > 0) {
      const legacyLabel = String(rb.customProps[0]?.label || "");
      visualProp = inferVisualPropFromLegacyLabel(legacyLabel);
    }

    let callout: AutoCalloutSpec | undefined;
    if (rb?.callout && typeof rb.callout === "object" && typeof rb.callout.text === "string" && rb.callout.text.trim()) {
      callout = {
        text: rb.callout.text.trim().slice(0, 56),
        x: rb.callout.x !== undefined ? Math.round(clampNum(rb.callout.x, 180, 1740, 960)) : undefined,
        y: rb.callout.y !== undefined ? Math.round(clampNum(rb.callout.y, 130, 760, 230)) : undefined,
      };
    }

    const rawVisualCode = typeof rb?.customVisual === "string" && rb.customVisual.trim()
      ? rb.customVisual.trim()
      : typeof rb?.visualId === "string" && rb.visualId.trim()
      ? rb.visualId.trim()
      : typeof rb?.visualCode === "string" && rb.visualCode.trim()
      ? rb.visualCode.trim()
      : "";
    const customVisual = rawVisualCode ? rawVisualCode.slice(0, 80) : undefined;
    const rawStepVal = rb?.visualStep !== undefined && rb?.visualStep !== null ? rb.visualStep : rb?.step;
    const visualStep =
      rawStepVal !== undefined &&
      rawStepVal !== null &&
      typeof rawStepVal !== "boolean" &&
      String(rawStepVal).trim() !== "" &&
      Number.isFinite(Number(rawStepVal))
        ? Math.max(0, Math.round(Number(rawStepVal)))
        : undefined;
    const fullScreenVisual =
      typeof rb?.fullScreenVisual === "boolean" ? rb.fullScreenVisual : undefined;

    const camera = sanitizeCamera(rb?.camera);

    return {
      id,
      ...(actTitle ? { actTitle } : {}),
      ...(headerTitle ? { headerTitle } : {}),
      ...(chapterBanner ? { chapterBanner } : {}),
      text,
      ttsText,
      stageType,
      ...(labBoard ? { labBoard } : {}),
      ...(yardDetail ? { yardDetail } : {}),
      ...(classroomDetail && classroomDetail !== "NONE" ? { classroomDetail } : {}),
      ...(kitchenDetail && kitchenDetail !== "NONE" ? { kitchenDetail } : {}),
      ...(livingRoomDetail && livingRoomDetail !== "NONE" ? { livingRoomDetail } : {}),
      ...(balconyDetail && balconyDetail !== "NONE" ? { balconyDetail } : {}),
      ...(oceanDetail && oceanDetail !== "NONE" ? { oceanDetail } : {}),
      ...(forestSeason ? { forestSeason } : {}),
      ...(forestDetail && forestDetail !== "NONE" ? { forestDetail } : {}),
      ...(mossEnv ? { mossEnv } : {}),
      ...(mossDetail && mossDetail !== "NONE" ? { mossDetail } : {}),
      ...(reefEnv ? { reefEnv } : {}),
      ...(reefDetail && reefDetail !== "NONE" ? { reefDetail } : {}),
      ...(pelagicEnv ? { pelagicEnv } : {}),
      ...(pelagicDetail && pelagicDetail !== "NONE" ? { pelagicDetail } : {}),
      ...(lakeEnv ? { lakeEnv } : {}),
      ...(lakeDetail && lakeDetail !== "NONE" ? { lakeDetail } : {}),
      ...(creekEnv ? { creekEnv } : {}),
      ...(creekDetail && creekDetail !== "NONE" ? { creekDetail } : {}),
      ...(abyssEnv ? { abyssEnv } : {}),
      ...(abyssDetail && abyssDetail !== "NONE" ? { abyssDetail } : {}),
      ...(forestFloorEnv ? { forestFloorEnv } : {}),
      ...(forestFloorDetail && forestFloorDetail !== "NONE" ? { forestFloorDetail } : {}),
      ...(cameraFraming ? { cameraFraming } : {}),
      ...(oceanBubble ? { oceanBubble } : {}),
      ...(oceanSpeaker ? { oceanSpeaker } : {}),
      ...(overlayMode ? { overlayMode } : {}),
      ...(freezeStage ? { freezeStage } : {}),
      ...(freezeFrame !== undefined ? { freezeFrame } : {}),
      ...(hostBoardHighlight && hostBoardHighlight !== "NONE" ? { hostBoardHighlight } : {}),
      ...(boardTheme ? { boardTheme } : {}),
      ...(natureBoardTitle ? { natureBoardTitle } : {}),
      ...(sfxCue ? { sfxCue } : {}),
      ...(beatStoryMode ? { storyMode: beatStoryMode } : {}),
      ...(kineticHeadline ? { kineticHeadline } : {}),
      ...(timeBadge ? { timeBadge } : {}),
      ...(explainerPalette ? { explainerPalette } : {}),
      ...(flashback ? { flashback: true } : {}),
      timeOfDay,
      weather,
      transitionIn,
      transitionFrames,
      pauseAfterSec,
      bgmMood,
      voiceTone,
      visualProp,
      ...(customVisual ? { customVisual } : {}),
      ...(visualStep !== undefined ? { visualStep } : {}),
      ...(fullScreenVisual !== undefined ? { fullScreenVisual } : {}),
      ...(camera ? { camera } : {}),
      actors,
      customProps: [], // V17.2: Khóa rỗng mảng customProps SVG thô của AI để không bao giờ xuất hiện hình vuông/tròn lỗi
      ...(callout ? { callout } : {}),
    };
  });

  return {
    title: rawTitle,
    slug: rawSlug,
    ...(typeof root.topic === "string" && root.topic.trim() ? { topic: root.topic.trim() } : { topic: fallbackTopic }),
    ...(episodeStoryMode ? { storyMode: episodeStoryMode } : {}),
    ...(episodeBgmEnabled !== undefined ? { bgmEnabled: episodeBgmEnabled } : {}),
    ...(episodeLabBoard ? { labBoard: episodeLabBoard } : {}),
    ...(episodeBoardTheme ? { boardTheme: episodeBoardTheme } : {}),
    ...(episodeSfxEnabled !== undefined ? { sfxEnabled: episodeSfxEnabled } : {}),
    beats: sanitizedBeats,
  };
}
