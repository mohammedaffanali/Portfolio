"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "desktop" | "tablet" | "mobile";

export interface ExperienceSettings {
  tier: DeviceTier;
  reducedMotion: boolean;
  webglSupported: boolean;
  dpr: [number, number];
  particleCount: number;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function useExperienceSettings(): ExperienceSettings {
  const [settings, setSettings] = useState<ExperienceSettings>({
    tier: "desktop",
    reducedMotion: false,
    webglSupported: true,
    dpr: [1, 1.75],
    particleCount: 900,
  });

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      const tier: DeviceTier = w < 768 ? "mobile" : w < 1100 ? "tablet" : "desktop";
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const webglSupported = detectWebGL();

      const dpr: [number, number] =
        tier === "mobile" ? [1, 1.25] : tier === "tablet" ? [1, 1.5] : [1, 1.75];

      const particleCount = reducedMotion ? 220 : tier === "mobile" ? 320 : tier === "tablet" ? 560 : 950;

      setSettings((prev) => {
        if (
          prev.tier === tier &&
          prev.reducedMotion === reducedMotion &&
          prev.webglSupported === webglSupported &&
          prev.dpr[1] === dpr[1] &&
          prev.particleCount === particleCount
        ) {
          return prev;
        }
        return {
          tier,
          reducedMotion,
          webglSupported,
          dpr,
          particleCount,
        };
      });
    };

    compute();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("resize", compute, { passive: true });
    media.addEventListener("change", compute);

    return () => {
      window.removeEventListener("resize", compute);
      media.removeEventListener("change", compute);
    };
  }, []);

  return settings;
}
