import { siteConfig, type Locale } from "@/config/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildOrganizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: `${siteConfig.brandName} — ${siteConfig.shortName}`,
    url: `${siteConfig.url}/${locale}`,
    description:
      locale === "fr"
        ? "Conseil stratégique en paie internationale, audit de paie, rémunération et transformation RH en Afrique, Europe et aux États-Unis."
        : "Strategic international payroll advisory, payroll audit, compensation consulting, and HR transformation across Africa, Europe, and the USA.",
    areaServed: ["Africa", "Europe", "United States"],
    founder: {
      "@type": "Person",
      name: "Christiane Kouame",
      jobTitle: "International Payroll & Compensation Consultant",
      sameAs: [siteConfig.contact.linkedinUrl],
    },
    knowsAbout: [
      "International Payroll Strategy",
      "Payroll Audit & Compliance",
      "Payroll Outsourcing",
      "Compensation Advisory",
      "HR Digital Transformation",
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  locale: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    inLanguage: params.locale === "fr" ? "fr-FR" : "en-US",
    datePublished: params.datePublished,
    author: {
      "@type": "Person",
      name: "Christiane Kouame",
      url: `${siteConfig.url}/${params.locale}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: `${siteConfig.brandName} — ${siteConfig.shortName}`,
      url: siteConfig.url,
    },
    mainEntityOfPage: params.url,
  };
}
