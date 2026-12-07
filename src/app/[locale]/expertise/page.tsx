import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/features/home/final-cta";
import { expertiseDomains } from "@/content/expertise";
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
    path: "/expertise",
    title:
      loc === "fr"
        ? "Expertise Paie, Audit, Stratégie & Digitalisation"
        : "Payroll Expertise: Outsourcing, Audit, Strategy & Digitalization",
    description:
      loc === "fr"
        ? "Cinq domaines d'expertise complémentaires : externalisation, audit et contrôle, stratégie Payroll, digitalisation SIRH et formation."
        : "Five integrated domains of payroll mastery: execution & outsourcing, audit & control, strategy, HRIS digitalization, and training.",
  });
}

export default async function ExpertisePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("expertisePage");
  const tNav = await getTranslations("nav");
  const tServices = await getTranslations("servicesPage");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          { name: tNav("expertise"), url: `${siteConfig.url}/${loc}/expertise` },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container>
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("expertise") },
            ]}
          />
          <Heading
            as="h1"
            size="h1"
            eyebrow={t("eyebrow")}
            tone="dark"
            className="max-w-3xl"
          >
            {t("title")}
          </Heading>
          <p className="mt-6 max-w-2xl text-[length:var(--text-lead)] text-[var(--ink-on-dark-muted)]">
            {t("lead")}
          </p>
        </Container>
      </section>

      <section className="bg-[var(--ivory-100)] text-[var(--navy-900)] py-20 lg:py-28">
        <Container className="space-y-8">
          {expertiseDomains.map((domain, idx) => (
            <Reveal key={domain.id} delay={idx * 0.05}>
              <article className="grid gap-8 rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-8 lg:grid-cols-12 lg:p-10">
                <div className="lg:col-span-5 space-y-3">
                  <span className="eyebrow text-[var(--gold-700)]">
                    DOMAINE {domain.number}
                  </span>
                  <h2 className="font-serif text-3xl text-[var(--navy-900)]">
                    {domain.title[loc]}
                  </h2>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy-600)]">
                    {domain.subtitle[loc]}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <p className="text-base leading-relaxed text-[var(--charcoal-800)]">
                    {domain.description[loc]}
                  </p>
                  <ul className="space-y-2.5">
                    {domain.highlights[loc].map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[var(--charcoal-700)]"
                      >
                        <Check className="h-4 w-4 text-[var(--gold-700)] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={`/services/${domain.relatedServiceSlug}`}
                      className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--navy-900)] hover:text-[var(--gold-700)] transition-colors"
                    >
                      <span>{tServices("viewOffer")}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
