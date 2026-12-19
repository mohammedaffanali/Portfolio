/**
 * Option C — Harmonized Hybrid Palette & Design Tokens
 * Single source of truth for Three.js materials, Canvas renderers, and section lighting.
 * CSS components read corresponding CSS custom properties from globals.css.
 */
export const TOKENS = {
  colors: {
    void: "#04070d",
    obsidian: "#060b14",
    navy: "#0a1a31",
    navyElevated: "#0d1f38",
    navyGlow: "#10284a",
    ink: "#ffffff",
    inkSecondary: "rgba(241, 245, 249, 0.82)",
    inkMuted: "rgba(226, 232, 240, 0.72)",
    iceCyan: "#8fc3e6",
    electricBlue: "#38bdf8",
    electricCore: "#3b82f6",
    blueLight: "#60a5fa",
    violet: "#8b5cf6",
    violetSoft: "#a78bfa",
    indigoSoft: "#818cf8",
    amberGold: "#ffb02e",
    titaniumLight: "#e2e8f0",
    titaniumMid: "#64748b",
    graphiteDark: "#0b1224",
    graphiteSlate: "#1e293b",
  },
  motion: {
    editorialEase: [0.16, 1, 0.3, 1] as const,
    hoverMs: 180,
    revealMs: 650,
  },
} as const;
