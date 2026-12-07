import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, CheckCircle2, Download } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ExecutivePortrait } from "@/components/brand/executive-portrait";
import { GoldDivider } from "@/components/brand/gold-divider";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/features/home/final-cta";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig, type Locale } from "@/config/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;

  return buildPageMetadata({
    locale: loc,
    path: "/about",
    title:
      loc === "fr"
        ? "À propos de Christiane Kouame — Consultante Paie Internationale"
        : "About Christiane Kouame — International Payroll Consultant",
    description:
      loc === "fr"
        ? "Plus de 10 ans d'expérience RH, paie internationale et rémunération. Rigueur, expertise et innovation au service de votre performance."
        : "Over 10 years of international HR, payroll, and compensation experience. Rigor, expertise, and innovation driving enterprise performance.",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("about");
  const tNav = await getTranslations("nav");
  const reasons = t.raw("reasons") as string[];
  const cvPath = loc === "fr" ? siteConfig.assets.cvFr : siteConfig.assets.cvEn;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          { name: tNav("about"), url: `${siteConfig.url}/${loc}/about` },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container>
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("about") },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <Heading as="h1" size="h1" eyebrow={t("eyebrow")} tone="dark">
                {t("title")}
              </Heading>
              <GoldDivider width="medium" tone="dark" />
              <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--ink-on-dark-muted)]">
                {t("lead")}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={cvPath}
                  download
                  className="inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-xs)] border border-[var(--gold-500)] bg-[var(--gold-500)] px-7 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--navy-950)] hover:bg-[var(--gold-200)] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>{t("downloadCv")}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-xs)] border border-[var(--border-dark-strong)] px-7 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ivory-100)] hover:border-[var(--gold-500)] hover:text-[var(--gold-200)] transition-colors"
                >
                  <span>{t("ctaBook")}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <ExecutivePortrait
                alt="Christiane Kouame"
                priority
                className="w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[350px]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Editorial Conviction Quote */}
      <section className="bg-[var(--ivory-200)] py-16 lg:py-20 border-y border-[var(--border-light)]">
        <Container size="narrow" className="text-center space-y-5">
          <p className="eyebrow text-[var(--gold-700)]">
            {t("convictionEyebrow")}
          </p>
          <blockquote className="font-serif text-2xl sm:text-4xl italic leading-snug text-[var(--navy-900)]">
            « {t("convictionQuote")} »
          </blockquote>
        </Container>
      </section>

      {/* Story + Why Trust */}
      <section className="bg-[var(--ivory-100)] text-[var(--navy-900)] py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-5">
              <Heading as="h2" size="h2" tone="light">
                {t("storyTitle")}
              </Heading>
              <p className="text-base leading-relaxed text-[var(--charcoal-800)]">
                {t("storyP1")}
              </p>
              <p className="text-base leading-relaxed text-[var(--charcoal-800)]">
                {t("storyP2")}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-8 sm:p-10 space-y-6">
                <Heading
                  as="h2"
                  size="h3"
                  eyebrow={t("whyEyebrow")}
                  tone="light"
                >
                  {t("whyTitle")}
                </Heading>
                <ul className="space-y-4">
                  {reasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-3.5 text-sm sm:text-base text-[var(--charcoal-800)]"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[var(--gold-700)] shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
