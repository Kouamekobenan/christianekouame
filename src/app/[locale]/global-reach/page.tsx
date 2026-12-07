import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { RegionMap } from "@/features/global-reach/region-map";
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
    path: "/global-reach",
    title:
      loc === "fr"
        ? "Global Reach — Paie Internationale Afrique, Europe, USA"
        : "Global Reach — International Payroll Across Africa, Europe & USA",
    description:
      loc === "fr"
        ? "Accompagnement transcontinental en paie internationale et rémunération : Afrique, Europe et États-Unis."
        : "Cross-continental international payroll and compensation advisory across Africa, Europe, and the United States.",
  });
}

export default async function GlobalReachPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("globalReachPage");
  const tNav = await getTranslations("nav");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          {
            name: tNav("globalReach"),
            url: `${siteConfig.url}/${loc}/global-reach`,
          },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container className="space-y-12">
          <div>
            <Breadcrumbs
              tone="dark"
              items={[
                { label: tNav("home"), href: "/" },
                { label: tNav("globalReach") },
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
          </div>

          <RegionMap />
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
