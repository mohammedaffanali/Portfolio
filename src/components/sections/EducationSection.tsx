"use client";

import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { EditorialMask } from "@/components/ui/EditorialMask";
import { SyncedReveal } from "@/components/ui/SyncedReveal";
import { SyncedTextGroup } from "@/components/ui/SyncedTextGroup";
import { PROFILE } from "@/data/profile";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative flex min-h-[100dvh] items-center px-5 py-24 sm:px-8 sm:py-28 lg:px-14"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <SyncedTextGroup>
            <p
              data-animate-text
              className="font-mono font-semibold text-[var(--accent-violet-soft)] editorial-label"
            >
              04 / FUTURE — CHAPTER 04
            </p>
          </SyncedTextGroup>
          <h2 className="mt-4 font-display font-bold text-white editorial-h2">
            <EditorialMask lines={["ENGINEERING", "FOUNDATIONS."]} />
          </h2>
        </div>

        <SyncedReveal
          delay={0.08}
          className="glass-panel mt-10 max-w-2xl rounded-3xl p-6 sm:p-9"
        >
          <SyncedTextGroup>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                data-animate-text
                className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-violet-soft)]/35 bg-[var(--accent-violet)]/10 px-3.5 py-1 text-xs font-medium text-[var(--accent-violet-soft)]"
              >
                <GraduationCap className="h-4 w-4 text-[var(--accent-violet-soft)]" />
                <span>Undergraduate Program</span>
              </div>
              <span
                data-animate-text
                className="rounded-full border border-[var(--accent-ice)]/35 bg-[var(--accent-blue)]/10 px-3 py-1 font-mono text-xs text-[var(--accent-ice)]"
              >
                {PROFILE.education.currentYear}
              </span>
            </div>

            <h3 data-animate-text className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
              {PROFILE.education.degree}
            </h3>

            <p data-animate-text className="mt-3 text-lg font-medium text-[var(--accent-ice)]">
              {PROFILE.education.institution}
            </p>

            <p data-animate-text className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-violet-soft)]" />
              {PROFILE.education.location}
            </p>

            <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div
                  data-animate-text
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent-ice)]" />
                  <span>Specialization</span>
                </div>
                <p data-animate-text className="mt-2 text-sm text-[var(--ink-secondary)]">
                  Computer Science &amp; Engineering — Artificial Intelligence and Machine Learning
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div
                  data-animate-text
                  className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  Applied Focus
                </div>
                <p data-animate-text className="mt-2 text-sm text-[var(--ink-secondary)]">
                  Combining coursework with real-world hackathons, full-stack builds, and applied cybersecurity systems.
                </p>
              </div>
            </div>
          </SyncedTextGroup>
        </SyncedReveal>
      </div>
    </section>
  );
}
