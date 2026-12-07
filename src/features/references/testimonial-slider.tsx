"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLocale } from "next-intl";
import { Container } from "@/components/ui/container";
import { clientReferences } from "@/content/references";
import { siteConfig, type Locale } from "@/config/site";
import { MOTION_EASE } from "@/lib/motion-presets";

/**
 * Feature-flagged client references slider.
 * Stays hidden until NEXT_PUBLIC_ENABLE_REFERENCES=true and approved testimonials exist.
 */
export function TestimonialSlider() {
  const locale = useLocale() as Locale;
  const [index, setIndex] = useState(0);

  if (!siteConfig.features.showReferences || clientReferences.length === 0) {
    return null;
  }

  const current = clientReferences[index];
  if (!current) return null;

  const prev = () =>
    setIndex((i) => (i === 0 ? clientReferences.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === clientReferences.length - 1 ? 0 : i + 1));

  return (
    <section className="bg-[var(--ivory-50)] py-20 border-y border-[var(--border-light)]">
      <Container size="narrow" className="text-center space-y-8">
        <Quote className="mx-auto h-8 w-8 text-[var(--gold-700)]" />

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
            className="space-y-6"
          >
            <p className="font-serif text-2xl sm:text-3xl italic leading-relaxed text-[var(--navy-900)]">
              « {current.quote[locale]} »
            </p>
            <footer className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--charcoal-600)]">
              <strong className="text-[var(--navy-900)]">{current.author}</strong> —{" "}
              {current.role[locale]}, {current.organization} ({current.region})
            </footer>
          </motion.blockquote>
        </AnimatePresence>

        {clientReferences.length > 1 ? (
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous reference"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-light-strong)] text-[var(--navy-900)] hover:border-[var(--gold-700)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next reference"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-light-strong)] text-[var(--navy-900)] hover:border-[var(--gold-700)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
