"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface LoadingCurtainProps {
  ready: boolean;
  progress: number; // 0..1
  reducedMotion: boolean;
}

export function LoadingCurtain({
  ready,
  progress,
  reducedMotion,
}: LoadingCurtainProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setDismissed(true);
      return;
    }
    if (ready) {
      const t = setTimeout(() => setDismissed(true), 240);
      return () => clearTimeout(t);
    }
    const maxTimer = setTimeout(() => setDismissed(true), 1100);
    return () => clearTimeout(maxTimer);
  }, [ready, reducedMotion]);

  const pct = Math.round(Math.max(0, Math.min(1, progress)) * 100);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[var(--bg-obsidian)] px-6"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/10 font-mono text-sm font-semibold text-sky-300">
              MA
            </span>
            <span className="font-display text-lg font-bold tracking-[0.24em] text-white">
              {PROFILE.brand}
            </span>
          </div>
          <p className="mt-3 font-mono text-[11px] tracking-[0.28em] text-sky-300/80 uppercase">
            {PROFILE.brandTagline}
          </p>
          <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-violet-500 transition-[width] duration-150"
              style={{ width: `${Math.max(12, pct)}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-[10px] tracking-[0.24em] text-slate-500">
            INITIALIZING VISUAL STAGE // {pct}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
