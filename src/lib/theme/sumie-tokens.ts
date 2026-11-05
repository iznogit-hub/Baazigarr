/**
 * MY DEMON IDOL // OFFICIAL DESIGN SYSTEM COLOR TOKENS
 * Derived from the authentic Japanese Sumi-e Ink-Wash Palette Reference (media_1793874663722)
 */

export const SUMIE_PALETTE = {
  // 1. Washi Parchment (Paper Base)
  washi: {
    DEFAULT: "#F5F2EB",
    light: "#FAF8F4",
    dark: "#E3DDD2",
    muted: "#D6CEBF",
  },

  // 2. Sumi-e Ink Black (Calligraphy Carbon)
  ink: {
    DEFAULT: "#18181B",
    deep: "#0F1014",
    light: "#27272A",
    charcoal: "#3F3F46",
    wash: "rgba(24, 24, 27, 0.75)",
  },

  // 3. Torii Vermilion (Sacred Seal Red)
  vermilion: {
    DEFAULT: "#C73E2E",
    bright: "#D94837",
    glow: "#E55E4E",
    deep: "#A32D20",
    bg: "rgba(199, 62, 46, 0.15)",
  },

  // 4. Celadon Jade (Sage Tea Green)
  celadon: {
    DEFAULT: "#8EA793",
    light: "#A4BAA9",
    deep: "#6D8773",
    bg: "rgba(142, 167, 147, 0.18)",
  },

  // 5. Aizome Indigo (Twilight Blue)
  indigo: {
    DEFAULT: "#2D4875",
    light: "#416094",
    deep: "#1C3152",
    bg: "rgba(45, 72, 117, 0.18)",
  },

  // 6. Yamabuki Ochre (Imperial Gold)
  ochre: {
    DEFAULT: "#C79748",
    bright: "#D8A756",
    pale: "#E5C282",
    deep: "#9E722C",
    bg: "rgba(199, 151, 72, 0.15)",
  },

  // 7. Aiiro Slate (Muted Mist Teal)
  slateTeal: {
    DEFAULT: "#51717C",
    light: "#698C98",
    deep: "#375059",
    bg: "rgba(81, 113, 124, 0.18)",
  },
} as const;

export type SumieColorKey = keyof typeof SUMIE_PALETTE;
