import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/features/home/final-cta";
import { industriesCatalog } from "@/content/industries";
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
    path: "/industries",
    title: loc === "fr" ? "Secteurs d'activité accompagnés" : "Industries Served",
    description:
      loc === "fr"
        ? "Accompagnement paie et rémunération adapté aux réalités sectorielles : services financiers, tech, industrie, conseil, distribution et institutions."
        : "Tailored payroll and compensation advisory across financial services, technology, industry, consulting, retail, and international institutions.",
  });
}

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("industriesPage");
  const tNav = await getTranslations("nav");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          {
            name: tNav("industries"),
            url: `${siteConfig.url}/${loc}/industries`,
          },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container>
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("industries") },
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
        <Container>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {industriesCatalog.map((sector, idx) => (
              <Reveal key={sector.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-7 space-y-5">
                  <div className="space-y-3">
                    <span className="font-sans text-xs font-semibold tracking-[0.22em] text-[var(--gold-700)]">
                      0{idx + 1}
                    </span>
                    <h2 className="font-serif text-2xl text-[var(--navy-900)]">
                      {sector.name[loc]}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--charcoal-700)]">
                      {sector.summary[loc]}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-[var(--border-light)] pt-4 text-xs leading-relaxed text-[var(--charcoal-700)]">
                    {sector.keyChallenges[loc].map((challenge) => (
                      <li key={challenge} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold-700)]"
                        />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
