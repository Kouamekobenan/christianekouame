"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { formatDate, cn } from "@/lib/utils";
import type { InsightPost } from "@/lib/insights";
import type { Locale } from "@/config/site";

interface PostListProps {
  posts: InsightPost[];
  tags: string[];
  locale: Locale;
}

const PAGE_SIZE = 6;

export function PostList({ posts, tags, locale }: PostListProps) {
  const t = useTranslations("insightsPage");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!selectedTag) return posts;
    return posts.filter((p) => p.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-10">
      {/* Tag Filter Bar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            setSelectedTag(null);
            setPage(1);
          }}
          className={cn(
            "rounded-[var(--radius-xs)] border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer",
            selectedTag === null
              ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-100)]"
              : "border-[var(--border-light-strong)] bg-transparent text-[var(--navy-900)] hover:border-[var(--navy-900)]"
          )}
        >
          {t("allTags")}
        </button>

        {tags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSelectedTag(tag);
                setPage(1);
              }}
              className={cn(
                "rounded-[var(--radius-xs)] border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer",
                active
                  ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-100)]"
                  : "border-[var(--border-light-strong)] bg-transparent text-[var(--navy-900)] hover:border-[var(--navy-900)]"
              )}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      {paginated.length === 0 ? (
        <p className="py-12 text-center text-sm text-[var(--charcoal-600)]">
          {t("emptyState")}
        </p>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <article
              key={post.slug}
              className="group flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-700)]/60"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="light">{post.category}</Badge>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--charcoal-600)]">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingMinutes} {t("minRead")}
                  </span>
                </div>

                <h2 className="font-serif text-2xl leading-snug text-[var(--navy-900)] group-hover:text-[var(--gold-700)] transition-colors">
                  <Link href={`/insights/${post.slug}`}>{post.title}</Link>
                </h2>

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
                  <span>{t("readArticle")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 ? (
        <div className="flex items-center justify-center gap-2 pt-4">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              aria-current={num === page ? "page" : undefined}
              className={cn(
                "h-10 w-10 rounded-[var(--radius-xs)] border font-sans text-xs font-semibold cursor-pointer",
                num === page
                  ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-100)]"
                  : "border-[var(--border-light-strong)] text-[var(--navy-900)] hover:border-[var(--navy-900)]"
              )}
            >
              {num}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
