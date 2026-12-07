import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Locale } from "@/config/site";

export interface InsightFrontmatter {
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  category: string;
  featured?: boolean;
}

export interface InsightPost extends InsightFrontmatter {
  slug: string;
  locale: Locale;
  readingMinutes: number;
  content: string;
}

const INSIGHTS_ROOT = path.join(process.cwd(), "src", "content", "insights");

export function getAllInsights(locale: Locale): InsightPost[] {
  const dir = path.join(INSIGHTS_ROOT, locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);

    return {
      slug,
      locale,
      title: String(data.title ?? ""),
      excerpt: String(data.excerpt ?? ""),
      date: String(data.date ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      category: String(data.category ?? "Insights"),
      featured: Boolean(data.featured),
      readingMinutes: Math.max(1, Math.round(stats.minutes)),
      content,
    } satisfies InsightPost;
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getInsightBySlug(
  locale: Locale,
  slug: string
): InsightPost | undefined {
  return getAllInsights(locale).find((post) => post.slug === slug);
}

export function getAllInsightTags(locale: Locale): string[] {
  const tagSet = new Set<string>();
  for (const post of getAllInsights(locale)) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet);
}

export function getRelatedInsights(
  locale: Locale,
  currentSlug: string,
  limit = 2
): InsightPost[] {
  return getAllInsights(locale)
    .filter((post) => post.slug !== currentSlug)
    .slice(0, limit);
}
