"use client";

import { useLocale } from "next-intl";
import { motion } from "motion/react";
import { usePathname, useRouter, routing } from "@/i18n/routing";
import { MOTION_EASE } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  tone?: "dark" | "light";
  className?: string;
}

export function LanguageSwitcher({
  tone = "dark",
  className,
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = (nextLocale: "fr" | "en") => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-[var(--radius-xs)] border p-0.5",
        tone === "dark"
          ? "border-[var(--border-dark-strong)] bg-[var(--navy-950)]/60"
          : "border-[var(--border-light-strong)] bg-[var(--ivory-200)]/60",
        className
      )}
    >
      {routing.locales.map((loc) => {
        const active = loc === locale;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => handleSwitch(loc)}
            aria-pressed={active}
            className={cn(
              "relative px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer",
              active
                ? "text-[var(--navy-950)]"
                : tone === "dark"
                  ? "text-[var(--ivory-100)]/75 hover:text-[var(--gold-200)]"
                  : "text-[var(--navy-900)]/70 hover:text-[var(--navy-900)]"
            )}
          >
            {active ? (
              <motion.span
                layoutId="ck-lang-pill"
                transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
                className="absolute inset-0 rounded-[1px] bg-[var(--gold-500)]"
              />
            ) : null}
            <span className="relative z-10">{loc}</span>
          </button>
        );
      })}
    </div>
  );
}
