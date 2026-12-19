"use client";

import { motion } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";
import { useScrollSync } from "@/context/ScrollSyncContext";
import { PROFILE } from "@/data/profile";
import { EditorialMask } from "@/components/ui/EditorialMask";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";

interface HeroSectionProps {
  reducedMotion: boolean;
}

export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const { scrollToSection } = useScrollSync();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-end sm:items-center overflow-x-hidden px-5 pt-48 pb-20 sm:px-10 sm:pt-28 sm:pb-16 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-xl">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono font-medium text-[var(--accent-ice)] editorial-label"
          >
            {PROFILE.brand} — {PROFILE.location}
          </motion.p>

          <h1 className="mt-4 font-display font-normal text-white editorial-display">
            <EditorialMask
              lines={["BEYOND CODE.", "BEYOND LIMITS."]}
              highlightLastLine
              immediate
            />
          </h1>

          <div className="mt-5 space-y-1.5">
            <div className="overflow-hidden">
              <motion.p
                initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-ice)] uppercase sm:text-sm"
              >
                {PROFILE.fullName} · {PROFILE.headline}
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-md font-light leading-relaxed text-[var(--ink-secondary)]"
              >
                {PROFILE.tagline}
              </motion.p>
            </div>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-7 flex flex-wrap items-center gap-6"
          >
            <MagneticWrapper disabled={reducedMotion}>
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:text-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
              >
                <ChevronRight className="h-4 w-4 text-[var(--accent-ice)] transition-transform group-hover:translate-x-1" />
                <span>Explore My Work</span>
              </button>
            </MagneticWrapper>

            <MagneticWrapper disabled={reducedMotion} strength={0.14}>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
              >
                <ChevronRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-ice)]" />
                <span>Let&apos;s Connect</span>
              </button>
            </MagneticWrapper>
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1 text-[10px] font-mono tracking-[0.26em] text-[var(--ink-muted)] uppercase transition-colors hover:text-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[var(--accent-ice)]" />
      </button>
    </section>
  );
}
