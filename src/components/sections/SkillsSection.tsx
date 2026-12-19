"use client";

import { useState } from "react";
import {
  Brain,
  Code2,
  Layers,
  Network,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { EditorialMask } from "@/components/ui/EditorialMask";
import { SyncedReveal } from "@/components/ui/SyncedReveal";
import { SyncedTextGroup } from "@/components/ui/SyncedTextGroup";
import { useScrollSync } from "@/context/ScrollSyncContext";
import { SKILL_CATEGORIES } from "@/data/skills";
import type { SkillCategoryId } from "@/types/portfolio";

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Code2> = {
  programming: Code2,
  aiml: Brain,
  development: Layers,
  tools: Wrench,
  other: ShieldCheck,
};

interface SkillsSectionProps {
  activeCategory: SkillCategoryId;
  hoveredCategory: SkillCategoryId | null;
  onSelectCategory: (id: SkillCategoryId) => void;
  onHoverCategory: (id: SkillCategoryId | null) => void;
}

export function SkillsSection({
  activeCategory,
  hoveredCategory,
  onSelectCategory,
  onHoverCategory,
}: SkillsSectionProps) {
  const { scrollToSection } = useScrollSync();
  const [selectedSkillName, setSelectedSkillName] = useState<string | null>(null);
  const current =
    SKILL_CATEGORIES.find((c) => c.id === activeCategory) ?? SKILL_CATEGORIES[0];

  const activeItem = current.items.find((i) => i.name === selectedSkillName);

  return (
    <section
      id="skills"
      className="relative min-h-[100dvh] px-5 py-24 sm:px-8 sm:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <SyncedTextGroup>
            <p
              data-animate-text
              className="font-mono font-medium text-[var(--accent-ice)] editorial-label"
            >
              02 / TECHNOLOGY — CHAPTER 02
            </p>
          </SyncedTextGroup>
          <h2 className="mt-4 font-display font-normal text-white editorial-h2">
            <EditorialMask lines={["THINK.", "DESIGN.", "ENGINEER."]} />
          </h2>
          <SyncedTextGroup>
            <p data-animate-text className="mt-5 font-light text-[var(--ink-muted)]">
              Hover or tap any neural hub to illuminate its 3D connections and inspect the verified stack extracted from shipped repositories.
            </p>
          </SyncedTextGroup>
        </div>

        {/* Interactive 5-Node Neural Category Bar (>= 44px touch targets) */}
        <div
          role="tablist"
          aria-label="Neural skill network categories"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isActive = category.id === activeCategory;
            const isConnected = current.connectedTo.includes(category.id);
            const isHovered = hoveredCategory === category.id;

            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onMouseEnter={() => onHoverCategory(category.id)}
                onMouseLeave={() => onHoverCategory(null)}
                onClick={() => {
                  onSelectCategory(category.id);
                  setSelectedSkillName(null);
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)] sm:text-sm ${
                  isActive
                    ? "bg-white/15 text-white border border-[var(--accent-ice)]"
                    : isHovered || isConnected
                      ? "glass-panel-subtle text-white border-white/25"
                      : "glass-panel-subtle text-[var(--ink-secondary)] hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon
                  className="h-4 w-4"
                  style={{ color: isActive || isHovered ? category.accentHex : undefined }}
                />
                <span>{category.label}</span>
                {isConnected && !isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400/70" title="Connected neural node" />
                )}
              </button>
            );
          })}
        </div>

        {/* Neural Inspector Stage */}
        <SyncedReveal delay={0.08} className="glass-panel mt-6 rounded-3xl p-6 sm:p-8">
          <SyncedTextGroup key={current.id} immediate>
            <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    data-animate-text
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest"
                    style={{ color: current.accentHex }}
                  >
                    <Network className="h-3.5 w-3.5" />
                    Neural Hub // {current.shortLabel}
                  </span>
                  <span className="text-xs text-[var(--ink-muted)]">•</span>
                  <span data-animate-text className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Linked to{" "}
                    {current.connectedTo
                      .map(
                        (id) =>
                          SKILL_CATEGORIES.find((c) => c.id === id)?.shortLabel ?? id
                      )
                      .join(", ")}
                  </span>
                </div>
                <h3 data-animate-text className="mt-1.5 font-display text-2xl font-bold text-white">
                  {current.label}
                </h3>
              </div>
              <p data-animate-text className="max-w-md text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                {current.summary}
              </p>
            </div>
          </SyncedTextGroup>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {current.items.map((item) => {
              const isSelected = selectedSkillName === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() =>
                    setSelectedSkillName(isSelected ? null : item.name)
                  }
                  className={`group rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSelected
                      ? "border-sky-400/55 bg-sky-400/12 shadow-[0_0_24px_rgba(56,189,248,0.14)]"
                      : "border-white/10 bg-white/[0.03] hover:border-sky-400/35 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-white">
                      {item.name}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                      style={{ backgroundColor: current.accentHex }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.projects.map((proj) => (
                      <span
                        key={proj}
                        className="rounded-md border border-white/10 bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Related Projects Highlight Bar */}
          {activeItem && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-blue)]/[0.08] px-4 py-3 text-xs">
              <div className="text-[var(--ink-secondary)]">
                <span className="font-mono text-[var(--accent-blue)]">{activeItem.name}</span>{" "}
                is verified in:{" "}
                <span className="font-semibold text-white">
                  {activeItem.projects.join(", ")}
                </span>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="font-mono text-[var(--accent-blue)] hover:text-[var(--accent-ice)]"
              >
                Inspect Projects ↓
              </button>
            </div>
          )}
        </SyncedReveal>
      </div>
    </section>
  );
}
