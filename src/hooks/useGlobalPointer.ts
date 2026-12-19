import { useEffect, useRef } from "react";

export interface NormalizedPointer {
  x: number;
  y: number;
}

/**
 * Tracks pointer and touch coordinates globally on `window` so R3F scenes
 * receive live cursor/touch tilt and lighting across desktop and Android touch devices.
 */
export function useGlobalPointer(disabled: boolean) {
  const pointerRef = useRef<NormalizedPointer>({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled || typeof window === "undefined") {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      return;
    }

    const updateCoords = (clientX: number, clientY: number) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, (clientX / w) * 2 - 1));
      pointerRef.current.y = Math.max(-1, Math.min(1, -(clientY / h) * 2 + 1));
    };

    const onPointerMove = (e: PointerEvent) => {
      updateCoords(e.clientX, e.clientY);
    };

    const onTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateCoords(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [disabled]);

  return pointerRef;
}
