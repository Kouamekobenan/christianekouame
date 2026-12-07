"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, TrendingUp, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MOTION_EASE } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

const PILLAR_ICONS = [ShieldCheck, TrendingUp, Sparkles] as const;

interface PillarData {
  number: string;
  title: string;
  tagline: string;
  description: string;
}

export function PillarsSection() {
  const t = useTranslations("home");
  const pillars = t.raw("pillars") as PillarData[];
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reduced || !isDesktop || !sectionRef.current) return;

    let ctx: { revert: () => void } | null = null;
    let mounted = true;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapMod, stMod]) => {
        if (!mounted || !sectionRef.current) return;
        const gsap = gsapMod.gsap;
        const ScrollTrigger = stMod.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top top+=80",
            end: "+=140%",
            pin: true,
            scrub: 0.4,
            onUpdate: (self) => {
              const idx = Math.min(
                pillars.length - 1,
                Math.floor(self.progress * pillars.length)
              );
              setActiveIndex(idx);
            },
          });
        }, sectionRef);
      }
    );

    return () => {
      mounted = false;
      ctx?.revert();
    };
  }, [reduced, isDesktop, pillars.length]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[var(--ivory-100)] text-[var(--navy-900)] py-20 lg:py-28 border-b border-[var(--border-light)]"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 space-y-6">
            <Heading
              as="h2"
              size="h2"
              eyebrow={t("pillarsEyebrow")}
              tone="light"
            >
              {t("pillarsTitle")}
            </Heading>
            <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--charcoal-700)]">
              {t("pillarsIntro")}
            </p>

            {/* Step indicators */}
            <div className="flex items-center gap-3 pt-4">
              {pillars.map((pillar, idx) => (
                <button
                  key={pillar.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${pillar.number} — ${pillar.title}`}
                  className={cn(
                    "group flex items-center gap-2 py-2 transition-all cursor-pointer",
                    idx === activeIndex
                      ? "text-[var(--navy-900)]"
                      : "text-[var(--charcoal-600)]/60 hover:text-[var(--navy-900)]"
                  )}
                >
                  <span
                    className={cn(
                      "block h-0.5 transition-all duration-500",
                      idx === activeIndex
                        ? "w-10 bg-[var(--gold-700)]"
                        : "w-5 bg-[var(--border-light-strong)]"
                    )}
                  />
                  <span className="font-sans text-xs font-semibold tracking-[0.18em]">
                    {pillar.number}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Scrollytelling Cards */}
          <div className="lg:col-span-7 space-y-5">
            {pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
              const isActive = idx === activeIndex;

              return (
                <motion.article
                  key={pillar.number}
                  onMouseEnter={() => setActiveIndex(idx)}
                  animate={
                    reduced
                      ? undefined
                      : {
                          opacity: isActive ? 1 : 0.62,
                          y: isActive ? 0 : 4,
                        }
                  }
                  transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
                  className={cn(
                    "relative rounded-[var(--radius-sm)] border p-7 sm:p-8 transition-colors duration-500",
                    isActive
                      ? "border-[var(--gold-700)]/60 bg-[var(--ivory-50)] shadow-md shadow-[var(--navy-900)]/5"
                      : "border-[var(--border-light)] bg-[var(--ivory-50)]/60"
                  )}
                >
                  {/* Active gold left accent bar */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-0 bottom-0 w-1 rounded-l-[var(--radius-sm)] bg-[var(--gold-500)] transition-opacity duration-500",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-xs font-semibold tracking-[0.22em] text-[var(--gold-700)]">
                          {pillar.number}
                        </span>
                        <span className="h-px w-5 bg-[var(--gold-700)]/50" />
                        <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[var(--charcoal-600)]">
                          {pillar.tagline}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[var(--navy-900)]">
                        {pillar.title}
                      </h3>
                    </div>

                    <motion.div
                      animate={
                        isActive && !reduced
                          ? { rotate: [0, -6, 0], scale: [1, 1.06, 1] }
                          : undefined
                      }
                      transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border transition-colors",
                        isActive
                          ? "border-[var(--gold-500)] bg-[var(--navy-900)] text-[var(--gold-500)]"
                          : "border-[var(--border-light)] bg-[var(--ivory-100)] text-[var(--navy-900)]"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </motion.div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--charcoal-800)]">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
