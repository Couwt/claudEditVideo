// Central place for every tunable value used across the reel.
// Change timings/intensities here instead of hunting through scene files.

export const EDIT_CONFIG = {
  fps: 30,
  width: 1080,
  height: 1920,

  // Ken Burns (subtle zoom/pan on still photos)
  zoom: {
    min: 1.0,
    max: 1.07,
    panPx: 18,
  },

  // Color grade applied to every photo (clean + natural, not a heavy LUT)
  colorGrade: {
    contrast: 1.08,
    saturate: 1.14,
    brightness: 1.02,
  },

  // Brand -- Puralegria's official identity (navy blended with a touch of
  // purple, per brand owner's note), not the earlier ad hoc purple/yellow.
  brand: {
    name: "PurAlegría Pets",
    handle: "@puralegriapetsfood",
    website: "puralegriapets.com",
    navy: "#3a2496",
    navyDark: "#1c1256",
    lavender: "#8b8dce",
    white: "#fefefc",
    orange: "#eb7732",
  },

  // The "documentary desk" look: real photos presented as Polaroids on a
  // textured wood surface, instead of a flat gradient card.
  desk: {
    woodDark: "#2c1e16",
    woodLight: "#4a3324",
    polaroidWhite: "#faf8f2",
  },

  fontFamily: "Montserrat",
  serifFontFamily: "EB Garamond",

  // Word-group caption reveal: lively, hand-placed feel -- varied size,
  // a little rotation jitter, alternating brand colors. Not a uniform
  // robotic word-by-word crawl.
  caption: {
    baseFontSize: 62,
    groupStaggerFrames: 8,
  },

  // Scene durations in frames (30fps). The search-intro carries its own
  // internal choreography (see SearchIntroScene's phase table); the rest
  // are quick single-idea beats -- nothing lingers past what it needs to
  // say.
  scenes: {
    searchIntro: 195, // ~6.5s -- magnifier -> search -> click -> brand reveal
    ingredients: 160, // ~5.3s -- ingredient list + dosage
    catsEating: 70, // ~2.3s
    bowl: 66, // ~2.2s
    pao: 60, // ~2.0s
    jinjin: 66, // ~2.2s
    cta: 64, // ~2.1s
  },

  sfx: {
    foodPop: "audio/food-pop.wav",
    whoosh: "audio/whoosh.wav",
  },
} as const;

export const TOTAL_DURATION_FRAMES = Object.values(EDIT_CONFIG.scenes).reduce(
  (a, b) => a + b,
  0,
);
