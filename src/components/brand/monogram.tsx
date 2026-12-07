"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { MOTION_EASE } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface MonogramProps {
  size?: number;
  tone?: "gold" | "light" | "dark";
  animated?: boolean;
  className?: string;
}

export function Monogram({
  size = 44,
  tone = "gold",
  animated = false,
  className,
}: MonogramProps) {
  const id = useId();
  const reducedMotion = useReducedMotion();
  const shouldAnimate = animated && !reducedMotion;

  const strokeColor =
    tone === "gold"
      ? `url(#ck-gold-${id})`
      : tone === "light"
        ? "var(--ivory-100)"
        : "var(--navy-900)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`ck-gold-${id}`}
          x1="8"
          y1="8"
          x2="72"
          y2="72"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D1B27B" />
          <stop offset="50%" stopColor="#B8975A" />
          <stop offset="100%" stopColor="#E6D3A8" />
        </linearGradient>
      </defs>

      {/* Outer refined architectural frame */}
      <motion.rect
        x="4"
        y="4"
        width="72"
        height="72"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.25"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0.4 } : false}
        animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease: MOTION_EASE.editorial }}
      />

      {/* Inner hairline accent */}
      <motion.rect
        x="9"
        y="9"
        width="62"
        height="62"
        rx="1"
        stroke={strokeColor}
        strokeWidth="0.6"
        strokeOpacity="0.45"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={shouldAnimate ? { pathLength: 1, opacity: 0.45 } : undefined}
        transition={{ duration: 0.8, delay: 0.15, ease: MOTION_EASE.editorial }}
      />

      {/* Stylized C */}
      <motion.path
        d="M39.5 23.5C35.8 20.8 30.2 20.5 25.6 23.2C20.2 26.4 17.5 32.8 17.5 40C17.5 47.2 20.2 53.6 25.6 56.8C30.2 59.5 35.8 59.2 39.5 56.5"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="square"
        initial={shouldAnimate ? { pathLength: 0 } : false}
        animate={shouldAnimate ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.75, delay: 0.2, ease: MOTION_EASE.editorial }}
      />

      {/* Stylized K stem */}
      <motion.path
        d="M44.5 21.5V58.5"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="square"
        initial={shouldAnimate ? { pathLength: 0 } : false}
        animate={shouldAnimate ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.55, delay: 0.38, ease: MOTION_EASE.editorial }}
      />

      {/* Stylized K arms */}
      <motion.path
        d="M61.5 22L45 39.8L62.5 58"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={shouldAnimate ? { pathLength: 0 } : false}
        animate={shouldAnimate ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.7, delay: 0.48, ease: MOTION_EASE.editorial }}
      />
    </svg>
  );
}
