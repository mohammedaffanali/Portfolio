"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

interface ThemeLogoToggleProps {
  reducedMotion?: boolean;
}

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Animated orbital monogram + sun/moon eclipse logo mark that transitions
 * AFFAN.DEV between Dark (Obsidian Void) and Light (Arctic Titanium) themes.
 */
export function ThemeLogoToggle({ reducedMotion = false }: ThemeLogoToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";
  const maskId = useId();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={isLight}
      title={isLight ? "Switch to Dark Theme" : "Switch to Light Theme"}
      className="theme-toggle-pill group relative inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--pill-surface)] px-3 py-1.5 transition-all duration-300 hover:border-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
    >
      <span className="relative flex h-7 w-7 items-center justify-center">
        {/* Ambient pulse halo on toggle */}
        <motion.span
          key={theme}
          aria-hidden="true"
          initial={reducedMotion ? false : { scale: 0.65, opacity: 0.7 }}
          animate={{ scale: 1.35, opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 rounded-full border border-[var(--accent-ice)]"
        />

        {/* Animated Orbital Sun/Moon Eclipse SVG Emblem */}
        <motion.svg
          viewBox="0 0 36 36"
          className="h-7 w-7 overflow-visible"
          aria-hidden="true"
          animate={reducedMotion ? undefined : { rotate: isLight ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 190, damping: 18 }}
        >
          <defs>
            <mask id={maskId}>
              <rect x="0" y="0" width="36" height="36" fill="white" />
              {/* Sliding eclipse cutout: obscures top-right to form crescent in dark mode, exits in light mode */}
              <motion.circle
                cx="22"
                cy="14"
                r="6.1"
                fill="black"
                initial={false}
                animate={{
                  cx: isLight ? 31 : 21.8,
                  cy: isLight ? 5 : 14.2,
                  opacity: isLight ? 0 : 1,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 22 }
                }
              />
            </mask>
          </defs>

          {/* Outer telemetry orbital arc */}
          <motion.circle
            cx="18"
            cy="18"
            r="15.2"
            fill="none"
            stroke="var(--accent-ice)"
            strokeWidth="1.15"
            strokeDasharray="18 7 5 7"
            strokeOpacity={0.75}
            animate={
              reducedMotion
                ? undefined
                : { rotate: isLight ? 360 : 0 }
            }
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "18px 18px" }}
          />

          {/* Orbiting satellite node */}
          <circle cx="18" cy="2.8" r="1.7" fill="var(--accent-blue)" />

          {/* Solar rays (expand in Light mode, tuck in Dark mode) */}
          <motion.g
            initial={false}
            animate={{
              scale: isLight ? 1 : 0.35,
              opacity: isLight ? 1 : 0,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 240, damping: 18 }
            }
            style={{ transformOrigin: "18px 18px" }}
          >
            {RAY_ANGLES.map((deg) => (
              <line
                key={deg}
                x1="18"
                y1="6.4"
                x2="18"
                y2="8.8"
                stroke="var(--accent-gold)"
                strokeWidth="1.5"
                strokeLinecap="round"
                transform={`rotate(${deg} 18 18)`}
              />
            ))}
          </motion.g>

          {/* Central Moon/Sun disc masked by animated eclipse shadow */}
          <motion.circle
            cx="18"
            cy="18"
            r="7.2"
            mask={`url(#${maskId})`}
            animate={{
              fill: isLight ? "var(--accent-gold)" : "var(--accent-ice)",
              scale: isLight ? 0.85 : 1,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 250, damping: 20 }
            }
            style={{ transformOrigin: "18px 18px" }}
          />
        </motion.svg>
      </span>

      <span className="hidden sm:inline-flex w-10 justify-center overflow-hidden font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--ink-secondary)] uppercase transition-colors group-hover:text-[var(--ink)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={reducedMotion ? false : { y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? undefined : { y: -8, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {isLight ? "light" : "dark"}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
