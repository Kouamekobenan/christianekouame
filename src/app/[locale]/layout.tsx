import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { routing } from "@/i18n/routing";
import { siteConfig, type Locale } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Preloader } from "@/components/layout/preloader";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { JsonLd, buildOrganizationJsonLd } from "@/components/seo/json-ld";
import "@/styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#14263B",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (hasLocale(routing.locales, locale) ? locale : "fr") as Locale;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.brandName} — International Payroll & Compensation Consultant`,
      template: `%s | ${siteConfig.brandName}`,
    },
    description:
      loc === "fr"
        ? "Christiane Kouame — Conseil stratégique en paie internationale, audit de paie, externalisation et rémunération (Afrique, Europe, USA)."
        : "Christiane Kouame — International Payroll & Compensation Strategic Consultant across Africa, Europe, and the USA.",
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const skipLabel =
    locale === "fr"
      ? "Aller au contenu principal"
      : "Skip to main content";

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[var(--surface-light)] text-[var(--ink-body-light)] antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <a href="#main-content" className="skip-link">
            {skipLabel}
          </a>
          <JsonLd data={buildOrganizationJsonLd(locale as Locale)} />
          <Preloader />
          <SmoothScroll />
          <CustomCursor />
          <Header />
          <main id="main-content" className="flex-1 pt-[var(--header-height)]">
            {children}
          </main>
          <Footer />
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
