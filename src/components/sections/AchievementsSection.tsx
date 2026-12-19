"use client";

import {
  Award,
  ExternalLink,
  GitFork,
  Github,
  MapPin,
  RefreshCw,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { EditorialMask } from "@/components/ui/EditorialMask";
import { SyncedReveal } from "@/components/ui/SyncedReveal";
import { SyncedTextGroup } from "@/components/ui/SyncedTextGroup";
import { PROFILE } from "@/data/profile";
import type { GitHubProfilePayload } from "@/types/portfolio";

interface AchievementsSectionProps {
  githubData: GitHubProfilePayload | null;
  githubLoading: boolean;
  onRefreshGithub: () => void;
}

export function AchievementsSection({
  githubData,
  githubLoading,
  onRefreshGithub,
}: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      className="relative min-h-[100dvh] px-5 py-24 sm:px-8 sm:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <SyncedTextGroup>
            <p
              data-animate-text
              className="font-mono font-semibold text-[var(--accent-ice)] editorial-label"
            >
              03 / RECOGNITION — CHAPTER 03
            </p>
          </SyncedTextGroup>
          <h2 className="mt-4 font-display font-bold text-white editorial-h2">
            <EditorialMask lines={["BUILT UNDER", "PRESSURE."]} />
          </h2>
        </div>

        {/* Verified Hackathon Achievement Stage (Reserved Gold Accent) */}
        <SyncedReveal
          delay={0.05}
          className="glass-panel mt-12 rounded-3xl p-6 sm:p-8 lg:max-w-4xl"
        >
          <SyncedTextGroup>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                data-animate-text
                className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-gold)]/50 bg-[var(--accent-gold)]/10 px-3.5 py-1 text-xs font-medium text-[var(--accent-gold)]"
              >
                <Trophy className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                <span>Verified Hackathon Award</span>
              </div>
              <span
                data-animate-text
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]"
              >
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                {PROFILE.achievement.venue}
              </span>
            </div>

            <h3 data-animate-text className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
              {PROFILE.achievement.title}
            </h3>

            <p data-animate-text className="mt-3 max-w-2xl leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.achievement.summary}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span data-animate-text className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                  Project Built
                </span>
                <p data-animate-text className="mt-1 font-display text-sm font-semibold text-white">
                  {PROFILE.achievement.project}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span data-animate-text className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                  Team
                </span>
                <p data-animate-text className="mt-1 flex items-center gap-1.5 font-display text-sm font-semibold text-white">
                  <Users className="h-4 w-4 text-[var(--accent-ice)]" />
                  {PROFILE.achievement.team}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span data-animate-text className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                  Role
                </span>
                <p data-animate-text className="mt-1 flex items-center gap-1.5 font-display text-sm font-semibold text-[var(--accent-gold)]">
                  <Award className="h-4 w-4 text-[var(--accent-gold)]" />
                  {PROFILE.achievement.role}
                </p>
              </div>
            </div>
          </SyncedTextGroup>
        </SyncedReveal>

        {/* Live GitHub Telemetry & Repository Verification */}
        <SyncedReveal
          delay={0.08}
          className="glass-panel mt-6 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  GitHub Public Repository Telemetry
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  github.com/{PROFILE.githubUsername} •{" "}
                  {githubData?.source === "live"
                    ? "Live GitHub API"
                    : "Verified Cached Snapshot (API rate-limit fallback)"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onRefreshGithub}
              disabled={githubLoading}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[var(--accent-ice)]/50 hover:text-[var(--accent-ice)] disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${githubLoading ? "animate-spin" : ""}`} />
              <span>{githubLoading ? "Syncing..." : "Refresh GitHub Data"}</span>
            </button>
          </div>

          {githubData && (
            <>
              <div className="mt-5 grid gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="font-mono text-[11px] text-slate-400 uppercase">
                    Public Repos
                  </span>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    {githubData.publicReposCount}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="font-mono text-[11px] text-slate-400 uppercase">
                    Original (Non-Fork)
                  </span>
                  <p className="mt-1 font-display text-2xl font-bold text-sky-300">
                    {githubData.originalReposCount}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="font-mono text-[11px] text-slate-400 uppercase">
                    Original Stars
                  </span>
                  <p className="mt-1 flex items-center gap-1.5 font-display text-2xl font-bold text-white">
                    <Star className="h-5 w-5 text-sky-400" />
                    {githubData.totalStars}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="font-mono text-[11px] text-slate-400 uppercase">
                    Forks Excluded
                  </span>
                  <p className="mt-1 flex items-center gap-1.5 font-display text-2xl font-bold text-slate-300">
                    <GitFork className="h-5 w-5 text-violet-400" />
                    {githubData.forkedReposCount}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-slate-400 mr-1">
                  Primary Repo Languages:
                </span>
                {githubData.topLanguages.map((lang) => (
                  <span
                    key={lang.name}
                    className="rounded-lg border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 font-mono text-xs text-sky-200"
                  >
                    {lang.name} ({lang.count})
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {githubData.repos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs transition-colors hover:border-sky-400/40 hover:bg-white/[0.05]"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="truncate font-mono font-medium text-slate-100 group-hover:text-sky-300">
                        {repo.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {repo.language ?? "Mixed"} • ★ {repo.stars}
                      </p>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-sky-300" />
                  </a>
                ))}
              </div>
            </>
          )}
        </SyncedReveal>
      </div>
    </section>
  );
}
