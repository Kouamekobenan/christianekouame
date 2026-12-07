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
    path: "/privacy",
    title:
      loc === "fr" ? "Politique de confidentialité" : "Privacy Policy",
    description:
      loc === "fr"
        ? "Politique de confidentialité et protection des données personnelles (RGPD) — ckpayroll.com."
        : "Privacy policy and GDPR personal data protection notice — ckpayroll.com.",
  });
}

export default async function PrivacyPage({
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
          eyebrow={loc === "fr" ? "PROTECTION DES DONNÉES (RGPD)" : "DATA PROTECTION (GDPR)"}
          tone="light"
        >
          {loc === "fr" ? "Politique de confidentialité" : "Privacy Policy"}
        </Heading>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[var(--charcoal-800)]">
          <p>
            {loc === "fr"
              ? `Les données transmises via le formulaire de contact de ${siteConfig.domain} (nom, email professionnel, entreprise, message) sont utilisées exclusivement pour répondre à votre demande de conseil ou de rendez-vous.`
              : `Personal data submitted through the contact form on ${siteConfig.domain} (name, work email, organization, message) is processed solely to respond to your consulting or booking request.`}
          </p>
          <p>
            {loc === "fr"
              ? "Aucune donnée n'est vendue ou cédée à des tiers. La mesure d'audience repose sur une solution respectueuse de la vie privée, sans cookies publicitaires."
              : "No personal data is sold or shared with third-party advertisers. Website analytics use a privacy-friendly, cookieless approach."}
          </p>
          <p>
            {loc === "fr"
              ? `Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données en écrivant à ${siteConfig.contact.email}.`
              : `Under GDPR, you may request access, correction, or deletion of your personal data at any time by writing to ${siteConfig.contact.email}.`}
          </p>
        </div>
      </Container>
    </section>
  );
}
