"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  GitFork,
  Github,
  Star,
  X,
} from "lucide-react";
import { ProjectBlueprintVisual } from "@/components/sections/ProjectBlueprintVisual";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  stars: number;
  onClose: () => void;
}

export function ProjectModal({ project, stars, onClose }: ProjectModalProps) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(Boolean(project), dialogRef, onClose);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[65] flex items-center justify-center overscroll-contain bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 p-6 focus:outline-none sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-0.5 font-mono text-[11px] text-sky-300">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <GitFork className="h-3 w-3" />
                    Original Repository (Non-Fork)
                  </span>
                  {project.awardBadge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] text-amber-200">
                      <Award className="h-3 w-3" />
                      {project.awardBadge}
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-title"
                  className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-sky-300">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Screenshot / Architecture Preview */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-navy-950">
              {project.previewImage ? (
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={project.previewImage}
                    alt={`${project.title} application preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 850px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="min-h-[260px]">
                  <ProjectBlueprintVisual project={project} compact />
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-obsidian/70 px-4 py-2.5 text-xs text-slate-400">
                <span className="font-mono">{project.previewCaption}</span>
                <span className="inline-flex items-center gap-1 font-mono text-slate-300">
                  <Star className="h-3.5 w-3.5 text-sky-400" />
                  {stars} stars • {project.primaryLanguage}
                </span>
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
                  Problem Being Solved
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-2xl border border-sky-400/20 bg-sky-400/[0.04] p-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Solution
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Verified Contribution */}
            <div className="mt-5 rounded-2xl border border-violet-400/20 bg-violet-400/[0.04] p-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
                My Contribution
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {project.contribution}
              </p>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Features
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Verified Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-sky-400/40 hover:bg-white/10"
              >
                <Github className="h-4 w-4 text-sky-300" />
                <span>View Source on GitHub</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="preserve-white inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(56,189,248,0.28)] transition-all hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Deployment</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
