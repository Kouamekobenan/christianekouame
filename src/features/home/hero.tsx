"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { SplitText } from "@/components/motion/split-text";
import { Parallax } from "@/components/motion/parallax";
import { Magnetic } from "@/components/motion/magnetic";
import { Marquee } from "@/components/motion/marquee";
import { GoldDivider } from "@/components/brand/gold-divider";
import { ExecutivePortrait } from "@/components/brand/executive-portrait";
import { siteConfig } from "@/config/site";
import { MOTION_EASE } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Hero() {
  const t = useTranslations("home");
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[var(--navy-900)] text-[var(--ivory-100)] bg-grain">
      {/* Subtle architectural vertical gold hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[8%] hidden lg:block w-px bg-[var(--gold-500)]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[8%] hidden lg:block w-px bg-[var(--gold-500)]/10"
      />

      <Container className="relative z-10 py-8 sm:py-12 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
              className="eyebrow inline-flex items-center gap-2.5 text-[var(--gold-500)]"
            >
              <span
                aria-hidden="true"
                className="inline-block h-px w-6 sm:w-8 bg-[var(--gold-500)]"
              />
              {t("eyebrow")}
            </motion.p>

            <SplitText
              as="h1"
              lines={[t("heroTitleLine1"), t("heroTitleLine2")]}
              className="font-serif text-[length:var(--text-display)] font-medium leading-[1.06] text-[var(--ivory-100)]"
            />

            <GoldDivider width="short" tone="dark" />

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{
                delay: 0.32,
                duration: 0.65,
                ease: MOTION_EASE.editorial,
              }}
              className="font-serif text-lg sm:text-xl italic text-[var(--gold-200)]"
            >
              « {siteConfig.baseline} »
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{
                delay: 0.42,
                duration: 0.65,
                ease: MOTION_EASE.editorial,
              }}
              className="max-w-xl text-[length:var(--text-lead)] leading-relaxed text-[var(--ink-on-dark-muted)]"
            >
              {t("heroSubtitle")}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{
                delay: 0.52,
                duration: 0.6,
                ease: MOTION_EASE.editorial,
              }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
            >
              <Magnetic>
                <Link
                  href="/contact"
                  className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-[var(--radius-xs)] border border-[var(--gold-500)] bg-[var(--gold-500)] px-5 sm:px-7 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy-950)] hover:bg-[var(--gold-200)] transition-colors"
                >
                  <span>{t("ctaPrimary")}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.16}>
                <Link
                  href="/expertise"
                  className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-[var(--radius-xs)] border border-[var(--border-dark-strong)] px-5 sm:px-6 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ivory-100)] hover:border-[var(--gold-500)] hover:text-[var(--gold-200)] transition-colors"
                >
                  <span>{t("ctaSecondary")}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={reduced ? undefined : { opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-dark)]"
            >
              <span className="eyebrow text-[var(--gold-200)]">
                {siteConfig.regionsLabel}
              </span>
              <span className="hidden sm:inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
                <span>{t("scrollCue")}</span>
                <motion.span
                  animate={reduced ? undefined : { y: [0, 5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.8,
                    ease: "easeInOut",
                  }}
                >
                  <ChevronDown className="h-3.5 w-3.5 text-[var(--gold-500)]" />
                </motion.span>
              </span>
            </motion.div>
          </div>

          {/* Executive Portrait Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Parallax offset={18} className="w-full max-w-[230px] sm:max-w-[290px] lg:max-w-[350px]">
              <ExecutivePortrait
                alt="Christiane Kouame — International Payroll & Compensation Consultant"
                priority
                caption={t("portraitCaption")}
              />
            </Parallax>
          </div>
        </div>
      </Container>

      <Marquee items={siteConfig.signatureItems} tone="dark" />
    </section>
  );
}
