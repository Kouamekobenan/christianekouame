"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-[var(--navy-900)] text-[var(--ivory-100)] py-28">
      <Container size="narrow" className="text-center space-y-6">
        <Heading as="h1" size="h2" eyebrow={t("eyebrow")} tone="dark" align="center">
          {t("title")}
        </Heading>
        <p className="mx-auto max-w-lg text-[var(--ink-on-dark-muted)]">
          {t("body")}
        </p>
        <div className="pt-4">
          <Button variant="primary" onClick={reset}>
            {t("retry")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
