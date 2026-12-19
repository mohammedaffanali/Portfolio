"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CHAPTER_CONFIGS,
  SECTION_BY_ID,
  SECTION_CONFIGS,
  SECTION_IDS,
  type ChapterId,
  type SectionId,
} from "@/config/sections";

gsap.registerPlugin(ScrollTrigger);
if (typeof window !== "undefined") {
  // Prevent Android Chrome URL-bar show/hide height fluctuations from forcing layout jumps mid-scroll
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export interface SectionGeometry {
  id: SectionId;
  index: number;
  top: number;
  height: number;
  bottom: number;
  anchorY: number; // Optimal viewport scrollY where this section aligns cleanly
}

export interface ScrollSyncSnapshot {
  globalProgress: number;
  cameraProgress: number;
  activeSection: SectionId;
  activeIndex: number;
  activeChapterId: ChapterId;
  activeChapterNumber: string;
  activeChapterLabel: string;
  sequenceFrame: number;
  previousSection: SectionId | null;
  nextSection: SectionId | null;
  localProgress: number;
  transitionProgress: number;
  sectionWeights: Record<SectionId, number>;
  scrollVelocity: number;
}

type ProgressListener = (snapshot: ScrollSyncSnapshot) => void;

interface ScrollSyncContextValue {
  activeSection: SectionId;
  activeIndex: number;
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  scrollToSection: (id: SectionId) => void;
  subscribeProgress: (listener: ProgressListener) => () => void;
  requestMeasure: () => void;
}

function createInitialWeights(): Record<SectionId, number> {
  return {
    hero: 1,
    about: 0,
    skills: 0,
    projects: 0,
    achievements: 0,
    education: 0,
    contact: 0,
  };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const span = Math.max(0.0001, edge1 - edge0);
  const t = Math.max(0, Math.min(1, (x - edge0) / span));
  return t * t * (3 - 2 * t);
}

const ScrollSyncContext = createContext<ScrollSyncContextValue | null>(null);

export function ScrollSyncProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const activeSectionRef = useRef<SectionId>("hero");

  const geometriesRef = useRef<SectionGeometry[]>([]);
  const listenersRef = useRef<Set<ProgressListener>>(new Set());
  const lastScrollYRef = useRef(0);
  const lastTimestampRef = useRef(0);

  const syncRef = useRef<ScrollSyncSnapshot>({
    globalProgress: 0,
    cameraProgress: 0,
    activeSection: "hero",
    activeIndex: 0,
    activeChapterId: "introduction",
    activeChapterNumber: "01",
    activeChapterLabel: "01 / INTRODUCTION",
    sequenceFrame: 0,
    previousSection: null,
    nextSection: "about",
    localProgress: 0,
    transitionProgress: 0,
    sectionWeights: createInitialWeights(),
    scrollVelocity: 0,
  });

  const measureSections = useCallback(() => {
    if (typeof window === "undefined") return;
    const vh = window.innerHeight || 800;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const scrollY = window.scrollY;

    const measured: SectionGeometry[] = [];
    for (const cfg of SECTION_CONFIGS) {
      const el = document.getElementById(cfg.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const top = rect.top + scrollY;
      const height = Math.max(1, rect.height);
      const bottom = top + height;

      // Anchor aligns section cleanly in the viewport (0 for hero, bottom for contact, upper-center focus for middle sections)
      let anchorY: number;
      if (cfg.index === 0) {
        anchorY = 0;
      } else if (cfg.index === SECTION_CONFIGS.length - 1) {
        anchorY = maxScroll;
      } else {
        anchorY = Math.min(maxScroll, Math.max(0, top - vh * 0.14));
      }

      measured.push({
        id: cfg.id,
        index: cfg.index,
        top,
        height,
        bottom,
        anchorY,
      });
    }

    // Enforce strictly monotonic anchorY for smooth piecewise camera interpolation
    for (let i = 1; i < measured.length; i++) {
      if (measured[i].anchorY <= measured[i - 1].anchorY) {
        measured[i].anchorY = measured[i - 1].anchorY + 1;
      }
    }

    geometriesRef.current = measured;
  }, []);

  const computeSyncState = useCallback(() => {
    if (typeof window === "undefined") return;
    const geometries = geometriesRef.current;
    if (geometries.length === 0) return;

    const vh = window.innerHeight || 800;
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const globalProgress = Math.max(0, Math.min(1, scrollY / maxScroll));

    // Velocity tracking
    const now = performance.now();
    const dt = Math.max(8, now - (lastTimestampRef.current || now - 16));
    const velocity = (scrollY - lastScrollYRef.current) / dt;
    lastScrollYRef.current = scrollY;
    lastTimestampRef.current = now;

    // Consistent viewport reference point (45% down the viewport)
    const probeY = scrollY + vh * 0.45;

    // Active section from actual DOM geometry
    let activeGeo = geometries[0];
    for (const g of geometries) {
      if (probeY >= g.top) {
        activeGeo = g;
      }
    }
    if (scrollY >= maxScroll - 4) {
      activeGeo = geometries[geometries.length - 1];
    }

    const activeIdx = activeGeo.index;
    const localProgress = Math.max(
      0,
      Math.min(1, (probeY - activeGeo.top) / Math.max(1, activeGeo.height))
    );

    // Piecewise cameraProgress mapped across real DOM section anchors
    let cameraProgress = 0;
    const count = geometries.length;
    if (count > 1) {
      if (scrollY <= geometries[0].anchorY) {
        cameraProgress = 0;
      } else if (scrollY >= geometries[count - 1].anchorY) {
        cameraProgress = 1;
      } else {
        let seg = 0;
        while (seg < count - 2 && scrollY > geometries[seg + 1].anchorY) {
          seg++;
        }
        const a = geometries[seg];
        const b = geometries[seg + 1];
        const segT = Math.max(
          0,
          Math.min(1, (scrollY - a.anchorY) / Math.max(1, b.anchorY - a.anchorY))
        );
        cameraProgress = (seg + segT) / (count - 1);
      }
    }

    // Continuous smoothstep transition blending weights from real section boundaries
    const weights = createInitialWeights();
    const blendMargin = vh * 0.42;

    for (const g of geometries) {
      if (g.index === 0) {
        const fadeOut = 1 - smoothstep(g.bottom - blendMargin * 1.15, g.bottom + blendMargin * 0.55, probeY);
        weights[g.id] = fadeOut;
      } else if (g.index === count - 1) {
        const fadeIn = smoothstep(g.top - blendMargin * 0.85, g.top + blendMargin * 0.45, probeY);
        weights[g.id] = fadeIn;
      } else {
        const fadeIn = smoothstep(g.top - blendMargin * 0.85, g.top + blendMargin * 0.4, probeY);
        const fadeOut = 1 - smoothstep(g.bottom - blendMargin * 0.9, g.bottom + blendMargin * 0.55, probeY);
        weights[g.id] = Math.max(0, Math.min(1, Math.min(fadeIn, fadeOut)));
      }
    }

    // Guarantee primary section always has at least strong presence
    if (weights[activeGeo.id] < 0.25) {
      weights[activeGeo.id] = Math.max(weights[activeGeo.id], 0.35);
    }

    const prevId = activeIdx > 0 ? geometries[activeIdx - 1].id : null;
    const nextId = activeIdx < count - 1 ? geometries[activeIdx + 1].id : null;

    const activeCfg = SECTION_BY_ID[activeGeo.id];
    const [seqStart, seqEnd] = activeCfg.sequenceRange;
    const sequenceFrame = Math.round(seqStart + (seqEnd - seqStart) * localProgress);

    const snapshot: ScrollSyncSnapshot = {
      globalProgress,
      cameraProgress,
      activeSection: activeGeo.id,
      activeIndex: activeIdx,
      activeChapterId: activeCfg.chapterId,
      activeChapterNumber: activeCfg.chapterNumber,
      activeChapterLabel: activeCfg.chapterLabel,
      sequenceFrame,
      previousSection: prevId,
      nextSection: nextId,
      localProgress,
      transitionProgress: localProgress,
      sectionWeights: weights,
      scrollVelocity: velocity,
    };

    syncRef.current = snapshot;

    // Notify high-frequency subscribers without triggering React tree rerenders
    listenersRef.current.forEach((fn) => fn(snapshot));

    // Only update React state on discrete active section change
    if (activeSectionRef.current !== activeGeo.id) {
      activeSectionRef.current = activeGeo.id;
      setActiveSection(activeGeo.id);
      if (typeof window !== "undefined") {
        const nextUrl =
          activeGeo.id === "hero" ? window.location.pathname : `#${activeGeo.id}`;
        window.history.replaceState(null, "", nextUrl);
      }
    }
  }, []);

  const requestMeasure = useCallback(() => {
    measureSections();
    computeSyncState();
    ScrollTrigger.refresh();
  }, [measureSections, computeSyncState]);

  useEffect(() => {
    let rafId: number | null = null;
    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        measureSections();
        computeSyncState();
        ScrollTrigger.refresh();
      });
    };

    // Initial hash restoration before initial sync state overwrites URL
    const initialHash = window.location.hash.replace("#", "") as SectionId;
    const hasValidInitialHash = SECTION_IDS.includes(initialHash);
    if (hasValidInitialHash) {
      const targetEl = document.getElementById(initialHash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }

    measureSections();
    computeSyncState();

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: () => {
        computeSyncState();
      },
    });

    const ro = new ResizeObserver(() => {
      scheduleMeasure();
    });
    ro.observe(document.body);
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) ro.observe(el);
    }

    const onHashChange = () => {
      const targetId = window.location.hash.replace("#", "") as SectionId;
      if (SECTION_IDS.includes(targetId)) {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    document.fonts?.ready.then(scheduleMeasure).catch(() => {});

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      trigger.kill();
      ro.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [measureSections, computeSyncState]);

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const subscribeProgress = useCallback((listener: ProgressListener) => {
    listenersRef.current.add(listener);
    listener(syncRef.current);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const activeIndex =
    SECTION_CONFIGS.find((s) => s.id === activeSection)?.index ?? 0;

  return (
    <ScrollSyncContext.Provider
      value={{
        activeSection,
        activeIndex,
        syncRef,
        scrollToSection,
        subscribeProgress,
        requestMeasure,
      }}
    >
      {children}
    </ScrollSyncContext.Provider>
  );
}

export function useScrollSync() {
  const ctx = useContext(ScrollSyncContext);
  if (!ctx) {
    throw new Error("useScrollSync must be used inside ScrollSyncProvider");
  }
  return ctx;
}
