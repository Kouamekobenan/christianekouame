import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PostList } from "@/features/insights/post-list";
import { getAllInsights, getAllInsightTags } from "@/lib/insights";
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
    path: "/insights",
    title:
      loc === "fr"
        ? "Insights — Articles Paie Internationale & Rémunération"
        : "Insights — International Payroll & Compensation Articles",
    description:
      loc === "fr"
        ? "Analyses, retours d'expérience et décryptages sur la paie internationale, l'audit et la rémunération."
        : "Executive articles, briefings, and lessons on international payroll, audit, and compensation strategy.",
  });
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("insightsPage");
  const tNav = await getTranslations("nav");
  const posts = getAllInsights(loc);
  const tags = getAllInsightTags(loc);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          { name: tNav("insights"), url: `${siteConfig.url}/${loc}/insights` },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container>
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("insights") },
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

      <section className="bg-[var(--ivory-100)] py-20 lg:py-24">
        <Container>
          <PostList posts={posts} tags={tags} locale={loc} />
        </Container>
      </section>
    </>
  );
}
