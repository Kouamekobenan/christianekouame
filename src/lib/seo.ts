import type { Metadata } from "next";
import { siteConfig, type Locale } from "@/config/site";

interface BuildMetadataParams {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  keywords = [],
  type = "website",
}: BuildMetadataParams): Metadata {
  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const canonicalUrl = `${siteConfig.url}/${locale}${normalizedPath}`;

  const defaultKeywords =
    locale === "fr"
      ? [
          "paie internationale",
          "audit de paie",
          "externalisation de la paie",
          "conseil en rémunération",
          "transformation RH",
          "Christiane Kouame",
          "Afrique Europe USA",
        ]
      : [
          "international payroll",
          "payroll audit",
          "payroll outsourcing",
          "compensation advisory",
          "HR transformation",
          "Christiane Kouame",
          "Africa Europe USA",
        ];

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        fr: `${siteConfig.url}/fr${normalizedPath}`,
        en: `${siteConfig.url}/en${normalizedPath}`,
        "x-default": `${siteConfig.url}/fr${normalizedPath}`,
      },
    },
    openGraph: {
      type,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      url: canonicalUrl,
      siteName: `${siteConfig.brandName} — ${siteConfig.shortName}`,
      title,
      description,
      images: [
        {
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.brandName} — ${siteConfig.baseline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteConfig.url}/opengraph-image`],
    },
  };
}
