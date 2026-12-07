import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Globe, Linkedin, Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ContactForm } from "@/features/contact/contact-form";
import { BookingEmbed } from "@/features/contact/booking-embed";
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
    path: "/contact",
    title:
      loc === "fr"
        ? "Contact & Prise de rendez-vous"
        : "Contact & Book a Consultation",
    description:
      loc === "fr"
        ? "Prenez rendez-vous ou contactez Christiane Kouame pour vos enjeux de paie internationale, d'audit ou de rémunération."
        : "Book a discovery call or reach out to Christiane Kouame for international payroll, audit, or compensation advisory.",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("contactPage");
  const tNav = await getTranslations("nav");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          { name: tNav("contact"), url: `${siteConfig.url}/${loc}/contact` },
        ])}
      />

      <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
        <Container>
          <Breadcrumbs
            tone="dark"
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("contact") },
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
        <Container className="space-y-14">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Form */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl text-[var(--navy-900)]">
                {t("formTitle")}
              </h2>
              <ContactForm />
            </div>

            {/* Right: Direct contact + Booking */}
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-7 space-y-5">
                <h2 className="font-serif text-2xl text-[var(--navy-900)]">
                  {t("directTitle")}
                </h2>
                <ul className="space-y-4 text-sm text-[var(--charcoal-800)]">
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                    <a
                      href={siteConfig.contact.emailHref}
                      className="hover:text-[var(--gold-700)] transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="hover:text-[var(--gold-700)] transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                    <a
                      href={siteConfig.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[var(--gold-700)] transition-colors"
                    >
                      <span>{siteConfig.contact.linkedinLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                    <span>{siteConfig.contact.location[loc]}</span>
                  </li>
                </ul>
              </div>

              <BookingEmbed />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
