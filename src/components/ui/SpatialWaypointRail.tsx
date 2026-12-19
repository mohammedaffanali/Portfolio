"use client";

import { useEffect, useRef } from "react";
import { SECTION_BY_ID, SECTION_CONFIGS } from "@/config/sections";
import { useScrollSync } from "@/context/ScrollSyncContext";

export function SpatialWaypointRail() {
  const { activeSection, scrollToSection, subscribeProgress } = useScrollSync();
  const activeCfg = SECTION_BY_ID[activeSection];
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return subscribeProgress((snap) => {
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${snap.globalProgress})`;
      }
    });
  }, [subscribeProgress]);

  return (
    <aside
      aria-label="Chapter and section scroll rail"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:flex flex-col items-center gap-3.5"
    >
      {/* Haplo-inspired 01 | 04 Counter */}
      <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-muted)]">
        <span className="font-semibold text-white">{activeCfg.chapterNumber}</span>
        <span className="mx-1 opacity-50">|</span>
        <span>04</span>
      </div>

      {/* 1px × 120px Vertical Progress Rail */}
      <div
        aria-hidden="true"
        className="relative h-[112px] w-[1px] overflow-hidden bg-white/15"
      >
        <span
          ref={fillRef}
          className="block h-full w-full origin-top bg-white"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      {/* Accessible Section Waypoint Dots */}
      <div className="flex flex-col items-end gap-1.5">
        {SECTION_CONFIGS.map((wp) => {
          const isActive = wp.id === activeSection;
          return (
            <button
              key={wp.id}
              type="button"
              aria-label={`Jump to ${wp.navLabel}`}
              aria-current={isActive ? "step" : undefined}
              onClick={() => scrollToSection(wp.id)}
              className="group relative flex h-6 w-6 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <span
                className={`pointer-events-none absolute right-7 whitespace-nowrap font-mono text-[10px] tracking-widest uppercase transition-opacity ${
                  isActive
                    ? "opacity-100 text-[var(--accent-ice)]"
                    : "opacity-0 group-hover:opacity-90 text-[var(--ink-muted)]"
                }`}
              >
                {wp.waypointLabel}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? "h-2 w-2 bg-[var(--accent-blue)] shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                    : "h-1.5 w-1.5 bg-white/25 group-hover:bg-white/75"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
