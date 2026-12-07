"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";

interface StatItem {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
}

export function StatsBand() {
  const t = useTranslations("home");
  const stats = t.raw("stats") as StatItem[];

  return (
    <section
      aria-label={t("statsEyebrow")}
      className="bg-[var(--ivory-200)] text-[var(--navy-900)] py-16 lg:py-20 border-y border-[var(--border-light)]"
    >
      <Container>
        <p className="eyebrow text-[var(--gold-700)] mb-10 text-center">
          {t("statsEyebrow")}
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.08}
              className="flex flex-col items-center text-center px-4 border-[var(--border-light)] lg:border-r lg:last:border-r-0"
            >
              <CountUp
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                className="font-serif text-4xl sm:text-5xl font-medium text-[var(--navy-900)]"
              />
              <span
                aria-hidden="true"
                className="my-3 block h-px w-8 bg-[var(--gold-700)]/60"
              />
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--charcoal-700)] max-w-[220px]">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
