"use client";

import { useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { mainNavigation } from "@/config/navigation";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { direction, scrolled } = useScrollDirection();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out",
          direction === "down" && !mobileOpen
            ? "-translate-y-full"
            : "translate-y-0",
          scrolled
            ? "bg-[var(--navy-900)]/95 backdrop-blur-md border-b border-[var(--border-dark)] py-2.5 shadow-lg shadow-[var(--navy-950)]/20"
            : "bg-[var(--navy-900)]/75 backdrop-blur-sm border-b border-[var(--border-dark)]/40 py-2.5 sm:py-3.5"
        )}
      >
        <Container className="flex items-center justify-between gap-6">
          <Link
            href="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold-500)]"
          >
            <Logo variant="horizontal" tone="dark" animated />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {mainNavigation.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative py-1 font-sans text-xs font-medium uppercase tracking-[0.18em] transition-colors",
                    active
                      ? "text-[var(--gold-500)]"
                      : "text-[var(--ivory-100)]/85 hover:text-[var(--ivory-100)]"
                  )}
                >
                  <span>{t(item.key)}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-0 left-0 h-px w-full origin-left bg-[var(--gold-500)] transition-transform duration-300 ease-out",
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher tone="dark" />
            <Link
              href="/contact"
              className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-xs)] border border-[var(--gold-500)] bg-[var(--gold-500)] px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--navy-950)] hover:bg-[var(--gold-200)] transition-colors"
            >
              <span>{t("bookCall")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LanguageSwitcher tone="dark" />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border-dark-strong)] text-[var(--ivory-100)] hover:border-[var(--gold-500)] hover:text-[var(--gold-500)] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
