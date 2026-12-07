"use client";

import { Calendar, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site";

/**
 * Provider-agnostic booking embed (supports Cal.com and Calendly via env vars).
 */
export function BookingEmbed() {
  const t = useTranslations("contactPage");
  const { provider, url } = siteConfig.booking;

  const iframeSrc =
    provider === "cal"
      ? `${url}${url.includes("?") ? "&" : "?"}embed=true&theme=light`
      : `${url}${url.includes("?") ? "&" : "?"}hide_gdpr_banner=1`;

  return (
    <div className="rounded-[var(--radius-sm)] border border-[var(--border-dark)] bg-[var(--navy-900)] text-[var(--ivory-100)] p-7 sm:p-8 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="eyebrow text-[var(--gold-500)] inline-flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>{provider === "cal" ? "Cal.com" : "Calendly"}</span>
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ivory-100)]">
            {t("bookingTitle")}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
            {t("bookingSubtitle")}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-xs)] border border-[var(--border-dark)] bg-[var(--ivory-50)]">
        <iframe
          src={iframeSrc}
          title={t("bookingTitle")}
          loading="lazy"
          className="h-[460px] w-full border-0"
        />
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-200)] hover:text-[var(--gold-500)] transition-colors"
      >
        <span>{t("openBookingExternal")}</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
