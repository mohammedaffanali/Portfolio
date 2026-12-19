"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { ScrollSyncProvider, useScrollSync } from "@/context/ScrollSyncContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { FallbackBackdrop } from "@/components/three/FallbackBackdrop";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { LoadingCurtain } from "@/components/ui/LoadingCurtain";
import { SpatialWaypointRail } from "@/components/ui/SpatialWaypointRail";
import { useExperienceSettings } from "@/hooks/useExperienceSettings";
import type { GitHubProfilePayload, SkillCategoryId } from "@/types/portfolio";

const PortfolioCanvas = dynamic(
  () => import("@/components/three/PortfolioCanvas"),
  {
    ssr: false,
    loading: () => <FallbackBackdrop />,
  }
);

function PortfolioInner() {
  const settings = useExperienceSettings();
  const { requestMeasure } = useScrollSync();
  const [canvasReady, setCanvasReady] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] =
    useState<SkillCategoryId>("programming");
  const [hoveredSkillCategory, setHoveredSkillCategory] =
    useState<SkillCategoryId | null>(null);
  const [activeProjectAccent, setActiveProjectAccent] = useState("#8fc3e6");
  const [githubData, setGithubData] = useState<GitHubProfilePayload | null>(
    null
  );
  const [githubLoading, setGithubLoading] = useState(true);

  const loadGithub = useCallback(async () => {
    setGithubLoading(true);
    try {
      const res = await fetch("/api/github");
      if (res.ok) {
        const data = (await res.json()) as GitHubProfilePayload;
        setGithubData(data);
      }
    } catch {
      // Handled gracefully by component defaults
    } finally {
      setGithubLoading(false);
      requestAnimationFrame(() => requestMeasure());
    }
  }, [requestMeasure]);

  useEffect(() => {
    loadGithub();
  }, [loadGithub]);

  const isExperienceReady = canvasReady || !settings.webglSupported;

  return (
    <div className="stage-void relative min-h-[100dvh] overflow-x-hidden text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <LoadingCurtain
        ready={isExperienceReady}
        progress={isExperienceReady ? 1 : 0.6}
        reducedMotion={settings.reducedMotion}
      />
      <CustomCursor reducedMotion={settings.reducedMotion} />

      <PortfolioCanvas
        activeSkillCategory={activeSkillCategory}
        hoveredSkillCategory={hoveredSkillCategory}
        activeProjectAccent={activeProjectAccent}
        onReady={() => setCanvasReady(true)}
      />

      {/* Subtle cinema film grain */}
      <div
        aria-hidden="true"
        className="film-grain fixed inset-0 z-[5] pointer-events-none opacity-[0.04]"
      />

      <Navbar />
      <SpatialWaypointRail />

      <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
        <HeroSection reducedMotion={settings.reducedMotion} />
        <AboutSection />
        <SkillsSection
          activeCategory={activeSkillCategory}
          hoveredCategory={hoveredSkillCategory}
          onSelectCategory={setActiveSkillCategory}
          onHoverCategory={setHoveredSkillCategory}
        />
        <ProjectsSection
          githubData={githubData}
          reducedMotion={settings.reducedMotion}
          onProjectHover={setActiveProjectAccent}
        />
        <AchievementsSection
          githubData={githubData}
          githubLoading={githubLoading}
          onRefreshGithub={loadGithub}
        />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}

export function PortfolioExperience() {
  return (
    <ThemeProvider>
      <ScrollSyncProvider>
        <PortfolioInner />
      </ScrollSyncProvider>
    </ThemeProvider>
  );
}
