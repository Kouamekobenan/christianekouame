import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-28 lg:py-36">
      <Container size="narrow" className="text-center space-y-6">
        <Heading as="h1" size="h1" eyebrow={t("eyebrow")} tone="dark" align="center">
          {t("title")}
        </Heading>
        <p className="mx-auto max-w-lg text-[var(--ink-on-dark-muted)]">
          {t("body")}
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[var(--radius-xs)] bg-[var(--gold-500)] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--navy-950)] hover:bg-[var(--gold-200)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t("cta")}</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
