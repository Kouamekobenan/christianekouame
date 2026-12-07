import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/features/home/hero";
import { PillarsSection } from "@/features/home/pillars";
import { ExpertiseTeaser } from "@/features/home/expertise-teaser";
import { StatsBand } from "@/features/home/stats";
import { GlobalReachTeaser } from "@/features/home/global-reach-teaser";
import { InsightsTeaser } from "@/features/home/insights-teaser";
import { TestimonialSlider } from "@/features/references/testimonial-slider";
import { FinalCta } from "@/features/home/final-cta";
import { getAllInsights } from "@/lib/insights";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/config/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;

  return buildPageMetadata({
    locale: loc,
    path: "",
    title:
      loc === "fr"
        ? "CHRISTIANE KOUAME — Conseil Stratégique Paie & Rémunération Internationale"
        : "CHRISTIANE KOUAME — International Payroll & Compensation Consultant",
    description:
      loc === "fr"
        ? "La paie maîtrisée. La performance optimisée. Conseil stratégique en paie internationale, audit, externalisation et rémunération (Afrique, Europe, USA)."
        : "Beyond Payroll. Towards Performance. Strategic international payroll consulting, audit, outsourcing, and compensation advisory across Africa, Europe, and the USA.",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const latestInsights = getAllInsights(loc);

  return (
    <>
      <Hero />
      <PillarsSection />
      <ExpertiseTeaser />
      <StatsBand />
      <GlobalReachTeaser />
      <TestimonialSlider />
      <InsightsTeaser posts={latestInsights} locale={loc} />
      <FinalCta />
    </>
  );
}
