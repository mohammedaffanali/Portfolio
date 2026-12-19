import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#04070d",
        obsidian: "#060b14",
        navy: {
          950: "#04070d",
          900: "#0a1a31",
          800: "#0d1f38",
          700: "#10284a",
        },
        ice: "#8fc3e6",
        electric: {
          400: "#60a5fa",
          500: "#3b82f6",
          cyan: "#38bdf8",
        },
        violet: {
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
        gold: "#ffb02e",
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        display: ["'Space Grotesk Variable'", "'Inter Variable'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(circle at center, rgba(56, 189, 248, 0.14) 0%, rgba(139, 92, 246, 0.06) 40%, transparent 72%)",
      },
    },
  },
  plugins: [],
};

export default config;
