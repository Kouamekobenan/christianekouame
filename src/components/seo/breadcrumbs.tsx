import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
  className?: string;
}

export function Breadcrumbs({
  items,
  tone = "dark",
  className,
}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6", className)}>
      <ol className="flex flex-wrap items-center gap-2 font-sans text-xs tracking-[0.12em] uppercase">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    tone === "dark"
                      ? "text-[var(--ink-on-dark-muted)] hover:text-[var(--gold-500)]"
                      : "text-[var(--charcoal-600)] hover:text-[var(--navy-900)]"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    tone === "dark"
                      ? "text-[var(--gold-200)]"
                      : "text-[var(--navy-900)] font-semibold"
                  )}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <ChevronRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 opacity-50"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
