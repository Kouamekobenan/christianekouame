"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface ExecutivePortraitProps {
  src?: string;
  alt: string;
  priority?: boolean;
  caption?: string;
  className?: string;
}

export function ExecutivePortrait({
  src = siteConfig.assets.portrait,
  alt,
  priority = false,
  caption,
  className,
}: ExecutivePortraitProps) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      {/* Architectural gold offset border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 inset-0 border border-[var(--gold-500)]/45 rounded-t-[140px] rounded-b-[4px]"
      />

      <motion.div
        initial={
          reduced
            ? undefined
            : { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.4, scale: 1.03 }
        }
        whileInView={
          reduced
            ? undefined
            : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
        }
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.9, ease: MOTION_EASE.editorial }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[140px] rounded-b-[4px] bg-[var(--navy-800)] border border-[var(--border-dark)]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 460px"
          className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
        />
        {/* Subtle duotone harmony veil so any future photo blends seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--navy-950)]/60 via-transparent to-[var(--gold-500)]/10 mix-blend-multiply"
        />
        {caption ? (
          <div className="absolute bottom-0 inset-x-0 px-5 py-4 bg-gradient-to-t from-[var(--navy-950)]/90 to-transparent">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[var(--gold-200)]">
              {caption}
            </p>
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
