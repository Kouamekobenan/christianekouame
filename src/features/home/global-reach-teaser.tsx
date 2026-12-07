import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { RegionMap } from "@/features/global-reach/region-map";

export function GlobalReachTeaser() {
  const t = useTranslations("home");

  return (
    <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-20 lg:py-28 bg-grain">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl space-y-4">
            <Heading
              as="h2"
              size="h2"
              eyebrow={t("globalEyebrow")}
              tone="dark"
            >
              {t("globalTitle")}
            </Heading>
            <p className="text-[length:var(--text-lead)] text-[var(--ink-on-dark-muted)]">
              {t("globalBody")}
            </p>
          </div>

          <Link
            href="/global-reach"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-500)] hover:text-[var(--gold-200)] transition-colors"
          >
            <span>{t("globalCta")}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <RegionMap compact />
      </Container>
    </section>
  );
}
