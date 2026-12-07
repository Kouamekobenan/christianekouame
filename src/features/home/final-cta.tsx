import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Magnetic } from "@/components/motion/magnetic";
import { GoldDivider } from "@/components/brand/gold-divider";

export function FinalCta() {
  const t = useTranslations("home");

  return (
    <section className="relative overflow-hidden bg-[var(--navy-900)] text-[var(--ivory-100)] py-24 lg:py-32 bg-grain">
      <Container size="narrow" className="relative z-10 text-center space-y-7">
        <Heading
          as="h2"
          size="h1"
          eyebrow={t("finalCtaEyebrow")}
          tone="dark"
          align="center"
        >
          {t("finalCtaTitle")}
        </Heading>

        <div className="flex justify-center">
          <GoldDivider width="medium" tone="dark" />
        </div>

        <p className="mx-auto max-w-xl text-[length:var(--text-lead)] leading-relaxed text-[var(--ink-on-dark-muted)]">
          {t("finalCtaBody")}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Magnetic>
            <Link
              href="/contact"
              className="inline-flex h-13 items-center gap-2.5 rounded-[var(--radius-xs)] border border-[var(--gold-500)] bg-[var(--gold-500)] px-8 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--navy-950)] hover:bg-[var(--gold-200)] transition-colors"
            >
              <span>{t("finalCtaPrimary")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Magnetic>

          <Link
            href="/services"
            className="inline-flex h-13 items-center gap-2.5 rounded-[var(--radius-xs)] border border-[var(--border-dark-strong)] px-7 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ivory-100)] hover:border-[var(--gold-500)] hover:text-[var(--gold-200)] transition-colors"
          >
            <span>{t("finalCtaSecondary")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
