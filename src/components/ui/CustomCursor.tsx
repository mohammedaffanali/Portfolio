"use client";

import { useEffect, useRef, useState } from "react";

interface CustomCursorProps {
  reducedMotion: boolean;
}

export function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      setEnabled(false);
      return;
    }
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    setEnabled(true);

    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let glowX = -200;
    let glowY = -200;
    let isPressed = false;
    let mode: "default" | "interactive" | "view" = "default";
    let rafId: number | null = null;
    let lastGlassEl: HTMLElement | null = null;

    const applyMode = () => {
      const ring = ringRef.current;
      const label = labelRef.current;
      if (!ring || !label) return;

      if (mode === "view") {
        ring.style.width = isPressed ? "56px" : "68px";
        ring.style.height = isPressed ? "56px" : "68px";
        ring.style.borderColor = "rgba(143, 195, 230, 0.85)";
        ring.style.backgroundColor = "rgba(10, 26, 49, 0.55)";
        label.style.opacity = "1";
      } else if (mode === "interactive") {
        ring.style.width = isPressed ? "36px" : "46px";
        ring.style.height = isPressed ? "36px" : "46px";
        ring.style.borderColor = "rgba(143, 195, 230, 0.78)";
        ring.style.backgroundColor = "rgba(56, 189, 248, 0.12)";
        label.style.opacity = "0";
      } else {
        ring.style.width = isPressed ? "22px" : "28px";
        ring.style.height = isPressed ? "22px" : "28px";
        ring.style.borderColor = "rgba(143, 195, 230, 0.45)";
        ring.style.backgroundColor = "transparent";
        label.style.opacity = "0";
      }
    };

    const tick = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      glowX += (targetX - glowX) * 0.08;
      glowY += (targetY - glowY) * 0.08;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      }

      const settled =
        Math.abs(targetX - ringX) < 0.1 &&
        Math.abs(targetY - ringY) < 0.1 &&
        Math.abs(targetX - glowX) < 0.2 &&
        Math.abs(targetY - glowY) < 0.2;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const kick = () => {
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target as HTMLElement | null;
      const viewTarget = target?.closest<HTMLElement>("[data-cursor='view']");
      const hitTarget = target?.closest<HTMLElement>(
        "a, button, input, textarea, [role='button'], [role='tab']"
      );

      const nextMode = viewTarget ? "view" : hitTarget ? "interactive" : "default";
      if (nextMode !== mode) {
        mode = nextMode;
        applyMode();
      }

      // Update specular sheen coordinates on hovered .glass-panel
      const glass = target?.closest<HTMLElement>(".glass-panel");
      if (lastGlassEl && lastGlassEl !== glass) {
        lastGlassEl.style.removeProperty("--mx");
        lastGlassEl.style.removeProperty("--my");
      }
      if (glass) {
        const rect = glass.getBoundingClientRect();
        glass.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        glass.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
      lastGlassEl = glass ?? null;

      kick();
    };

    const onDown = () => {
      isPressed = true;
      applyMode();
    };
    const onUp = () => {
      isPressed = false;
      applyMode();
    };
    const onLeave = () => {
      if (lastGlassEl) {
        lastGlassEl.style.removeProperty("--mx");
        lastGlassEl.style.removeProperty("--my");
        lastGlassEl = null;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] hidden lg:block"
    >
      {/* Ambient Cursor Light Field */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 h-[440px] w-[440px] rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(143,195,230,0.085) 0%, rgba(139,92,246,0.04) 42%, transparent 72%)",
          transform: "translate3d(-200px, -200px, 0) translate(-50%, -50%)",
        }}
      />

      {/* Spring-Damped Cursor Reticle */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-[2px] transition-[width,height,border-color,background-color] duration-200"
        style={{
          borderColor: "rgba(143, 195, 230, 0.45)",
          transform: "translate3d(-200px, -200px, 0) translate(-50%, -50%)",
        }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-semibold tracking-[0.2em] text-[var(--accent-ice)] opacity-0 transition-opacity duration-150"
        >
          VIEW
        </span>
      </div>

      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-ice)]"
        style={{
          transform: "translate3d(-200px, -200px, 0) translate(-50%, -50%)",
        }}
      />
    </div>
  );
}
