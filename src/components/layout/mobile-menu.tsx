"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "./language-switcher";
import { MOTION_EASE } from "@/lib/motion-presets";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const t = useTranslations("nav");

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          initial={{ opacity: 0, y: "-4%" }}
          animate={{ opacity: 1, y: "0%" }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[var(--navy-950)] text-[var(--ivory-100)] px-6 py-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-dark)] pb-5">
            <Link href="/" onClick={onClose}>
              <Logo variant="horizontal" tone="dark" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("closeMenu")}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border-dark-strong)] text-[var(--ivory-100)] hover:border-[var(--gold-500)] hover:text-[var(--gold-500)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-10 flex flex-col gap-5">
            {mainNavigation.map((item, idx) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.08 + idx * 0.05,
                  duration: 0.45,
                  ease: MOTION_EASE.editorial,
                }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-baseline justify-between border-b border-[var(--border-dark)]/60 pb-3 font-serif text-3xl text-[var(--ivory-100)] hover:text-[var(--gold-500)] transition-colors"
                >
                  <span>{t(item.key)}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[var(--gold-500)]/70">
                    0{idx + 1}
                  </span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="space-y-6 border-t border-[var(--border-dark)] pt-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-[var(--gold-500)]">
                {siteConfig.regionsLabel}
              </span>
              <LanguageSwitcher tone="dark" />
            </div>
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-xs)] bg-[var(--gold-500)] px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--navy-950)] hover:bg-[var(--gold-200)] transition-colors"
            >
              <span>{t("bookCall")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
