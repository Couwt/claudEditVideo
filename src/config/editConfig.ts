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

  // Shot lengths in frames (30fps). Every shot is a full-frame photograph
  // under a moving camera, cut hard to the next one -- long enough to
  // read the line over it, never long enough to settle.
  scenes: {
    hook: 78, // 2.6s
    turn: 72, // 2.4s
    product: 72, // 2.4s
    ingredients: 110, // 3.7s -- five names need room
    proof: 66, // 2.2s
    emotion: 70, // 2.3s
    cta: 84, // 2.8s
  },

  sfx: {
    foodPop: "audio/food-pop.wav",
    whoosh: "audio/whoosh.wav",
  },
} as const;

// Shots are cut hard against each other, so the timeline is simply their
// sum -- nothing overlaps.
export const TOTAL_DURATION_FRAMES = Object.values(EDIT_CONFIG.scenes).reduce(
  (a, b) => a + b,
  0,
);
