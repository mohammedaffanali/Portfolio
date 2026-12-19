import { useEffect, useRef } from "react";

export interface NormalizedPointer {
  x: number;
  y: number;
}

/**
 * Tracks pointer position globally on `window` so R3F scenes still receive
 * live cursor coordinates even when `<Canvas>` sits behind `<main>` overlays.
 */
export function useGlobalPointer(disabled: boolean) {
  const pointerRef = useRef<NormalizedPointer>({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled || typeof window === "undefined") {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      return;
    }

    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.x = (e.clientX / w) * 2 - 1;
      pointerRef.current.y = -(e.clientY / h) * 2 + 1;
    };

    const onLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [disabled]);

  return pointerRef;
}
