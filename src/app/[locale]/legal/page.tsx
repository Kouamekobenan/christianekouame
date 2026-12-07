import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { siteConfig, type Locale } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  return buildPageMetadata({
    locale: loc,
    path: "/legal",
    title: loc === "fr" ? "Mentions légales" : "Legal Notice",
    description:
      loc === "fr"
        ? "Mentions légales du site ckpayroll.com — Christiane Kouame."
        : "Legal notice for ckpayroll.com — Christiane Kouame.",
  });
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  return (
    <section className="bg-[var(--ivory-100)] text-[var(--navy-900)] py-20 lg:py-24">
      <Container size="narrow" className="space-y-8">
        <Heading
          as="h1"
          size="h1"
          eyebrow={loc === "fr" ? "INFORMATIONS LÉGALES" : "LEGAL INFORMATION"}
          tone="light"
        >
          {loc === "fr" ? "Mentions légales" : "Legal Notice"}
        </Heading>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[var(--charcoal-800)]">
          <p>
            <strong>{loc === "fr" ? "Éditeur du site :" : "Publisher:"}</strong>{" "}
            {siteConfig.brandName} ({siteConfig.shortName}) — {siteConfig.domain}
          </p>
          <p>
            <strong>{loc === "fr" ? "Contact :" : "Contact:"}</strong>{" "}
            {siteConfig.contact.email} / {siteConfig.contact.phone}
          </p>
          <p>
            <strong>{loc === "fr" ? "Hébergement :" : "Hosting:"}</strong>{" "}
            Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.
          </p>
          <p>
            {loc === "fr"
              ? "L'ensemble des contenus (textes, monogramme CK, identité visuelle, articles) présents sur ce site sont protégés par le droit de la propriété intellectuelle. Toute reproduction sans autorisation préalable écrite est interdite."
              : "All content (copy, CK monogram, visual identity, articles) published on this website is protected by intellectual property law. Any reproduction without prior written consent is prohibited."}
          </p>
        </div>
      </Container>
    </section>
  );
}
