"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Award, CheckCircle2, ExternalLink, Github, Star } from "lucide-react";
import { SyncedReveal } from "@/components/ui/SyncedReveal";
import { SyncedTextGroup } from "@/components/ui/SyncedTextGroup";
import { ProjectBlueprintVisual } from "@/components/sections/ProjectBlueprintVisual";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface ProjectShowcaseRowProps {
  project: ProjectCaseStudy;
  index: number;
  stars: number;
  reducedMotion: boolean;
  onHover: (accent: string) => void;
  onOpen: (project: ProjectCaseStudy) => void;
}

export function ProjectShowcaseRow({
  project,
  index,
  stars,
  reducedMotion,
  onHover,
  onOpen,
}: ProjectShowcaseRowProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reverse = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 5,
    });
  };

  return (
    <SyncedReveal>
      <article
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") onHover(project.accentColor);
        }}
        className="grid items-center gap-8 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-12"
      >
        {/* Large Cinematic Product Visual Stage */}
        <div
          className={`lg:col-span-7 ${reverse ? "lg:order-2" : "lg:order-1"}`}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div
            onClick={() => {
              onHover(project.accentColor);
              onOpen(project);
            }}
            data-cursor="view"
            role="button"
            tabIndex={0}
            aria-label={`Open ${project.title} case study`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen(project);
              }
            }}
            style={{
              transform: reducedMotion
                ? undefined
                : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 200ms ease-out",
            }}
            className="glass-panel group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-3xl transition-colors hover:border-[var(--accent-ice)]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
          >
            {project.previewImage ? (
              <Image
                src={project.previewImage}
                alt={`${project.title} product interface`}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <ProjectBlueprintVisual project={project} />
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070d]/95 via-[#04070d]/35 to-transparent" />

            <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#ffffff]/15 bg-[#060b14]/88 px-3 py-1 font-mono text-[10px] text-[#7dd3fc] backdrop-blur-md">
                {project.category}
              </span>
              {project.awardBadge && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#ffb02e]/55 bg-[#060b14]/90 px-3 py-1 font-mono text-[10px] text-[#ffb02e] backdrop-blur-md">
                  <Award className="h-3 w-3 text-[#ffb02e]" />
                  {project.awardBadge}
                </span>
              )}
            </div>

            <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs text-[#cbd5e1]">
              <span className="truncate font-mono text-[11px]">
                {project.previewCaption}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#ffffff]/15 bg-[#060b14]/88 px-2.5 py-1 font-mono text-[11px] text-[#f8fafc]">
                <Star className="h-3 w-3 text-[#38bdf8]" />
                {stars}
              </span>
            </div>
          </div>
        </div>

        {/* Editorial Narrative & Verified Details */}
        <SyncedTextGroup className={`about-header-scrim rounded-2xl p-4 sm:p-5 lg:col-span-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
          <div className="flex items-center gap-3">
            <span data-animate-text className="font-mono text-2xl font-bold text-[var(--accent-ice)]">
              {num}
            </span>
            <span className="h-[1px] w-8 bg-white/15" />
            <span data-animate-text className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Original Repo
            </span>
          </div>

          <h3 data-animate-text className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h3>
          <p data-animate-text className="mt-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-ice)]">
            {project.tagline}
          </p>

          <p data-animate-text className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2">
            {project.keyFeatures.slice(0, 3).map((feat) => (
              <li
                key={feat}
                data-animate-text
                className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-secondary)]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ice)]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 7).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 7 && (
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                +{project.techStack.length - 7}
              </span>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-obsidian uppercase transition-colors hover:bg-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <span>Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[var(--accent-ice)]/50 hover:text-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--accent-ice)]/40 bg-[var(--accent-blue)]/15 px-4 py-2.5 text-xs font-medium text-[var(--accent-ice)] transition-colors hover:bg-[var(--accent-blue)]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </SyncedTextGroup>
      </article>
    </SyncedReveal>
  );
}
