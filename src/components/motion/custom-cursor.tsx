"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { siteConfig } from "@/config/site";

export function CustomCursor() {
  const reduced = useReducedMotion();
  const isDesktopPointer = useMediaQuery("(pointer: fine) and (min-width: 1024px)");
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 380, damping: 32, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 380, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!siteConfig.features.enableCustomCursor || reduced || !isDesktopPointer) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = !!target?.closest(
        "a, button, input, textarea, select, [role='button'], [data-cursor='interactive']"
      );
      setInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY, reduced, isDesktopPointer]);

  if (!siteConfig.features.enableCustomCursor || reduced || !isDesktopPointer) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: interactive ? 1.8 : 1,
      }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed top-0 left-0 z-[90] h-4 w-4 rounded-full border border-[var(--gold-500)]/80 bg-[var(--gold-500)]/10 backdrop-blur-[1px]"
    />
  );
}
