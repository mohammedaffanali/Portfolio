"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperienceSettings } from "@/hooks/useExperienceSettings";

gsap.registerPlugin(ScrollTrigger);

interface EditorialMaskProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  highlightLastLine?: boolean;
  immediate?: boolean;
}

export function EditorialMask({
  lines,
  className = "",
  lineClassName = "",
  highlightLastLine = true,
  immediate = false,
}: EditorialMaskProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useExperienceSettings();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const lineEls = root.querySelectorAll<HTMLElement>("[data-mask-line]");
    const ctx = gsap.context(() => {
      const fromVars = {
        yPercent: -24,
        opacity: 0,
        clipPath: "inset(0% 0% 100% 0%)",
      };
      const toVars = {
        yPercent: 0,
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
      };

      if (immediate) {
        gsap.fromTo(lineEls, fromVars, toVars);
      } else {
        gsap.fromTo(lineEls, fromVars, {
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
  }, [immediate, reducedMotion]);

  return (
    <div ref={rootRef} className={className}>
      {lines.map((line, i) => {
        const isLast = i === lines.length - 1;
        return (
          <div key={line + i} className="overflow-hidden">
            <span
              data-mask-line
              className={`block ${lineClassName} ${
                highlightLastLine && isLast ? "text-gradient-electric" : ""
              }`}
            >
              {line}
            </span>
          </div>
        );
      })}
    </div>
  );
}
