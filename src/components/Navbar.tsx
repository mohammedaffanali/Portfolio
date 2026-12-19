"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Github, Linkedin, X } from "lucide-react";
import { SECTION_BY_ID, SECTION_CONFIGS, type SectionId } from "@/config/sections";
import { useScrollSync } from "@/context/ScrollSyncContext";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";
import { useExperienceSettings } from "@/hooks/useExperienceSettings";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { ThemeLogoToggle } from "@/components/ui/ThemeLogoToggle";

export function Navbar() {
  const { activeSection, scrollToSection, subscribeProgress } = useScrollSync();
  const { theme } = useTheme();
  const { reducedMotion } = useExperienceSettings();
  const activeCfg = SECTION_BY_ID[activeSection];
  const [menuOpen, setMenuOpen] = useState(false);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useFocusTrap(menuOpen, drawerRef, closeMenu);

  useEffect(() => {
    return subscribeProgress((snap) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${snap.globalProgress})`;
      }
    });
  }, [subscribeProgress]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (id: SectionId) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-[var(--header-bg)] px-5 backdrop-blur-md transition-colors duration-300 sm:px-8 lg:px-14"
        style={{ paddingTop: "max(0.5rem, env(safe-area-inset-top))" }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between border-b border-white/[0.07]">
          {/* Minimal Hairline Progress Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] overflow-hidden bg-white/[0.04]"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-ice)] via-[var(--accent-blue)] to-[var(--accent-violet-soft)]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {/* Left: Square Monogram Mark + Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNav("hero");
            }}
            className="group inline-flex min-h-[44px] items-center gap-3 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-[2px] bg-white font-mono text-[11px] font-semibold text-obsidian transition-transform duration-500 group-hover:scale-105"
              style={{ transform: theme === "light" ? "rotateY(360deg)" : "rotateY(0deg)" }}
            >
              A
            </span>
            <span className="font-display text-xs font-semibold tracking-[0.22em] text-white sm:text-sm">
              {PROFILE.brand}
            </span>
            <span className="hidden sm:inline-flex items-center font-mono text-[10px] tracking-[0.18em] text-[var(--accent-ice)]">
              CH {activeCfg.chapterNumber} / 04
            </span>
          </a>

          {/* Center-Right spacer keeping the top cinema HUD ultra-minimal like Haplo */}
          <div className="hidden sm:flex items-center gap-6">
            <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--ink-muted)] uppercase">
              {activeCfg.chapterLabel}
            </span>
          </div>

          {/* Right: Animated Celestial Theme Logo Toggle + Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeLogoToggle reducedMotion={reducedMotion} />
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end pl-2 font-mono text-xs tracking-[0.2em] text-[var(--accent-ice)] uppercase transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              {menuOpen ? "close" : "menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Clip-Path Menu Overlay */}
      <nav
        id="fullscreen-menu"
        ref={drawerRef}
        aria-label="Fullscreen chapter navigation"
        aria-hidden={!menuOpen}
        tabIndex={-1}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
        className="fixed inset-0 z-[55] flex max-h-[100dvh] flex-col justify-between overflow-y-auto overscroll-contain px-6 py-8 sm:px-12 lg:px-20"
        style={{
          backgroundColor: "var(--overlay-backdrop)",
          backdropFilter: "blur(20px)",
          paddingBottom: "max(2rem, env(safe-area-inset-bottom))",
          clipPath: menuOpen ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          pointerEvents: menuOpen ? "auto" : "none",
          visibility: menuOpen ? "visible" : "hidden",
          transition:
            "clip-path 520ms var(--ease-editorial), visibility 520ms linear",
        }}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <span className="font-mono text-xs tracking-[0.24em] text-[var(--ink-muted)] uppercase">
            {PROFILE.brand} // {PROFILE.brandTagline}
          </span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 font-mono text-xs tracking-[0.2em] text-[var(--accent-ice)] uppercase hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
          >
            <span>close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="mx-auto my-auto w-full max-w-6xl space-y-2 sm:space-y-3">
          {SECTION_CONFIGS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <li
                key={item.id}
                style={{
                  transform: menuOpen ? "translateY(0)" : "translateY(16px)",
                  opacity: menuOpen ? 1 : 0,
                  transition: `transform 480ms var(--ease-editorial) ${idx * 45}ms, opacity 420ms ease ${idx * 45}ms`,
                }}
              >
                <button
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`group flex w-full min-h-[48px] items-baseline gap-5 text-left font-display text-3xl font-normal tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)] sm:text-5xl ${
                    isActive
                      ? "text-[var(--accent-ice)]"
                      : "text-white hover:text-[var(--accent-ice)]"
                  }`}
                >
                  <span className="font-mono text-xs tracking-widest text-[var(--ink-muted)]">
                    {item.step}
                  </span>
                  <span>{item.navLabel}</span>
                  <span className="hidden sm:inline font-mono text-[11px] tracking-[0.2em] text-[var(--ink-muted)] uppercase">
                    — {item.chapterLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[var(--ink-muted)]">
          <span className="font-mono">
            {PROFILE.fullName} · {PROFILE.collegeShort} · {PROFILE.location}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-white hover:text-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-white hover:text-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
