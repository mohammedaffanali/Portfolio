"use client";

import { Compass, Cpu, GraduationCap, Rocket, Shield } from "lucide-react";
import { EditorialMask } from "@/components/ui/EditorialMask";
import { SyncedReveal } from "@/components/ui/SyncedReveal";
import { SyncedTextGroup } from "@/components/ui/SyncedTextGroup";
import { PROFILE } from "@/data/profile";

const JOURNEY_STEPS = [
  {
    phase: "01",
    title: "Foundations & AI Prototypes",
    detail: "Python, Flask, OpenAI Whisper & Gemini experiments including Farmer Advisory Chatbot.",
  },
  {
    phase: "02",
    title: "Hackathon Execution",
    detail: "Led Team Hexa Minds to ESCI Hackathon Second Prize in Gachibowli, Hyderabad.",
  },
  {
    phase: "03",
    title: "Full-Stack Product Engineering",
    detail: "TypeScript, Next.js, FastAPI & graph systems across ChainTrace, MediNova, TaxSaathi & FinTrack.",
  },
];

const INTEREST_ICONS = [Cpu, Shield, Compass, Rocket];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-[100dvh] px-5 py-24 sm:px-8 sm:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="about-header-scrim max-w-2xl rounded-2xl p-5 -mx-5 sm:p-6 sm:-mx-6 backdrop-blur-[2px]">
          <SyncedTextGroup>
            <p
              data-animate-text
              className="font-mono font-medium text-[var(--accent-ice)] editorial-label"
            >
              01 / INTRODUCTION — CHAPTER 01
            </p>
          </SyncedTextGroup>
          <h2 className="mt-4 font-display font-normal text-white editorial-h2">
            <EditorialMask lines={["BUILDING", "WHAT'S NEXT."]} />
          </h2>
          <SyncedTextGroup>
            <p
              data-animate-text
              className="mt-7 max-w-xl font-normal leading-relaxed text-[var(--ink-secondary)]"
            >
              {PROFILE.aboutIntro}
            </p>
          </SyncedTextGroup>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <SyncedReveal delay={0.06} className="lg:col-span-5 flex flex-col gap-5">
            <SyncedTextGroup className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#04070d] shadow-[0_8px_24px_rgba(56,189,248,0.18)]">
                  <img
                    src="/images/affan-avatar.jpg"
                    alt="Stylized 3D avatar of Mohammed Affan Ali"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-[var(--accent-ice)]" />
                    <span
                      data-animate-text
                      className="font-mono text-[11px] tracking-widest text-[var(--accent-ice)] uppercase"
                    >
                      {PROFILE.fullName}
                    </span>
                  </div>
                  <h3 data-animate-text className="mt-1.5 font-display text-lg font-semibold text-white">
                    {PROFILE.education.degree}
                  </h3>
                  <p data-animate-text className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                    {PROFILE.education.institution}
                  </p>
                </div>
              </div>
            </SyncedTextGroup>

            <SyncedTextGroup className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <Rocket className="h-5 w-5 text-[var(--accent-violet-soft)]" />
                <span
                  data-animate-text
                  className="font-mono text-[11px] tracking-widest text-[var(--accent-violet-soft)] uppercase"
                >
                  Long-Term Ambition
                </span>
              </div>
              <p data-animate-text className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {PROFILE.ambition}
              </p>
            </SyncedTextGroup>

            <SyncedTextGroup className="glass-panel rounded-2xl p-6">
              <span
                data-animate-text
                className="font-mono text-[11px] tracking-widest text-[var(--accent-ice)] uppercase"
              >
                Milestones
              </span>
              <div className="mt-4 space-y-4 border-l border-white/15 pl-4">
                {JOURNEY_STEPS.map((step) => (
                  <div key={step.phase} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border border-[var(--accent-ice)] bg-obsidian" />
                    <p data-animate-text className="font-mono text-[11px] text-[var(--accent-ice)]">
                      STEP {step.phase}
                    </p>
                    <h4 data-animate-text className="font-display text-sm font-semibold text-white mt-0.5">
                      {step.title}
                    </h4>
                    <p data-animate-text className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SyncedTextGroup>
          </SyncedReveal>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2 content-start">
            {PROFILE.interests.map((interest, idx) => {
              const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
              return (
                <SyncedReveal key={interest.title} delay={0.05 * idx}>
                  <SyncedTextGroup className="glass-panel group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                    <Icon className="h-5 w-5 text-[var(--accent-ice)]" />
                    <h3 data-animate-text className="mt-4 font-display text-lg font-semibold text-white">
                      {interest.title}
                    </h3>
                    <p data-animate-text className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {interest.detail}
                    </p>
                  </SyncedTextGroup>
                </SyncedReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
