"use client";

import {
  Briefcase,
  ShieldCheck,
  Compass,
  Cpu,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/motion/reveal";
import { expertiseDomains, type ExpertiseDomain } from "@/content/expertise";
import type { Locale } from "@/config/site";

const ICON_MAP: Record<ExpertiseDomain["icon"], typeof Briefcase> = {
  Briefcase,
  ShieldCheck,
  Compass,
  Cpu,
  GraduationCap,
};

export function ExpertiseTeaser() {
  const t = useTranslations("home");
  const locale = useLocale() as Locale;

  return (
    <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-20 lg:py-28 bg-grain">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
          <Heading
            as="h2"
            size="h2"
            eyebrow={t("expertiseEyebrow")}
            tone="dark"
            className="max-w-2xl"
          >
            {t("expertiseTitle")}
          </Heading>

          <Link
            href="/expertise"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-500)] hover:text-[var(--gold-200)] transition-colors"
          >
            <span>{t("expertiseCta")}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expertiseDomains.map((domain, idx) => {
            const Icon = ICON_MAP[domain.icon];
            return (
              <Reveal key={domain.id} delay={idx * 0.07}>
                <Link
                  href={`/services/${domain.relatedServiceSlug}`}
                  className="group relative flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border-dark)] bg-[var(--navy-800)]/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-500)]"
                >
                  {/* Animated gold top hairline */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-[var(--gold-500)] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-sans text-xs font-semibold tracking-[0.22em] text-[var(--gold-500)]">
                        {domain.number}
                      </span>
                      <Icon
                        className="h-5 w-5 text-[var(--gold-500)]/80 group-hover:text-[var(--gold-200)] transition-colors"
                        strokeWidth={1.5}
                      />
                    </div>

                    <h3 className="font-serif text-2xl text-[var(--ivory-100)] group-hover:text-[var(--gold-200)] transition-colors">
                      {domain.title[locale]}
                    </h3>
                    <p className="mt-2 font-sans text-xs uppercase tracking-[0.14em] text-[var(--gold-500)]/90">
                      {domain.subtitle[locale]}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                      {domain.description[locale]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-dark)]/60 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[var(--gold-200)]">
                    <span>{domain.relatedServiceSlug.replace(/-/g, " ")}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
