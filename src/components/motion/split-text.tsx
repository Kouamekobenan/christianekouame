"use client";

import { motion } from "motion/react";
import { MOTION_EASE } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  lines: string[];
  as?: "h1" | "h2" | "p" | "div";
  delay?: number;
  className?: string;
  lineClassName?: string;
}

export function SplitText({
  lines,
  as: Tag = "h1",
  delay = 0.08,
  className,
  lineClassName,
}: SplitTextProps) {
  const reduced = useReducedMotion();

  return (
    <Tag className={cn(className)}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={cn("block will-change-transform", lineClassName)}
            initial={reduced ? false : { y: "105%", opacity: 0 }}
            animate={reduced ? undefined : { y: "0%", opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: delay + index * 0.11,
              ease: MOTION_EASE.editorial,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
