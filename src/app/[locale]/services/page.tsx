import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { ServiceCard } from "@/features/services/service-card";
import { FinalCta } from "@/features/home/final-cta";
import { serviceOfferings } from "@/content/services";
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
    path: "/services",
    title: loc === "fr" ? "Offres & Services Payroll" : "Payroll & Compensation Services",
    description:
      loc === "fr"
        ? "Cinq offres commerciales sur mesure : CK Payroll Advisory, Outsourcing, Compensation Advisory, Payroll Audit et HR & Payroll Academy."
        : "Five bespoke advisory offerings: CK Payroll Advisory, Outsourcing, Compensation Advisory, Payroll Audit, and HR & Payroll Academy.",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("servicesPage");
  const tNav = await getTranslations("nav");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          { name: tNav("services"), url: `${siteConfig.url}/${loc}/services` },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container>
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("services") },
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

      <section className="bg-[var(--ivory-100)] py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {serviceOfferings.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.06}>
                <ServiceCard
                  service={service}
                  locale={loc}
                  ctaLabel={t("viewOffer")}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
