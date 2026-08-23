// Central place for every tunable value used across the reel.
// Change timings/intensities here instead of hunting through scene files.

export const EDIT_CONFIG = {
  fps: 30,
  width: 1080,
  height: 1920,

  // Ken Burns (subtle zoom/pan on still photos)
  zoom: {
    min: 1.0,
    max: 1.06, // stays inside the 103%-108% range requested
    panPx: 18, // max lateral drift in pixels over a scene
  },

  // Color grade applied to every photo (clean + natural, not a heavy LUT)
  colorGrade: {
    contrast: 1.08,
    saturate: 1.12,
    brightness: 1.02,
  },

  // Brand
  brand: {
    name: "PurAlegría Pets",
    handle: "@puralegriapetsfood",
    website: "puralegriapets.com",
    accent: "#2f4ea8", // from the Biofelis label
    highlight: "#f4c542", // warm yellow for caption emphasis
  },

  // Caption reveal (word-by-word highlight, for the voiceover added later in CapCut)
  caption: {
    fontSize: 64,
    wordStaggerFrames: 6,
  },

  // Scene durations in frames (30fps). Varies on purpose: a beauty shot
  // (Pao, Jinjin) breathes longer than the quick product/ingredient beats.
  scenes: {
    intro: 75, // 2.5s
    catsEating: 165, // 5.5s
    bowl: 120, // 4.0s
    pao: 120, // 4.0s
    jinjin: 120, // 4.0s
    cta: 75, // 2.5s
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
