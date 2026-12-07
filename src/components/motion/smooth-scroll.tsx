"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let rafId = 0;
    let lenisInstance: { raf: (time: number) => void; destroy: () => void } | null =
      null;
    let active = true;

    import("lenis").then(({ default: Lenis }) => {
      if (!active) return;
      lenisInstance = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      const raf = (time: number) => {
        lenisInstance?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, [reduced]);

  return null;
}
