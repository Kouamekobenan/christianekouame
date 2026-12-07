"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollDirection(threshold = 12) {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (Math.abs(currentY - lastY.current) < threshold) {
        return;
      }

      if (currentY > lastY.current && currentY > 120) {
        setDirection("down");
      } else {
        setDirection("up");
      }
      lastY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return { direction, scrolled };
}
