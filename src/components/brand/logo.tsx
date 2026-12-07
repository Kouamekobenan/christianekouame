import { Monogram } from "./monogram";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "horizontal" | "monogram";
  tone?: "dark" | "light";
  animated?: boolean;
  className?: string;
}

export function Logo({
  variant = "horizontal",
  tone = "dark",
  animated = false,
  className,
}: LogoProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5 sm:gap-3.5 select-none", className)}
      aria-label={`${siteConfig.brandName} — ${siteConfig.shortName}`}
    >
      <Monogram
        size={variant === "monogram" ? 38 : 34}
        tone={tone === "dark" ? "gold" : "dark"}
        animated={animated}
        className="w-8 h-8 sm:w-9 sm:h-9"
      />
      {variant === "horizontal" ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif text-sm sm:text-base font-medium tracking-[0.12em] sm:tracking-[0.14em]",
              tone === "dark"
                ? "text-[var(--ivory-100)]"
                : "text-[var(--navy-900)]"
            )}
          >
            {siteConfig.brandName}
          </span>
          <span
            className={cn(
              "hidden sm:block mt-1 font-sans text-[9px] font-semibold uppercase tracking-[0.24em]",
              tone === "dark"
                ? "text-[var(--gold-500)]"
                : "text-[var(--gold-700)]"
            )}
          >
            {siteConfig.shortName} • PAYROLL ADVISORY
          </span>
        </span>
      ) : null}
    </span>
  );
}
