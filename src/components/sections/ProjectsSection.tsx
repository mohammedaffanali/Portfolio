"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { EditorialMask } from "@/components/ui/EditorialMask";
import { SyncedTextGroup } from "@/components/ui/SyncedTextGroup";
import { useScrollSync } from "@/context/ScrollSyncContext";
import { PROJECTS } from "@/data/projects";
import type { GitHubProfilePayload, ProjectCaseStudy } from "@/types/portfolio";
import { ProjectShowcaseRow } from "./ProjectShowcaseRow";

const ProjectModal = dynamic(
  () => import("./ProjectModal").then((m) => m.ProjectModal),
  { ssr: false }
);

const CATEGORIES = [
  "All",
  "AI & Security",
  "Full-Stack",
  "Civic & HealthTech",
  "Interactive & Game",
] as const;

interface ProjectsSectionProps {
  githubData: GitHubProfilePayload | null;
  reducedMotion: boolean;
  onProjectHover: (accentColor: string) => void;
}

export function ProjectsSection({
  githubData,
  reducedMotion,
  onProjectHover,
}: ProjectsSectionProps) {
  const { requestMeasure } = useScrollSync();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    requestAnimationFrame(() => requestMeasure());
  }, [filter, requestMeasure]);

  const starLookup = useMemo(() => {
    const map = new Map<string, number>();
    if (githubData?.repos) {
      for (const r of githubData.repos) {
        map.set(r.name.toLowerCase(), r.stars);
      }
    }
    return map;
  }, [githubData]);

  const filtered = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const getStars = (p: ProjectCaseStudy) =>
    starLookup.get(p.repoName.toLowerCase()) ?? p.defaultStars;

  return (
    <section
      id="projects"
      className="relative min-h-[100dvh] px-5 py-24 sm:px-8 sm:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SyncedTextGroup>
              <p
                data-animate-text
                className="font-mono font-semibold text-[var(--accent-ice)] editorial-label"
              >
                03 / PROJECTS — CHAPTER 03
              </p>
            </SyncedTextGroup>
            <h2 className="mt-4 font-display font-bold text-white editorial-h2">
              <EditorialMask lines={["IDEAS INTO", "REALITY."]} />
            </h2>
            <SyncedTextGroup>
              <p data-animate-text className="mt-5 text-[var(--ink-muted)]">
                Original repositories authored under{" "}
                <span className="font-mono text-white">@mohammedaffanali</span>—with real product interfaces, verified stacks, and full case studies.
              </p>
            </SyncedTextGroup>
          </div>

          {/* Filter Pills (>= 44px touch targets) */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)] ${
                    active
                      ? "bg-white/15 text-white border border-[var(--accent-ice)]"
                      : "glass-panel-subtle text-[var(--ink-secondary)] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 space-y-14">
          {filtered.map((project, idx) => (
            <ProjectShowcaseRow
              key={project.id}
              project={project}
              index={idx}
              stars={getStars(project)}
              reducedMotion={reducedMotion}
              onHover={onProjectHover}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selected}
        stars={selected ? getStars(selected) : 0}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
