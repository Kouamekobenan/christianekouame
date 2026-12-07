import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { GoldDivider } from "@/components/brand/gold-divider";
import { getServiceBySlug, serviceOfferings } from "@/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig, type Locale } from "@/config/site";

export function generateStaticParams() {
  return serviceOfferings.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    locale: loc,
    path: `/services/${service.slug}`,
    title: `${service.name} — ${service.shortTagline[loc]}`,
    description: service.summary[loc],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const t = await getTranslations("servicesPage");
  const tNav = await getTranslations("nav");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          { name: tNav("services"), url: `${siteConfig.url}/${loc}/services` },
          {
            name: service.name,
            url: `${siteConfig.url}/${loc}/services/${service.slug}`,
          },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container>
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("services"), href: "/services" },
              { label: service.name },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <Badge tone="dark">OFFRE {service.code}</Badge>
            <Heading as="h1" size="h1" tone="dark">
              {service.name}
            </Heading>
            <p className="font-serif text-xl sm:text-2xl italic text-[var(--gold-200)]">
              {service.shortTagline[loc]}
            </p>
            <p className="text-[length:var(--text-lead)] text-[var(--ink-on-dark-muted)]">
              {service.summary[loc]}
            </p>
            <p className="pt-2 font-sans text-xs uppercase tracking-[0.18em] text-[var(--gold-500)]">
              {service.idealFor[loc]}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--ivory-100)] text-[var(--navy-900)] py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Problem + Approach */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <p className="eyebrow text-[var(--gold-700)]">
                  {t("problemTitle")}
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-[var(--charcoal-800)]">
                  {service.problem[loc]}
                </p>
              </div>

              <GoldDivider tone="light" />

              <div className="space-y-5">
                <p className="eyebrow text-[var(--gold-700)]">
                  {t("approachTitle")}
                </p>
                <ol className="space-y-4">
                  {service.approach[loc].map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-5"
                    >
                      <span className="font-serif text-2xl font-medium text-[var(--gold-700)] leading-none">
                        0{idx + 1}
                      </span>
                      <p className="text-sm sm:text-base leading-relaxed text-[var(--charcoal-800)]">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Deliverables + Benefits + CTA */}
            <aside className="lg:col-span-5 space-y-8">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-7 space-y-4">
                <h2 className="font-serif text-2xl text-[var(--navy-900)]">
                  {t("deliverablesTitle")}
                </h2>
                <ul className="space-y-3 text-sm text-[var(--charcoal-800)]">
                  {service.deliverables[loc].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[var(--gold-700)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[var(--radius-sm)] border border-[var(--border-dark)] bg-[var(--navy-900)] text-[var(--ivory-100)] p-7 space-y-5">
                <h2 className="font-serif text-2xl text-[var(--gold-200)]">
                  {t("benefitsTitle")}
                </h2>
                <ul className="space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
                  {service.benefits[loc].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold-500)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-xs)] bg-[var(--gold-500)] px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--navy-950)] hover:bg-[var(--gold-200)] transition-colors"
                  >
                    <span>{t("bookOffer")}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--navy-900)] hover:text-[var(--gold-700)] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("backToServices")}</span>
              </Link>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
