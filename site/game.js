import * as Phaser from "./phaser.esm.min.js";

const assetUrl = (relativePath) => new URL(relativePath, import.meta.url).href;

const games = new WeakMap();
const playerYRatio = 0.88;
const horizonRatio = 0.47;
const speedDisplayMultiplier = 4;
const startingSpeed = 90 / speedDisplayMultiplier;
const roadSequenceReferenceSpeed = 10;
const speedometerMaximumKmh = 400;
const baseMaximumSpeedKmh = 190;
const stageMaximumSpeedIncreaseKmh = 5;
const truckAccelerationRate = 0.064;
const coastingDecelerationRate = 0.025;
const brakingDecelerationRate = 0.24;
const nearMissBoostDuration = 180;
const nearMissAnnouncementDuration = nearMissBoostDuration;
const nearMissOverspeedDecayDelay = 60;
const nearMissMaximumSpeedBonusKmh = 10;
const nearMissMaximumBonusCombo = 20;
const nearMissOverspeedDecayRate = 0.09;
const nearMissAccelerationMultiplier = 1.12;
const nearMissMaximumAccelerationMultiplier = 1.55;
const nearMissDetectionPadding = 144;
const offRoadSlowdownOverlapThreshold = 0.2;
const maximumOffRoadDecelerationRate = 0.34;
const firstAccelerationLimit = 100 / speedDisplayMultiplier;
const secondAccelerationLimit = 200 / speedDisplayMultiplier;
const trafficSpawnScale = 20;
const trafficTurnSpriteSize = 192;
const oncomingTrafficTurnSpriteColumns = 7;
const oncomingTrafficTurnFrameMultiplier = 1.5;
const heroTruckTurnSpriteSize = 512;
const heroTruckSpriteColumns = 16;
const heroTruckSpriteCellInset = 6;
const heroTruckAngleFrameCount = 31;
const heroTruckMaximumAngleDegrees = 38;
const heroTruckMaximumRoadHeadingDegrees = 61;
const trafficCornerHeadingDegreesPerFrame = 26;
const spriteCellInset = 3;
const heroTruckContentBaselineRatio = (452 - heroTruckSpriteCellInset) / (heroTruckTurnSpriteSize - heroTruckSpriteCellInset * 2);
const nearVehicleSize = 148;
const trafficSpriteGroundClearanceRatio = 0.01;
const heroTruckLaneSizeRatio = 1.5625;
const heroTruckRenderScale = 1.1;
const heroTruckCollisionWidthRatio = 0.36;
const heroTruckColourFilter = "brightness(1.34) contrast(1.32) saturate(1.26)";
const vehicleCollisionMinimumHorizontalOverlapRatio = 0.12;
const trafficLaneSizeRatio = 0.68 * (190 / 256) / (172 / 192);
const trafficMaximumProjectionDepth = 2.1;
const dashboardColors = {
    background: 0x070b16,
    bezel: 0x1b2734,
    accent: 0x34f5ff,
    tick: 0x8ca0ad,
    needle: 0xffb000,
    hub: 0xdce9ef
};
const phaserFilterOverscan = 64;
const biomeTransitionDuration = 240;
const celestialTransitionDuration = 1200;
const sunriseDuration = celestialTransitionDuration * 3;
const sunriseHorizonHeightRatio = horizonRatio + 0.15;
const sunriseBaseMaximumHeightRatio = horizonRatio - 0.14;
const sunriseConsecutiveStageHeightIncreaseRatio = 0.025;
const sunriseMaximumHeightRatio = 0.16;
const manualSteeringStrength = 0.3024;
const lateralSteeringResponse = 0.16;
const maxLateralMovementPerFrame = 15.1;
const outsideCornerPullStrength = 0.075;
const roadHorizonCurveScale = 0.13;
const roadForegroundCurveRetention = 0.32;
const roadSequenceSpeedScale = 0.2;
const initialStraightDuration = 600;
const minimumStraightDuration = 720;
const maximumStraightDuration = 1080;
const cornerExitTransitionDuration = 2600;
const roadCornerProfiles = [
    { name: "subtle", curve: 0.34, minimumDuration: 300, maximumDuration: 460, transitionDuration: 2800 },
    { name: "long", curve: 0.75, minimumDuration: 760, maximumDuration: 1080, transitionDuration: 3600 },
    { name: "sharp", curve: 1.2, minimumDuration: 300, maximumDuration: 460, transitionDuration: 2600 },
    { name: "hairpin", curve: 1.45, minimumDuration: 360, maximumDuration: 560, transitionDuration: 3000 },
    { name: "sweep", curve: 0.62, minimumDuration: 520, maximumDuration: 740, transitionDuration: 3200 }
];
const trafficLaneCount = 6;
const heroTruckRoadLineHeadingDegrees = [61, 42, 13, 0, -13, -42, -61];
const heroTruckLaneHeadingDegrees = heroTruckRoadLineHeadingDegrees
    .slice(0, trafficLaneCount)
    .map((heading, lane) => (heading + heroTruckRoadLineHeadingDegrees[lane + 1]) / 2);
const sameDirectionLaneCount = 3;
const startingPlayerLane = 3;
const trafficLaneSpawnWeights = [1, 3, 6, 6, 3, 1];
const sameDirectionLaneSpeeds = [90, 105, 130];
const oncomingTrafficClosingSpeedScale = 0.55;
const trafficDirectionSame = "same";
const trafficDirectionOncoming = "oncoming";
const weatherClear = "clear";
const weatherRain = "rain";
const weatherStorm = "storm";
const weatherThunderstorm = "thunderstorm";
const weatherRainDensityMultipliers = {
    [weatherClear]: 0,
    [weatherRain]: 1,
    [weatherStorm]: 5,
    [weatherThunderstorm]: 10
};
const stageAnnouncementDuration = 240;
const stageAnnouncementYRatio = 0.22;
const nearMissAnnouncementYRatio = 0.38;
const urgentTimeThresholdSeconds = 10;
const initialStageTimeSeconds = 40;
const stageTimeBonusBaseSeconds = 34;
const stageTimeBonusReductionPerStage = 1;
const stageTimeBonusMinimumSeconds = 30;
const stageBarrierMaximumPopulation = 2000000;
const stageBarrierSpawnChance = 0.45;
const stageBarrierCollisionWidthRatio = 0.18;
const stageBarrierWarningMarkerSpacing = 0.28;
const midStageBarrierSpawnChance = 0.34;
const midStageBarrierWarningLeadDistance = 9000;
const skyTrafficMinimumDelay = 900;
const skyTrafficMaximumDelay = 2400;
const roadsideBandPositions = [0.08, 0.16, 0.28, 0.46, 0.72, 1.05];
const roadsideBandWeights = [9, 7, 5, 3, 2, 1];
const roadsideItemLimit = 264;
const initialRoadsideItemCount = 216;
const roadsideSpawnBatchSize = 3;
const groundDebrisItemLimit = 1800;
const initialGroundDebrisItemCount = 1500;
const groundDebrisSpawnPerFrame = 6;
const groundDebrisHorizonSpawnDepth = 0.18;
const groundDebrisMinimumLateralPosition = 0.035;
const groundDebrisMaximumLateralPosition = 1.1;
const groundDebrisLateralDistributionExponent = 2.1;
const roadsideSpriteVariantCount = 10;
const roadsideRareFrequency = 30;
const roadsideSceneryScale = 1.75;
const roadsideHorizonProjectionDepth = 0.02;
const roadsideScaleDepthExponent = 1.75;
const roadPerspectiveDistanceScale = 3700;
// Divider edges must project at the same world-distance rate as lane dashes.
const stageBarrierProjectionDistance = roadPerspectiveDistanceScale;
const roadMarkerWorldSpacing = 0.085;
const roadMarkerHorizonWorldLength = 0.014;
const roadMarkerNearWorldLength = 0.07;
const roadMarkerMaximumDepth = 1.18;
const perspectiveDepthExponent = 2.5;
const roadsideMaximumWorldOffsetRatio = 7.2;
const roadsideWorldOffsetExponent = 1.8;
const beachShorelineOffsetRatio = 0.82;
const beachRoadsideLandBufferLimit = 0.2;
const cloudTextureVerticalPaddingScale = 224 / 192;
const cloudScaleMultiplier = 1.16;
const cloudOpacityMultiplier = 1.58;
const cloudProfiles = [
    { start: 0.03, y: 0.10, width: 0.11, height: 0.026, speed: 0.021, alpha: 0.36, variant: "cirrus" },
    { start: 0.10, y: 0.19, width: 0.08, height: 0.046, speed: 0.042, alpha: 0.54, variant: "cumulus" },
    { start: 0.17, y: 0.30, width: 0.10, height: 0.038, speed: 0.031, alpha: 0.41, variant: "puffbank" },
    { start: 0.25, y: 0.14, width: 0.15, height: 0.028, speed: 0.017, alpha: 0.34, variant: "wispy" },
    { start: 0.33, y: 0.24, width: 0.07, height: 0.056, speed: 0.052, alpha: 0.6, variant: "cumulus" },
    { start: 0.41, y: 0.08, width: 0.09, height: 0.022, speed: 0.025, alpha: 0.31, variant: "cirrus" },
    { start: 0.48, y: 0.34, width: 0.13, height: 0.034, speed: 0.02, alpha: 0.4, variant: "layered" },
    { start: 0.56, y: 0.16, width: 0.105, height: 0.047, speed: 0.036, alpha: 0.5, variant: "puffbank" },
    { start: 0.64, y: 0.27, width: 0.065, height: 0.052, speed: 0.061, alpha: 0.56, variant: "cumulus" },
    { start: 0.72, y: 0.11, width: 0.145, height: 0.026, speed: 0.018, alpha: 0.33, variant: "wispy" },
    { start: 0.79, y: 0.22, width: 0.095, height: 0.044, speed: 0.046, alpha: 0.47, variant: "layered" },
    { start: 0.87, y: 0.32, width: 0.075, height: 0.042, speed: 0.057, alpha: 0.44, variant: "puffbank" },
    { start: 0.95, y: 0.15, width: 0.12, height: 0.031, speed: 0.024, alpha: 0.35, variant: "cirrus" }
];
const birdFlockProfiles = [
    { phase: 0.12, cycleDuration: 34, activeRatio: 0.56, size: 2.5, count: 4, spacing: 5.2, flapSpeed: 8.4, flightHeight: 0.2, seed: 17 },
    { phase: 0.67, cycleDuration: 47, activeRatio: 0.48, size: 2, count: 3, spacing: 5.8, flapSpeed: 7.6, flightHeight: 0.14, seed: 43 }
];
const skyTrafficRisingTypes = new Set(["helicopter", "paraglider", "hot-air-balloon", "martian-pod"]);
const nightStageNames = new Set(["MELBOURNE MIDNIGHT", "CANBERRA LIGHTS"]);
const celestialNightSky = ["#070619", "#12102b", "#251738"];
const celestialNightGround = ["#171526", "#090912"];
const beachWaterColors = ["#37c6df", "#087fae", "#064b78"];
const beachFoamColor = "rgba(230, 255, 255, 0.72)";
const biomes = [
    { name: "GOLD COAST", population: 750000, type: "coast", beachSides: [1], sky: ["#315be8", "#46adff", "#ffd18b"], ground: ["#f8dfa9", "#d7ad63"], roadside: ["palm", "umbrella"] },
    { name: "SYDNEY HARBOUR", population: 5557233, type: "city", weather: "rain", beachSides: [1], sky: ["#172a63", "#6651a8", "#f486a8"], ground: ["#4b405f", "#241d35"], roadside: ["tower", "neon-sign"] },
    { name: "BLUE MOUNTAINS", population: 80000, type: "alpine", sky: ["#315d87", "#81b9dd", "#d8eef6"], ground: ["#66725f", "#313b35"], roadside: ["pine", "boulder"] },
    { name: "WOOMERA ORBITAL", population: 150, type: "space", sky: ["#030617", "#101d50", "#4b2674"], ground: ["#303650", "#111526"], roadside: ["crystal", "antenna"] },
    { name: "GREAT OCEAN ROAD", population: 40000, type: "coast", beachSides: [-1], sky: ["#204c81", "#4b99c8", "#ffd3a3"], ground: ["#d8bd8d", "#8c724d"], roadside: ["palm", "boulder"] },
    { name: "MELBOURNE MIDNIGHT", population: 5350705, type: "city", weather: "rain", sky: ["#0b163c", "#38337d", "#c04783"], ground: ["#383849", "#171722"], roadside: ["tower", "neon-sign"] },
    { name: "SNOWY MOUNTAINS", population: 35000, type: "alpine", sky: ["#527da1", "#a7cce2", "#f0f7fa"], ground: ["#8b9698", "#445257"], roadside: ["pine", "boulder"] },
    { name: "ULURU", population: 250, type: "desert", sky: ["#4b2768", "#d45b52", "#ffc16f"], ground: ["#d98a4d", "#8e432f"], roadside: ["cactus", "sign"] },
    { name: "DAINTREE RAINFOREST", population: 10000, type: "coast", weather: "rain", sky: ["#164b57", "#3da88b", "#bce6ac"], ground: ["#3d7148", "#193f30"], roadside: ["palm", "pine"] },
    { name: "KAKADU WETLANDS", population: 1000, type: "coast", sky: ["#2c6180", "#78b9aa", "#f2d58f"], ground: ["#78925b", "#3e5b42"], roadside: ["palm", "boulder"] },
    { name: "NINGALOO REEF", population: 15000, type: "coast", beachSides: [1], sky: ["#075c8f", "#19b6ce", "#ffe6a7"], ground: ["#f1d69a", "#b88d55"], roadside: ["umbrella", "palm"] },
    { name: "BYRON BAY", population: 36000, type: "coast", beachSides: [-1], sky: ["#4a69ce", "#65c8df", "#ffc3aa"], ground: ["#efd49f", "#c5955d"], roadside: ["palm", "umbrella"] },
    { name: "BRISBANE RIVER", population: 2780063, type: "city", beachSides: [1], sky: ["#233b79", "#6a69b6", "#f5a574"], ground: ["#5b5367", "#292738"], roadside: ["tower", "palm"] },
    { name: "PERTH SUNSET", population: 2384371, type: "city", sky: ["#34256f", "#d05b8f", "#ffba68"], ground: ["#5e465b", "#2c2135"], roadside: ["tower", "neon-sign"] },
    { name: "FLINDERS RANGES", population: 5000, type: "desert", sky: ["#5f426e", "#d37a62", "#f6c889"], ground: ["#bd714c", "#70402f"], roadside: ["boulder", "cactus"] },
    { name: "COOBER PEDY", population: 1800, type: "desert", sky: ["#53435f", "#bd7967", "#e8c29b"], ground: ["#aa8066", "#674d40"], roadside: ["antenna", "sign"] },
    { name: "ALICE SPRINGS", population: 29000, type: "desert", sky: ["#593260", "#d65e4c", "#ffc777"], ground: ["#cf7444", "#783b2c"], roadside: ["cactus", "boulder"] },
    { name: "TASMANIAN HIGHLANDS", population: 10000, type: "alpine", weather: "rain", sky: ["#294d67", "#709ca6", "#d5e4dd"], ground: ["#4e6658", "#263b34"], roadside: ["pine", "boulder"] },
    { name: "NULLARBOR PLAIN", population: 200, type: "desert", sky: ["#576d8b", "#d3a279", "#f4d79d"], ground: ["#c7a06a", "#7c623f"], roadside: ["sign", "cactus"] },
    { name: "KIMBERLEY GORGE", population: 40000, type: "desert", sky: ["#4f3c76", "#c65d56", "#ffad65"], ground: ["#b95c3e", "#632f29"], roadside: ["boulder", "cactus"] },
    { name: "WHITSUNDAY ISLANDS", population: 38000, type: "coast", beachSides: [1], sky: ["#176fba", "#41c7da", "#f6efba"], ground: ["#faf0c4", "#d0b67b"], roadside: ["palm", "umbrella"] },
    { name: "CANBERRA LIGHTS", population: 473855, type: "city", sky: ["#182250", "#555997", "#d98a9d"], ground: ["#48475d", "#222432"], roadside: ["tower", "neon-sign"] },
    { name: "BROKEN HILL", population: 17500, type: "desert", sky: ["#70455c", "#db7a58", "#f3c47e"], ground: ["#b96d48", "#693a2f"], roadside: ["sign", "boulder"] },
    { name: "MOUNT KOSCIUSZKO", population: 5000, type: "alpine", sky: ["#41698c", "#91bad3", "#edf5f6"], ground: ["#75827b", "#394842"], roadside: ["pine", "boulder"] },
    { name: "COFFS HARBOUR", population: 81000, type: "coast", beachSides: [1], sky: ["#2f78ba", "#64cce0", "#ffe0a3"], ground: ["#ebcf91", "#a98754"], roadside: ["palm", "pine"] }
];
const soundtrackUrls = [
    assetUrl("./audio/nordic-velocity.mp3"),
    assetUrl("./audio/nordic-velocity-2.mp3"),
    assetUrl("./audio/nordic-velocity-3.mp3"),
    assetUrl("./audio/nordic-velocity-4.mp3"),
    assetUrl("./audio/nordic-velocity-5.mp3"),
    assetUrl("./audio/nordic-velocity-6.mp3"),
    assetUrl("./audio/nordic-velocity-7.mp3"),
    assetUrl("./audio/nordic-velocity-8.mp3")
];
const heroTruckUrl = assetUrl("./img/hero-truck-position-angles-v14.png");
const trafficTurnSpriteSheetUrls = [1, 2, 3, 4]
    .map((group) => assetUrl(`./img/traffic-turns-seven-angles-v1-${group}.png`));
const rearTrafficTurnSpriteSheetUrls = [1, 2, 3, 4]
    .map((group) => assetUrl(`./img/traffic-rear-turns-normalized-v${group === 2 ? 2 : 1}-${group}.png`));
const roadsideRareSpriteAtlasUrl = assetUrl("./img/scenery/roadside-props-v4.png");
const roadsideCommonSpriteAtlasUrl = assetUrl("./img/scenery/roadside-common-v3.png");
const skyTrafficSpriteUrls = {
    airplane: assetUrl("./img/sky-traffic/airplane.png"),
    helicopter: assetUrl("./img/sky-traffic/helicopter.png"),
    blimp: assetUrl("./img/sky-traffic/blimp.png"),
    paraglider: assetUrl("./img/sky-traffic/paraglider.png"),
    glider: assetUrl("./img/sky-traffic/glider.png"),
    "hot-air-balloon": assetUrl("./img/sky-traffic/hot-air-balloon.png")
};
const distantPanoramaUrls = {
    city: assetUrl("./img/scenery/panorama-city-v1.png"),
    alpine: assetUrl("./img/scenery/panorama-alpine-v1.png"),
    coast: assetUrl("./img/scenery/panorama-coast-v1.png"),
    desert: assetUrl("./img/scenery/panorama-desert-v1.png"),
    space: assetUrl("./img/scenery/panorama-space-v1.png")
};
const closePanoramaUrls = {
    city: assetUrl("./img/scenery/panorama-close-city-v8.png"),
    alpine: assetUrl("./img/scenery/panorama-close-alpine-v8.png"),
    coast: assetUrl("./img/scenery/panorama-close-coast-v8.png"),
    desert: assetUrl("./img/scenery/panorama-close-desert-v8.png"),
    space: assetUrl("./img/scenery/panorama-close-space-v8.png")
};
const cityPanoramaAssetsByStage = {
    "SYDNEY HARBOUR": { key: "godzilla-panorama-sydney-harbour", url: assetUrl("./img/scenery/panorama-sydney-harbour-v1.png") },
    "MELBOURNE MIDNIGHT": { key: "godzilla-panorama-melbourne-midnight", url: assetUrl("./img/scenery/panorama-melbourne-midnight-v1.png") },
    "BRISBANE RIVER": { key: "godzilla-panorama-brisbane-river", url: assetUrl("./img/scenery/panorama-brisbane-river-v1.png") },
    "PERTH SUNSET": { key: "godzilla-panorama-perth-sunset", url: assetUrl("./img/scenery/panorama-perth-sunset-v1.png") },
    "CANBERRA LIGHTS": { key: "godzilla-panorama-canberra-lights", url: assetUrl("./img/scenery/panorama-canberra-lights-v1.png") }
};
const distantPanoramaArtworkBaselineRatio = 490 / 512;
const distantPanoramaHorizonOverlap = 16;
const distantPanoramaHeroParallaxStrength = 0.01;
const closePanoramaHeroParallaxStrength = 0.024;
const closePanoramaCurveParallaxDepth = 0.55;
const closePanoramaViewportWidthMultiplier = 1.75;
const closePanoramaCropBounds = new WeakMap();
const roadsideSpriteCellSize = 256;
const roadsideSpriteColumns = 5;
const roadsideSpriteCellInset = 2;
const roadsideCommonSpritePools = {
    coast: [0, 1, 2, 3, 4, 6, 7, 8, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
    city: [2, 3, 6, 7, 8, 10, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24],
    alpine: [5, 6, 7, 10, 13, 15, 18, 19, 20, 21, 22, 23, 24],
    desert: [3, 9, 11, 12, 14, 17, 19, 20, 21, 22, 24],
    space: [10, 11, 12, 14, 19, 20, 22, 24]
};
const roadsideRareSpritePoolsByStage = {
    "GOLD COAST": [0, 2, 4, 17, 20], "COFFS HARBOUR": [2, 4, 5, 17, 20],
    "SYDNEY HARBOUR": [4, 17, 18, 20], "BLUE MOUNTAINS": [0, 1, 2, 4, 8, 24],
    "WOOMERA ORBITAL": [3, 15, 16, 19], "GREAT OCEAN ROAD": [0, 1, 4, 17, 20, 24],
    "MELBOURNE MIDNIGHT": [4, 18], "SNOWY MOUNTAINS": [1, 8, 22, 24],
    "ULURU": [0, 3, 4, 21, 23], "DAINTREE RAINFOREST": [0, 4, 14, 24],
    "KAKADU WETLANDS": [0, 3, 4, 14, 21], "NINGALOO REEF": [0, 4, 7, 17, 20],
    "BYRON BAY": [0, 2, 4, 7, 17, 20], "BRISBANE RIVER": [0, 2, 4, 18],
    "PERTH SUNSET": [0, 1, 4, 18], "FLINDERS RANGES": [0, 3, 8, 15, 16, 21, 22],
    "COOBER PEDY": [3, 15, 16, 19, 21], "ALICE SPRINGS": [0, 3, 15, 16, 21, 23],
    "TASMANIAN HIGHLANDS": [1, 4, 8, 22, 24], "NULLARBOR PLAIN": [0, 1, 3, 4, 16, 23, 24],
    "KIMBERLEY GORGE": [0, 3, 4, 14, 15, 21, 23], "WHITSUNDAY ISLANDS": [4, 7, 17, 20],
    "CANBERRA LIGHTS": [0, 1, 4, 18], "BROKEN HILL": [0, 3, 15, 16, 19, 21, 23],
    "MOUNT KOSCIUSZKO": [1, 4, 8, 22, 24]
};
const roadsideRareSpriteScaleOverrides = {
    0: 0.5,
    1: 0.5,
    2: 0.5,
    3: 0.5,
    4: 0.5,
    5: 2,
    6: 1.8,
    7: 1.8,
    8: 1.65,
    9: 1.65,
    15: 1.4,
    17: 0.65,
    18: 0.65,
    19: 1.5,
    20: 1.45,
    21: 1.55,
    22: 0.5,
    23: 0.5,
    24: 0.5
};
const roadsideCommonSpriteScaleOverrides = {
    10: 0.62,
    11: 0.62,
    12: 0.62,
    13: 0.62,
    14: 0.62,
    15: 0.58,
    16: 0.58,
    17: 0.58,
    18: 0.58,
    19: 0.58,
    20: 0.58,
    21: 0.58,
    22: 0.65,
    23: 0.58,
    24: 0.58
};
const trafficModels = [
    { id: "blue-service-bus", frame: { x: 56, y: 113, w: 98, h: 166 }, body: "#9fc5d0", roof: "#c6dde2", trim: "#396276", glass: "#112534" },
    { id: "green-service-bus", frame: { x: 226, y: 108, w: 100, h: 170 }, body: "#a9caa0", roof: "#d4e7c6", trim: "#496b53", glass: "#163224" },
    { id: "cream-service-bus", frame: { x: 399, y: 100, w: 105, h: 178 }, body: "#d6d49a", roof: "#ebe7bb", trim: "#736b3d", glass: "#202a23" },
    { id: "flatbed-service", frame: { x: 568, y: 106, w: 111, h: 174 }, body: "#d6d49a", roof: "#ebe7bb", trim: "#485466", glass: "#243142" },
    { id: "brown-pickup", frame: { x: 743, y: 121, w: 104, h: 162 }, body: "#5f432d", roof: "#b9d5df", trim: "#2a1b12", glass: "#233241" },
    { id: "black-tanker", frame: { x: 919, y: 89, w: 106, h: 194 }, body: "#7a4339", roof: "#14161f", trim: "#361b17", glass: "#173b27" },
    { id: "fuel-tanker", frame: { x: 1092, y: 100, w: 99, h: 186 }, body: "#b9aa88", roof: "#bfdbb2", trim: "#4a3d30", glass: "#20322a" },
    { id: "blue-freight", frame: { x: 49, y: 388, w: 110, h: 199 }, body: "#485466", roof: "#c09223", trim: "#1b232f", glass: "#2d5c4f" },
    { id: "brown-freight", frame: { x: 220, y: 387, w: 111, h: 200 }, body: "#694e49", roof: "#d8611f", trim: "#2c211f", glass: "#2d5c4f" },
    { id: "black-freight", frame: { x: 398, y: 385, w: 108, h: 202 }, body: "#202421", roof: "#d4eef4", trim: "#0d1211", glass: "#233241" },
    { id: "blue-civil-van", frame: { x: 572, y: 397, w: 107, h: 191 }, body: "#9fc5d0", roof: "#c6dde2", trim: "#396276", glass: "#112534" },
    { id: "green-civil-van", frame: { x: 740, y: 399, w: 104, h: 189 }, body: "#a9caa0", roof: "#d4e7c6", trim: "#496b53", glass: "#163224" },
    { id: "cream-civil-van", frame: { x: 917, y: 393, w: 107, h: 195 }, body: "#d6d49a", roof: "#ebe7bb", trim: "#736b3d", glass: "#202a23" },
    { id: "orange-coupe", frame: { x: 1085, y: 402, w: 110, h: 186 }, body: "#d26a2d", roof: "#e78e49", trim: "#783519", glass: "#2d5c4f" },
    { id: "dark-sedan", frame: { x: 46, y: 714, w: 113, h: 171 }, body: "#1e2a37", roof: "#2e3b4e", trim: "#0b111a", glass: "#173b27" },
    { id: "gold-sedan", frame: { x: 216, y: 692, w: 119, h: 192 }, body: "#b58d2c", roof: "#d7bd55", trim: "#5c4312", glass: "#2d5c4f" },
    { id: "green-sedan", frame: { x: 397, y: 712, w: 109, h: 173 }, body: "#679a52", roof: "#9ec887", trim: "#2f5933", glass: "#2d5c4f" },
    { id: "dark-civil-car", frame: { x: 569, y: 695, w: 111, h: 187 }, body: "#1e2a37", roof: "#2e3b4e", trim: "#0b111a", glass: "#173b27" },
    { id: "green-civil-car", frame: { x: 737, y: 700, w: 109, h: 182 }, body: "#679a52", roof: "#9ec887", trim: "#2f5933", glass: "#2d5c4f" },
    { id: "teal-service-van", frame: { x: 911, y: 678, w: 116, h: 206 }, body: "#3c9ca7", roof: "#6cc4ca", trim: "#1c5f6a", glass: "#082631" },
    { id: "lime-bus", frame: { x: 1091, y: 676, w: 100, h: 212 }, body: "#a2ac4a", roof: "#c6d05f", trim: "#4f5923", glass: "#2d5c4f" },
    { id: "silver-car", frame: { x: 44, y: 988, w: 113, h: 178 }, body: "#9fc5d0", roof: "#d4eef4", trim: "#485466", glass: "#2d5c4f" },
    { id: "white-car", frame: { x: 217, y: 987, w: 111, h: 179 }, body: "#d4eef4", roof: "#f4ffff", trim: "#485466", glass: "#2d5c4f" },
    { id: "lime-car", frame: { x: 391, y: 993, w: 112, h: 173 }, body: "#a2ac4a", roof: "#c6d05f", trim: "#4f5923", glass: "#2d5c4f" },
    { id: "fire-engine", frame: { x: 564, y: 942, w: 116, h: 225 }, body: "#b72828", roof: "#e34b4b", trim: "#641313", glass: "#9fc5d0" },
    { id: "ambulance", frame: { x: 736, y: 954, w: 113, h: 214 }, body: "#d4eef4", roof: "#f4ffff", trim: "#b72828", glass: "#9fc5d0" },
    { id: "police-car", frame: { x: 911, y: 985, w: 111, h: 183 }, body: "#1e2a37", roof: "#2e3b4e", trim: "#d4eef4", glass: "#2d5c4f" },
    { id: "taxi", frame: { x: 1087, y: 980, w: 108, h: 189 }, body: "#d7a52e", roof: "#f1c457", trim: "#7b5617", glass: "#2d5c4f" }
];

export function startGame(canvas) {
    if (!canvas || games.has(canvas)) {
        return;
    }

    const parent = canvas.parentElement ?? canvas;
    const bounds = parent.getBoundingClientRect();
    const holder = { game: null, state: null };
    games.set(canvas, holder);
    holder.game = new Phaser.Game({
        type: Phaser.CANVAS,
        canvas,
        parent,
        width: Math.max(320, Math.floor(bounds.width)),
        height: Math.max(260, Math.floor(bounds.height)),
        backgroundColor: "#111111",
        banner: false,
        render: { antialias: true, clearBeforeRender: false },
        input: { gamepad: true },
        scale: { mode: Phaser.Scale.RESIZE, parent },
        scene: {
            preload() {
                preloadGameAssets(this);
            },
            create() {
                const state = createGameState(canvas, this);
                holder.state = state;
                resize(state);
                bindPhaserInput(state);
                this.scale.on(Phaser.Scale.Events.RESIZE, () => resize(state));
                canvas.focus({ preventScroll: true });
                queueGameMusic(state);
            },
            update(_time, delta) {
                const state = holder.state;
                if (!state) {
                    return;
                }

                const step = Math.min(40, delta) / 16.67;
                update(state, step);
                const accelerating = state.controls?.accelerating ?? false;
                updateEngineSound(state, accelerating);
                updateDynamicAudio(state);
                updatePhaserEffects(state, step, accelerating);
                draw(state);
                updatePhaserHud(state);
                updatePhaserGameOverText(state);
            }
        }
    });
}

export function disposeGame(canvas) {
    const holder = games.get(canvas);
    if (!holder) {
        return;
    }

    if (holder.state) {
        stopGameMusic(holder.state);
        stopSoundEffects(holder.state);
    }

    holder.game?.destroy(false);
    games.delete(canvas);
}

function preloadGameAssets(scene) {
    soundtrackUrls.forEach((url, index) => scene.load.audio(`godzilla-soundtrack-${index}`, url));
    scene.load.image("godzilla-hero", heroTruckUrl);
    trafficTurnSpriteSheetUrls.forEach((url, index) => scene.load.image(`godzilla-traffic-${index}`, url));
    rearTrafficTurnSpriteSheetUrls.forEach((url, index) => scene.load.image(`godzilla-rear-traffic-${index}`, url));
    scene.load.image("godzilla-roadside-rare", roadsideRareSpriteAtlasUrl);
    scene.load.image("godzilla-roadside-common", roadsideCommonSpriteAtlasUrl);
    Object.entries(skyTrafficSpriteUrls).forEach(([type, url]) => scene.load.image(`godzilla-sky-traffic-${type}`, url));
    Object.entries(distantPanoramaUrls).forEach(([type, url]) => scene.load.image(`godzilla-panorama-${type}`, url));
    Object.entries(closePanoramaUrls).forEach(([type, url]) => scene.load.image(`godzilla-panorama-close-${type}`, url));
    Object.values(cityPanoramaAssetsByStage).forEach((asset) => scene.load.image(asset.key, asset.url));
}

function createGameState(canvas, phaserScene) {
    const state = {
        canvas,
        ctx: canvas.getContext("2d"),
        phaserScene,
        width: 0,
        height: 0,
        speed: startingSpeed,
        maxSpeed: 30,
        distance: 0,
        skyTime: 0,
        score: 0,
        stage: 1,
        previousBiome: getBiome(1),
        biomeTransitionTimer: 0,
        activeBiomeTransitionDuration: biomeTransitionDuration,
        celestialTransitionProgress: 0,
        previousNightStage: null,
        sunriseProgress: 0,
        sunriseStartHeightRatio: sunriseHorizonHeightRatio,
        sunriseTargetHeightRatio: sunriseBaseMaximumHeightRatio,
        sunHeightRatio: sunriseHorizonHeightRatio,
        sunsetStartHeightRatio: sunriseHorizonHeightRatio,
        stageDistance: 60000,
        timeRemaining: initialStageTimeSeconds,
        combo: 1,
        nearMissBoostTimer: 0,
        nearMissOverspeedDecayDelayTimer: 0,
        nearMissAnnouncementTimer: 0,
        lane: 0,
        carX: 0,
        targetX: 0,
        heroPedalOffset: 0,
        roadCurve: 0,
        targetRoadCurve: 0,
        roadCurveStart: 0,
        roadCurveTransitionProgress: 1,
        roadCurveTransitionDuration: 1,
        roadSegmentTimer: initialStraightDuration,
        roadSegmentIsCorner: false,
        roadSegmentIsChicane: false,
        roadSegmentChicanePhase: 0,
        roadSegmentDirection: 0,
        roadSegmentName: "straight",
        cloudSprites: [],
        cloudsInitialized: false,
        celestialSprites: createCelestialSprites(),
        impactFlash: 0,
        message: "",
        messageTimer: 0,
        stageAnnouncement: getStageAnnouncement(1),
        stageAnnouncementTimer: stageAnnouncementDuration,
        collisionCooldown: 0,
        gameOver: false,
        trafficWhooshCooldown: 0,
        musicAudio: null,
        musicStarted: false,
        musicTrackIndex: 0,
        sfxContext: null,
        engineSound: null,
        weatherSound: null,
        activeWeather: rollStageWeather(getBiome(1)),
        lightningCountdown: random(240, 600),
        lightningFlash: 0,
        lightningBoltTimer: 0,
        lightningBoltX: 0,
        pendingThunderTimer: 0,
        crashShake: 0,
        crashRings: [],
        controls: null,
        wasBraking: false,
        gamepadRestartPressed: false,
        speedCameraCooldown: 0,
        gameOverText: createPhaserGameOverText(phaserScene),
        phaserHud: createPhaserHud(phaserScene),
        phaserFx: createPhaserEffects(phaserScene),
        heroTruckImage: phaserScene.textures.get("godzilla-hero").getSourceImage(),
        trafficTurnSpriteSheets: trafficTurnSpriteSheetUrls.map((_, index) => phaserScene.textures.get(`godzilla-traffic-${index}`).getSourceImage()),
        rearTrafficTurnSpriteSheets: rearTrafficTurnSpriteSheetUrls.map((_, index) => phaserScene.textures.get(`godzilla-rear-traffic-${index}`).getSourceImage()),
        roadsideRareSpriteAtlas: phaserScene.textures.get("godzilla-roadside-rare").getSourceImage(),
        roadsideCommonSpriteAtlas: phaserScene.textures.get("godzilla-roadside-common").getSourceImage(),
        skyTrafficSprites: Object.fromEntries(Object.keys(skyTrafficSpriteUrls).map((type) => [
            type,
            phaserScene.textures.get(`godzilla-sky-traffic-${type}`).getSourceImage()
        ])),
        distantPanoramas: Object.fromEntries(Object.keys(distantPanoramaUrls).map((type) => [
            type,
            phaserScene.textures.get(`godzilla-panorama-${type}`).getSourceImage()
        ])),
        closePanoramas: Object.fromEntries(Object.keys(closePanoramaUrls).map((type) => [
            type,
            phaserScene.textures.get(`godzilla-panorama-close-${type}`).getSourceImage()
        ])),
        cityPanoramasByStage: Object.fromEntries(Object.entries(cityPanoramaAssetsByStage).map(([stageName, asset]) => [
            stageName,
            phaserScene.textures.get(asset.key).getSourceImage()
        ])),
        roadsideAtlasGroundOffsets: new Map(),
        trafficAtlasGroundOffsets: new Map(),
        trafficSprites: new Map(),
        traffic: [],
        stageBarrier: null,
        nextStageBarrier: null,
        midStageBarrierEvent: null,
        skyTrafficEvent: null,
        nextSkyTrafficAt: random(skyTrafficMinimumDelay, skyTrafficMaximumDelay),
        sameDirectionHorizonMemory: new Map(),
        roadside: [],
        groundDebris: [],
        groundDebrisSpawnAccumulator: 0,
        sparks: [],
        keys: new Set(),
        pointerActive: false,
        pointerX: 0,
        nextTrafficAt: 500 * getTrafficSpawnScale(1)
    };

    createPhaserClouds(state);
    seedRoadside(state);
    seedGroundDebris(state);
    scheduleMidStageBarrier(state);

    state.onKeyDown = (event) => {
        const key = event.key.toLowerCase();
        if (["arrowleft", "arrowright", "arrowup", "arrowdown", "a", "d", "w", "s", " ", "r"].includes(key)) {
            event.preventDefault();
            playGameMusic(state);
            if (state.gameOver && (key === " " || key === "r")) {
                resetGame(state);
                return;
            }

            state.keys.add(key);
        }
    };

    state.onKeyUp = (event) => {
        state.keys.delete(event.key.toLowerCase());
    };

    state.onPointerDown = (event) => {
        playGameMusic(state);
        state.pointerActive = true;
        state.pointerX = event.event?.clientX ?? event.x + state.canvas.getBoundingClientRect().left;
        state.canvas.focus({ preventScroll: true });
    };

    state.onPointerMove = (event) => {
        if (state.pointerActive) {
            state.pointerX = event.event?.clientX ?? event.x + state.canvas.getBoundingClientRect().left;
        }
    };

    state.onPointerUp = (event) => {
        state.pointerActive = false;
    };

    return state;
}

function createPhaserGameOverText(scene) {
    const text = scene.add.text(0, 0, "TIME UP", {
        fontFamily: "Consolas, monospace",
        fontSize: "96px",
        fontStyle: "bold",
        color: "#ff375f",
        stroke: "#000000",
        strokeThickness: 12,
        align: "center"
    })
        .setOrigin(0.5)
        .setDepth(2100)
        .setVisible(false);
    scene.tweens.add({
        targets: text,
        scale: 1.06,
        duration: 520,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
    });
    return text;
}

function createPhaserHud(scene) {
    const baseStyle = {
        fontFamily: "Consolas, monospace",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#fff7d6",
        stroke: "#1a1018",
        strokeThickness: 5,
        shadow: { color: "#ec315d", blur: 12, fill: true }
    };
    const createText = (align = "left") => scene.add.text(0, 0, "", { ...baseStyle, align })
        .setDepth(2000);
    return {
        topStagePanel: scene.add.graphics().setDepth(1990),
        bottomPanel: scene.add.graphics().setDepth(1990),
        bottomStage: createText("center").setOrigin(0.5),
        bottomTime: createText("center").setOrigin(0.5),
        bottomSpeed: createText("center").setOrigin(0.5),
        left: createText(),
        right: createText("right").setOrigin(1, 0),
        announcement: createText("center")
            .setOrigin(0.5)
            .setDepth(2050)
            .setFontStyle("bold")
            .setStroke("#000000", 10),
        nearMiss: createText("center")
            .setOrigin(0.5)
            .setDepth(2200)
            .setFontStyle("bold")
            .setVisible(false),
        hurry: createText("center")
            .setOrigin(0.5)
            .setDepth(2200)
            .setFontStyle("bold")
            .setColor("#ff375f")
            .setStroke("#000000", 8)
            .setVisible(false),
        message: createText("center").setOrigin(0.5).setFontStyle("bold"),
        restart: createText("center")
            .setOrigin(0.5)
            .setDepth(2100)
            .setFontSize(28)
            .setColor("#ffffff")
            .setStroke("#000000", 8)
            .setBackgroundColor("rgba(0, 0, 0, 0.78)")
            .setPadding(14, 8)
    };
}

function updatePhaserHud(state) {
    const {
        topStagePanel,
        bottomPanel,
        bottomStage,
        bottomTime,
        bottomSpeed,
        left,
        right,
        announcement,
        nearMiss,
        hurry,
        message,
        restart
    } = state.phaserHud;
    const biome = getBiome(state.stage);
    left.setPosition(22, 18).setText([
        "GODZILLA RACING TEAM",
        `x${state.combo}`
    ]);
    right.setPosition(state.width - 22, 18).setText([
        state.nearMissBoostTimer > 0
            ? "BOOST ACTIVE"
            : `LIMIT ${Math.round(state.maxSpeed * speedDisplayMultiplier)}`,
        state.score.toString().padStart(6, "0")
    ]);

    const stageBar = getStageBarLayout(state);
    const speedometer = getSpeedometerLayout(state);
    const stageLength = state.stage === 1 ? 60000 : 60000 + state.stage * 10000;
    const stageStartDistance = state.stageDistance - stageLength;
    const stageProgress = clamp((state.distance - stageStartDistance) / stageLength, 0, 1);
    const stageBarCentreY = stageBar.top + stageBar.height / 2;
    topStagePanel.clear();
    topStagePanel.fillStyle(dashboardColors.background, 0.92);
    topStagePanel.fillRoundedRect(stageBar.left, stageBar.top, stageBar.width, stageBar.height, 14);
    topStagePanel.fillStyle(dashboardColors.accent, 0.26);
    topStagePanel.fillRoundedRect(stageBar.left + 3, stageBar.top + 3, (stageBar.width - 6) * stageProgress, stageBar.height - 6, 11);
    topStagePanel.lineStyle(3, dashboardColors.bezel, 1);
    topStagePanel.strokeRoundedRect(stageBar.left + 2, stageBar.top + 2, stageBar.width - 4, stageBar.height - 4, 12);
    topStagePanel.lineStyle(2, dashboardColors.accent, 0.8);
    topStagePanel.strokeRoundedRect(stageBar.left, stageBar.top, stageBar.width, stageBar.height, 14);
    const topBarFontSize = clamp(state.width * 0.012, 14, 20);
    bottomStage
        .setFontSize(topBarFontSize)
        .setPosition(state.width / 2, stageBarCentreY)
        .setText([`STAGE ${state.stage} · ${biome.name}`, `TIME LEFT ${Math.ceil(state.timeRemaining)} SEC`]);
    bottomTime
        .setVisible(false);

    bottomPanel.clear();
    const speedometerX = speedometer.x;
    const speedometerRadius = speedometer.radius;
    const speedKmh = Math.round(state.speed * speedDisplayMultiplier);
    drawAnalogSpeedometer(
        bottomPanel,
        speedometerX,
        speedometer.y,
        speedometerRadius,
        speedKmh,
        speedometerMaximumKmh);
    bottomSpeed
        .setFontSize(clamp(speedometerRadius * 0.42, 20, 38))
        .setPosition(speedometerX, speedometer.y + speedometerRadius * 0.18)
        .setText([`${speedKmh}`, "KM/H"]);

    const stageAnnouncementFontSize = clamp(state.width * 0.046, 48, 82);
    const calloutFontSize = clamp(stageAnnouncementFontSize * 0.72, 34, 60);
    const announcementVisible = state.stageAnnouncementTimer > 0;
    announcement
        .setFontSize(stageAnnouncementFontSize)
        .setPosition(state.width / 2, state.height * stageAnnouncementYRatio)
        .setText(state.stageAnnouncement)
        .setVisible(announcementVisible);

    const hurryVisible = state.timeRemaining < urgentTimeThresholdSeconds && !state.gameOver;
    const nearMissVisible = state.nearMissBoostTimer > 0 && !state.gameOver && !hurryVisible;
    const nearMissElapsed = 1 - state.nearMissBoostTimer / nearMissBoostDuration;
    const nearMissEntrance = smoothStep(clamp(nearMissElapsed / 0.22, 0, 1));
    const nearMissExit = clamp(state.nearMissBoostTimer / 18, 0, 1);
    const displayedNearMissCombo = Math.max(1, state.combo - 1);
    const nearMissHeading = displayedNearMissCombo > 1
        ? `NEAR MISS X${displayedNearMissCombo}`
        : "NEAR MISS";
    const nearMissCountdown = Math.max(0, state.nearMissBoostTimer / 60).toFixed(1);
    nearMiss
        .setPosition(state.width / 2, state.height * nearMissAnnouncementYRatio)
        .setFontSize(calloutFontSize)
        .setText([nearMissHeading, nearMissCountdown])
        .setScale(lerp(1.32, 1, nearMissEntrance))
        .setAlpha(nearMissExit)
        .setVisible(nearMissVisible);

    hurry
        .setPosition(state.width / 2, state.height * nearMissAnnouncementYRatio)
        .setFontSize(calloutFontSize)
        .setText(["HURRY", Math.max(0, state.timeRemaining).toFixed(1)])
        .setScale(1 + Math.sin(state.skyTime * 8) * 0.05)
        .setVisible(hurryVisible);

    const messageY = announcementVisible
        ? state.height * stageAnnouncementYRatio + stageAnnouncementFontSize * 2.1
        : state.height * 0.2;
    message
        .setPosition(state.width / 2, messageY)
        .setFontSize(calloutFontSize)
        .setText(state.message)
        .setColor("#fff7d6")
        .setVisible(state.messageTimer > 0 && !state.gameOver);
    restart
        .setPosition(state.width / 2, messageY + 104)
        .setFontSize(clamp(state.width * 0.022, 20, 32))
        .setText("PRESS R OR SPACE TO RESTART")
        .setVisible(state.gameOver);
}

function drawAnalogSpeedometer(graphics, x, y, radius, speedKmh, maximumSpeedKmh) {
    const startAngle = Math.PI * 0.75;
    const sweepAngle = Math.PI * 1.5;
    const speedRatio = clamp(speedKmh / maximumSpeedKmh, 0, 1);
    const tickCount = 20;

    graphics.fillStyle(dashboardColors.bezel, 0.96);
    graphics.fillCircle(x, y, radius + 5);
    graphics.fillStyle(dashboardColors.background, 1);
    graphics.fillCircle(x, y, radius);
    graphics.lineStyle(2, dashboardColors.accent, 0.4);
    graphics.strokeCircle(x, y, radius);

    for (let tick = 0; tick <= tickCount; tick++) {
        const tickRatio = tick / tickCount;
        const angle = startAngle + sweepAngle * tickRatio;
        const majorTick = tick % 5 === 0;
        const outerRadius = radius * 0.88;
        const innerRadius = radius * (majorTick ? 0.66 : 0.74);
        const illuminated = tickRatio <= speedRatio;
        graphics.lineStyle(
            majorTick ? 3 : 2,
            illuminated ? dashboardColors.accent : dashboardColors.tick,
            illuminated ? 0.95 : 0.55);
        graphics.lineBetween(
            x + Math.cos(angle) * innerRadius,
            y + Math.sin(angle) * innerRadius,
            x + Math.cos(angle) * outerRadius,
            y + Math.sin(angle) * outerRadius);
    }

    const needleAngle = startAngle + sweepAngle * speedRatio;
    graphics.lineStyle(8, dashboardColors.needle, 1);
    graphics.lineBetween(
        x - Math.cos(needleAngle) * radius * 0.14,
        y - Math.sin(needleAngle) * radius * 0.14,
        x + Math.cos(needleAngle) * radius * 0.92,
        y + Math.sin(needleAngle) * radius * 0.92);
    graphics.fillStyle(dashboardColors.hub, 1);
    graphics.fillCircle(x, y, radius * 0.09);
}

function getSpeedometerLayout(state) {
    const panelMargin = clamp(state.width * 0.014, 10, 22);
    const radius = clamp(Math.min(state.width * 0.08, state.height * 0.11), 72, 120);
    return {
        x: radius + panelMargin,
        y: state.height - radius - panelMargin,
        radius
    };
}

function getStageBarLayout(state) {
    const margin = clamp(state.width * 0.014, 10, 22);
    const availableWidth = state.width - margin * 2;
    const width = clamp(availableWidth * 0.6, 360, availableWidth);
    const height = clamp(state.height * 0.075, 64, 88);
    return {
        left: (state.width - width) / 2,
        top: margin,
        width,
        height
    };
}

function animatePhaserStageAnnouncement(state) {
    const announcement = state.phaserHud.announcement;
    state.phaserScene.tweens.killTweensOf(announcement);
    announcement.setAlpha(0).setScale(0.72);
    state.phaserScene.tweens.add({
        targets: announcement,
        alpha: 1,
        scale: 1,
        duration: 420,
        ease: "Back.easeOut"
    });
}

function updatePhaserGameOverText(state) {
    const messageY = state.stageAnnouncementTimer > 0
        ? state.height * 0.2 + 42
        : state.height * 0.2;
    state.gameOverText
        .setPosition(state.width / 2, messageY)
        .setVisible(state.gameOver);
}

function createPhaserEffects(scene) {
    createParticleTextures(scene);
    const snow = scene.add.particles(0, 0, "godzilla-particle-snow", {
        lifespan: { min: 1800, max: 3600 },
        speedX: { min: 18, max: 70 },
        speedY: { min: 45, max: 110 },
        scale: { start: 0.75, end: 0.15 },
        alpha: { start: 0.9, end: 0.15 },
        frequency: -1,
        emitting: false
    }).setDepth(700);
    const rain = scene.add.particles(0, 0, "godzilla-particle-rain", {
        lifespan: { min: 620, max: 1100 },
        speedX: { min: -95, max: -40 },
        speedY: { min: 480, max: 720 },
        alpha: { start: 0.55, end: 0.08 },
        frequency: -1,
        emitting: false
    }).setDepth(760);
    const exhaust = scene.add.particles(0, 0, "godzilla-particle-smoke", {
        lifespan: { min: 380, max: 780 },
        speedX: { min: -10, max: 10 },
        speedY: { min: 24, max: 62 },
        scale: { start: 0.65, end: 0.08 },
        alpha: { start: 0.36, end: 0 },
        frequency: -1,
        emitting: false
    }).setDepth(705);
    const brakeSmoke = scene.add.particles(0, 0, "godzilla-particle-smoke", {
        lifespan: { min: 520, max: 1050 },
        speedX: { min: -38, max: 38 },
        speedY: { min: 18, max: 52 },
        scale: { start: 0.9, end: 0.18 },
        alpha: { start: 0.68, end: 0 },
        tint: 0x7f8991,
        frequency: -1,
        emitting: false
    }).setDepth(706);
    const sparks = scene.add.particles(0, 0, "godzilla-particle-spark", {
        lifespan: { min: 260, max: 620 },
        speed: { min: 90, max: 310 },
        angle: { min: 185, max: 355 },
        gravityY: 280,
        scale: { start: 1, end: 0 },
        alpha: { start: 1, end: 0 },
        frequency: -1,
        emitting: false
    }).setDepth(850).setBlendMode(Phaser.BlendModes.ADD);
    const stageBurst = scene.add.particles(0, 0, "godzilla-particle-spark", {
        lifespan: { min: 520, max: 1100 },
        speed: { min: 90, max: 340 },
        angle: { min: 195, max: 345 },
        gravityY: 150,
        scale: { start: 1.8, end: 0 },
        alpha: { start: 1, end: 0 },
        tint: [0x34f5c5, 0x34f5ff, 0xffd166, 0xff5f76],
        frequency: -1,
        emitting: false
    }).setDepth(1650).setBlendMode(Phaser.BlendModes.ADD);
    const speedStreaks = scene.add.graphics().setDepth(704).setBlendMode(Phaser.BlendModes.ADD);
    return {
        snow,
        rain,
        exhaust,
        brakeSmoke,
        sparks,
        stageBurst,
        speedStreaks,
        colourGrade: scene.add.graphics().setDepth(900),
        distortion: scene.add.graphics().setDepth(902),
        speedVignette: scene.add.graphics().setDepth(904),
        weatherOverlay: scene.add.graphics().setDepth(1700).setBlendMode(Phaser.BlendModes.ADD),
        impactOverlay: scene.add.graphics().setDepth(1800).setBlendMode(Phaser.BlendModes.ADD)
    };
}

function createParticleTextures(scene) {
    const definitions = [
        ["godzilla-particle-snow", 0xf4fbff, 3],
        ["godzilla-particle-smoke", 0xb8d3df, 7],
        ["godzilla-particle-spark", 0xffd166, 3]
    ];
    for (const [key, color, radius] of definitions) {
        if (scene.textures.exists(key)) {
            continue;
        }
        const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(color, 1);
        graphics.fillCircle(radius, radius, radius);
        graphics.generateTexture(key, radius * 2, radius * 2);
        graphics.destroy();
    }

    if (!scene.textures.exists("godzilla-particle-rain")) {
        const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(0xbdeeff, 0.92);
        graphics.fillRect(0, 0, 2, 16);
        graphics.generateTexture("godzilla-particle-rain", 2, 16);
        graphics.destroy();
    }
}

function updatePhaserEffects(state, step, accelerating) {
    updateWeather(state, step);
    updatePhaserParticles(state, step, accelerating);
    updatePhaserSpeedStreaks(state);
    updatePhaserFilters(state);
    updatePhaserSpeedVignette(state);
    updatePhaserWeatherOverlay(state);
    updatePhaserImpactOverlay(state);
    updatePhaserCamera(state, step);
}

function updatePhaserImpactOverlay(state) {
    const overlay = state.phaserFx.impactOverlay;
    overlay.clear();
    if (state.impactFlash <= 0) {
        return;
    }

    overlay.fillStyle(0xff294d, state.impactFlash * 0.28);
    overlay.fillRect(0, 0, state.width, state.height);
    overlay.lineStyle(8, 0xffd166, state.impactFlash);
    overlay.strokeRect(4, 4, state.width - 8, state.height - 8);
}

function updatePhaserParticles(state, step) {
    const { snow, rain, exhaust, brakeSmoke } = state.phaserFx;
    const biome = getBiome(state.stage);
    const speedRatio = clamp(state.speed / Math.max(1, state.maxSpeed), 0, 1);
    const playerRoad = roadBounds(state, state.height * playerYRatio);
    const heroSize = getHeroTruckRenderSize(playerRoad, clamp(state.width * 0.078, 52, 88));
    const heroBaseline = getHeroTruckBaselineY(state, heroSize) + state.heroPedalOffset;
    if (biome.type === "alpine") {
        const snowCount = Math.max(1, Math.round(step * (2 + speedRatio * 5)));
        for (let i = 0; i < snowCount; i++) {
            snow.emitParticleAt(random(-20, state.width), random(-12, state.height * 0.42), 1);
        }
    }

    const rainDensity = weatherRainDensityMultipliers[state.activeWeather] ?? 0;
    if (rainDensity > 0) {
        const rainCount = Math.max(1, Math.round(step * (1.5 + speedRatio * 4.5) * rainDensity));
        for (let index = 0; index < rainCount; index++) {
            rain.emitParticleAt(random(-30, state.width + 20), random(-30, state.height * 0.72), 1);
        }
    }

    if (!state.gameOver && Math.random() < step * (0.12 + speedRatio * 0.28)) {
        exhaust.emitParticleAt(
            state.carX + heroSize * 0.08 + random(-heroSize * 0.035, heroSize * 0.035),
            heroBaseline - heroSize * 0.025,
            1);
    }

    if (!state.gameOver && state.controls?.braking && state.speed > 0.5) {
        const smokeCount = Math.max(1, Math.round(step * (1.5 + speedRatio * 4)));
        for (let index = 0; index < smokeCount; index++) {
            const wheelSide = index % 2 === 0 ? -1 : 1;
            brakeSmoke.emitParticleAt(
                state.carX + wheelSide * heroSize * 0.28 + random(-heroSize * 0.04, heroSize * 0.04),
                heroBaseline + heroSize * 0.04 + random(-heroSize * 0.01, heroSize * 0.02),
                1);
        }
    }
}

function rollStageWeather(biome) {
    const wetClimate = biome.weather === weatherRain;
    const roll = Math.random();
    if (wetClimate) {
        if (roll < 0.035) {
            return weatherThunderstorm;
        }
        if (roll < 0.105) {
            return weatherStorm;
        }
        if (roll < 0.28) {
            return weatherRain;
        }
        return weatherClear;
    }

    if (roll < 0.008) {
        return weatherThunderstorm;
    }
    if (roll < 0.025) {
        return weatherStorm;
    }
    if (roll < 0.085) {
        return weatherRain;
    }
    return weatherClear;
}

function setStageWeather(state, biome) {
    state.activeWeather = rollStageWeather(biome);
    state.lightningCountdown = random(240, 600);
    state.lightningFlash = 0;
    state.lightningBoltTimer = 0;
    state.pendingThunderTimer = 0;
    updateWeatherSound(state);
}

function updateWeather(state, step) {
    state.lightningFlash = Math.max(0, state.lightningFlash - step * 0.16);
    state.lightningBoltTimer = Math.max(0, state.lightningBoltTimer - step);
    if (state.pendingThunderTimer > 0) {
        state.pendingThunderTimer -= step;
        if (state.pendingThunderTimer <= 0) {
            playThunderSound(state);
        }
    }

    if (state.activeWeather !== weatherThunderstorm || state.gameOver) {
        return;
    }

    state.lightningCountdown -= step;
    if (state.lightningCountdown > 0) {
        return;
    }

    state.lightningFlash = 1;
    state.lightningBoltTimer = random(4, 8);
    state.lightningBoltX = random(state.width * 0.12, state.width * 0.88);
    state.pendingThunderTimer = random(22, 68);
    state.lightningCountdown = random(260, 720);
}

function updatePhaserWeatherOverlay(state) {
    const overlay = state.phaserFx.weatherOverlay;
    overlay.clear();
    if (state.lightningFlash > 0) {
        overlay.fillStyle(0xdcecff, state.lightningFlash * 0.72);
        fillFullViewportOverlay(overlay, state);
    }

    if (state.lightningBoltTimer <= 0) {
        return;
    }

    overlay.lineStyle(4, 0xf4fbff, 0.95);
    overlay.beginPath();
    let x = state.lightningBoltX;
    overlay.moveTo(x, -8);
    for (let segment = 1; segment <= 7; segment++) {
        x += random(-state.width * 0.025, state.width * 0.025);
        overlay.lineTo(x, state.height * horizonRatio * segment / 7);
    }
    overlay.strokePath();
}

function updatePhaserSpeedStreaks(state) {
    const graphics = state.phaserFx.speedStreaks;
    const speedRatio = clamp(state.speed / Math.max(1, state.maxSpeed), 0, 1);
    const intensity = smoothStep(clamp((speedRatio - 0.54) / 0.46, 0, 1));
    graphics.clear();
    if (intensity <= 0 || state.gameOver) {
        return;
    }

    const lateralPositions = [-0.43, -0.31, -0.19, -0.08, 0.08, 0.19, 0.31, 0.43];
    for (let index = 0; index < 16; index++) {
        const phase = (state.distance * 0.0018 + index / 16) % 1;
        const startZ = 0.18 + phase * 0.78;
        const endZ = Math.min(1.08, startZ + 0.055 + intensity * 0.11);
        const startRoad = getRoadPoint(state, startZ);
        const endRoad = getRoadPoint(state, endZ);
        const lateral = lateralPositions[index % lateralPositions.length];
        const startX = lerp(startRoad.left, startRoad.right, lateral + 0.5);
        const endX = lerp(endRoad.left, endRoad.right, lateral + 0.5);
        const alpha = intensity * (0.11 + phase * 0.28);
        const width = lerp(1, 4.5, phase) * intensity;

        graphics.lineStyle(width + 3, 0x17324f, alpha * 0.42);
        graphics.beginPath();
        graphics.moveTo(startX, startRoad.y);
        graphics.lineTo(endX, endRoad.y);
        graphics.strokePath();
        graphics.lineStyle(width, index % 3 === 0 ? 0x7de8ff : 0xf5fbff, alpha);
        graphics.beginPath();
        graphics.moveTo(startX, startRoad.y);
        graphics.lineTo(endX, endRoad.y);
        graphics.strokePath();
    }
}

function getRoadTurnParallaxOffset(state, layerDepth) {
    const depth = clamp(layerDepth, 0, 1);
    const strength = lerp(0.0225, 0.11, depth);
    return -state.roadCurve * state.width * strength;
}

function getDistantBackgroundParallaxOffset(state) {
    const curveOffset = getRoadTurnParallaxOffset(state, 0.22);
    const heroPositionOffset = -(state.carX - state.width / 2) * distantPanoramaHeroParallaxStrength;
    return curveOffset + heroPositionOffset;
}

function updatePhaserFilters(state) {
    const { colourGrade, distortion } = state.phaserFx;
    const biome = getBiome(state.stage);
    colourGrade.clear();
    distortion.clear();

    if (biome.type === "alpine") {
        colourGrade.fillStyle(0x83dfff, 0.085);
        fillFullViewportOverlay(colourGrade, state);
    }
    if (biome.type === "space") {
        colourGrade.fillStyle(0x6d3cff, 0.07);
        fillFullViewportOverlay(colourGrade, state);
    }
    if (state.activeWeather === weatherRain) {
        colourGrade.fillStyle(0x6d88a8, 0.045);
        fillFullViewportOverlay(colourGrade, state);
    } else if (state.activeWeather === weatherStorm) {
        colourGrade.fillStyle(0x304865, 0.12);
        fillFullViewportOverlay(colourGrade, state);
    } else if (state.activeWeather === weatherThunderstorm) {
        colourGrade.fillStyle(0x172b48, 0.2);
        fillFullViewportOverlay(colourGrade, state);
    }

}

function updatePhaserSpeedVignette(state) {
    const graphics = state.phaserFx.speedVignette;
    const speedRatio = clamp(state.speed / Math.max(1, state.maxSpeed), 0, 1);
    const intensity = smoothStep(clamp((speedRatio - 0.72) / 0.28, 0, 1));
    graphics.clear();
    if (intensity <= 0 || state.gameOver) {
        return;
    }

    const stripCount = 9;
    const maximumWidth = Math.min(state.width * 0.085, 110);
    for (let strip = 0; strip < stripCount; strip++) {
        const progress = strip / stripCount;
        const stripWidth = maximumWidth / stripCount + 1;
        const alpha = intensity * 0.045 * (1 - progress);
        graphics.fillStyle(strip % 2 === 0 ? 0x07101f : 0x133957, alpha);
        graphics.fillRect(strip * stripWidth, 0, stripWidth, state.height);
        graphics.fillRect(state.width - (strip + 1) * stripWidth, 0, stripWidth, state.height);
    }
}

function fillFullViewportOverlay(graphics, state) {
    graphics.fillRect(
        -phaserFilterOverscan,
        -phaserFilterOverscan,
        state.width + phaserFilterOverscan * 2,
        state.height + phaserFilterOverscan * 2);
}

function updatePhaserCamera(state, step) {
    const camera = state.phaserScene.cameras.main;
    const speedRatio = clamp(state.speed / Math.max(1, state.maxSpeed), 0, 1);
    state.speedCameraCooldown = Math.max(0, state.speedCameraCooldown - step);
    if (speedRatio > 0.9 && state.speedCameraCooldown <= 0) {
        camera.shake(90, 0.00028, true);
        state.speedCameraCooldown = 24;
    }
}

function startCinematicTrackReveal(state) {
    state.phaserScene.cameras.main.flash(650, 52, 245, 197, false);
}

function createGameMusic(state) {
    const soundtrackIndex = state.musicTrackIndex % soundtrackUrls.length;
    const musicAudio = state.phaserScene.sound.add(`godzilla-soundtrack-${soundtrackIndex}`, {
        loop: false,
        volume: 0.3
    });
    musicAudio.once("complete", () => advanceGameMusic(state));
    return musicAudio;
}

function advanceGameMusic(state) {
    state.musicAudio?.destroy();
    state.musicAudio = null;
    state.musicStarted = false;
    state.musicTrackIndex = (state.musicTrackIndex + 1) % soundtrackUrls.length;
    playGameMusic(state);
}

function queueGameMusic(state) {
    state.phaserScene.time.delayedCall(0, () => playGameMusic(state));
}

function playGameMusic(state) {
    resumeSoundEffects(state);
    startEngineSound(state);
    startWeatherSound(state);

    if (!state.musicAudio) {
        state.musicAudio = createGameMusic(state);
    }

    if (state.musicStarted || state.musicAudio.isPlaying) {
        state.musicStarted = true;
        return;
    }

    try {
        state.musicAudio.play();
        state.musicStarted = state.musicAudio.isPlaying;
    } catch {
        state.musicStarted = false;
    }
}

function stopGameMusic(state) {
    if (!state.musicAudio) {
        return;
    }

    state.musicAudio.stop();
    state.musicAudio.destroy();
    state.musicAudio = null;
    state.musicStarted = false;
}

function resumeSoundEffects(state) {
    if (state.sfxContext && state.sfxContext.state === "suspended") {
        state.sfxContext.resume().catch(() => { });
    }
}

function getSoundEffectContext(state) {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) {
        return null;
    }

    if (!state.sfxContext) {
        state.sfxContext = new AudioContextType();
    }

    resumeSoundEffects(state);
    return state.sfxContext;
}

function stopSoundEffects(state) {
    if (!state.sfxContext) {
        return;
    }

    state.sfxContext.close().catch(() => { });
    state.sfxContext = null;
    state.engineSound = null;
    state.weatherSound = null;
}

function bindPhaserInput(state) {
    const { input } = state.phaserScene;
    input.keyboard.on("keydown", state.onKeyDown);
    input.keyboard.on("keyup", state.onKeyUp);
    input.on("pointerdown", state.onPointerDown);
    input.on("pointermove", state.onPointerMove);
    input.on("pointerup", state.onPointerUp);
    input.on("pointerupoutside", state.onPointerUp);
    input.gamepad?.once("connected", () => {
        state.message = "GAMEPAD CONNECTED";
        state.messageTimer = 90;
    });
}

function getPlayerControls(state) {
    const pad = state.phaserScene.input.gamepad?.getPad(0);
    const leftAxis = pad?.axes?.[0]?.getValue() ?? 0;
    const gamepadSteering = Math.abs(leftAxis) >= 0.16 ? leftAxis : 0;
    const gamepadAccelerating = (pad?.buttons?.[0]?.pressed ?? false)
        || (pad?.buttons?.[7]?.value ?? 0) > 0.12;
    const gamepadBraking = (pad?.buttons?.[1]?.pressed ?? false)
        || (pad?.buttons?.[6]?.value ?? 0) > 0.12;
    const keyboardSteering = (state.keys.has("arrowright") || state.keys.has("d") ? 1 : 0)
        - (state.keys.has("arrowleft") || state.keys.has("a") ? 1 : 0);
    const mouseAccelerating = state.pointerActive
        && (state.phaserScene.input.activePointer?.leftButtonDown() ?? false);
    return {
        accelerating: state.keys.has("arrowup") || state.keys.has("w") || mouseAccelerating || gamepadAccelerating,
        braking: state.keys.has("arrowdown") || state.keys.has("s") || state.keys.has(" ") || gamepadBraking,
        steering: clamp(keyboardSteering + gamepadSteering, -1, 1),
        restart: pad?.buttons?.[0]?.pressed ?? false,
        pad
    };
}

function startEngineSound(state) {
    if (state.engineSound) {
        return;
    }

    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const output = audioContext.createGain();
    output.gain.setValueAtTime(0.0001, audioContext.currentTime);
    output.connect(audioContext.destination);

    const filter = audioContext.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, audioContext.currentTime);
    filter.Q.value = 1.1;
    filter.connect(output);

    const rumble = audioContext.createOscillator();
    rumble.type = "sawtooth";
    rumble.frequency.setValueAtTime(36, audioContext.currentTime);
    const rumbleGain = audioContext.createGain();
    rumbleGain.gain.value = 0.72;
    rumble.connect(rumbleGain);
    rumbleGain.connect(filter);

    const combustion = audioContext.createOscillator();
    combustion.type = "square";
    combustion.frequency.setValueAtTime(72, audioContext.currentTime);
    const combustionGain = audioContext.createGain();
    combustionGain.gain.value = 0.18;
    combustion.connect(combustionGain);
    combustionGain.connect(filter);

    const windBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
    const windSamples = windBuffer.getChannelData(0);
    for (let i = 0; i < windSamples.length; i++) {
        windSamples[i] = Math.random() * 2 - 1;
    }
    const wind = audioContext.createBufferSource();
    wind.buffer = windBuffer;
    wind.loop = true;
    const windFilter = audioContext.createBiquadFilter();
    windFilter.type = "highpass";
    windFilter.frequency.value = 900;
    const windGain = audioContext.createGain();
    windGain.gain.value = 0;
    wind.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(output);

    const driveTone = audioContext.createOscillator();
    driveTone.type = "triangle";
    driveTone.frequency.value = 48;
    const driveGain = audioContext.createGain();
    driveGain.gain.value = 0.004;
    driveTone.connect(driveGain);
    driveGain.connect(filter);

    rumble.start();
    combustion.start();
    wind.start();
    driveTone.start();
    state.engineSound = {
        output,
        filter,
        rumble,
        rumbleGain,
        combustion,
        combustionGain,
        wind,
        windGain,
        driveTone,
        driveGain
    };
}

function updateEngineSound(state, accelerating) {
    if (!state.engineSound || !state.sfxContext) {
        return;
    }

    const now = state.sfxContext.currentTime;
    const speedRange = Math.max(1, state.maxSpeed - startingSpeed);
    const speedRatio = clamp((state.speed - startingSpeed) / speedRange, 0, 1);
    const throttle = accelerating && !state.gameOver ? 1 : 0;
    const engineFrequency = 36 + speedRatio * 78 + throttle * 18;
    const engineVolume = state.gameOver ? 0.0001 : 0.055 + speedRatio * 0.075 + throttle * 0.075;

    state.engineSound.rumble.frequency.setTargetAtTime(engineFrequency, now, 0.08);
    state.engineSound.combustion.frequency.setTargetAtTime(engineFrequency * 2.03, now, 0.08);
    state.engineSound.combustionGain.gain.setTargetAtTime(0.18 + speedRatio * 0.04 + throttle * 0.12, now, 0.08);
    state.engineSound.filter.frequency.setTargetAtTime(220 + speedRatio * 650 + throttle * 420, now, 0.1);
    state.engineSound.output.gain.setTargetAtTime(engineVolume, now, 0.08);
    state.engineSound.windGain.gain.setTargetAtTime(speedRatio * 0.032, now, 0.12);
    state.engineSound.driveTone.frequency.setTargetAtTime(48 + speedRatio * 66, now, 0.12);
    state.engineSound.driveGain.gain.setTargetAtTime(0.008 + speedRatio * 0.024 + throttle * 0.015, now, 0.12);
}

function startWeatherSound(state) {
    if (state.weatherSound) {
        updateWeatherSound(state);
        return;
    }

    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const duration = 4;
    const buffer = audioContext.createBuffer(2, audioContext.sampleRate * duration, audioContext.sampleRate);
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
        const samples = buffer.getChannelData(channel);
        let previous = 0;
        for (let index = 0; index < samples.length; index++) {
            const whiteNoise = Math.random() * 2 - 1;
            previous = previous * 0.72 + whiteNoise * 0.28;
            samples[index] = previous;
        }
    }

    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = audioContext.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1850;
    filter.Q.value = 0.42;
    const gain = audioContext.createGain();
    gain.gain.value = 0.0001;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);
    source.start();
    state.weatherSound = { source, filter, gain };
    updateWeatherSound(state);
}

function updateWeatherSound(state) {
    if (!state.weatherSound || !state.sfxContext) {
        return;
    }

    const targetVolume = state.activeWeather === weatherThunderstorm
        ? 0.15
        : state.activeWeather === weatherStorm
            ? 0.095
            : state.activeWeather === weatherRain
                ? 0.045
                : 0.0001;
    const targetFrequency = state.activeWeather === weatherThunderstorm
        ? 1250
        : state.activeWeather === weatherStorm
            ? 1550
            : 1900;
    const now = state.sfxContext.currentTime;
    state.weatherSound.gain.gain.setTargetAtTime(targetVolume, now, 0.7);
    state.weatherSound.filter.frequency.setTargetAtTime(targetFrequency, now, 0.7);
}

function playThunderSound(state) {
    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const playWhenReady = () => emitThunderSound(audioContext);
    if (audioContext.state === "running") {
        playWhenReady();
        return;
    }

    audioContext.resume().then(playWhenReady).catch(() => { });
}

function emitThunderSound(audioContext) {
    const now = audioContext.currentTime;
    const duration = 2.8;
    const output = audioContext.createGain();
    output.gain.setValueAtTime(0.0001, now);
    output.gain.exponentialRampToValueAtTime(0.58, now + 0.018);
    output.gain.exponentialRampToValueAtTime(0.16, now + 0.4);
    output.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    output.connect(audioContext.destination);

    const noiseBuffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * duration), audioContext.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index++) {
        const progress = index / samples.length;
        const rumble = Math.sin(index * 0.011) * 0.35;
        samples[index] = ((Math.random() * 2 - 1) * 0.72 + rumble) * Math.pow(1 - progress, 1.2);
    }

    const thunder = audioContext.createBufferSource();
    const lowPass = audioContext.createBiquadFilter();
    thunder.buffer = noiseBuffer;
    lowPass.type = "lowpass";
    lowPass.frequency.setValueAtTime(1450, now);
    lowPass.frequency.exponentialRampToValueAtTime(120, now + duration);
    lowPass.Q.value = 0.8;
    thunder.connect(lowPass);
    lowPass.connect(output);
    thunder.start(now);
    thunder.stop(now + duration);

    const crack = audioContext.createOscillator();
    const crackGain = audioContext.createGain();
    crack.type = "sawtooth";
    crack.frequency.setValueAtTime(92, now);
    crack.frequency.exponentialRampToValueAtTime(34, now + 0.7);
    crackGain.gain.setValueAtTime(0.34, now);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    crack.connect(crackGain);
    crackGain.connect(output);
    crack.start(now);
    crack.stop(now + 0.75);
}

function updateDynamicAudio(state) {
    if (!state.musicAudio || !state.musicStarted) {
        return;
    }
    const speedRatio = clamp(state.speed / Math.max(1, state.maxSpeed), 0, 1);
    const displayedSpeed = state.speed * speedDisplayMultiplier;
    const musicRate = displayedSpeed <= 100
        ? lerp(0.9, 1, clamp(displayedSpeed / 100, 0, 1))
        : lerp(1, 1.2, clamp((displayedSpeed - 100) / 200, 0, 1));
    const dangerMix = state.timeRemaining < 18 ? 1 : 0;
    const throttleDuck = state.controls?.accelerating && !state.gameOver ? 0.055 : 0;
    state.musicAudio.setRate(musicRate);
    state.musicAudio.setVolume(clamp(0.28 + speedRatio * 0.08 + dangerMix * 0.03 - throttleDuck, 0.2, 0.39));
}

function playNearMissSound(state) {
    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const playWhenReady = () => emitNearMissSound(audioContext);
    if (audioContext.state === "running") {
        playWhenReady();
        return;
    }

    audioContext.resume().then(playWhenReady).catch(() => { });
}

function emitNearMissSound(audioContext) {
    const now = audioContext.currentTime;
    const output = audioContext.createGain();
    output.gain.setValueAtTime(0.0001, now);
    output.gain.exponentialRampToValueAtTime(0.34, now + 0.018);
    output.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
    output.connect(audioContext.destination);

    const sweep = audioContext.createOscillator();
    sweep.type = "sawtooth";
    sweep.frequency.setValueAtTime(240, now);
    sweep.frequency.exponentialRampToValueAtTime(980, now + 0.34);
    sweep.connect(output);
    sweep.start(now);
    sweep.stop(now + 0.38);

    [659.25, 987.77, 1318.51].forEach((frequency, index) => {
        const noteStart = now + 0.12 + index * 0.1;
        const noteGain = audioContext.createGain();
        const note = audioContext.createOscillator();
        note.type = "triangle";
        note.frequency.setValueAtTime(frequency, noteStart);
        noteGain.gain.setValueAtTime(0.0001, noteStart);
        noteGain.gain.exponentialRampToValueAtTime(0.2, noteStart + 0.012);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.18);
        note.connect(noteGain);
        noteGain.connect(output);
        note.start(noteStart);
        note.stop(noteStart + 0.2);
    });
}

function playBrakeSound(state) {
    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const playWhenReady = () => emitBrakeSound(audioContext, state.speed / Math.max(1, state.maxSpeed));
    if (audioContext.state === "running") {
        playWhenReady();
        return;
    }

    audioContext.resume().then(playWhenReady).catch(() => { });
}

function emitBrakeSound(audioContext, speedRatio) {
    const now = audioContext.currentTime;
    const duration = 0.62;
    const intensity = clamp(speedRatio, 0.2, 1);
    const output = audioContext.createGain();
    output.gain.setValueAtTime(0.0001, now);
    output.gain.exponentialRampToValueAtTime(0.4 + intensity * 0.16, now + 0.018);
    output.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    output.connect(audioContext.destination);

    const noiseBuffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * duration), audioContext.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index++) {
        const progress = index / samples.length;
        const attack = Math.min(1, progress / 0.035);
        const fade = Math.pow(1 - progress, 1.45);
        samples[index] = (Math.random() * 2 - 1) * attack * fade;
    }

    const airRelease = audioContext.createBufferSource();
    const airFilter = audioContext.createBiquadFilter();
    airRelease.buffer = noiseBuffer;
    airFilter.type = "bandpass";
    airFilter.frequency.setValueAtTime(1450 + intensity * 420, now);
    airFilter.frequency.exponentialRampToValueAtTime(260, now + duration);
    airFilter.Q.value = 0.62;
    airRelease.connect(airFilter);
    airFilter.connect(output);
    airRelease.start(now);
    airRelease.stop(now + duration);

    const brakeTone = audioContext.createOscillator();
    const brakeToneGain = audioContext.createGain();
    brakeTone.type = "triangle";
    brakeTone.frequency.setValueAtTime(150 + intensity * 90, now);
    brakeTone.frequency.exponentialRampToValueAtTime(62, now + 0.28);
    brakeToneGain.gain.setValueAtTime(0.08 + intensity * 0.08, now);
    brakeToneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    brakeTone.connect(brakeToneGain);
    brakeToneGain.connect(output);
    brakeTone.start(now);
    brakeTone.stop(now + 0.31);
}

function playCrashSound(state, force) {
    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const now = audioContext.currentTime;
    const output = audioContext.createGain();
    output.gain.setValueAtTime(0.0001, now);
    output.gain.exponentialRampToValueAtTime(0.42 + force * 0.18, now + 0.012);
    output.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    output.connect(audioContext.destination);

    const thump = audioContext.createOscillator();
    thump.type = "sawtooth";
    thump.frequency.setValueAtTime(96 + force * 58, now);
    thump.frequency.exponentialRampToValueAtTime(34, now + 0.28);
    thump.connect(output);
    thump.start(now);
    thump.stop(now + 0.34);

    const scrapeFilter = audioContext.createBiquadFilter();
    scrapeFilter.type = "bandpass";
    scrapeFilter.frequency.setValueAtTime(950, now);
    scrapeFilter.frequency.exponentialRampToValueAtTime(190, now + 0.2);
    scrapeFilter.Q.value = 1.4;
    scrapeFilter.connect(output);

    const noiseBuffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * 0.24), audioContext.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
        samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length);
    }

    const noise = audioContext.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.connect(scrapeFilter);
    noise.start(now);
    noise.stop(now + 0.24);
}

function resetGame(state) {
    state.speed = startingSpeed;
    state.maxSpeed = 30;
    state.distance = 0;
    state.skyTime = 0;
    state.score = 0;
    state.stage = 1;
    state.previousBiome = getBiome(1);
    state.biomeTransitionTimer = 0;
    state.activeBiomeTransitionDuration = biomeTransitionDuration;
    state.celestialTransitionProgress = 0;
    state.previousNightStage = null;
    state.sunriseProgress = 0;
    state.sunriseStartHeightRatio = sunriseHorizonHeightRatio;
    state.sunriseTargetHeightRatio = sunriseBaseMaximumHeightRatio;
    state.sunHeightRatio = sunriseHorizonHeightRatio;
    state.sunsetStartHeightRatio = sunriseHorizonHeightRatio;
    setStageWeather(state, getBiome(1));
    state.stageDistance = 60000;
    state.timeRemaining = initialStageTimeSeconds;
    state.combo = 1;
    state.nearMissBoostTimer = 0;
    state.nearMissOverspeedDecayDelayTimer = 0;
    state.nearMissAnnouncementTimer = 0;
    state.carX = getPlayerLaneCenter(state, startingPlayerLane);
    state.targetX = state.carX;
    state.heroPedalOffset = 0;
    state.roadCurve = 0;
    state.targetRoadCurve = 0;
    state.roadCurveStart = 0;
    state.roadCurveTransitionProgress = 1;
    state.roadCurveTransitionDuration = 1;
    state.roadSegmentTimer = initialStraightDuration;
    state.roadSegmentIsCorner = false;
    state.roadSegmentIsChicane = false;
    state.roadSegmentChicanePhase = 0;
    state.roadSegmentDirection = 0;
    state.roadSegmentName = "straight";
    resetPhaserClouds(state);
    state.impactFlash = 0;
    state.crashShake = 0;
    state.crashRings = [];
    state.controls = null;
    state.wasBraking = false;
    state.gamepadRestartPressed = false;
    state.speedCameraCooldown = 0;
    state.trafficWhooshCooldown = 0;
    state.message = "";
    state.messageTimer = 0;
    state.stageAnnouncement = getStageAnnouncement(1);
    state.stageAnnouncementTimer = stageAnnouncementDuration;
    state.collisionCooldown = 0;
    state.gameOver = false;
    state.traffic = [];
    state.stageBarrier = null;
    state.nextStageBarrier = null;
    state.midStageBarrierEvent = null;
    state.skyTrafficEvent = null;
    state.nextSkyTrafficAt = random(skyTrafficMinimumDelay, skyTrafficMaximumDelay);
    scheduleMidStageBarrier(state);
    state.sameDirectionHorizonMemory.clear();
    state.roadside = [];
    seedRoadside(state);
    state.groundDebris = [];
    state.groundDebrisSpawnAccumulator = 0;
    seedGroundDebris(state);
    state.sparks = [];
    state.nextTrafficAt = 500 * getTrafficSpawnScale(1);
}

function resize(state) {
    state.width = Math.max(320, Math.floor(state.phaserScene.scale.gameSize.width));
    state.height = Math.max(260, Math.floor(state.phaserScene.scale.gameSize.height));
    state.ctx.setTransform(1, 0, 0, 1, 0, 0);
    state.carX = state.carX || getPlayerLaneCenter(state, startingPlayerLane);
    state.targetX = state.targetX || state.carX;
    if (!state.cloudsInitialized) {
        resetPhaserClouds(state);
    }
}

function update(state, step) {
    state.skyTime += step / 60;
    updatePhaserClouds(state, step);
    updateSkyTraffic(state, step);
    const controls = getPlayerControls(state);
    state.controls = controls;
    state.celestialTransitionProgress = Math.min(
        1,
        state.celestialTransitionProgress + step / celestialTransitionDuration);
    updateSunrise(state, step);
    if (state.gameOver) {
        if (controls.restart && !state.gamepadRestartPressed) {
            resetGame(state);
            state.gamepadRestartPressed = true;
            return;
        }
        state.gamepadRestartPressed = controls.restart;
        state.speed = Math.max(0, state.speed - 0.45 * step);
        state.impactFlash = Math.max(0, state.impactFlash - 0.035 * step);
        updateSparks(state, step);
        updateCrashFx(state, step);
        return;
    }

    state.gamepadRestartPressed = controls.restart;
    const accelerating = controls.accelerating;
    const braking = controls.braking;
    if (braking && !state.wasBraking && state.speed > 0.5) {
        playBrakeSound(state);
    }
    state.wasBraking = braking;
    const heroPedalTarget = braking
        ? state.height * 0.009
        : accelerating
            ? -state.height * 0.006
            : 0;
    state.heroPedalOffset = lerp(
        state.heroPedalOffset,
        heroPedalTarget,
        Math.min(1, step * 0.13));

    state.timeRemaining -= step / 60;
    if (state.timeRemaining <= 0) {
        state.timeRemaining = 0;
        state.gameOver = true;
        state.message = "TIME UP";
        state.messageTimer = 999999;
        state.combo = 1;
        burstSparks(state, state.carX, state.height * playerYRatio);
        return;
    }

    state.maxSpeed = Math.min(getStageMaximumSpeed(state.stage), 30 + state.stage * 2.5 + state.distance / 2600);
    const nearMissBoostWasActive = state.nearMissBoostTimer > 0;
    state.nearMissBoostTimer = Math.max(0, state.nearMissBoostTimer - step);
    state.nearMissOverspeedDecayDelayTimer = Math.max(0, state.nearMissOverspeedDecayDelayTimer - step);
    state.nearMissAnnouncementTimer = Math.max(0, state.nearMissAnnouncementTimer - step);
    if (nearMissBoostWasActive && state.nearMissBoostTimer <= 0) {
        state.combo = 1;
        state.nearMissAnnouncementTimer = 0;
    }
    const nearMissBoostActive = state.nearMissBoostTimer > 0;

    if (accelerating) {
        const accelerationMultiplier = nearMissBoostActive
            ? getNearMissAccelerationMultiplier(state)
            : 1;
        state.speed += getAccelerationRate(state.speed) * accelerationMultiplier * step;
    } else {
        state.speed -= coastingDecelerationRate * step;
    }

    if (braking) {
        state.speed -= brakingDecelerationRate * step;
    }

    if (state.nearMissOverspeedDecayDelayTimer > 0) {
        state.speed = Math.max(0, state.speed);
    } else if (state.speed > state.maxSpeed) {
        state.speed = Math.max(state.maxSpeed, state.speed - nearMissOverspeedDecayRate * step);
    } else {
        state.speed = clamp(state.speed, 0, state.maxSpeed);
    }
    applyOffRoadDrag(state, step);
    state.distance += state.speed * step;
    state.score += Math.floor((state.speed * state.combo * step) / 4);
    updateRoadSegment(state, step);
    state.impactFlash = Math.max(0, state.impactFlash - 0.035 * step);
    updateCrashFx(state, step);
    state.collisionCooldown = Math.max(0, state.collisionCooldown - step);
    state.trafficWhooshCooldown = Math.max(0, state.trafficWhooshCooldown - step);
    state.messageTimer = Math.max(0, state.messageTimer - step);
    state.stageAnnouncementTimer = Math.max(0, state.stageAnnouncementTimer - step);
    state.biomeTransitionTimer = Math.max(0, state.biomeTransitionTimer - step);

    if (state.distance >= state.stageDistance) {
        advanceStage(state);
    }

    prepareNextStageBarrier(state);
    updateMidStageBarrierEvent(state);

    const steering = controls.steering;

    const outsideCornerPull = -state.roadCurve * state.speed * outsideCornerPullStrength * step;
    const canSteer = Math.round(state.speed * speedDisplayMultiplier) > 0;

    if (!canSteer) {
        state.targetX = state.carX;
    } else if (state.pointerActive) {
        const rect = state.canvas.getBoundingClientRect();
        state.targetX = state.pointerX - rect.left + outsideCornerPull;
    } else {
        state.targetX += (steering * state.speed * manualSteeringStrength * step) + outsideCornerPull;
    }

    const playerY = state.height * playerYRatio;
    const road = roadBounds(state, playerY);
    const playerWidth = clamp(state.width * 0.078, 52, 88);
    const screenEdgePadding = getHeroTruckRenderSize(road, playerWidth) * 0.12;
    const minimumRoadX = screenEdgePadding;
    const maximumRoadX = state.width - screenEdgePadding;
    state.targetX = clamp(state.targetX, minimumRoadX, maximumRoadX);
    const desiredLateralMovement = (state.targetX - state.carX) * Math.min(1, lateralSteeringResponse * step);
    const maximumLateralMovement = maxLateralMovementPerFrame * step;
    state.carX += clamp(desiredLateralMovement, -maximumLateralMovement, maximumLateralMovement);
    state.carX = clamp(state.carX, minimumRoadX, maximumRoadX);

    state.nextTrafficAt -= state.speed * step * 1.7;
    if (state.nextTrafficAt <= 0) {
        const spawned = spawnTraffic(state);
        const spawnScale = getTrafficSpawnScale(state.stage);
        state.nextTrafficAt = spawned
            ? clamp((random(290, 720) - state.speed * 8) * spawnScale, 120 * spawnScale, 650 * spawnScale)
            : 180 * spawnScale;
    }

    for (const car of state.traffic) {
        const direction = car.direction ?? getTrafficDirectionForLane(car.lane);
        const relativeSpeed = direction === trafficDirectionSame
            ? state.speed - car.speed
            : (state.speed + car.speed) * oncomingTrafficClosingSpeedScale;
        car.z += relativeSpeed / 3200 * step;
    }

    if (state.stageBarrier) {
        state.stageBarrier.collisionDelay = Math.max(0, state.stageBarrier.collisionDelay - step);
    }

    scoreCleanPasses(state);
    rememberSameDirectionTrafficAtHorizon(state);
    state.traffic = state.traffic.filter((car) => isTrafficWithinViewport(state, car));
    updateRoadside(state, step);
    updateGroundDebris(state, step);
    updateSparks(state, step);
    testNearMisses(state);
    testTrafficHits(state);
    testStageBarrierHit(state);
}

function applyOffRoadDrag(state, step) {
    const playerY = state.height * playerYRatio;
    const road = roadBounds(state, playerY);
    const fallbackWidth = clamp(state.width * 0.078, 52, 88);
    const projectedSize = getHeroTruckRenderSize(road, fallbackWidth);
    const roadFootprintWidth = projectedSize * 0.48;
    const truckLeft = state.carX - roadFootprintWidth / 2;
    const truckRight = state.carX + roadFootprintWidth / 2;
    const overlapWidth = Math.max(0, Math.min(truckRight, road.right) - Math.max(truckLeft, road.left));
    const overlapRatio = overlapWidth / roadFootprintWidth;
    const offRoadAmount = clamp(
        (offRoadSlowdownOverlapThreshold - overlapRatio) / offRoadSlowdownOverlapThreshold,
        0,
        1);
    if (offRoadAmount <= 0) {
        return;
    }

    const deceleration = lerp(
        coastingDecelerationRate,
        maximumOffRoadDecelerationRate,
        offRoadAmount);
    const offRoadDeceleration = deceleration * offRoadAmount;
    const isDrivingBackToSafety = state.controls?.accelerating && !state.controls?.braking;
    const accelerationMultiplier = getNearMissAccelerationMultiplier(state);
    const availableAcceleration = getAccelerationRate(state.speed) * accelerationMultiplier;
    const cappedOffRoadDeceleration = isDrivingBackToSafety
        ? Math.min(offRoadDeceleration, availableAcceleration * 0.65)
        : offRoadDeceleration;
    state.speed = Math.max(0, state.speed - cappedOffRoadDeceleration * step);
}

function advanceStage(state) {
    state.previousBiome = getBiome(state.stage);
    state.previousNightStage = isNightStage(state.stage);
    state.stage++;
    setStageWeather(state, getBiome(state.stage));
    playStageCompleteSound(state);
    state.stageDistance += 60000 + state.stage * 10000;
    state.timeRemaining += Math.max(
        stageTimeBonusMinimumSeconds,
        stageTimeBonusBaseSeconds - state.stage * stageTimeBonusReductionPerStage);
    state.score += 5000 * state.stage;
    state.combo = Math.min(8, state.combo + 1);
    state.activeBiomeTransitionDuration = biomeTransitionDuration;
    state.biomeTransitionTimer = state.activeBiomeTransitionDuration;
    state.celestialTransitionProgress = 0;
    startSunEventForStage(state);
    state.stageAnnouncement = getStageAnnouncement(state.stage);
    state.stageAnnouncementTimer = stageAnnouncementDuration;
    animatePhaserStageAnnouncement(state);
    state.impactFlash = 0.55;
    createStageBarrier(state);
    startCinematicTrackReveal(state);
    triggerStageCompleteFx(state);
}

function startSunEventForStage(state) {
    if (isNightStage(state.stage)) {
        state.sunsetStartHeightRatio = state.sunHeightRatio;
        return;
    }

    const isConsecutiveDaytimeStage = state.previousNightStage === false;
    state.sunriseStartHeightRatio = isConsecutiveDaytimeStage
        ? state.sunHeightRatio
        : sunriseHorizonHeightRatio;
    state.sunHeightRatio = state.sunriseStartHeightRatio;
    state.sunriseTargetHeightRatio = isConsecutiveDaytimeStage
        ? Math.max(
            sunriseMaximumHeightRatio,
            state.sunriseTargetHeightRatio - sunriseConsecutiveStageHeightIncreaseRatio)
        : sunriseBaseMaximumHeightRatio;
    state.sunriseProgress = 0;
}

function updateSunrise(state, step) {
    if (isNightStage(state.stage) || state.sunriseProgress >= 1) {
        return;
    }

    state.sunriseProgress = Math.min(1, state.sunriseProgress + step / sunriseDuration);
    state.sunHeightRatio = lerp(
        state.sunriseStartHeightRatio,
        state.sunriseTargetHeightRatio,
        smoothStep(state.sunriseProgress));
}

function triggerStageCompleteFx(state) {
    state.phaserFx.stageBurst.emitParticleAt(
        state.width / 2,
        state.height * stageAnnouncementYRatio,
        72);
}

function playStageCompleteSound(state) {
    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const startTime = audioContext.currentTime;
    const notes = [392, 523.25, 659.25, 783.99];
    notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const noteStart = startTime + index * 0.11;
        oscillator.type = index === notes.length - 1 ? "square" : "triangle";
        oscillator.frequency.setValueAtTime(frequency, noteStart);
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.16, noteStart + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.24);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteStart + 0.25);
    });
}

function createStageBarrier(state) {
    const shouldCreateBarrier = state.nextStageBarrier
        ?? shouldStageHaveBarrier(state.stage);
    state.stageBarrier = shouldCreateBarrier
        ? {
            collisionDelay: 180,
            segmentStartDistance: state.distance + stageBarrierProjectionDistance,
            segmentEndDistance: state.stageDistance
        }
        : null;
    state.nextStageBarrier = null;
    state.midStageBarrierEvent = null;
    if (!state.stageBarrier) {
        scheduleMidStageBarrier(state);
    }
}

function scheduleMidStageBarrier(state) {
    if (state.stageBarrier || Math.random() >= midStageBarrierSpawnChance) {
        state.midStageBarrierEvent = null;
        return;
    }

    const stageLength = Math.max(1, state.stageDistance - state.distance);
    const startDistance = state.distance + stageLength * random(0.34, 0.62);
    state.midStageBarrierEvent = {
        warningDistance: Math.max(state.distance + 2000, startDistance - midStageBarrierWarningLeadDistance),
        startDistance,
        endDistance: Math.min(state.stageDistance - 2500, startDistance + stageLength * random(0.16, 0.27)),
        warned: false,
        active: false
    };
}

function updateMidStageBarrierEvent(state) {
    const event = state.midStageBarrierEvent;
    if (!event) {
        return;
    }

    if (!event.warned && state.distance >= event.warningDistance) {
        event.warned = true;
        state.stageBarrier = {
            collisionDelay: Number.POSITIVE_INFINITY,
            warningOnly: true,
            segmentStartDistance: event.startDistance,
            segmentEndDistance: event.endDistance
        };
    }

    if (!event.active && state.distance >= event.startDistance - stageBarrierProjectionDistance) {
        event.active = true;
        state.stageBarrier = {
            collisionDelay: 90,
            warningOnly: false,
            segmentStartDistance: event.startDistance,
            segmentEndDistance: event.endDistance
        };
    }

    if (event.active && state.distance >= event.endDistance + stageBarrierProjectionDistance * 1.12) {
        state.stageBarrier = null;
        state.midStageBarrierEvent = null;
    }
}

function shouldStageHaveBarrier(stage) {
    const biome = getBiome(stage);
    return biome.population < stageBarrierMaximumPopulation
        && Math.random() < stageBarrierSpawnChance;
}

function prepareNextStageBarrier(state) {
    const remaining = state.stageDistance - state.distance;
    if (remaining > 7000 || remaining < 0 || state.nextStageBarrier !== null) {
        return;
    }

    state.nextStageBarrier = shouldStageHaveBarrier(state.stage + 1);
}

function updateRoadSegment(state, step) {
    const distanceStep = step * state.speed / roadSequenceReferenceSpeed * roadSequenceSpeedScale;
    updateRoadCurveTransition(state, distanceStep);
    state.roadSegmentTimer -= distanceStep;
    if (state.roadSegmentTimer > 0) {
        return;
    }

    if (state.roadSegmentIsCorner) {
        if (!state.roadSegmentIsChicane && Math.random() < 0.3) {
            const profile = roadCornerProfiles[Math.floor(random(0, roadCornerProfiles.length))];
            const direction = -state.roadSegmentDirection;
            setRoadCurveTarget(state, profile.curve * direction, profile.transitionDuration);
            state.roadSegmentTimer = random(profile.minimumDuration * 0.6, profile.maximumDuration * 0.6);
            state.roadSegmentIsChicane = true;
            state.roadSegmentChicanePhase = 1;
            state.roadSegmentDirection = direction;
            state.roadSegmentName = `${direction < 0 ? "left" : "right"}-${profile.name}-chicane`;
            return;
        }

        if (state.roadSegmentChicanePhase === 1) {
            const profile = roadCornerProfiles[Math.floor(random(0, roadCornerProfiles.length))];
            const direction = -state.roadSegmentDirection;
            setRoadCurveTarget(state, profile.curve * direction, profile.transitionDuration);
            state.roadSegmentTimer = random(profile.minimumDuration * 0.5, profile.maximumDuration * 0.5);
            state.roadSegmentChicanePhase = 2;
            state.roadSegmentDirection = direction;
            state.roadSegmentName = `${direction < 0 ? "left" : "right"}-${profile.name}-chicane-exit`;
            return;
        }

        setRoadCurveTarget(state, 0, cornerExitTransitionDuration);
        state.roadSegmentTimer = random(minimumStraightDuration, maximumStraightDuration);
        state.roadSegmentIsCorner = false;
        state.roadSegmentIsChicane = false;
        state.roadSegmentChicanePhase = 0;
        state.roadSegmentDirection = 0;
        state.roadSegmentName = "straight";
        return;
    }

    const profile = roadCornerProfiles[Math.floor(random(0, roadCornerProfiles.length))];
    const direction = Math.random() < 0.5 ? -1 : 1;
    setRoadCurveTarget(state, profile.curve * direction, profile.transitionDuration);
    state.roadSegmentTimer = random(profile.minimumDuration, profile.maximumDuration);
    state.roadSegmentIsCorner = true;
    state.roadSegmentIsChicane = false;
    state.roadSegmentChicanePhase = 0;
    state.roadSegmentDirection = direction;
    state.roadSegmentName = `${direction < 0 ? "left" : "right"}-${profile.name}`;
}

function setRoadCurveTarget(state, target, duration) {
    state.roadCurveStart = state.roadCurve;
    state.targetRoadCurve = target;
    state.roadCurveTransitionProgress = 0;
    state.roadCurveTransitionDuration = Math.max(1, duration / 16.67);
}

function updateRoadCurveTransition(state, distanceStep) {
    if (state.roadCurveTransitionProgress >= 1 || distanceStep <= 0) {
        return;
    }

    state.roadCurveTransitionProgress = Math.min(
        1,
        state.roadCurveTransitionProgress + distanceStep / state.roadCurveTransitionDuration);
    const easedProgress = 0.5 - Math.cos(Math.PI * state.roadCurveTransitionProgress) / 2;
    state.roadCurve = lerp(state.roadCurveStart, state.targetRoadCurve, easedProgress);
}

function getBiome(stage) {
    return biomes[(stage - 1) % biomes.length];
}

function getStageAnnouncement(stage) {
    return `STAGE ${stage}\n${getBiome(stage).name}`;
}

function isNightStage(stage) {
    const biome = getBiome(stage);
    return biome.type === "space" || nightStageNames.has(biome.name);
}

function getBiomePalette(state) {
    const biome = getBiome(state.stage);
    const progress = state.biomeTransitionTimer <= 0
        ? 1
        : 1 - state.biomeTransitionTimer / state.activeBiomeTransitionDuration;
    const palette = state.biomeTransitionTimer <= 0
        ? biome
        : {
            ...biome,
            sky: biome.sky.map((color, index) => lerpColor(state.previousBiome.sky[index], color, progress)),
            ground: biome.ground.map((color, index) => lerpColor(state.previousBiome.ground[index], color, progress))
        };
    const daylight = getCelestialDaylight(state);
    return {
        ...palette,
        sky: palette.sky.map((color, index) => lerpColor(celestialNightSky[index], color, daylight)),
        ground: palette.ground.map((color, index) => lerpColor(celestialNightGround[index], color, daylight))
    };
}

function getCelestialDaylight(state) {
    const transition = state.celestialTransitionProgress;
    const night = isNightStage(state.stage);
    if (night && state.previousNightStage === true) {
        return 0;
    }

    if (!night && state.previousNightStage === false) {
        return 1;
    }

    return night
        ? 1 - smoothStep(clamp(transition * 2, 0, 1))
        : smoothStep(transition);
}

function getTrafficSpawnScale(stage) {
    const population = Math.max(100, getBiome(stage).population);
    const populationFactor = clamp((Math.log10(population) - 2) / 4.75, 0, 1);
    const trafficDensity = clamp(0.15 + populationFactor * 0.85, 0.15, 1);
    return trafficSpawnScale / trafficDensity;
}

function getStageMaximumSpeedKmh(stage) {
    return baseMaximumSpeedKmh + Math.max(0, stage - 1) * stageMaximumSpeedIncreaseKmh;
}

function getStageMaximumSpeed(stage) {
    return getStageMaximumSpeedKmh(stage) / speedDisplayMultiplier;
}

function getNearMissBoostStack(state) {
    return state.nearMissBoostTimer > 0 ? Math.max(0, state.combo - 1) : 0;
}

function getNearMissAccelerationMultiplier(state) {
    return Math.min(
        nearMissMaximumAccelerationMultiplier,
        1 + getNearMissBoostStack(state) * (nearMissAccelerationMultiplier - 1));
}

function getNearMissSpeedBonusKmh(comboNumber) {
    if (comboNumber <= 3) {
        return 0.5 + comboNumber * 0.5;
    }

    const maximumBonusProgress = clamp(
        (comboNumber - 3) / (nearMissMaximumBonusCombo - 3),
        0,
        1);
    return lerp(2, nearMissMaximumSpeedBonusKmh, maximumBonusProgress);
}

function getAccelerationRate(speed) {
    if (speed < firstAccelerationLimit) {
        return truckAccelerationRate;
    }

    if (speed < secondAccelerationLimit) {
        return truckAccelerationRate * 0.5;
    }

    return truckAccelerationRate * 0.25;
}

function spawnTraffic(state) {
    const openLanes = Array.from({ length: trafficLaneCount }, (_, index) => index + 1)
        .filter((lane) => canSpawnTrafficInLane(state, lane));
    if (openLanes.length === 0) {
        return false;
    }

    const playerLane = getPlayerLane(state);
    const weightedLanes = openLanes.flatMap((lane) => {
        const baseWeight = trafficLaneSpawnWeights[lane - 1];
        const weight = lane === playerLane
            ? Math.max(1, Math.floor(baseWeight / 2))
            : baseWeight;
        return Array(weight).fill(lane);
    });
    const lane = weightedLanes[Math.floor(random(0, weightedLanes.length))];
    const direction = getTrafficDirectionForLane(lane);
    const rememberedModelId = direction === trafficDirectionSame
        ? state.sameDirectionHorizonMemory.get(lane)
        : undefined;
    const model = rememberedModelId
        ? getTrafficModel(rememberedModelId)
        : trafficModels[Math.floor(random(0, trafficModels.length))];
    if (rememberedModelId) {
        state.sameDirectionHorizonMemory.delete(lane);
    }
    const trafficSpeed = getTrafficSpeedForLane(lane, direction);
    state.traffic.push({
        lane,
        direction,
        z: -0.035,
        modelId: model.id,
        speed: trafficSpeed,
        xOffset: 0,
        passed: false,
        nearMissAwarded: false
    });
    return true;
}

function canSpawnTrafficInLane(state, lane) {
    const sameLaneGap = 0.38;
    if (state.traffic.some((car) => car.lane === lane && car.z < sameLaneGap)) {
        return false;
    }

    const horizonTraffic = state.traffic.filter((car) => car.z < 0.22);
    const blockedLanes = new Set(horizonTraffic.map((car) => car.lane));
    blockedLanes.add(lane);
    return blockedLanes.size < trafficLaneCount;
}

function rememberSameDirectionTrafficAtHorizon(state) {
    for (const car of state.traffic) {
        const direction = car.direction ?? getTrafficDirectionForLane(car.lane);
        if (direction === trafficDirectionSame && car.z <= -0.2) {
            state.sameDirectionHorizonMemory.set(car.lane, car.modelId);
        }
    }
}

function getPlayerLane(state) {
    const bounds = roadBounds(state, state.height * playerYRatio);
    const laneWidth = (bounds.right - bounds.left) / trafficLaneCount;
    return clamp(Math.floor((state.carX - bounds.left) / laneWidth) + 1, 1, trafficLaneCount);
}

function getPlayerLaneCenter(state, lane) {
    const bounds = roadBounds(state, state.height * playerYRatio);
    const laneWidth = (bounds.right - bounds.left) / trafficLaneCount;
    return bounds.left + laneWidth * (clamp(lane, 1, trafficLaneCount) - 0.5);
}

function getTrafficDirectionForLane(lane) {
    return lane <= sameDirectionLaneCount ? trafficDirectionSame : trafficDirectionOncoming;
}

function getTrafficSpeedForLane(lane, direction) {
    if (direction === trafficDirectionSame) {
        return sameDirectionLaneSpeeds[lane - 1] / speedDisplayMultiplier;
    }

    return random(70, 140) / speedDisplayMultiplier;
}

function updateRoadside(state, step) {
    if (state.roadside.length < roadsideItemLimit && Math.random() < 0.32) {
        for (let spawn = 0; spawn < roadsideSpawnBatchSize && state.roadside.length < roadsideItemLimit; spawn++) {
            const candidate = createRoadsideCandidate(state, random(0.01, 0.12));
            if (!hasRoadsideOverlap(state, candidate)) {
                state.roadside.push(candidate);
            }
        }
    }

    for (const item of state.roadside) {
        item.z += (state.speed / roadPerspectiveDistanceScale) * step;
    }

    state.roadside = state.roadside.filter((item) => item.z < 1.18);
}

function seedRoadside(state) {
    const maximumAttempts = initialRoadsideItemCount * 8;
    for (let attempt = 0; attempt < maximumAttempts && state.roadside.length < initialRoadsideItemCount; attempt++) {
        const candidate = createRoadsideCandidate(state, random(0, 1.08));
        if (!hasRoadsideOverlap(state, candidate)) {
            state.roadside.push(candidate);
        }
    }
}

function updateGroundDebris(state, step) {
    for (const item of state.groundDebris) {
        item.z += (state.speed / roadPerspectiveDistanceScale) * step;
    }

    state.groundDebris = state.groundDebris.filter((item) => item.z < 1.18);
    const missingItems = groundDebrisItemLimit - state.groundDebris.length;
    state.groundDebrisSpawnAccumulator += Math.min(groundDebrisSpawnPerFrame, missingItems);
    const spawnCount = Math.min(missingItems, Math.floor(state.groundDebrisSpawnAccumulator));
    state.groundDebrisSpawnAccumulator -= spawnCount;
    for (let index = 0; index < spawnCount; index++) {
        state.groundDebris.push(createGroundDebrisCandidate(state, random(0.01, groundDebrisHorizonSpawnDepth)));
    }
}

function seedGroundDebris(state) {
    for (let index = 0; index < initialGroundDebrisItemCount; index++) {
        state.groundDebris.push(createGroundDebrisCandidate(state, random(0, 1.16)));
    }
}

function createGroundDebrisCandidate(state, z) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const lateralPosition = groundDebrisMinimumLateralPosition
        + Math.pow(random(0, 1), groundDebrisLateralDistributionExponent)
        * (groundDebrisMaximumLateralPosition - groundDebrisMinimumLateralPosition);
    return {
        z,
        side,
        lateralPosition,
        variant: Math.floor(random(0, 4)),
        rotation: random(-0.32, 0.32),
        size: random(0.55, 1.35),
        hue: random(0, 1)
    };
}

function createRoadsideCandidate(state, z) {
    const biome = getBiome(state.stage);
    const roadsideTypes = biome.roadside;
    const commonSpritePool = roadsideCommonSpritePools[biome.type] ?? roadsideCommonSpritePools.coast;
    const rareSpritePool = roadsideRareSpritePoolsByStage[biome.name] ?? [0, 3, 4];
    const isRare = Math.floor(random(0, roadsideRareFrequency)) === 0;
    const spritePool = isRare ? rareSpritePool : commonSpritePool;
    const side = Math.random() < 0.5 ? -1 : 1;
    const spriteIndex = spritePool[Math.floor(random(0, spritePool.length))];
    const isLargeLandmark = isRare;

    const minimumLateralPosition = isLargeLandmark ? 0.72 : 0.08;
    const placement = chooseWeightedRoadsidePlacement(minimumLateralPosition);
    return {
        z,
        side,
        type: roadsideTypes[Math.floor(random(0, roadsideTypes.length))],
        spriteCategory: isRare ? "rare" : "common",
        spriteIndex,
        spriteVariant: Math.floor(random(0, roadsideSpriteVariantCount)),
        hue: random(0, 1),
        band: placement.band,
        lateralPosition: placement.lateralPosition
    };
}

function chooseWeightedRoadsidePlacement(minimumLateralPosition) {
    const placementBands = roadsideBandPositions
        .map((lateralPosition, band) => ({
            lateralPosition,
            band,
            weight: roadsideBandWeights[band]
        }))
        .filter(({ lateralPosition }) => lateralPosition >= minimumLateralPosition);
    const totalPlacementWeight = placementBands.reduce((total, placement) => total + placement.weight, 0);
    let placementRoll = random(0, totalPlacementWeight);
    let selection = placementBands[placementBands.length - 1];
    for (const placement of placementBands) {
        placementRoll -= placement.weight;
        if (placementRoll <= 0) {
            selection = placement;
            break;
        }
    }

    const lateralJitter = Math.min(0.055, selection.lateralPosition * 0.3);
    const lateralPosition = clamp(
        selection.lateralPosition + random(-lateralJitter, lateralJitter),
        minimumLateralPosition,
        1.14);
    return {
        band: selection.band,
        lateralPosition
    };
}

function hasRoadsideOverlap(state, candidate) {
    return state.roadside.some((item) => {
        if (item.side !== candidate.side) {
            return false;
        }

        const largeTypes = ["palm", "tower", "pine", "antenna", "cactus"];
        const minGap = largeTypes.includes(item.type) || largeTypes.includes(candidate.type) ? 0.075 : 0.045;
        return item.band === candidate.band && Math.abs(item.z - candidate.z) < minGap;
    });
}

function updateSparks(state, step) {
    for (const spark of state.sparks) {
        spark.x += spark.vx * step;
        spark.y += spark.vy * step;
        spark.life -= 0.045 * step;
    }

    state.sparks = state.sparks.filter((spark) => spark.life > 0);
}

function updateCrashFx(state, step) {
    state.crashShake = Math.max(0, state.crashShake - 0.045 * step);
    for (const ring of state.crashRings) {
        ring.radius += ring.speed * step;
        ring.life -= 0.045 * step;
    }

    state.crashRings = state.crashRings.filter((ring) => ring.life > 0);
}

function testTrafficHits(state) {
    const playerY = state.height * playerYRatio;
    const playerBounds = getHeroCollisionBounds(state);
    for (const car of state.traffic) {
        const trafficBounds = getTrafficCollisionBounds(state, car);
        if (state.collisionCooldown <= 0
            && vehicleCollisionBoundsOverlap(playerBounds, trafficBounds)) {
            const impactForce = clamp(state.speed / state.maxSpeed, 0.35, 1);
            state.traffic = state.traffic.filter((candidate) => candidate !== car);
            state.speed = Math.max(0, state.speed * 0.2);
            state.impactFlash = 1;
            state.collisionCooldown = 70;
            state.combo = 1;
            state.nearMissBoostTimer = 0;
            state.nearMissOverspeedDecayDelayTimer = 0;
            state.nearMissAnnouncementTimer = 0;
            state.message = "IMPACT";
            state.messageTimer = 70;
            triggerCrashFx(state, state.carX, playerY, impactForce);
            break;
        }
    }
}

function testNearMisses(state) {
    const playerBounds = getHeroCollisionBounds(state);
    for (const car of state.traffic) {
        if (car.nearMissAwarded || car.z < 0.55 || car.z > 1.05) {
            continue;
        }

        const trafficBounds = getTrafficCollisionBounds(state, car);
        const verticalOverlap = playerBounds.bottom > trafficBounds.top && playerBounds.top < trafficBounds.bottom;
        const centreGap = Math.abs(trafficBounds.centreX - playerBounds.centreX);
        const collisionGap = (trafficBounds.width + playerBounds.width) / 2;
        if (verticalOverlap
            && centreGap > collisionGap
            && centreGap < collisionGap + nearMissDetectionPadding) {
            car.nearMissAwarded = true;
            const nearMissNumber = state.combo;
            state.combo += 1;
            state.nearMissBoostTimer = nearMissBoostDuration;
            state.nearMissOverspeedDecayDelayTimer = nearMissOverspeedDecayDelay;
            state.nearMissAnnouncementTimer = nearMissAnnouncementDuration;
            state.speed += getNearMissSpeedBonusKmh(nearMissNumber) / speedDisplayMultiplier;
            state.score += 750 * state.combo;
            playNearMissSound(state);
        }
    }
}

function scoreCleanPasses(state) {
    for (const car of state.traffic) {
        if (car.passed || car.z < 1.03) {
            continue;
        }

        car.passed = true;
        state.score += 120 * state.combo;
        playTrafficWhooshSound(state, car);
    }
}

function playTrafficWhooshSound(state, car) {
    if (state.trafficWhooshCooldown > 0 || state.speed <= 2) {
        return;
    }

    const playerBounds = getHeroCollisionBounds(state);
    const trafficBounds = getTrafficCollisionBounds(state, car);
    const centreGap = Math.abs(trafficBounds.centreX - playerBounds.centreX);
    const closePassLimit = (trafficBounds.width + playerBounds.width) / 2
        + nearMissDetectionPadding * 2.4;
    if (centreGap > closePassLimit) {
        return;
    }

    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const now = audioContext.currentTime;
    const duration = 0.42;
    const buffer = audioContext.createBuffer(
        1,
        Math.ceil(audioContext.sampleRate * duration),
        audioContext.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let index = 0; index < samples.length; index++) {
        const envelope = Math.sin(index / samples.length * Math.PI);
        samples[index] = (Math.random() * 2 - 1) * envelope;
    }

    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    const filter = audioContext.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1250, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + duration);
    filter.Q.value = 0.72;
    const gain = audioContext.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    const panner = audioContext.createStereoPanner?.();
    if (panner) {
        panner.pan.value = clamp(
            (trafficBounds.centreX - state.width / 2) / (state.width * 0.5),
            -0.9,
            0.9);
    }
    source.connect(filter);
    filter.connect(gain);
    gain.connect(panner ?? audioContext.destination);
    panner?.connect(audioContext.destination);
    source.start(now);
    source.stop(now + duration);
    state.trafficWhooshCooldown = 12;
}

function burstSparks(state, x, y) {
    for (let i = 0; i < 44; i++) {
        state.sparks.push({
            x,
            y,
            vx: random(-11, 11),
            vy: random(-10, 5),
            life: random(0.35, 1.15),
            color: i % 3 === 0 ? "#ff315c" : i % 3 === 1 ? "#ffd166" : "#34f5c5"
        });
    }
    state.phaserFx.sparks.emitParticleAt(x, y, 36);
}

function testStageBarrierHit(state) {
    if (!state.stageBarrier
        || state.stageBarrier.warningOnly
        || state.stageBarrier.collisionDelay > 0) {
        return;
    }

    if (state.distance < state.stageBarrier.segmentStartDistance
        || state.distance > state.stageBarrier.segmentEndDistance) {
        return;
    }

    if (state.speed <= 0) {
        return;
    }

    const playerBounds = getHeroCollisionBounds(state);
    const barrierBounds = getStageBarrierBounds(state);
    if (!collisionBoundsOverlap(playerBounds, barrierBounds)) {
        return;
    }

    // Resolve contact every frame. The divider is a solid centre boundary, not
    // an impact pad: keep the truck immediately beside its nearest edge.
    const reboundDirection = playerBounds.centreX < barrierBounds.centreX
        ? -1
        : playerBounds.centreX > barrierBounds.centreX
            ? 1
            : state.targetX <= barrierBounds.centreX ? -1 : 1;

    const clearance = Math.max(2, playerBounds.width * 0.06);
    const safeX = reboundDirection < 0
        ? barrierBounds.left - playerBounds.width / 2 - clearance
        : barrierBounds.right + playerBounds.width / 2 + clearance;
    const clampedX = clamp(safeX, 0, state.width);
    if (reboundDirection < 0) {
        state.carX = Math.min(state.carX, clampedX);
        state.targetX = Math.min(state.targetX, clampedX);
    } else {
        state.carX = Math.max(state.carX, clampedX);
        state.targetX = Math.max(state.targetX, clampedX);
    }

    // Keep the original impact feedback, but only once per contact cooldown.
    if (state.speed <= 0 || state.collisionCooldown > 0) {
        return;
    }

    const impactForce = clamp(state.speed / state.maxSpeed, 0.35, 1);
    state.speed = Math.max(0, state.speed * 0.2);
    state.impactFlash = 1;
    state.collisionCooldown = 70;
    state.combo = 1;
    state.nearMissBoostTimer = 0;
    state.nearMissOverspeedDecayDelayTimer = 0;
    state.nearMissAnnouncementTimer = 0;
    state.message = "BARRIER IMPACT";
    state.messageTimer = 70;
    triggerCrashFx(state, state.carX, state.height * playerYRatio, impactForce);
}

function triggerCrashFx(state, x, y, force) {
    state.crashShake = Math.max(state.crashShake, 1.4 + force * 0.9);
    state.crashRings.push({
        x,
        y,
        radius: 18,
        speed: 7 + force * 7,
        life: 1,
        color: "#ffd166"
    });
    state.crashRings.push({
        x,
        y,
        radius: 7,
        speed: 4 + force * 5,
        life: 0.85,
        color: "#ff315c"
    });
    burstSparks(state, x, y);
    state.phaserScene.cameras.main.shake(360, 0.009 + force * 0.01, true);
    state.phaserScene.cameras.main.flash(150, 255, 74, 64, false);
    const actuator = state.controls?.pad?.vibration;
    actuator?.playEffect?.("dual-rumble", {
        duration: 220,
        strongMagnitude: force,
        weakMagnitude: force * 0.65
    }).catch?.(() => { });
    playCrashSound(state, force);
}

function draw(state) {
    const shake = state.crashShake > 0
        ? {
            x: (Math.random() * 2 - 1) * state.crashShake * 16,
            y: (Math.random() * 2 - 1) * state.crashShake * 12
        }
        : { x: 0, y: 0 };

    state.ctx.save();
    drawSkyBackdrop(state);
    drawSun(state);
    drawSkyDetails(state);
    state.ctx.translate(shake.x, shake.y);
    drawBiomeHorizon(state, drawBiomeFarHorizonForBiome);
    drawBirdLayer(state);
    drawSkyTrafficLayer(state);
    drawCloudLayer(state);
    drawBiomeHorizon(state, drawBiomeCloseHorizonForBiome);
    drawCelestialAtmosphere(state);
    drawRoad(state);
    drawReflectiveRoadStuds(state);
    drawStageBarrier(state);
    drawProceduralRoadEffects(state);
    drawGroundDebris(state);
    drawRoadside(state);
    drawCheckpointGate(state);
    drawVehiclesByPerspective(state);
    drawSparks(state);
    drawCrashRings(state);
    state.ctx.restore();
    drawSceneLighting(state);
}

function drawSkyBackdrop(state) {
    const { ctx, width, height } = state;
    const biome = getBiomePalette(state);
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, biome.sky[0]);
    sky.addColorStop(0.5, biome.sky[1]);
    sky.addColorStop(1, biome.sky[2]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);
}

function drawSkyDetails(state) {
    const { ctx, width, height } = state;
    const biome = getBiomePalette(state);

    if (biome.type === "space") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        for (let i = 0; i < 90; i++) {
            const x = (i * 97 + state.distance * (i % 3) * 0.002) % width;
            const y = 12 + ((i * 53) % Math.floor(height * 0.42));
            const size = i % 11 === 0 ? 2 : 1;
            ctx.fillRect(x, y, size, size);
        }
    }
}

function drawBirdLayer(state) {
    if (getBiome(state.stage).type !== "space" && !isNightStage(state.stage)) {
        drawBirdFlocks(state);
    }
}

function drawSkyTrafficLayer(state) {
    drawSkyTraffic(state);
}

function updateSkyTraffic(state, step) {
    if (state.skyTrafficEvent) {
        state.skyTrafficEvent.age += step;
        if (state.skyTrafficEvent.age >= state.skyTrafficEvent.duration) {
            state.skyTrafficEvent = null;
            state.nextSkyTrafficAt = random(skyTrafficMinimumDelay, skyTrafficMaximumDelay);
        }
        return;
    }

    state.nextSkyTrafficAt -= step;
    if (state.nextSkyTrafficAt > 0) {
        return;
    }

    const isSpace = getBiome(state.stage).type === "space";
    const types = isSpace
        ? ["saucer", "rocket", "martian-pod", "space-freighter"]
        : ["airplane", "helicopter", "blimp", "paraglider", "glider", "hot-air-balloon"];
    const type = types[Math.floor(Math.random() * types.length)];
    const durationByType = {
        airplane: 1120,
        helicopter: 1320,
        blimp: 1880,
        paraglider: 1680,
        glider: 1580,
        "hot-air-balloon": 1640,
        saucer: 540,
        rocket: 460,
        "martian-pod": 760,
        "space-freighter": 900
    };
    state.skyTrafficEvent = {
        type,
        age: 0,
        duration: durationByType[type] * 4,
        direction: Math.random() < 0.5 ? -1 : 1,
        startXRatio: random(0.18, 0.82),
        heightRatio: ["airplane", "blimp"].includes(type)
            ? random(0.065, 0.16)
            : random(0.16, 0.34),
        sizeScale: random(0.328, 0.472),
        phase: random(0, Math.PI * 2)
    };
    playSkyTrafficSound(state, type, state.skyTrafficEvent.direction);
}

function playSkyTrafficSound(state, type, direction) {
    if (["paraglider", "glider", "hot-air-balloon"].includes(type)) {
        return;
    }

    const audioContext = getSoundEffectContext(state);
    if (!audioContext) {
        return;
    }

    const now = audioContext.currentTime;
    const isSpacecraft = ["saucer", "rocket", "martian-pod", "space-freighter"].includes(type);
    const duration = type === "blimp" ? 1.8 : 1.25;
    const oscillator = audioContext.createOscillator();
    oscillator.type = isSpacecraft ? "sine" : type === "helicopter" ? "square" : "sawtooth";
    const startFrequency = isSpacecraft ? 190 : type === "helicopter" ? 48 : 92;
    const endFrequency = isSpacecraft ? 520 : type === "helicopter" ? 62 : 66;
    oscillator.frequency.setValueAtTime(startFrequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
    const filter = audioContext.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = isSpacecraft ? 1100 : 420;
    const gain = audioContext.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(isSpacecraft ? 0.032 : 0.022, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    const panner = audioContext.createStereoPanner?.();
    if (panner) {
        panner.pan.setValueAtTime(-direction * 0.72, now);
        panner.pan.linearRampToValueAtTime(direction * 0.72, now + duration);
    }
    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(panner ?? audioContext.destination);
    panner?.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + duration);
}

function drawSkyTraffic(state) {
    const event = state.skyTrafficEvent;
    if (!event) {
        return;
    }

    const { ctx, width, height } = state;
    const progress = clamp(event.age / event.duration, 0, 1);
    const hiddenY = height * (horizonRatio + 0.055);
    const baseSize = clamp(width / 42, 24, 58) * event.sizeScale;
    const risesBehindScenery = skyTrafficRisingTypes.has(event.type);
    const descendsToGround = ["paraglider", "glider"].includes(event.type);
    const travel = smoothStep(progress);
    const directionStart = event.direction > 0 ? -width * 0.16 : width * 1.16;
    const directionEnd = event.direction > 0 ? width * 1.16 : -width * 0.16;
    const flightX = descendsToGround
        ? width * event.startXRatio
            + Math.sin(progress * Math.PI * 2.2 + event.phase) * width * 0.026
            + (travel - 0.5) * width * 0.2 * event.direction
        : risesBehindScenery
        ? width * event.startXRatio + (travel - 0.5) * width * 0.12 * event.direction
        : lerp(directionStart, directionEnd, travel);
    const x = flightX + getDistantBackgroundParallaxOffset(state);
    const flightArc = Math.sin(progress * Math.PI);
    const y = descendsToGround
        ? lerp(-baseSize * 1.55, hiddenY + baseSize * 0.52, travel)
            + Math.sin(progress * Math.PI * 3.4 + event.phase) * height * 0.012
        : risesBehindScenery
        ? hiddenY - flightArc * height * (horizonRatio - event.heightRatio)
        : height * event.heightRatio + Math.sin(progress * Math.PI * 2 + event.phase) * height * 0.012;

    ctx.save();
    ctx.translate(x, y);
    // The generated sky sprites are authored facing left. Mirror them only
    // when travelling right so aircraft never appear to fly backwards.
    const spriteFacingDirection = state.skyTrafficSprites?.[event.type]
        ? -event.direction
        : event.direction;
    ctx.scale(spriteFacingDirection, 1);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    drawSkyTrafficVehicle(ctx, event.type, baseSize, state.skyTime, state.skyTrafficSprites);
    ctx.restore();
}

function drawSkyTrafficVehicle(ctx, type, size, time, sprites = null) {
    const sprite = sprites?.[type];
    if (sprite?.complete && sprite.naturalWidth > 0) {
        const proportions = type === "hot-air-balloon"
            ? { width: 1.28, height: 1.82 }
            : { width: 2.25, height: 1.32 };
        const sourceRatio = sprite.naturalWidth / sprite.naturalHeight;
        const targetWidth = size * proportions.width;
        const targetHeight = Math.min(size * proportions.height, targetWidth / sourceRatio);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(sprite, -targetWidth / 2, -targetHeight / 2, targetWidth, targetHeight);
        if (type === "helicopter") {
            drawAnimatedHelicopterRotor(ctx, size, time);
        }
        return;
    }

    ctx.lineWidth = Math.max(1.5, size * 0.045);
    ctx.strokeStyle = "rgba(16, 29, 43, 0.94)";

    if (type === "airplane" || type === "glider") {
        ctx.fillStyle = type === "glider" ? "#f4f6f0" : "#dce8ee";
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.lineTo(size * 0.72, -size * 0.12);
        ctx.lineTo(size, 0);
        ctx.lineTo(size * 0.72, size * 0.12);
        ctx.lineTo(-size, size * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = type === "glider" ? "#ffc857" : "#3c9bd6";
        ctx.beginPath();
        ctx.moveTo(-size * 0.15, 0);
        ctx.lineTo(-size * 0.58, size * (type === "glider" ? 0.72 : 0.5));
        ctx.lineTo(size * 0.42, size * 0.08);
        ctx.lineTo(-size * 0.42, -size * (type === "glider" ? 0.64 : 0.42));
        ctx.closePath();
        ctx.fill();
        return;
    }

    if (type === "helicopter") {
        ctx.fillStyle = "#e94f37";
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.62, size * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(-size * 0.98, -size * 0.08, size * 0.62, size * 0.14);
        ctx.fillStyle = "#86d7ec";
        ctx.beginPath();
        ctx.ellipse(size * 0.25, -size * 0.05, size * 0.25, size * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#1a2430";
        ctx.beginPath();
        ctx.moveTo(-size * 0.72, size * 0.4);
        ctx.lineTo(size * 0.55, size * 0.4);
        ctx.stroke();
        drawAnimatedHelicopterRotor(ctx, size, time);
        return;
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.lineTo(size, 0);
        ctx.stroke();
        ctx.restore();
        return;
    }

    if (type === "blimp") {
        const gradient = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
        gradient.addColorStop(0, "#fff1a6");
        gradient.addColorStop(1, "#e26d3f");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, size, size * 0.46, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#243746";
        ctx.fillRect(-size * 0.2, size * 0.42, size * 0.46, size * 0.18);
        ctx.beginPath();
        ctx.moveTo(-size * 0.84, 0);
        ctx.lineTo(-size * 1.16, -size * 0.32);
        ctx.lineTo(-size * 1.05, size * 0.24);
        ctx.closePath();
        ctx.fill();
        return;
    }

    if (type === "paraglider") {
        ctx.fillStyle = "#ff5f76";
        ctx.beginPath();
        ctx.arc(0, -size * 0.42, size * 0.82, Math.PI, Math.PI * 2);
        ctx.lineTo(size * 0.62, -size * 0.28);
        ctx.quadraticCurveTo(0, -size * 0.55, -size * 0.62, -size * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-size * 0.62, -size * 0.28);
        ctx.lineTo(0, size * 0.5);
        ctx.lineTo(size * 0.62, -size * 0.28);
        ctx.stroke();
        ctx.fillStyle = "#172231";
        ctx.beginPath();
        ctx.arc(0, size * 0.36, size * 0.11, 0, Math.PI * 2);
        ctx.fill();
        return;
    }

    if (type === "hot-air-balloon") {
        const gradient = ctx.createLinearGradient(0, -size, 0, size * 0.4);
        gradient.addColorStop(0, "#ffd166");
        gradient.addColorStop(0.55, "#ef476f");
        gradient.addColorStop(1, "#7b2cbf");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.35, size * 0.62, size * 0.82, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#8d5a35";
        ctx.fillRect(-size * 0.18, size * 0.55, size * 0.36, size * 0.25);
        return;
    }

    if (type === "rocket") {
        ctx.fillStyle = "#dce8ee";
        ctx.beginPath();
        ctx.moveTo(size, 0);
        ctx.lineTo(size * 0.55, -size * 0.3);
        ctx.lineTo(-size * 0.62, -size * 0.26);
        ctx.lineTo(-size * 0.85, size * 0.26);
        ctx.lineTo(size * 0.55, size * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ff7b00";
        ctx.beginPath();
        ctx.moveTo(-size * 0.82, -size * 0.18);
        ctx.lineTo(-size * (1.25 + Math.sin(time * 18) * 0.12), 0);
        ctx.lineTo(-size * 0.82, size * 0.18);
        ctx.fill();
        return;
    }

    if (type === "space-freighter") {
        const gradient = ctx.createLinearGradient(0, -size * 0.4, 0, size * 0.4);
        gradient.addColorStop(0, "#8fa9bd");
        gradient.addColorStop(1, "#26394b");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(size, 0);
        ctx.lineTo(size * 0.45, -size * 0.38);
        ctx.lineTo(-size * 0.82, -size * 0.3);
        ctx.lineTo(-size, 0);
        ctx.lineTo(-size * 0.82, size * 0.3);
        ctx.lineTo(size * 0.45, size * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#3df5ff";
        for (let index = -2; index <= 2; index++) {
            ctx.fillRect(index * size * 0.24, -size * 0.08, size * 0.11, size * 0.12);
        }
        return;
    }

    const saucerGradient = ctx.createLinearGradient(0, -size * 0.35, 0, size * 0.35);
    saucerGradient.addColorStop(0, "#d8e7f0");
    saucerGradient.addColorStop(1, "#586d81");
    ctx.fillStyle = saucerGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(84, 238, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(0, -size * 0.08, size * 0.42, Math.PI, Math.PI * 2);
    ctx.fill();
    if (type === "martian-pod") {
        ctx.fillStyle = "#7cff4f";
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.15, size * 0.18, size * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0b1620";
        ctx.beginPath();
        ctx.ellipse(-size * 0.07, -size * 0.18, size * 0.035, size * 0.07, -0.25, 0, Math.PI * 2);
        ctx.ellipse(size * 0.07, -size * 0.18, size * 0.035, size * 0.07, 0.25, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawAnimatedHelicopterRotor(ctx, size, time) {
    const rotorY = -size * 0.3;
    const rotorRadius = size * 1.08;
    const bladeSweep = 0.78 + Math.abs(Math.sin(time * 22)) * 0.22;
    ctx.save();
    ctx.translate(0, rotorY);
    ctx.strokeStyle = "rgba(238, 250, 255, 0.8)";
    ctx.lineWidth = Math.max(1.25, size * 0.042);
    ctx.shadowColor = "rgba(9, 20, 34, 0.6)";
    ctx.shadowBlur = Math.max(1, size * 0.08);
    ctx.beginPath();
    ctx.moveTo(-rotorRadius * bladeSweep, 0);
    ctx.lineTo(rotorRadius * bladeSweep, 0);
    ctx.stroke();
    ctx.globalAlpha = 0.24 + (1 - bladeSweep) * 0.8;
    ctx.beginPath();
    ctx.moveTo(-rotorRadius * 0.72, ctx.lineWidth * 0.7);
    ctx.lineTo(rotorRadius * 0.72, ctx.lineWidth * 0.7);
    ctx.stroke();
    ctx.restore();
}

function drawBirdFlocks(state) {
    const { ctx, width, height } = state;
    const birdScale = clamp(width / 1280, 0.85, 1.45);
    // Birds are drawn before the close panorama, so this lower baseline lets the
    // foreground silhouette naturally hide both their take-off and landing.
    const hiddenY = height * (horizonRatio + 0.07);
    const backgroundParallaxOffset = getDistantBackgroundParallaxOffset(state);
    ctx.save();
    ctx.strokeStyle = "rgba(35, 54, 72, 0.74)";
    ctx.lineWidth = Math.max(1, width / 1600);
    ctx.lineCap = "round";
    ctx.fillStyle = "rgba(35, 54, 72, 0.7)";

    for (const flock of birdFlockProfiles) {
        const cyclePosition = state.skyTime / flock.cycleDuration + flock.phase;
        const cycleIndex = Math.floor(cyclePosition);
        const cycleProgress = cyclePosition - cycleIndex;
        if (cycleProgress >= flock.activeRatio) {
            continue;
        }

        const flightProgress = cycleProgress / flock.activeRatio;
        const flockStartX = width * lerp(0.18, 0.82, getBirdRandomValue(flock.seed + cycleIndex * 19));
        for (let index = 0; index < flock.count; index++) {
            const birdSeed = flock.seed + cycleIndex * 101 + index * 23;
            const size = flock.size * birdScale * (0.92 + (index % 3) * 0.06);
            const emergenceDelay = index * 0.035 + getBirdRandomValue(birdSeed + 2) * 0.08;
            const individualProgress = clamp(
                (flightProgress - emergenceDelay) / Math.max(0.1, 1 - emergenceDelay * 1.7),
                0,
                1);
            if (individualProgress <= 0 || individualProgress >= 1) {
                continue;
            }

            const startOffset = (getBirdRandomValue(birdSeed + 5) - 0.5) * width * 0.1;
            const driftDirection = getBirdRandomValue(birdSeed + 7) * 2 - 1;
            const horizontalTravel = width * lerp(0.018, 0.075, getBirdRandomValue(birdSeed + 11)) * driftDirection;
            const flightHeight = flock.flightHeight * lerp(0.76, 1.18, getBirdRandomValue(birdSeed + 13));
            const flightArc = Math.sin(individualProgress * Math.PI);
            const independentBob = Math.sin(
                state.skyTime * (1.8 + index * 0.21) + flock.seed + index * 1.37)
                * size * (0.65 + index * 0.08);
            const independentSway = Math.sin(
                state.skyTime * (0.7 + index * 0.09) + index * 2.1)
                * size * (0.75 + index * 0.12);
            const x = flockStartX
                + startOffset
                + horizontalTravel * smoothStep(individualProgress)
                + independentSway
                + backgroundParallaxOffset;
            const y = hiddenY
                - flightArc * height * flightHeight
                + independentBob;
            const wing = size * (0.94 + (index % 3) * 0.08);
            const flap = Math.sin(
                state.skyTime * (flock.flapSpeed + index * 0.31) + index * 1.17);
            const wingTipY = y - flap * wing * 0.72;
            const wingControlY = y - flap * wing * 0.26 - wing * 0.1;
            ctx.beginPath();
            ctx.moveTo(x - wing, wingTipY);
            ctx.quadraticCurveTo(x - wing * 0.42, wingControlY, x, y);
            ctx.quadraticCurveTo(x + wing * 0.42, wingControlY, x + wing, wingTipY);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(x, y + size * 0.1, size * 0.18, size * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    ctx.restore();
}

function getBirdRandomValue(seed) {
    const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return value - Math.floor(value);
}

function drawCelestialAtmosphere(state) {
    const { ctx, width, height } = state;
    const { warm, cool } = getCelestialAtmosphereIntensity(state);
    const backgroundBottom = height * horizonRatio + 6;
    if (warm > 0) {
        ctx.fillStyle = `rgba(255, 118, 82, ${warm * 0.14})`;
        ctx.fillRect(0, 0, width, backgroundBottom);
        ctx.fillStyle = `rgba(94, 25, 68, ${warm * 0.055})`;
        ctx.fillRect(0, 0, width, backgroundBottom);
    }
    if (cool > 0) {
        ctx.fillStyle = `rgba(40, 92, 180, ${cool * 0.09})`;
        ctx.fillRect(0, 0, width, backgroundBottom);
        ctx.fillStyle = `rgba(4, 8, 35, ${cool * 0.13})`;
        ctx.fillRect(0, 0, width, backgroundBottom);
    }
}

function drawSceneLighting(state) {
    const { ctx, width, height } = state;
    const daylight = getCelestialDaylight(state);
    const nightIntensity = 1 - daylight;
    const { warm, cool } = getCelestialAtmosphereIntensity(state);
    ctx.save();

    if (nightIntensity > 0.01) {
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = `rgba(28, 42, 88, ${nightIntensity * 0.3})`;
        ctx.fillRect(0, 0, width, height);
    }

    if (warm > 0.01) {
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = `rgba(255, 116, 76, ${warm * 0.08})`;
        ctx.fillRect(0, 0, width, height);
    }

    if (cool > 0.01 || nightIntensity > 0.01) {
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = `rgba(70, 130, 220, ${cool * 0.055 + nightIntensity * 0.035})`;
        ctx.fillRect(0, 0, width, height);
    }

    ctx.restore();
}

function getCelestialAtmosphereIntensity(state) {
    const transition = state.celestialTransitionProgress;
    const night = isNightStage(state.stage);
    const previousNight = state.previousNightStage;
    if ((night && previousNight === true) || (!night && previousNight === false)) {
        return { warm: 0, cool: 0 };
    }

    const sunProgress = smoothStep(transition);
    const horizonProgress = smoothStep(clamp(transition * 2, 0, 1));
    if (night) {
        const moonriseProgress = smoothStep(clamp(transition * 2 - 1, 0, 1));
        const moonAtmosphereProgress = smoothStep(clamp((transition - 0.5) * 4, 0, 1));
        return {
            warm: horizonProgress * (1 - moonriseProgress),
            cool: moonAtmosphereProgress * (1 - moonriseProgress)
        };
    }

    return {
        warm: 1 - sunProgress,
        cool: horizonProgress
    };
}

function createPhaserClouds(state) {
    createCloudTextures(state.phaserScene);
    state.cloudSprites = cloudProfiles.map((profile) => {
        const textureKey = `godzilla-cloud-${profile.variant}`;
        const sprite = state.phaserScene.add.image(0, 0, textureKey)
            .setOrigin(0.5)
            .setAlpha(clamp(profile.alpha * cloudOpacityMultiplier, 0, 0.86))
            .setScrollFactor(0)
            .setDepth(1)
            .setVisible(false);
        const image = state.phaserScene.textures.get(textureKey).getSourceImage();
        return { sprite, profile, image };
    });
}

function createCloudTextures(scene) {
    for (const variant of ["wispy", "cumulus", "layered", "cirrus", "puffbank"]) {
        const key = `godzilla-cloud-${variant}`;
        if (scene.textures.exists(key)) {
            continue;
        }

        const texture = scene.textures.createCanvas(key, 512, 224);
        paintCloudTexture(texture.context, variant);
        texture.refresh();
    }
}

function paintCloudTexture(ctx, variant) {
    const puffLayouts = {
        wispy: [[105, 123, 115, 28, 0.24], [232, 99, 150, 35, 0.3], [380, 120, 118, 26, 0.2]],
        cumulus: [[112, 132, 88, 42, 0.3], [192, 103, 105, 58, 0.38], [290, 88, 98, 64, 0.42], [383, 125, 112, 42, 0.29], [250, 144, 196, 34, 0.28]],
        layered: [[92, 139, 118, 34, 0.22], [190, 116, 106, 48, 0.3], [284, 110, 132, 52, 0.32], [400, 136, 110, 36, 0.22], [255, 151, 238, 28, 0.23]],
        cirrus: [[90, 121, 122, 18, 0.15], [205, 102, 156, 22, 0.2], [336, 119, 150, 17, 0.16], [430, 106, 78, 14, 0.12]],
        puffbank: [[93, 137, 96, 38, 0.25], [159, 112, 84, 48, 0.31], [234, 126, 112, 42, 0.34], [315, 100, 94, 52, 0.33], [393, 132, 106, 38, 0.26], [258, 151, 222, 30, 0.24]]
    };
    const puffs = puffLayouts[variant] ?? puffLayouts.cumulus;
    ctx.save();
    ctx.shadowColor = "rgba(91, 127, 161, 0.12)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 6;
    for (const [x, y, radiusX, radiusY, opacity] of puffs) {
        paintCloudPuff(ctx, x, y, radiusX, radiusY, opacity);
    }
    ctx.restore();
}

function paintCloudPuff(ctx, x, y, radiusX, radiusY, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(radiusX, radiusY);
    const gradient = ctx.createRadialGradient(0, -0.15, 0.05, 0, 0, 1);
    gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
    gradient.addColorStop(0.48, `rgba(242, 249, 255, ${opacity * 0.82})`);
    gradient.addColorStop(0.8, `rgba(211, 230, 244, ${opacity * 0.38})`);
    gradient.addColorStop(1, "rgba(191, 216, 236, 0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function resetPhaserClouds(state) {
    for (const { sprite, profile } of state.cloudSprites) {
        const displayWidth = state.width * profile.width * 2.2 * cloudScaleMultiplier;
        const displayHeight = state.height * profile.height * 2.4 * cloudTextureVerticalPaddingScale * cloudScaleMultiplier;
        sprite.setDisplaySize(displayWidth, displayHeight);
        sprite.setPosition(
            random(-displayWidth / 2, state.width + displayWidth / 2),
            state.height * profile.y);
        sprite.setVisible(false);
    }
    state.cloudsInitialized = true;
}

function updatePhaserClouds(state, step) {
    for (const { sprite, profile } of state.cloudSprites) {
        const displayWidth = state.width * profile.width * 2.2 * cloudScaleMultiplier;
        const displayHeight = state.height * profile.height * 2.4 * cloudTextureVerticalPaddingScale * cloudScaleMultiplier;
        sprite.setDisplaySize(displayWidth, displayHeight);
        sprite.y = state.height * profile.y;
        sprite.setVisible(false);
        sprite.x += profile.speed * step;
        if (sprite.x - displayWidth / 2 > state.width) {
            sprite.x = -displayWidth / 2;
        }
    }
}

function drawCloudLayer(state) {
    if (getBiome(state.stage).type === "space" || state.gameOver) {
        return;
    }

    state.ctx.save();
    state.ctx.translate(getDistantBackgroundParallaxOffset(state), 0);
    for (const { sprite, profile, image } of state.cloudSprites) {
        state.ctx.globalAlpha = clamp(profile.alpha * cloudOpacityMultiplier, 0, 0.94);
        state.ctx.drawImage(
            image,
            sprite.x - sprite.displayWidth / 2,
            sprite.y - sprite.displayHeight / 2,
            sprite.displayWidth,
            sprite.displayHeight);
    }
    state.ctx.restore();
}

function drawSun(state) {
    const { ctx, width, height } = state;
    const night = isNightStage(state.stage);
    const previousNight = state.previousNightStage;
    const transition = state.celestialTransitionProgress;
    const sunsetProgress = smoothStep(clamp(transition * 2, 0, 1));
    const moonriseProgress = smoothStep(clamp(transition * 2 - 1, 0, 1));
    const horizonY = height * (horizonRatio + 0.15);
    const moonRaisedY = height * 0.17;
    const bodySize = clamp(width * 0.26, 184, 380);
    const sunBodySize = bodySize * 0.5;
    const nightToNight = night && previousNight === true;

    const sunY = night
        ? lerp(state.sunsetStartHeightRatio * height, horizonY, sunsetProgress)
        : state.sunHeightRatio * height;
    const moonY = night
        ? (nightToNight ? moonRaisedY : lerp(horizonY, moonRaisedY, moonriseProgress))
        : lerp(moonRaisedY, horizonY, sunsetProgress);
    const sunAlpha = night
        ? (previousNight === false && transition < 0.5 ? 1 : 0)
        : 1;
    const moonAlpha = night
        ? (nightToNight || transition >= 0.5 ? 1 : 0)
        : (previousNight === true && transition < 0.5 ? 1 : 0);

    drawCelestialBody(ctx, state.celestialSprites.sun, width * 0.5, sunY, sunBodySize, sunAlpha, "255, 187, 66", 8, 1);
    drawCelestialBody(ctx, state.celestialSprites.moon, width * 0.7, moonY, bodySize * 0.72, moonAlpha, "122, 224, 255");
}

function drawCelestialBody(ctx, sprite, x, y, size, alpha, glowColor, glowScale = 0.8, glowIntensity = 0.46) {
    if (alpha <= 0) {
        return;
    }

    ctx.save();
    ctx.globalAlpha = alpha;
    const glowRadius = size * glowScale;
    const glow = ctx.createRadialGradient(x, y, size * 0.12, x, y, glowRadius);
    glow.addColorStop(0, `rgba(${glowColor}, ${glowIntensity})`);
    glow.addColorStop(0.22, `rgba(${glowColor}, ${glowIntensity * 0.5})`);
    glow.addColorStop(0.58, `rgba(${glowColor}, ${glowIntensity * 0.16})`);
    glow.addColorStop(1, `rgba(${glowColor}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(x - glowRadius, y - glowRadius, glowRadius * 2, glowRadius * 2);
    ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
    ctx.restore();
}

function createCelestialSprites() {
    const sun = document.createElement("canvas");
    sun.width = 256;
    sun.height = 256;
    const sunContext = sun.getContext("2d");
    const sunGradient = sunContext.createLinearGradient(0, 42, 0, 218);
    sunGradient.addColorStop(0, "#fff7a6");
    sunGradient.addColorStop(0.48, "#ffd052");
    sunGradient.addColorStop(1, "#ff972f");
    sunContext.fillStyle = sunGradient;
    sunContext.beginPath();
    sunContext.arc(128, 128, 94, 0, Math.PI * 2);
    sunContext.fill();

    const moon = document.createElement("canvas");
    moon.width = 256;
    moon.height = 256;
    const moonContext = moon.getContext("2d");
    const moonGradient = moonContext.createRadialGradient(92, 78, 12, 128, 128, 98);
    moonGradient.addColorStop(0, "#f5ffff");
    moonGradient.addColorStop(0.58, "#9deaff");
    moonGradient.addColorStop(1, "#6178cf");
    moonContext.fillStyle = moonGradient;
    moonContext.beginPath();
    moonContext.arc(128, 128, 94, 0, Math.PI * 2);
    moonContext.fill();
    moonContext.fillStyle = "rgba(73, 91, 160, 0.2)";
    for (const crater of [[88, 92, 17], [158, 78, 12], [166, 145, 22], [105, 166, 13], [70, 135, 9]]) {
        moonContext.beginPath();
        moonContext.arc(crater[0], crater[1], crater[2], 0, Math.PI * 2);
        moonContext.fill();
    }

    return { sun, moon };
}

function smoothStep(value) {
    return Phaser.Math.SmoothStep(clamp(value, 0, 1), 0, 1);
}

function drawBiomeHorizon(state, drawLayer) {
    if (state.biomeTransitionTimer <= 0) {
        drawLayer(state, getBiome(state.stage));
        return;
    }

    const progress = 1 - state.biomeTransitionTimer / state.activeBiomeTransitionDuration;
    const horizonY = state.height * horizonRatio;
    const hideDistance = Math.max(240, state.height * 0.55);
    const exitProgress = smoothStep(progress);
    state.ctx.save();
    state.ctx.beginPath();
    state.ctx.rect(0, 0, state.width, horizonY + 1);
    state.ctx.clip();

    // The incoming scene is already in its final position behind the outgoing scene.
    // Lowering the old scene beneath the horizon reveals the new one naturally.
    drawLayer(state, getBiome(state.stage));

    state.ctx.save();
    state.ctx.translate(0, hideDistance * exitProgress);
    drawLayer(state, state.previousBiome);
    state.ctx.restore();

    state.ctx.restore();
}

function drawBiomeFarHorizonForBiome(state, biome) {
    drawDistantPanorama(state, biome, state.height * horizonRatio);
}

function drawBiomeCloseHorizonForBiome(state, biome) {
    drawClosePanoramaLayer(
        state,
        state.closePanoramas[biome.type],
        state.height * horizonRatio,
        biome);
}

function drawDistantPanorama(state, biome, horizonY) {
    const image = state.cityPanoramasByStage[biome.name] ?? state.distantPanoramas[biome.type];
    if (!image?.complete || image.naturalWidth === 0) {
        return;
    }

    const destinationWidth = state.width * 1.45;
    const destinationHeight = Math.min(state.height * 0.4, destinationWidth * image.naturalHeight / image.naturalWidth);
    const maximumTravel = Math.max(0, (destinationWidth - state.width) / 2);
    const panoramaOffset = clamp(getDistantBackgroundParallaxOffset(state), -maximumTravel, maximumTravel);
    const x = (state.width - destinationWidth) / 2 + panoramaOffset;
    const y = horizonY + distantPanoramaHorizonOverlap
        - destinationHeight * distantPanoramaArtworkBaselineRatio;
    state.ctx.save();
    state.ctx.globalAlpha = 1;
    state.ctx.drawImage(image, x, y, destinationWidth, destinationHeight);
    state.ctx.restore();
}

function drawClosePanoramaLayer(state, image, horizonY, biome) {
    if (!image?.complete || image.naturalWidth === 0) {
        return;
    }

    const cropBounds = getClosePanoramaCropBounds(image);
    const sourceY = cropBounds.top;
    const sourceHeight = cropBounds.bottom - cropBounds.top;
    const layerWidth = state.width * closePanoramaViewportWidthMultiplier;
    const layerHeight = layerWidth * sourceHeight / image.naturalWidth;
    const baseX = (state.width - layerWidth) / 2;
    const curveOffset = getRoadTurnParallaxOffset(state, closePanoramaCurveParallaxDepth);
    const heroPositionOffset = -(state.carX - state.width / 2) * closePanoramaHeroParallaxStrength;
    const x = clamp(
        baseX + curveOffset + heroPositionOffset,
        state.width - layerWidth,
        0);
    const y = horizonY + distantPanoramaHorizonOverlap + 4 - layerHeight;
    state.ctx.save();
    state.ctx.globalAlpha = 1;
    state.ctx.drawImage(
        image,
        0,
        sourceY,
        image.naturalWidth,
        sourceHeight,
        x,
        y,
        layerWidth,
        layerHeight);
    state.ctx.restore();
}

function getClosePanoramaCropBounds(image) {
    const cachedBounds = closePanoramaCropBounds.get(image);
    if (cachedBounds) {
        return cachedBounds;
    }

    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const minimumOpaquePixels = Math.max(4, Math.floor(canvas.width * 0.003));
    const rowHasArtwork = (y) => {
        let opaquePixels = 0;
        for (let x = 0; x < canvas.width; x++) {
            if (pixels[(y * canvas.width + x) * 4 + 3] >= 96) {
                opaquePixels++;
                if (opaquePixels >= minimumOpaquePixels) {
                    return true;
                }
            }
        }
        return false;
    };

    let top = 0;
    while (top < canvas.height - 1 && !rowHasArtwork(top)) {
        top++;
    }

    let bottom = canvas.height - 1;
    while (bottom > top && !rowHasArtwork(bottom)) {
        bottom--;
    }

    const bounds = {
        top: Math.max(0, top - 2),
        bottom: Math.min(canvas.height, bottom + 1)
    };
    closePanoramaCropBounds.set(image, bounds);
    return bounds;
}

function drawRoad(state) {
    const { ctx, width, height } = state;
    const biome = getBiomePalette(state);
    const horizonY = height * horizonRatio;
    const bottomY = height;

    const road = ctx.createLinearGradient(0, horizonY, 0, bottomY);
    road.addColorStop(0, "#6e727b");
    road.addColorStop(0.45, "#4b4e56");
    road.addColorStop(1, "#2d3037");

    ctx.fillStyle = biome.ground[0];
    ctx.fillRect(0, horizonY, width, height - horizonY);
    drawBeachWater(state, getBiome(state.stage));

    ctx.beginPath();
    for (let i = 0; i <= 32; i++) {
        const point = getRoadPoint(state, i / 32);
        const x = point.left;
        if (i === 0) {
            ctx.moveTo(x, point.y);
        } else {
            ctx.lineTo(x, point.y);
        }
    }

    for (let i = 32; i >= 0; i--) {
        const point = getRoadPoint(state, i / 32);
        ctx.lineTo(point.right, point.y);
    }

    ctx.closePath();
    ctx.fillStyle = road;
    ctx.fill();

    drawRoadShoulders(state);
    drawLaneMarkers(state);
}

function drawReflectiveRoadStuds(state) {
    const isWet = state.activeWeather !== weatherClear;
    if (!isWet && !isNightStage(state.stage)) {
        return;
    }

    const { ctx } = state;
    const roadTravel = state.distance / roadPerspectiveDistanceScale;
    const studCount = Math.ceil(roadMarkerMaximumDepth / roadMarkerWorldSpacing);
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let row = 0; row < studCount; row++) {
        const markerStart = (row * roadMarkerWorldSpacing + roadTravel) % roadMarkerMaximumDepth;
        const depthRatio = clamp(markerStart / roadMarkerMaximumDepth, 0, 1);
        const markerLength = lerp(
            roadMarkerHorizonWorldLength,
            roadMarkerNearWorldLength,
            Math.pow(depthRatio, 0.8));
        const gapLength = Math.max(0, roadMarkerWorldSpacing - markerLength);
        const depth = (markerStart + markerLength + gapLength / 2) % roadMarkerMaximumDepth;
        const point = getRoadPoint(state, depth, roadMarkerMaximumDepth);
        const laneWidth = (point.right - point.left) / trafficLaneCount;
        const radius = clamp(laneWidth * 0.018, 0.55, 5.5);
        const alpha = lerp(0.18, isWet ? 0.92 : 0.68, depthRatio);
        for (let laneEdge = 1; laneEdge < trafficLaneCount; laneEdge++) {
            const x = lerp(point.left, point.right, laneEdge / trafficLaneCount);
            const isCentre = laneEdge === trafficLaneCount / 2;
            ctx.fillStyle = isCentre
                ? `rgba(255, 190, 58, ${alpha})`
                : `rgba(180, 239, 255, ${alpha * 0.82})`;
            ctx.shadowColor = isCentre ? "#ffbd3a" : "#7de8ff";
            ctx.shadowBlur = radius * (isWet ? 4.2 : 2.6);
            ctx.beginPath();
            ctx.ellipse(x, point.y, radius, radius * 0.42, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    ctx.restore();
}

function drawProceduralRoadEffects(state) {
    const speedRatio = clamp(state.speed / Math.max(1, state.maxSpeed), 0, 1);
    if (speedRatio < 0.38) {
        return;
    }

    const { ctx, width, height } = state;
    const playerRoad = roadBounds(state, height * playerYRatio);
    const playerSize = getHeroTruckRenderSize(playerRoad, clamp(width * 0.078, 52, 88));
    const playerBaseline = getHeroTruckBaselineY(state, playerSize);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.rect(
        state.carX - playerSize * 0.6,
        playerBaseline - playerSize * 0.92,
        playerSize * 1.2,
        playerSize * 1.18);
    ctx.clip("evenodd");
    ctx.lineCap = "round";
    for (let i = 0; i < 24; i++) {
        const travelPhase = i * 0.137 + state.distance / roadPerspectiveDistanceScale;
        const phase = travelPhase % 1;
        // Select a fresh, stable lateral position each time a line re-enters
        // at the horizon. It stays smooth during its pass but never repeats a
        // fixed set of road rails.
        const spawnCycle = Math.floor(travelPhase);
        const lateralSeed = Math.sin((i + 1) * 127.1 + (spawnCycle + 1) * 311.7) * 43758.5453;
        const lateral = 0.04 + (lateralSeed - Math.floor(lateralSeed)) * 0.92;
        const start = getRoadPoint(state, phase);
        const end = getRoadPoint(state, Math.min(1.08, phase + 0.018 + speedRatio * 0.055), 1.08);
        const alpha = (0.04 + phase * 0.2) * speedRatio;
        ctx.strokeStyle = `rgba(130, 236, 255, ${alpha})`;
        ctx.lineWidth = lerp(0.4, 4.2, phase * speedRatio);
        ctx.beginPath();
        ctx.moveTo(lerp(start.left, start.right, lateral), start.y);
        ctx.lineTo(lerp(end.left, end.right, lateral), end.y);
        ctx.stroke();
    }
    ctx.restore();
}

function drawRoadShoulders(state) {
    const { ctx } = state;
    ctx.save();
    ctx.lineCap = "round";
    for (const edge of ["left", "right"]) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 34; i++) {
            const point = getRoadPoint(state, i / 34);
            const x = point[edge];
            if (i === 0) {
                ctx.moveTo(x, point.y);
            } else {
                ctx.lineTo(x, point.y);
            }
        }
        ctx.stroke();

        ctx.strokeStyle = "#1b1d23";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 34; i++) {
            const point = getRoadPoint(state, i / 34);
            const offset = edge === "left" ? -7 : 7;
            const x = point[edge] + offset;
            if (i === 0) {
                ctx.moveTo(x, point.y);
            } else {
                ctx.lineTo(x, point.y);
            }
        }
        ctx.stroke();
    }
    ctx.restore();
}

function drawCheckpointGate(state) {
    const remaining = state.stageDistance - state.distance;
    if (remaining > 7000 || remaining < -350) {
        return;
    }

    const z = clamp(1 - remaining / 7000, 0.02, 1);
    const point = getRoadPoint(state, z);
    const roadWidth = point.right - point.left;
    const x1 = point.left;
    const x2 = point.right;
    const height = clamp(roadWidth * 0.12, 2, state.height * 0.24);

    state.ctx.save();
    state.ctx.strokeStyle = "#34f5c5";
    state.ctx.lineWidth = clamp(roadWidth * 0.006, 1, 10);
    state.ctx.shadowColor = "#34f5c5";
    state.ctx.shadowBlur = clamp(roadWidth * 0.035, 4, 32);
    state.ctx.fillStyle = "rgba(52, 245, 197, 0.14)";
    state.ctx.fillRect(x1, 0, x2 - x1, point.y);
    state.ctx.beginPath();
    state.ctx.moveTo(x1, 0);
    state.ctx.lineTo(x1, point.y);
    state.ctx.moveTo(x1, point.y);
    state.ctx.lineTo(x2, point.y);
    state.ctx.lineTo(x2, 0);
    state.ctx.stroke();
    state.ctx.restore();

    if (state.nextStageBarrier) {
        drawUpcomingStageBarrierWarning(state, point, roadWidth, height);
    }
}

function drawUpcomingStageBarrierWarning(state, point, roadWidth, gateHeight) {
    const { ctx } = state;
    const labelSize = clamp(roadWidth * 0.05, 12, 38);
    const labelY = point.y - gateHeight - labelSize * 0.7;
    ctx.save();
    ctx.strokeStyle = "#ff7a18";
    ctx.lineWidth = clamp(roadWidth * 0.008, 1.5, 12);
    ctx.shadowColor = "#ff7a18";
    ctx.shadowBlur = clamp(roadWidth * 0.04, 6, 34);
    ctx.beginPath();
    ctx.moveTo(point.left, labelY);
    ctx.lineTo(point.left, point.y);
    ctx.lineTo(point.right, point.y);
    ctx.lineTo(point.right, labelY);
    ctx.stroke();
    ctx.restore();
}

function drawRoadside(state) {
    for (const item of [...state.roadside].sort((a, b) => a.z - b.z)) {
        drawRoadsideItem(state, item);
    }
}

function drawGroundDebris(state) {
    for (const item of state.groundDebris) {
        drawGroundDebrisItem(state, item);
    }
}

function drawGroundDebrisItem(state, item) {
    const { ctx } = state;
    const normalizedDepth = clamp(item.z / 1.18, 0, 1);
    const acceleratedDepth = Math.pow(normalizedDepth, 1.3);
    const projectedDepth = lerp(
        roadsideHorizonProjectionDepth,
        1.18,
        acceleratedDepth);
    const point = getRoadPoint(state, projectedDepth, 1.18);
    const biome = getBiome(state.stage);
    const oceanSide = getBeachOceanSide(biome);
    if (oceanSide === item.side && item.lateralPosition > beachRoadsideLandBufferLimit) {
        return;
    }

    const roadWidth = point.right - point.left;
    const roadsideOffset = roadWidth * getRoadsideWorldOffsetRatio(item.lateralPosition);
    const x = item.side < 0
        ? point.left - roadsideOffset
        : point.right + roadsideOffset;
    const scale = Math.pow(normalizedDepth, roadsideScaleDepthExponent) * item.size;
    const size = clamp(18 * scale, 0.35, 24);
    if (size < 0.35) {
        return;
    }

    const palette = getGroundDebrisPalette(biome, item.hue);
    ctx.save();
    ctx.translate(x, point.y);
    ctx.rotate(item.rotation * (0.4 + normalizedDepth));
    ctx.globalAlpha = lerp(0.28, 0.82, normalizedDepth);
    ctx.fillStyle = palette.fill;
    ctx.strokeStyle = palette.stroke;
    ctx.lineCap = "round";

    if (item.variant === 0) {
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.22, size, size * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
    } else if (item.variant === 1) {
        ctx.lineWidth = Math.max(0.5, size * 0.16);
        for (let blade = -1; blade <= 1; blade++) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(blade * size * 0.55, -size * (0.72 + Math.abs(blade) * 0.12));
            ctx.stroke();
        }
    } else if (item.variant === 2) {
        ctx.beginPath();
        ctx.moveTo(-size * 0.7, 0);
        ctx.lineTo(-size * 0.3, -size * 0.52);
        ctx.lineTo(size * 0.68, -size * 0.26);
        ctx.lineTo(size * 0.38, size * 0.16);
        ctx.lineTo(-size * 0.45, size * 0.2);
        ctx.closePath();
        ctx.fill();
    } else {
        ctx.lineWidth = Math.max(0.5, size * 0.12);
        ctx.beginPath();
        ctx.moveTo(-size * 0.85, 0);
        ctx.lineTo(size * 0.8, -size * 0.28);
        ctx.stroke();
    }

    ctx.restore();
}

function getGroundDebrisPalette(biome, hue) {
    if (biome.type === "desert") {
        return hue > 0.5
            ? { fill: "#8b4a30", stroke: "#6a3728" }
            : { fill: "#bd7549", stroke: "#8d5638" };
    }

    if (biome.type === "alpine") {
        return hue > 0.5
            ? { fill: "#587166", stroke: "#345248" }
            : { fill: "#95a5a5", stroke: "#687d7d" };
    }

    if (biome.type === "space") {
        return hue > 0.5
            ? { fill: "#4f5b9d", stroke: "#292f64" }
            : { fill: "#6e4589", stroke: "#462a62" };
    }

    return hue > 0.5
        ? { fill: "#61824e", stroke: "#3f5d37" }
        : { fill: "#a77c49", stroke: "#72532f" };
}

function drawRoadsideItem(state, item) {
    const { ctx } = state;
    const normalizedDepth = clamp(item.z / 1.18, 0, 1);
    const acceleratedDepth = Math.pow(normalizedDepth, 1.3);
    const projectedDepth = lerp(
        roadsideHorizonProjectionDepth,
        1.18,
        acceleratedDepth);
    const point = getRoadPoint(state, projectedDepth, 1.18);
    const depth = clamp(projectedDepth, roadsideHorizonProjectionDepth, 1.18);
    const biome = getBiome(state.stage);
    const oceanSide = getBeachOceanSide(biome);
    const requestedLateralPosition = item.lateralPosition ?? 0.15;
    if (oceanSide === item.side && requestedLateralPosition > beachRoadsideLandBufferLimit) {
        return;
    }

    const lateralPosition = requestedLateralPosition;
    const roadWidth = point.right - point.left;
    const roadsideOffset = roadWidth * getRoadsideWorldOffsetRatio(lateralPosition);
    const roadsideClearance = clamp(roadWidth * 0.065, 5, 96);
    const x = item.side < 0
        ? point.left - roadsideOffset - roadsideClearance
        : point.right + roadsideOffset + roadsideClearance;
    const roadsideScaleDepth = Math.pow(normalizedDepth, roadsideScaleDepthExponent);
    const scale = lerp(0.025, 2, roadsideScaleDepth);
    if (drawRoadsideAtlasSprite(state, item, x, point.y, scale)) {
        return;
    }

    ctx.save();
    ctx.translate(x, point.y);
    if (item.type === "palm") {
        ctx.strokeStyle = "#6b3d22";
        ctx.lineWidth = 5 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(item.side * 8 * scale, -34 * scale);
        ctx.stroke();
        ctx.fillStyle = item.hue > 0.5 ? "#1fbf6d" : "#38d267";
        for (let i = 0; i < 5; i++) {
            ctx.save();
            ctx.rotate((i - 2) * 0.5);
            ctx.beginPath();
            ctx.ellipse(item.side * 6 * scale, -38 * scale, 7 * scale, 23 * scale, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    } else if (item.type === "umbrella") {
        ctx.fillStyle = item.hue > 0.5 ? "#ff557f" : "#36d6e7";
        ctx.beginPath();
        ctx.arc(0, -24 * scale, 18 * scale, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#f5e6c8";
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(0, -24 * scale);
        ctx.lineTo(0, 0);
        ctx.stroke();
    } else if (item.type === "tower") {
        const towerHeight = 65 * scale;
        const gradient = ctx.createLinearGradient(0, -towerHeight, 0, 0);
        gradient.addColorStop(0, "#36406a");
        gradient.addColorStop(1, "#151a32");
        ctx.fillStyle = gradient;
        ctx.fillRect(-15 * scale, -towerHeight, 30 * scale, towerHeight);
        ctx.fillStyle = item.hue > 0.5 ? "#36f4ff" : "#ff4fa3";
        for (let y = -towerHeight + 9 * scale; y < -8 * scale; y += 12 * scale) {
            ctx.fillRect(-9 * scale, y, 5 * scale, 3 * scale);
            ctx.fillRect(4 * scale, y, 5 * scale, 3 * scale);
        }
    } else if (item.type === "neon-sign") {
        roundRect(ctx, -22 * scale, -48 * scale, 44 * scale, 26 * scale, 3 * scale, "#182039");
        ctx.strokeStyle = item.hue > 0.5 ? "#32f6ff" : "#ff4fa3";
        ctx.lineWidth = 3 * scale;
        ctx.strokeRect(-18 * scale, -44 * scale, 36 * scale, 18 * scale);
    } else if (item.type === "pine") {
        ctx.fillStyle = "#5d3f2e";
        ctx.fillRect(-3 * scale, -20 * scale, 6 * scale, 20 * scale);
        ctx.fillStyle = item.hue > 0.5 ? "#184c39" : "#246044";
        for (let y = 0; y < 3; y++) {
            ctx.beginPath();
            ctx.moveTo(0, (-66 + y * 15) * scale);
            ctx.lineTo((-24 + y * 4) * scale, (-25 + y * 8) * scale);
            ctx.lineTo((24 - y * 4) * scale, (-25 + y * 8) * scale);
            ctx.closePath();
            ctx.fill();
        }
    } else if (item.type === "boulder") {
        ctx.fillStyle = item.hue > 0.5 ? "#71808a" : "#56636b";
        ctx.beginPath();
        ctx.moveTo(-20 * scale, 0);
        ctx.lineTo(-15 * scale, -22 * scale);
        ctx.lineTo(4 * scale, -32 * scale);
        ctx.lineTo(22 * scale, -13 * scale);
        ctx.lineTo(18 * scale, 0);
        ctx.closePath();
        ctx.fill();
    } else if (item.type === "crystal") {
        ctx.fillStyle = item.hue > 0.5 ? "#58f3ff" : "#bd74ff";
        ctx.beginPath();
        ctx.moveTo(0, -58 * scale);
        ctx.lineTo(15 * scale, -16 * scale);
        ctx.lineTo(8 * scale, 0);
        ctx.lineTo(-11 * scale, 0);
        ctx.lineTo(-17 * scale, -18 * scale);
        ctx.closePath();
        ctx.fill();
    } else if (item.type === "antenna") {
        ctx.strokeStyle = "#a8b8d8";
        ctx.lineWidth = 4 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -52 * scale);
        ctx.stroke();
        ctx.strokeStyle = "#ff4fa3";
        ctx.beginPath();
        ctx.arc(0, -53 * scale, 8 * scale, 0, Math.PI * 2);
        ctx.stroke();
    } else if (item.type === "cactus") {
        ctx.strokeStyle = item.hue > 0.5 ? "#2f8e57" : "#39764d";
        ctx.lineWidth = 9 * scale;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -52 * scale);
        ctx.moveTo(0, -30 * scale);
        ctx.lineTo(-14 * scale, -38 * scale);
        ctx.lineTo(-14 * scale, -47 * scale);
        ctx.moveTo(0, -22 * scale);
        ctx.lineTo(14 * scale, -29 * scale);
        ctx.stroke();
    } else {
        roundRect(ctx, -18 * scale, -42 * scale, 36 * scale, 24 * scale, 4 * scale, "#f4e2a8");
        ctx.fillStyle = "#1c2d4d";
        ctx.fillRect(-12 * scale, -35 * scale, 24 * scale, 4 * scale);
        ctx.fillRect(-12 * scale, -27 * scale, 24 * scale, 4 * scale);
    }
    ctx.restore();
}

function drawLaneMarkers(state) {
    const { ctx } = state;
    const roadTravel = state.distance / roadPerspectiveDistanceScale;
    const markerCount = Math.ceil(roadMarkerMaximumDepth / roadMarkerWorldSpacing);

    for (let laneDivider = 1; laneDivider < trafficLaneCount; laneDivider++) {
        const laneEdge = laneDivider / trafficLaneCount;
        const isDirectionDivider = laneDivider === sameDirectionLaneCount;
        ctx.fillStyle = isDirectionDivider ? "rgba(255, 209, 102, 0.92)" : "rgba(255, 255, 255, 0.88)";

        for (let i = 0; i < markerCount; i++) {
            const z1 = (i * roadMarkerWorldSpacing + roadTravel) % roadMarkerMaximumDepth;
            const depthRatio = clamp(z1 / roadMarkerMaximumDepth, 0, 1);
            const markerWorldLength = lerp(
                roadMarkerHorizonWorldLength,
                roadMarkerNearWorldLength,
                Math.pow(depthRatio, 0.8));
            const z2 = Math.min(roadMarkerMaximumDepth, z1 + markerWorldLength);
            const start = getRoadPoint(state, z1, roadMarkerMaximumDepth);
            const end = getRoadPoint(state, z2, roadMarkerMaximumDepth);
            const startLaneWidth = (start.right - start.left) / trafficLaneCount;
            const endLaneWidth = (end.right - end.left) / trafficLaneCount;
            const markerWidthRatio = isDirectionDivider ? 0.055 : 0.075;
            const startMarkerWidth = clamp(startLaneWidth * markerWidthRatio, 0.45, 16);
            const endMarkerWidth = clamp(endLaneWidth * markerWidthRatio, 0.45, 16);
            const startX = lerp(start.left, start.right, laneEdge);
            const endX = lerp(end.left, end.right, laneEdge);

            ctx.beginPath();
            ctx.moveTo(startX - startMarkerWidth / 2, start.y);
            ctx.lineTo(startX + startMarkerWidth / 2, start.y);
            ctx.lineTo(endX + endMarkerWidth / 2, end.y);
            ctx.lineTo(endX - endMarkerWidth / 2, end.y);
            ctx.closePath();
            ctx.fill();
        }
    }
}

function drawVehiclesByPerspective(state) {
    const vehicles = state.traffic.map((car) => ({
        kind: "traffic",
        car,
        position: projectTrafficPosition(state, car),
        renderBottom: getTrafficCollisionBounds(state, car).bottom
    }));
    vehicles.push({
        kind: "hero",
        car: null,
        position: { x: state.carX, y: state.height * playerYRatio },
        renderBottom: getHeroCollisionBounds(state).bottom
    });
    vehicles.sort((a, b) => a.renderBottom - b.renderBottom
        || a.position.x - b.position.x
        || (a.car?.z ?? 1) - (b.car?.z ?? 1));

    for (const vehicle of vehicles) {
        if (vehicle.kind === "hero") {
            drawPlayerCar(state);
            continue;
        }

        drawTrafficSprite(
            state,
            vehicle.position.x,
            vehicle.position.y,
            vehicle.car.z,
            vehicle.car);
    }
}

function drawStageBarrier(state) {
    if (!state.stageBarrier) {
        return;
    }

    const { ctx } = state;
    if (state.stageBarrier.warningOnly) {
        return;
    }

    const segmentStartDepth = getStageBarrierDepth(state, state.stageBarrier.segmentStartDistance);
    const segmentEndDepth = getStageBarrierDepth(state, state.stageBarrier.segmentEndDistance);
    const farDepth = clamp(Math.min(segmentStartDepth, segmentEndDepth), 0, 1.12);
    const nearDepth = clamp(Math.max(segmentStartDepth, segmentEndDepth), 0, 1.12);
    if (nearDepth <= 0 || farDepth >= 1.12 || nearDepth - farDepth < 0.002) {
        return;
    }

    ctx.save();
    traceStageBarrierPathSegment(state, farDepth, nearDepth, 0.24);
    ctx.fillStyle = "#171b22";
    ctx.fill();
    traceStageBarrierPathSegment(state, farDepth, nearDepth, 0.18);
    ctx.fillStyle = "#ff6b22";
    ctx.fill();

    // Use the same looping world-distance phase as the lane dashes.  The divider
    // remains bounded by its real road segment, but its coloured panels now flow
    // and expand toward the truck in lockstep with the road markings.
    const roadTravel = state.distance / roadPerspectiveDistanceScale;
    const segmentSpacing = roadMarkerWorldSpacing;
    const segmentLength = lerp(roadMarkerHorizonWorldLength, roadMarkerNearWorldLength, 0.65);
    const segmentCount = Math.ceil(roadMarkerMaximumDepth / segmentSpacing) + 2;
    for (let segment = 0; segment < segmentCount; segment++) {
        const startDepth = (segment * segmentSpacing + roadTravel) % roadMarkerMaximumDepth;
        const endDepth = Math.min(nearDepth, startDepth + segmentLength);
        if (startDepth < farDepth || startDepth >= nearDepth || endDepth - startDepth < 0.002) {
            continue;
        }
        const start = getRoadPoint(state, startDepth, 1.12);
        const end = getRoadPoint(state, endDepth, 1.12);
        const startHalfWidth = (start.right - start.left) / trafficLaneCount * 0.18;
        const endHalfWidth = (end.right - end.left) / trafficLaneCount * 0.18;
        const startCentre = (start.left + start.right) / 2;
        const endCentre = (end.left + end.right) / 2;
        ctx.beginPath();
        ctx.moveTo(startCentre - startHalfWidth, start.y);
        ctx.lineTo(startCentre + startHalfWidth, start.y);
        ctx.lineTo(endCentre + endHalfWidth, end.y);
        ctx.lineTo(endCentre - endHalfWidth, end.y);
        ctx.closePath();
        // Keep a consistent divider palette.  Only the panel position changes
        // with road travel, exactly like the white lane dashes.
        ctx.fillStyle = "#fff4dc";
        ctx.fill();
    }
    drawStageBarrierFence(state, farDepth, nearDepth);
    ctx.restore();
}

function drawStageBarrierFence(state, farDepth, nearDepth) {
    const { ctx } = state;
    const pathSamples = 32;

    const traceRail = (heightRatio) => {
        ctx.beginPath();
        for (let index = 0; index <= pathSamples; index++) {
            const point = getRoadPoint(state, lerp(farDepth, nearDepth, index / pathSamples), 1.12);
            const laneWidth = (point.right - point.left) / trafficLaneCount;
            const x = (point.left + point.right) / 2;
            const y = point.y - laneWidth * heightRatio;
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    };

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#17222a";
    ctx.lineWidth = clamp(state.width * 0.006, 1.5, 11);
    traceRail(0.28);
    traceRail(0.11);

    ctx.strokeStyle = "#dfeaf0";
    ctx.lineWidth = clamp(state.width * 0.0018, 0.6, 3.5);
    traceRail(0.28);
    traceRail(0.11);

    const roadTravel = state.distance / roadPerspectiveDistanceScale;
    const postSpacing = roadMarkerWorldSpacing * 1.75;
    const postCount = Math.ceil(roadMarkerMaximumDepth / postSpacing) + 2;
    for (let post = 0; post < postCount; post++) {
        const depth = (post * postSpacing + roadTravel) % roadMarkerMaximumDepth;
        if (depth < farDepth || depth > nearDepth) {
            continue;
        }

        const point = getRoadPoint(state, depth, 1.12);
        const laneWidth = (point.right - point.left) / trafficLaneCount;
        const centreX = (point.left + point.right) / 2;
        const postHeight = laneWidth * 0.3;
        const postWidth = clamp(laneWidth * 0.05, 1, 8);
        ctx.strokeStyle = "#17222a";
        ctx.lineWidth = postWidth;
        ctx.beginPath();
        ctx.moveTo(centreX, point.y + laneWidth * 0.02);
        ctx.lineTo(centreX, point.y - postHeight);
        ctx.stroke();
        ctx.strokeStyle = "#ffd43b";
        ctx.lineWidth = Math.max(0.7, postWidth * 0.28);
        ctx.beginPath();
        ctx.moveTo(centreX - postWidth * 0.12, point.y - postHeight * 0.9);
        ctx.lineTo(centreX - postWidth * 0.12, point.y - postHeight * 0.08);
        ctx.stroke();
    }
    ctx.restore();
}

function getStageBarrierDepth(state, distance) {
    return 1 - (distance - state.distance) / stageBarrierProjectionDistance;
}

function traceStageBarrierPathSegment(state, farDepth, nearDepth, laneWidthRatio) {
    const { ctx } = state;
    ctx.beginPath();
    for (let index = 0; index <= 32; index++) {
        const point = getRoadPoint(state, lerp(farDepth, nearDepth, index / 32), 1.12);
        const centre = (point.left + point.right) / 2;
        const halfWidth = (point.right - point.left) / trafficLaneCount * laneWidthRatio;
        if (index === 0) {
            ctx.moveTo(centre - halfWidth, point.y);
        } else {
            ctx.lineTo(centre - halfWidth, point.y);
        }
    }

    for (let index = 32; index >= 0; index--) {
        const point = getRoadPoint(state, lerp(farDepth, nearDepth, index / 32), 1.12);
        const centre = (point.left + point.right) / 2;
        const halfWidth = (point.right - point.left) / trafficLaneCount * laneWidthRatio;
        ctx.lineTo(centre + halfWidth, point.y);
    }
    ctx.closePath();
}

function drawBeachWater(state, biome) {
    const side = getBeachOceanSide(biome);
    if (side === null) {
        return;
    }

    const { ctx, height } = state;
    const water = ctx.createLinearGradient(0, height * horizonRatio, 0, height);
    water.addColorStop(0, beachWaterColors[0]);
    water.addColorStop(0.55, beachWaterColors[1]);
    water.addColorStop(1, beachWaterColors[2]);

    ctx.save();
    traceBeachWaterPath(state, side);
    ctx.fillStyle = water;
    ctx.fill();
    ctx.clip();
    ctx.strokeStyle = beachFoamColor;

    for (let z = 0.08; z <= 1; z += 0.1) {
        const point = getRoadPoint(state, z);
        const roadWidth = point.right - point.left;
        const shorelineX = side < 0
            ? point.left - roadWidth * beachShorelineOffsetRatio
            : point.right + roadWidth * beachShorelineOffsetRatio;
        const outerX = side < 0 ? 0 : state.width;
        ctx.globalAlpha = lerp(0.18, 0.72, z);
        ctx.lineWidth = lerp(0.5, 3.5, z);
        ctx.beginPath();
        ctx.moveTo(outerX, point.y);
        ctx.lineTo(shorelineX, point.y);
        ctx.stroke();
    }

    ctx.restore();
}

function getRoadsideWorldOffsetRatio(lateralPosition) {
    const worldDepth = Math.pow(clamp(lateralPosition, 0, 1), roadsideWorldOffsetExponent);
    return lerp(0.08, roadsideMaximumWorldOffsetRatio, worldDepth);
}

function drawRoadsideAtlasSprite(state, item, x, y, scale) {
    const { ctx } = state;
    const roadsideSpriteAtlas = item.spriteCategory === "rare"
        ? state.roadsideRareSpriteAtlas
        : state.roadsideCommonSpriteAtlas;
    if (!roadsideSpriteAtlas?.complete || roadsideSpriteAtlas.naturalWidth === 0 || item.spriteIndex === undefined) {
        return false;
    }

    const spriteIndex = clamp(item.spriteIndex, 0, 24);
    const sourceSize = roadsideSpriteCellSize - roadsideSpriteCellInset * 2;
    const sourceX = (spriteIndex % roadsideSpriteColumns) * roadsideSpriteCellSize + roadsideSpriteCellInset;
    const sourceY = Math.floor(spriteIndex / roadsideSpriteColumns) * roadsideSpriteCellSize + roadsideSpriteCellInset;
    const spriteVariant = item.spriteVariant ?? 0;
    const variantScale = 0.88 + (spriteVariant % 5) * 0.06;
    const baseDestinationSize = clamp(190 * scale * roadsideSceneryScale * variantScale, 8, 720);
    const spriteScale = item.spriteCategory === "rare"
        ? roadsideRareSpriteScaleOverrides[spriteIndex] ?? 1
        : roadsideCommonSpriteScaleOverrides[spriteIndex] ?? 1;
    const destinationSize = baseDestinationSize * spriteScale;
    const groundOffsetRatio = getRoadsideAtlasGroundOffsetRatio(
        state,
        roadsideSpriteAtlas,
        `${item.spriteCategory}:${spriteIndex}`,
        sourceX,
        sourceY,
        sourceSize);
    const destinationGroundOffset = destinationSize * groundOffsetRatio;
    const horizonRevealProgress = getRoadsideHorizonRevealProgress(item.z);
    const horizonRiseOffset = destinationSize * 0.72 * (1 - horizonRevealProgress);
    const flipX = spriteVariant % 2 === 0 ? 1 : -1;
    const paletteVariant = Math.floor(spriteVariant / 2) - 2;
    ctx.save();
    if (horizonRevealProgress < 1) {
        ctx.beginPath();
        ctx.rect(0, 0, state.width, Math.max(state.height * horizonRatio, y) + 1);
        ctx.clip();
    }
    ctx.translate(x, 0);
    ctx.scale(flipX, 1);
    ctx.filter = `hue-rotate(${paletteVariant * 4}deg) saturate(${1 + Math.abs(paletteVariant) * 0.04}) brightness(${0.96 + (spriteVariant % 3) * 0.03})`;
    ctx.drawImage(
        roadsideSpriteAtlas,
        sourceX,
        sourceY,
        sourceSize,
        sourceSize,
        -destinationSize / 2,
        y + horizonRiseOffset - destinationSize + destinationGroundOffset,
        destinationSize,
        destinationSize);
    ctx.restore();
    return true;
}

function getRoadsideAtlasGroundOffsetRatio(state, atlas, cacheKey, sourceX, sourceY, sourceSize) {
    const cachedOffset = state.roadsideAtlasGroundOffsets.get(cacheKey);
    if (cachedOffset !== undefined) {
        return cachedOffset;
    }

    const measurementCanvas = document.createElement("canvas");
    measurementCanvas.width = sourceSize;
    measurementCanvas.height = sourceSize;
    const measurementContext = measurementCanvas.getContext("2d", { willReadFrequently: true });
    measurementContext.drawImage(
        atlas,
        sourceX,
        sourceY,
        sourceSize,
        sourceSize,
        0,
        0,
        sourceSize,
        sourceSize);

    const pixels = measurementContext.getImageData(0, 0, sourceSize, sourceSize).data;
    let contentBottom = sourceSize - 1;
    outer:
    for (let pixelY = sourceSize - 1; pixelY >= 0; pixelY--) {
        for (let pixelX = 0; pixelX < sourceSize; pixelX++) {
            if (pixels[(pixelY * sourceSize + pixelX) * 4 + 3] > 8) {
                contentBottom = pixelY;
                break outer;
            }
        }
    }

    const transparentBottomRatio = 1 - (contentBottom + 1) / sourceSize;
    state.roadsideAtlasGroundOffsets.set(cacheKey, transparentBottomRatio);
    return transparentBottomRatio;
}

function getRoadsideHorizonRevealProgress(z) {
    const progress = clamp(z / 0.14, 0, 1);
    return progress * progress * (3 - 2 * progress);
}

function getBeachOceanSide(biome) {
    if (!biome.beachSides?.length) {
        return null;
    }

    return biome.beachSides[0] < 0 ? -1 : 1;
}

function traceBeachWaterPath(state, side) {
    const { ctx, width, height } = state;
    const screenEdgeX = side < 0 ? 0 : width;
    ctx.beginPath();
    ctx.moveTo(screenEdgeX, height * horizonRatio);

    for (let i = 0; i <= 32; i++) {
        const point = getRoadPoint(state, i / 32);
        const roadWidth = point.right - point.left;
        const shorelineX = side < 0
            ? point.left - roadWidth * beachShorelineOffsetRatio
            : point.right + roadWidth * beachShorelineOffsetRatio;
        ctx.lineTo(shorelineX, point.y);
    }

    ctx.lineTo(screenEdgeX, height);
    ctx.closePath();
}

function drawTrafficSprite(state, x, y, z, car) {
    const { ctx } = state;
    const horizonY = state.height * horizonRatio;
    const horizonRevealProgress = getTrafficHorizonRevealProgress(z);
    ctx.save();
    if (horizonRevealProgress < 1) {
        ctx.beginPath();
        ctx.rect(0, 0, state.width, Math.max(horizonY, y) + 1);
        ctx.clip();
    }
    const angle = getTrafficSpriteAngle(state, car);
    const model = getTrafficModel(car.modelId);
    const direction = car.direction ?? getTrafficDirectionForLane(car.lane);
    const traceIntensity = getSpeedTraceIntensity(state);
    if (traceIntensity > 0) {
        const traceSpacing = lerp(3, 18, clamp(z, 0, 1)) * traceIntensity;
        for (let trace = 3; trace >= 1; trace--) {
            const options = {
                alpha: traceIntensity * 0.22 * (1 - trace / 4),
                offsetX: angle * trace * traceIntensity * 1.2,
                offsetY: -trace * traceSpacing,
                scaleMultiplier: 1 - trace * 0.025,
                isTrace: true
            };

            if (!drawTrafficAtlasSprite(state, model, x, y, z, angle, direction, options)) {
                drawTrafficGeneratedSprite(state, model, x, y, z, angle, direction, options);
            }
        }
    }

    if (drawTrafficAtlasSprite(state, model, x, y, z, angle, direction)) {
        ctx.restore();
        return;
    }

    drawTrafficGeneratedSprite(state, model, x, y, z, angle, direction);
    ctx.restore();
}

function drawTrafficGeneratedSprite(state, model, x, y, z, angle, direction, options = {}) {
    const { ctx } = state;
    const sprite = getTrafficSprite(state, model.id, angle, direction);
    const horizonRevealProgress = getTrafficHorizonRevealProgress(z);
    const scale = lerp(0.22, 1, clamp(z, 0, 1)) * getTrafficHorizonScale(z);
    const width = sprite.width * scale * (options.scaleMultiplier ?? 1);
    const height = sprite.height * scale * (options.scaleMultiplier ?? 1);
    const horizonRiseOffset = height * 0.22 * (1 - horizonRevealProgress);
    ctx.save();
    ctx.globalAlpha = options.alpha ?? 1;
    if (options.isTrace) {
        ctx.globalCompositeOperation = "screen";
    }

    ctx.drawImage(
        sprite,
        x + (options.offsetX ?? 0) - width / 2,
        y + horizonRiseOffset + (options.offsetY ?? 0) - height / 2,
        width,
        height);
    ctx.restore();
}

function drawTrafficAtlasSprite(state, model, x, y, z, angle, direction, options = {}) {
    const {
        ctx,
        trafficTurnSpriteSheets,
        rearTrafficTurnSpriteSheets
    } = state;
    const isOncoming = direction !== trafficDirectionSame;
    // The painted rear black-freight source is permanently cropped through its
    // tyres. Use the complete blue-freight rear frames instead of drawing
    // detached wheel patches that cannot follow the five rendered angles.
    const atlasModel = direction === trafficDirectionSame && model.id === "black-freight"
        ? getTrafficModel("blue-freight")
        : model;
    const modelIndex = trafficModels.indexOf(atlasModel);
    const spriteSheets = direction === trafficDirectionSame
        ? rearTrafficTurnSpriteSheets
        : trafficTurnSpriteSheets;
    const spriteSheet = spriteSheets[Math.floor(modelIndex / 7)];
    if (!spriteSheet?.complete || spriteSheet.naturalWidth === 0) {
        return false;
    }

    const row = modelIndex % 7;
    const oncomingMaximumFrameAngle = (oncomingTrafficTurnSpriteColumns - 1) / 2;
    const frameAngle = isOncoming
        ? clamp(Math.round(angle * oncomingTrafficTurnFrameMultiplier), -oncomingMaximumFrameAngle, oncomingMaximumFrameAngle)
        : clamp(Math.round(angle), -2, 2);
    const intermediateTurn = isOncoming
        ? angle - frameAngle / oncomingTrafficTurnFrameMultiplier
        : angle - frameAngle;
    const column = isOncoming ? frameAngle + oncomingMaximumFrameAngle : frameAngle + 2;
    const size = getTrafficRenderSize(state, z)
        * (options.scaleMultiplier ?? 1);
    const renderSize = size;
    const horizonRiseOffset = renderSize * 0.72 * (1 - getTrafficHorizonRevealProgress(z));
    const useFullCell = (direction === trafficDirectionSame && model.id === "fire-engine")
        || model.id === "ambulance"
        || (direction === trafficDirectionOncoming && model.id === "taxi");
    const sourceInset = useFullCell ? 0 : spriteCellInset;
    const sourceSize = trafficTurnSpriteSize - sourceInset * 2;
    const groundOffsetRatio = getTrafficAtlasGroundOffsetRatio(
        state,
        spriteSheet,
        `${direction}:${modelIndex}:${column}:${sourceInset}`,
        column,
        row,
        sourceInset,
        sourceSize);
    ctx.save();
    ctx.globalAlpha = options.alpha ?? 1;
    if (options.isTrace) {
        ctx.globalCompositeOperation = "screen";
    }

    ctx.translate(
        x + (options.offsetX ?? 0),
        y + horizonRiseOffset + renderSize * groundOffsetRatio + (options.offsetY ?? 0));
    ctx.transform(1, 0, -intermediateTurn * 0.08, 1, 0, 0);
    ctx.scale(1 - Math.abs(intermediateTurn) * 0.035, 1);
    ctx.drawImage(
        spriteSheet,
        column * trafficTurnSpriteSize + sourceInset,
        row * trafficTurnSpriteSize + sourceInset,
        sourceSize,
        sourceSize,
        -renderSize / 2,
        -renderSize,
        renderSize,
        renderSize);
    ctx.restore();
    return true;
}

function getTrafficAtlasGroundOffsetRatio(state, spriteSheet, cacheKey, column, row, sourceInset, sourceSize) {
    const cachedOffset = state.trafficAtlasGroundOffsets.get(cacheKey);
    if (cachedOffset !== undefined) {
        return cachedOffset;
    }

    const measurementCanvas = document.createElement("canvas");
    measurementCanvas.width = sourceSize;
    measurementCanvas.height = sourceSize;
    const measurementContext = measurementCanvas.getContext("2d", { willReadFrequently: true });
    measurementContext.drawImage(
        spriteSheet,
        column * trafficTurnSpriteSize + sourceInset,
        row * trafficTurnSpriteSize + sourceInset,
        sourceSize,
        sourceSize,
        0,
        0,
        sourceSize,
        sourceSize);

    const pixels = measurementContext.getImageData(0, 0, sourceSize, sourceSize).data;
    let contentBottom = sourceSize - 1;
    outer:
    for (let pixelY = sourceSize - 1; pixelY >= 0; pixelY--) {
        for (let pixelX = 0; pixelX < sourceSize; pixelX++) {
            if (pixels[(pixelY * sourceSize + pixelX) * 4 + 3] > 8) {
                contentBottom = pixelY;
                break outer;
            }
        }
    }

    const transparentBottomRatio = 1 - (contentBottom + 1) / sourceSize;
    const offset = transparentBottomRatio + trafficSpriteGroundClearanceRatio;
    state.trafficAtlasGroundOffsets.set(cacheKey, offset);
    return offset;
}

function getSpeedTraceIntensity(state) {
    return clamp((state.speed - 36) / 30, 0, 1);
}

function getTrafficSpriteAngle(state, car) {
    const laneIndex = clamp(Math.round(car.lane), 1, trafficLaneCount) - 1;
    const laneOffsetFromRoadCentre = laneIndex - (trafficLaneCount - 1) / 2;
    const straightRoadAngle = Math.sign(laneOffsetFromRoadCentre)
        * Math.max(0, Math.abs(laneOffsetFromRoadCentre) - 0.5);
    const lateralPosition = (laneIndex + 0.5) / trafficLaneCount;
    const curvedHeading = getProjectedRoadHeadingDegrees(
        state,
        lateralPosition,
        car.z,
        state.roadCurve);
    const straightHeading = getProjectedRoadHeadingDegrees(
        state,
        lateralPosition,
        car.z,
        0);
    const cornerHeadingDelta = curvedHeading - straightHeading;
    const angle = straightRoadAngle - cornerHeadingDelta / trafficCornerHeadingDegreesPerFrame;
    return clamp(angle, -2, 2);
}

function getTrafficSprite(state, modelId, angle, direction = trafficDirectionOncoming) {
    const key = `${modelId}:${angle}:${direction}`;
    let sprite = state.trafficSprites.get(key);
    if (!sprite) {
        sprite = createTrafficSprite(getTrafficModel(modelId), angle, direction);
        state.trafficSprites.set(key, sprite);
    }

    return sprite;
}

function getTrafficModel(modelId) {
    return trafficModels.find((model) => model.id === modelId) ?? trafficModels[0];
}

function createTrafficSprite(model, angle, direction = trafficDirectionOncoming) {
    if (direction === trafficDirectionSame) {
        return createRearTrafficSprite(model, angle);
    }

    const sprite = document.createElement("canvas");
    sprite.width = 96;
    sprite.height = 136;
    const ctx = sprite.getContext("2d");
    const centerX = 48;
    const yaw = angle * 16;

    ctx.save();
    ctx.translate(centerX, 68);
    drawSpriteWheel(ctx, -34 - yaw * 0.12, -28, 9, 19);
    drawSpriteWheel(ctx, 34 - yaw * 0.12, -28, 9, 19);
    drawSpriteWheel(ctx, -36 + yaw * 0.12, 30, 10, 22);
    drawSpriteWheel(ctx, 36 + yaw * 0.12, 30, 10, 22);

    const body = ctx.createLinearGradient(0, -60, 0, 62);
    body.addColorStop(0, model.roof);
    body.addColorStop(0.38, model.body);
    body.addColorStop(1, model.trim);
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-27 + yaw, -58);
    ctx.lineTo(27 + yaw, -58);
    ctx.quadraticCurveTo(35 + yaw * 0.55, -48, 34 + yaw * 0.45, -29);
    ctx.lineTo(39 - yaw * 0.35, 43);
    ctx.quadraticCurveTo(31 - yaw, 62, 0 - yaw, 64);
    ctx.quadraticCurveTo(-31 - yaw, 62, -39 - yaw * 0.35, 43);
    ctx.lineTo(-34 + yaw * 0.45, -29);
    ctx.quadraticCurveTo(-35 + yaw * 0.55, -48, -27 + yaw, -58);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.38)";
    ctx.lineWidth = 2;
    ctx.stroke();

    drawSpritePanel(ctx, -22 + yaw * 0.55, -46, 44, 22, model.glass, angle);
    drawSpritePanel(ctx, -26 + yaw * 0.2, -9, 52, 28, model.glass, angle);
    drawSpritePanel(ctx, -23 - yaw * 0.45, 31, 46, 18, "#172032", angle);

    ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
    ctx.fillRect(-22 + yaw * 0.65, -56, 44, 5);
    ctx.fillStyle = "#fff2a3";
    ctx.fillRect(-28 + yaw, -58, 13, 6);
    ctx.fillRect(15 + yaw, -58, 13, 6);
    ctx.fillStyle = "#ff315c";
    ctx.fillRect(-27 - yaw, 55, 14, 7);
    ctx.fillRect(13 - yaw, 55, 14, 7);
    ctx.restore();

    return sprite;
}

function createRearTrafficSprite(model, angle) {
    const sprite = document.createElement("canvas");
    sprite.width = 96;
    sprite.height = 136;
    const ctx = sprite.getContext("2d");
    const centerX = 48;
    const yaw = angle * 7;

    ctx.save();
    ctx.translate(centerX, 68);
    drawSpriteWheel(ctx, -34 - yaw * 0.08, -30, 9, 18);
    drawSpriteWheel(ctx, 34 - yaw * 0.08, -30, 9, 18);
    drawSpriteWheel(ctx, -37 + yaw * 0.12, 30, 10, 22);
    drawSpriteWheel(ctx, 37 + yaw * 0.12, 30, 10, 22);

    const body = ctx.createLinearGradient(0, -60, 0, 64);
    body.addColorStop(0, model.roof);
    body.addColorStop(0.42, model.body);
    body.addColorStop(1, model.trim);
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-24 + yaw * 0.4, -58);
    ctx.lineTo(24 + yaw * 0.4, -58);
    ctx.quadraticCurveTo(34 + yaw * 0.25, -46, 35 + yaw * 0.15, -24);
    ctx.lineTo(40 - yaw * 0.25, 44);
    ctx.quadraticCurveTo(30 - yaw * 0.45, 64, 0 - yaw * 0.3, 65);
    ctx.quadraticCurveTo(-30 - yaw * 0.45, 64, -40 - yaw * 0.25, 44);
    ctx.lineTo(-35 + yaw * 0.15, -24);
    ctx.quadraticCurveTo(-34 + yaw * 0.25, -46, -24 + yaw * 0.4, -58);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
    ctx.lineWidth = 2;
    ctx.stroke();

    drawSpritePanel(ctx, -22 + yaw * 0.2, -30, 44, 28, model.glass, angle * 0.4);
    drawSpritePanel(ctx, -26 - yaw * 0.2, 12, 52, 25, "#172032", angle * -0.25);

    ctx.fillStyle = "rgba(255, 255, 255, 0.26)";
    ctx.fillRect(-20 + yaw * 0.2, -54, 40, 5);
    ctx.fillStyle = "#ff315c";
    ctx.fillRect(-31 - yaw * 0.35, 50, 15, 8);
    ctx.fillRect(16 - yaw * 0.35, 50, 15, 8);
    ctx.fillStyle = "#d8e5f2";
    ctx.fillRect(-9 - yaw * 0.2, 55, 18, 5);
    ctx.restore();

    return sprite;
}

function drawSpritePanel(ctx, x, y, width, height, color, angle) {
    ctx.save();
    ctx.transform(1, 0, angle * 0.08, 1, 0, 0);
    roundRect(ctx, x, y, width, height, 5, color);
    ctx.restore();
}

function drawSpriteWheel(ctx, x, y, width, height) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#05070c";
    ctx.beginPath();
    ctx.ellipse(0, 0, width, height, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(112, 224, 255, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, width * 0.48, height * 0.48, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
}

function drawPlayerCar(state) {
    const { ctx, height } = state;
    const x = state.carX;
    const y = height * playerYRatio + state.heroPedalOffset;
    const w = clamp(state.width * 0.078, 52, 88);
    const h = w * 2.18;
    if (drawHeroTruckImage(state, x, y, w)) {
        return;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
    ctx.beginPath();
    ctx.ellipse(0, h * 0.28, w * 0.62, h * 0.19, 0, 0, Math.PI * 2);
    ctx.fill();

    drawHeroWheel(ctx, -w * 0.54, -h * 0.22, w * 0.14, h * 0.17);
    drawHeroWheel(ctx, w * 0.54, -h * 0.22, w * 0.14, h * 0.17);
    drawHeroWheel(ctx, -w * 0.55, h * 0.11, w * 0.15, h * 0.18);
    drawHeroWheel(ctx, w * 0.55, h * 0.11, w * 0.15, h * 0.18);
    drawHeroWheel(ctx, -w * 0.55, h * 0.34, w * 0.15, h * 0.18);
    drawHeroWheel(ctx, w * 0.55, h * 0.34, w * 0.15, h * 0.18);

    roundRect(ctx, -w * 0.16, -h * 0.44, w * 0.32, h * 0.92, 5, "#15202b");
    roundRect(ctx, -w * 0.48, -h * 0.02, w * 0.96, h * 0.5, 6, "#2d6cdf");
    roundRect(ctx, -w * 0.4, h * 0.03, w * 0.8, h * 0.38, 4, "#1b4fa8");

    roundRect(ctx, -w * 0.56, -h * 0.48, w * 1.12, h * 0.46, 10, "#eef4f8");
    roundRect(ctx, -w * 0.46, -h * 0.42, w * 0.92, h * 0.18, 6, "#142233");
    roundRect(ctx, -w * 0.38, -h * 0.19, w * 0.76, h * 0.1, 4, "#17202c");

    ctx.fillStyle = "#2d6cdf";
    ctx.fillRect(-w * 0.5, -h * 0.11, w, h * 0.06);
    ctx.fillStyle = "#d6dde5";
    ctx.fillRect(-w * 0.34, -h * 0.17, w * 0.68, h * 0.035);
    ctx.fillRect(-w * 0.34, -h * 0.11, w * 0.68, h * 0.035);

    ctx.fillStyle = "#ffef8a";
    ctx.fillRect(-w * 0.48, -h * 0.47, w * 0.17, h * 0.055);
    ctx.fillRect(w * 0.31, -h * 0.47, w * 0.17, h * 0.055);

    ctx.fillStyle = "#ff294d";
    ctx.fillRect(-w * 0.38, h * 0.43, w * 0.22, h * 0.045);
    ctx.fillRect(w * 0.16, h * 0.43, w * 0.22, h * 0.045);

    ctx.restore();
}

function drawHeroTruckImage(state, x, y, fallbackWidth) {
    const { ctx, heroTruckImage } = state;
    if (!heroTruckImage.complete || heroTruckImage.naturalWidth === 0) {
        return false;
    }

    const road = roadBounds(state, state.height * playerYRatio);
    const roadPosition = clamp((state.carX - road.left) / Math.max(1, road.right - road.left), 0, 1);
    const laneHeadingIndex = clamp(roadPosition * trafficLaneCount - 0.5, 0, trafficLaneCount - 1);
    const lowerLaneHeadingIndex = Math.floor(laneHeadingIndex);
    const upperLaneHeadingIndex = Math.min(lowerLaneHeadingIndex + 1, trafficLaneCount - 1);
    const laneHeadingBlend = laneHeadingIndex - lowerLaneHeadingIndex;
    const roadHeadingDegrees = lerp(
        heroTruckLaneHeadingDegrees[lowerLaneHeadingIndex],
        heroTruckLaneHeadingDegrees[upperLaneHeadingIndex],
        laneHeadingBlend);
    const heroDepth = getRoadDepthAtY(state, state.height * playerYRatio);
    const curvedHeadingDegrees = getProjectedRoadHeadingDegrees(
        state,
        roadPosition,
        heroDepth,
        state.roadCurve);
    const straightHeadingDegrees = getProjectedRoadHeadingDegrees(
        state,
        roadPosition,
        heroDepth,
        0);
    const cornerHeadingDegrees = curvedHeadingDegrees - straightHeadingDegrees;
    const combinedRoadHeadingDegrees = clamp(
        roadHeadingDegrees + cornerHeadingDegrees,
        -heroTruckMaximumRoadHeadingDegrees,
        heroTruckMaximumRoadHeadingDegrees);
    const spriteHeadingDegrees = combinedRoadHeadingDegrees
        / heroTruckMaximumRoadHeadingDegrees
        * heroTruckMaximumAngleDegrees;
    const perspectivePosition = clamp(
        -spriteHeadingDegrees / heroTruckMaximumAngleDegrees,
        -1,
        1);
    const positionColumn = clamp(
        Math.round(((perspectivePosition + 1) / 2) * (heroTruckAngleFrameCount - 1)),
        0,
        heroTruckAngleFrameCount - 1);
    const column = positionColumn % heroTruckSpriteColumns;
    const row = Math.floor(positionColumn / heroTruckSpriteColumns);
    const size = getHeroTruckRenderSize(road, fallbackWidth);
    const sourceSize = heroTruckTurnSpriteSize - heroTruckSpriteCellInset * 2;
    const sourceX = column * heroTruckTurnSpriteSize + heroTruckSpriteCellInset;
    const sourceY = row * heroTruckTurnSpriteSize + heroTruckSpriteCellInset;
    const traceIntensity = getSpeedTraceIntensity(state);
    const boostTrailIntensity = clamp(state.nearMissBoostTimer / nearMissBoostDuration, 0, 1);
    const baselineY = getHeroTruckBaselineY(state, size) + state.heroPedalOffset;
    ctx.save();
    ctx.translate(x, baselineY - size * (heroTruckContentBaselineRatio - 0.5));
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = heroTruckColourFilter;
    if (boostTrailIntensity > 0) {
        const boostSpacing = lerp(14, 26, boostTrailIntensity);
        for (let trail = 4; trail >= 1; trail--) {
            const trailSize = size * (1 - trail * 0.03);
            ctx.save();
            ctx.globalAlpha = boostTrailIntensity * 0.17 * (1 - trail / 5);
            ctx.globalCompositeOperation = "source-over";
            ctx.filter = "brightness(0.38) saturate(0.72)";
            ctx.translate(-perspectivePosition * trail * 2.8, trail * boostSpacing);
            ctx.drawImage(
                heroTruckImage,
                sourceX,
                sourceY,
                sourceSize,
                sourceSize,
                -trailSize / 2,
                -trailSize / 2,
                trailSize,
                trailSize);
            ctx.restore();
        }
    }
    if (traceIntensity > 0) {
        const traceSpacing = lerp(6, 18, traceIntensity);
        for (let trace = 3; trace >= 1; trace--) {
            const traceSize = size * (1 - trace * 0.025);
            ctx.save();
            ctx.globalAlpha = traceIntensity * 0.24 * (1 - trace / 4);
            ctx.globalCompositeOperation = "screen";
            ctx.translate(-perspectivePosition * trace * 1.6, 0);
            ctx.drawImage(
                heroTruckImage,
                sourceX,
                sourceY,
                sourceSize,
                sourceSize,
                -traceSize / 2,
                -traceSize / 2 + trace * traceSpacing,
                traceSize,
                traceSize);
            ctx.restore();
        }
    }

    ctx.save();
    ctx.filter = "none";
    ctx.fillStyle = "rgba(0, 0, 0, 0.09)";
    ctx.beginPath();
    ctx.ellipse(0, size * 0.355, size * 0.2, size * 0.028, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.drawImage(
        heroTruckImage,
        sourceX,
        sourceY,
        sourceSize,
        sourceSize,
        -size / 2,
        -size / 2,
        size,
        size);
    ctx.restore();
    return true;
}

function getHeroTruckRenderSize(road, fallbackWidth) {
    const projectedLaneWidth = (road.right - road.left) / trafficLaneCount;
    return clamp(projectedLaneWidth * heroTruckLaneSizeRatio, fallbackWidth * 1.35, nearVehicleSize * 2.875)
        * heroTruckRenderScale;
}

function getHeroTruckBaselineY(state, projectedSize) {
    const preferredBaseline = state.height * playerYRatio + projectedSize * 0.62;
    return Math.min(preferredBaseline, state.height - 8);
}

function drawHeroWheel(ctx, x, y, width, height) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#07090e";
    ctx.beginPath();
    ctx.ellipse(0, 0, width, height, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#8bf7ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, width * 0.48, height * 0.48, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
}

function drawSparks(state) {
    const { ctx } = state;
    for (const spark of state.sparks) {
        ctx.globalAlpha = Math.max(0, spark.life);
        ctx.fillStyle = spark.color;
        ctx.fillRect(spark.x, spark.y, 4, 4);
    }
    ctx.globalAlpha = 1;
}

function drawCrashRings(state) {
    const { ctx } = state;
    ctx.save();
    for (const ring of state.crashRings) {
        ctx.globalAlpha = Math.max(0, ring.life) * 0.9;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 3 + ring.life * 5;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.restore();
}

function roadBounds(state, y) {
    const point = getRoadPoint(state, getRoadDepthAtY(state, y));
    return {
        left: point.left,
        right: point.right
    };
}

function getRoadDepthAtY(state, y) {
    const horizonY = state.height * horizonRatio;
    const bottomY = state.height * 1.035;
    const projectedDepth = clamp((y - horizonY) / (bottomY - horizonY), 0, 1);
    return Math.pow(projectedDepth, 1 / perspectiveDepthExponent);
}

function getProjectedRoadHeadingDegrees(state, lateralPosition, z, roadCurve) {
    const depth = clamp(z, 0, trafficMaximumProjectionDepth);
    const sampleDistance = clamp(depth * 0.35, 0.04, 0.16);
    const farDepth = Math.max(0, depth - sampleDistance / 2);
    const nearDepth = Math.min(trafficMaximumProjectionDepth, depth + sampleDistance / 2);
    if (nearDepth - farDepth < 0.001) {
        return 0;
    }

    const farPoint = getRoadPoint(state, farDepth, trafficMaximumProjectionDepth, roadCurve);
    const nearPoint = getRoadPoint(state, nearDepth, trafficMaximumProjectionDepth, roadCurve);
    const lateral = clamp(lateralPosition, 0, 1);
    const farX = lerp(farPoint.left, farPoint.right, lateral);
    const nearX = lerp(nearPoint.left, nearPoint.right, lateral);
    const verticalDistance = Math.max(0.001, nearPoint.y - farPoint.y);
    return Math.atan2(farX - nearX, verticalDistance) * 180 / Math.PI;
}

function projectLanePosition(state, lane, z) {
    const point = getRoadPoint(state, z, trafficMaximumProjectionDepth);
    const laneWidth = (point.right - point.left) / trafficLaneCount;
    return {
        x: point.left + laneWidth * (lane + 0.5),
        y: point.y
    };
}

function projectTrafficPosition(state, car) {
    const lane = clamp(Math.round(car.lane), 1, trafficLaneCount) - 1;
    const position = projectLanePosition(state, lane, car.z);
    const bounds = roadBounds(state, position.y);
    const laneWidth = (bounds.right - bounds.left) / trafficLaneCount;
    return {
        x: position.x + clamp(car.xOffset, -0.16, 0.16) * laneWidth,
        y: position.y
    };
}

function getTrafficRenderSize(state, z) {
    const roadPoint = getRoadPoint(state, z, trafficMaximumProjectionDepth);
    const projectedLaneWidth = (roadPoint.right - roadPoint.left) / trafficLaneCount;
    return Math.max(3, projectedLaneWidth * trafficLaneSizeRatio * getTrafficHorizonScale(z));
}

function getTrafficHorizonScale(z) {
    return lerp(0.68, 1, clamp(z / 0.18, 0, 1));
}

function getTrafficHorizonRevealProgress(z) {
    const progress = clamp(z / 0.14, 0, 1);
    return progress * progress * (3 - 2 * progress);
}

function isTrafficWithinViewport(state, car) {
    if (car.z <= -0.2 || car.z >= trafficMaximumProjectionDepth) {
        return false;
    }

    const position = projectTrafficPosition(state, car);
    const size = getTrafficRenderSize(state, car.z);
    const centreX = position.x;
    const spriteLeft = centreX - size / 2;
    const spriteRight = centreX + size / 2;
    const spriteTop = position.y - size;

    return spriteTop <= state.height
        && spriteRight >= 0
        && spriteLeft <= state.width;
}

function getRoadPoint(state, z, maximumDepth = 1, roadCurve = state.roadCurve) {
    const depth = clamp(z, 0, maximumDepth);
    const horizonY = state.height * horizonRatio;
    const bottomHalf = state.width * 0.62;
    const horizonHalf = state.width * 0.032;
    const t = projectPerspectiveDepth(depth);
    const half = lerp(horizonHalf, bottomHalf, t);
    const curveStrength = lerp(1, roadForegroundCurveRetention, depth);
    const curve = roadCurve * state.width * roadHorizonCurveScale * curveStrength;
    const y = lerp(horizonY, state.height * 1.035, t);
    return {
        left: state.width / 2 - half + curve,
        right: state.width / 2 + half + curve,
        y
    };
}

function getHeroCollisionBounds(state) {
    const playerY = state.height * playerYRatio;
    const road = roadBounds(state, playerY);
    const fallbackWidth = clamp(state.width * 0.078, 52, 88);
    const projectedSize = getHeroTruckRenderSize(road, fallbackWidth);
    const width = projectedSize * heroTruckCollisionWidthRatio;
    const height = projectedSize * 0.28;
    const bottom = getHeroTruckBaselineY(state, projectedSize);
    return {
        centreX: state.carX,
        width,
        left: state.carX - width / 2,
        right: state.carX + width / 2,
        top: bottom - height,
        bottom
    };
}

function projectPerspectiveDepth(depth) {
    return Math.pow(Math.max(0, depth), perspectiveDepthExponent);
}

function getTrafficCollisionBounds(state, car) {
    const position = projectTrafficPosition(state, car);
    const projectedSize = getTrafficRenderSize(state, car.z);
    const centreX = position.x;
    const width = projectedSize * 0.56;
    const height = projectedSize * 0.46;
    const bottom = position.y + projectedSize * trafficSpriteGroundClearanceRatio;
    return {
        centreX,
        width,
        left: centreX - width / 2,
        right: centreX + width / 2,
        top: bottom - height,
        bottom
    };
}

function getStageBarrierBounds(state) {
    const playerBounds = getHeroCollisionBounds(state);
    const road = roadBounds(state, state.height * playerYRatio);
    // The visible fence is wider than its collision core, allowing a small
    // visual overlap before the truck is actually blocked.
    const width = (road.right - road.left) / trafficLaneCount * stageBarrierCollisionWidthRatio;
    const centreX = (road.left + road.right) / 2;
    return {
        centreX,
        width,
        left: centreX - width / 2,
        right: centreX + width / 2,
        top: playerBounds.top,
        bottom: playerBounds.bottom
    };
}

function collisionBoundsOverlap(first, second) {
    const firstRectangle = new Phaser.Geom.Rectangle(first.left, first.top, first.width, first.bottom - first.top);
    const secondRectangle = new Phaser.Geom.Rectangle(second.left, second.top, second.width, second.bottom - second.top);
    return Phaser.Geom.Intersects.RectangleToRectangle(firstRectangle, secondRectangle);
}

function vehicleCollisionBoundsOverlap(first, second) {
    if (!collisionBoundsOverlap(first, second)) {
        return false;
    }

    const horizontalOverlap = Math.min(first.right, second.right) - Math.max(first.left, second.left);
    const minimumHorizontalOverlap = Math.min(first.width, second.width)
        * vehicleCollisionMinimumHorizontalOverlapRatio;
    return horizontalOverlap >= minimumHorizontalOverlap;
}

function roundRect(ctx, x, y, width, height, radius, fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function lerpColor(from, to, progress) {
    const fromRgb = parseColor(from);
    const toRgb = parseColor(to);
    const red = Math.round(lerp(fromRgb.red, toRgb.red, progress));
    const green = Math.round(lerp(fromRgb.green, toRgb.green, progress));
    const blue = Math.round(lerp(fromRgb.blue, toRgb.blue, progress));
    return `#${[red, green, blue]
        .map((channel) => channel.toString(16).padStart(2, "0"))
        .join("")}`;
}

function parseColor(color) {
    const rgbMatch = color.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (rgbMatch) {
        return {
            red: Number(rgbMatch[1]),
            green: Number(rgbMatch[2]),
            blue: Number(rgbMatch[3])
        };
    }

    const value = Number.parseInt(color.slice(1), 16);
    return {
        red: value >> 16,
        green: (value >> 8) & 0xff,
        blue: value & 0xff
    };
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function random(min, max) {
    return min + Math.random() * (max - min);
}
