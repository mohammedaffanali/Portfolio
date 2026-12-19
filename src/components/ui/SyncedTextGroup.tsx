"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperienceSettings } from "@/hooks/useExperienceSettings";

gsap.registerPlugin(ScrollTrigger);

interface SyncedTextGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  immediate?: boolean;
}

export function SyncedTextGroup({
  children,
  className = "",
  stagger = 0.055,
  immediate = false,
}: SyncedTextGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useExperienceSettings();

  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion) return;

    const targets = root.querySelectorAll<HTMLElement>("[data-animate-text]");
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      const fromVars = {
        opacity: 0,
        y: -8,
        clipPath: "inset(0% 0% 100% 0%)",
      };
      const toVars = {
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.56,
        stagger,
        ease: "power3.out",
      };

      if (immediate) {
        gsap.fromTo(targets, fromVars, toVars);
      } else {
        gsap.fromTo(targets, fromVars, {
          ...toVars,
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
            end: "bottom 8%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [stagger, immediate, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
