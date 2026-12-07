import type { MetadataRoute } from "next";
import { siteConfig, type Locale } from "@/config/site";
import { serviceOfferings } from "@/content/services";
import { getAllInsights } from "@/lib/insights";

const staticRoutes = [
  "",
  "/about",
  "/expertise",
  "/services",
  "/industries",
  "/global-reach",
  "/insights",
  "/contact",
  "/legal",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const locales: Locale[] = ["fr", "en"];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${siteConfig.url}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1 : 0.8,
      });
    }

    for (const service of serviceOfferings) {
      entries.push({
        url: `${siteConfig.url}/${locale}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.85,
      });
    }

    for (const post of getAllInsights(locale)) {
      entries.push({
        url: `${siteConfig.url}/${locale}/insights/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }
  }

  return entries;
}
