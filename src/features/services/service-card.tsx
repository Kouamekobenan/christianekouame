import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import type { ServiceOffering } from "@/content/services";
import type { Locale } from "@/config/site";

interface ServiceCardProps {
  service: ServiceOffering;
  locale: Locale;
  ctaLabel: string;
}

export function ServiceCard({ service, locale, ctaLabel }: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-700)]/60 hover:shadow-lg hover:shadow-[var(--navy-900)]/5">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-[var(--gold-500)] transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-sans text-xs font-semibold tracking-[0.22em] text-[var(--gold-700)]">
            OFFRE {service.code}
          </span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--charcoal-600)]">
            {service.idealFor[locale].split(",")[0]}
          </span>
        </div>

        <h2 className="font-serif text-3xl text-[var(--navy-900)] group-hover:text-[var(--gold-700)] transition-colors">
          <Link href={`/services/${service.slug}`}>{service.name}</Link>
        </h2>

        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy-600)]">
          {service.shortTagline[locale]}
        </p>

        <p className="text-sm sm:text-base leading-relaxed text-[var(--charcoal-700)]">
          {service.summary[locale]}
        </p>
      </div>

      <div className="mt-8 pt-5 border-t border-[var(--border-light)] flex items-center justify-between">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--navy-900)] group-hover:text-[var(--gold-700)] transition-colors"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
