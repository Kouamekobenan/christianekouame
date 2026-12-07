"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Linkedin, Mail, Phone } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/brand/logo";
import { Monogram } from "@/components/brand/monogram";
import { Signature } from "@/components/brand/signature";
import { mainNavigation, legalNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[var(--navy-950)] text-[var(--ivory-100)] border-t border-[var(--border-dark)]">
      {/* Large subtle watermark monogram revealed on scroll */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? undefined : { opacity: 0, scale: 0.94 }}
        whileInView={reduced ? undefined : { opacity: 0.06, scale: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 1.1, ease: MOTION_EASE.editorial }}
        className="pointer-events-none absolute -right-12 -bottom-12 opacity-[0.06]"
      >
        <Monogram size={380} tone="gold" />
      </motion.div>

      <Container className="relative z-10 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-6">
            <Logo variant="horizontal" tone="dark" />
            <p className="max-w-md font-serif text-xl italic text-[var(--gold-200)]">
              « {siteConfig.baseline} »
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              {t("summary")}
            </p>
            <p className="eyebrow text-[var(--gold-500)]">
              {siteConfig.regionsLabel}
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3 space-y-4">
            <p className="eyebrow text-[var(--gold-500)]">{t("navigationTitle")}</p>
            <ul className="space-y-3">
              {mainNavigation.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--ivory-100)]/80 hover:text-[var(--gold-500)] transition-colors"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[var(--ivory-100)]/80 hover:text-[var(--gold-500)] transition-colors"
                >
                  {tNav("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct contact column */}
          <div className="lg:col-span-4 space-y-4">
            <p className="eyebrow text-[var(--gold-500)]">{t("contactTitle")}</p>
            <ul className="space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[var(--gold-500)] shrink-0" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-[var(--ivory-100)] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[var(--gold-500)] shrink-0" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-[var(--ivory-100)] transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-[var(--gold-500)] shrink-0" />
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--ivory-100)] transition-colors"
                >
                  <span>{siteConfig.contact.linkedinLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[var(--radius-xs)] border border-[var(--gold-500)]/60 px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--gold-200)] hover:bg-[var(--gold-500)] hover:text-[var(--navy-950)] transition-colors"
              >
                <span>{t("cta")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--border-dark)] pt-8 space-y-6">
          <Signature tone="dark" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--ink-on-dark-muted)]">
            <p>
              © {year} {siteConfig.brandName} ({siteConfig.domain}).{" "}
              {t("rights")}
            </p>
            <div className="flex items-center gap-6">
              {legalNavigation.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="hover:text-[var(--gold-500)] transition-colors"
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
