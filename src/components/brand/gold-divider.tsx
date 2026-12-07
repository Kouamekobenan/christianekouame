"use client";

import { motion } from "motion/react";
import { lineDrawVariants, MOTION_VIEWPORT } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface GoldDividerProps {
  className?: string;
  width?: "full" | "short" | "medium";
  tone?: "dark" | "light";
}

export function GoldDivider({
  className,
  width = "full",
  tone = "dark",
}: GoldDividerProps) {
  const reduced = useReducedMotion();

  const widthClass =
    width === "short" ? "w-16" : width === "medium" ? "w-32" : "w-full";

  return (
    <motion.div
      aria-hidden="true"
      variants={reduced ? undefined : lineDrawVariants}
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={MOTION_VIEWPORT}
      className={cn(
        "h-px",
        widthClass,
        tone === "dark"
          ? "bg-gradient-to-r from-[var(--gold-500)] via-[var(--gold-200)]/60 to-transparent"
          : "bg-gradient-to-r from-[var(--gold-700)]/70 via-[var(--gold-500)]/40 to-transparent",
        className
      )}
    />
  );
}
