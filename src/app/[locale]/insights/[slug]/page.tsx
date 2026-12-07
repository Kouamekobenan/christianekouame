import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowUpRight, Clock, Linkedin } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import {
  JsonLd,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from "@/components/seo/json-ld";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import {
  getAllInsights,
  getInsightBySlug,
  getRelatedInsights,
} from "@/lib/insights";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { siteConfig, type Locale } from "@/config/site";

export function generateStaticParams() {
  const frSlugs = getAllInsights("fr").map((p) => ({
    locale: "fr",
    slug: p.slug,
  }));
  const enSlugs = getAllInsights("en").map((p) => ({
    locale: "en",
    slug: p.slug,
  }));
  return [...frSlugs, ...enSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const post = getInsightBySlug(loc, slug);
  if (!post) return {};

  return buildPageMetadata({
    locale: loc,
    path: `/insights/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    type: "article",
  });
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mt-10 mb-4 font-serif text-3xl text-[var(--navy-900)]"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mt-8 mb-3 font-serif text-2xl text-[var(--navy-900)]"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className="mb-5 text-base sm:text-lg leading-relaxed text-[var(--charcoal-800)]"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mb-6 list-disc pl-6 space-y-2.5 text-base text-[var(--charcoal-800)]" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mb-6 list-decimal pl-6 space-y-2.5 text-base text-[var(--charcoal-800)]" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-8 border-l-2 border-[var(--gold-700)] pl-6 font-serif text-xl sm:text-2xl italic text-[var(--navy-900)]"
      {...props}
    />
  ),
};

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const post = getInsightBySlug(loc, slug);
  if (!post) {
    notFound();
  }

  const t = await getTranslations("insightsPage");
  const tNav = await getTranslations("nav");
  const related = getRelatedInsights(loc, post.slug, 2);
  const articleUrl = `${siteConfig.url}/${loc}/insights/${post.slug}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`;

  return (
    <>
      <ScrollProgress />
      <JsonLd
        data={buildArticleJsonLd({
          title: post.title,
          description: post.excerpt,
          url: articleUrl,
          datePublished: post.date,
          locale: loc,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: tNav("home"), url: `${siteConfig.url}/${loc}` },
          { name: tNav("insights"), url: `${siteConfig.url}/${loc}/insights` },
          { name: post.title, url: articleUrl },
        ])}
      />

      <article>
        <header className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-10 sm:py-12 lg:py-16 bg-grain">
          <Container size="narrow" className="space-y-6">
            <Breadcrumbs
              tone="dark"
              items={[
                { label: tNav("home"), href: "/" },
                { label: tNav("insights"), href: "/insights" },
                { label: post.category },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="dark">{post.category}</Badge>
              <time
                dateTime={post.date}
                className="text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]"
              >
                {formatDate(post.date, loc)}
              </time>
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--gold-200)]">
                <Clock className="h-3.5 w-3.5" />
                {post.readingMinutes} {t("minRead")}
              </span>
            </div>

            <h1 className="font-serif text-[length:var(--text-h1)] leading-[1.12] text-[var(--ivory-100)]">
              {post.title}
            </h1>

            <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--ink-on-dark-muted)]">
              {post.excerpt}
            </p>
          </Container>
        </header>

        <section className="bg-[var(--ivory-100)] py-16 lg:py-20">
          <Container size="narrow">
            <div className="prose-editorial">
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>

            {/* Share + Back */}
            <div className="mt-14 pt-8 border-t border-[var(--border-light)] flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--navy-900)] hover:text-[var(--gold-700)] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("backToInsights")}</span>
              </Link>

              <a
                href={linkedInShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[var(--radius-xs)] border border-[var(--navy-900)] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy-900)] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-100)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>{t("shareLinkedIn")}</span>
              </a>
            </div>
          </Container>
        </section>

        {/* Related Articles */}
        {related.length > 0 ? (
          <section className="bg-[var(--ivory-200)] py-16 border-t border-[var(--border-light)]">
            <Container size="narrow" className="space-y-8">
              <h2 className="font-serif text-3xl text-[var(--navy-900)]">
                {t("relatedTitle")}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/insights/${item.slug}`}
                    className="group rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-6 space-y-3 hover:border-[var(--gold-700)]/60 transition-colors"
                  >
                    <p className="eyebrow text-[var(--gold-700)]">
                      {item.category}
                    </p>
                    <h3 className="font-serif text-xl text-[var(--navy-900)] group-hover:text-[var(--gold-700)] transition-colors">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy-900)]">
                      <span>{t("readArticle")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        ) : null}
      </article>
    </>
  );
}
