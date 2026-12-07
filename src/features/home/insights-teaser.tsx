import { ArrowUpRight, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { formatDate } from "@/lib/utils";
import type { InsightPost } from "@/lib/insights";
import type { Locale } from "@/config/site";

export function InsightsTeaser({
  posts,
  locale,
}: {
  posts: InsightPost[];
  locale: Locale;
}) {
  const t = useTranslations("home");
  const tInsights = useTranslations("insightsPage");

  if (posts.length === 0) return null;

  return (
    <section className="bg-[var(--ivory-100)] text-[var(--navy-900)] py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <Heading
            as="h2"
            size="h2"
            eyebrow={t("insightsEyebrow")}
            tone="light"
            className="max-w-2xl"
          >
            {t("insightsTitle")}
          </Heading>

          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--navy-900)] hover:text-[var(--gold-700)] transition-colors"
          >
            <span>{t("insightsCta")}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {posts.slice(0, 3).map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.08}>
              <article className="group flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-700)]/60">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="light">{post.category}</Badge>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--charcoal-600)]">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingMinutes} {tInsights("minRead")}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl leading-snug text-[var(--navy-900)] group-hover:text-[var(--gold-700)] transition-colors">
                    <Link href={`/insights/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--charcoal-700)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-light)] flex items-center justify-between text-xs">
                  <time dateTime={post.date} className="text-[var(--charcoal-600)]">
                    {formatDate(post.date, locale)}
                  </time>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.16em] text-[var(--navy-900)] group-hover:text-[var(--gold-700)]"
                  >
                    <span>{tInsights("readArticle")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
