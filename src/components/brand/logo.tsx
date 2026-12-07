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
      className={cn("inline-flex items-center gap-3.5 select-none", className)}
      aria-label={`${siteConfig.brandName} — ${siteConfig.shortName}`}
    >
      <Monogram
        size={variant === "monogram" ? 42 : 40}
        tone={tone === "dark" ? "gold" : "dark"}
        animated={animated}
      />
      {variant === "horizontal" ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif text-base sm:text-lg font-medium tracking-[0.14em]",
              tone === "dark"
                ? "text-[var(--ivory-100)]"
                : "text-[var(--navy-900)]"
            )}
          >
            {siteConfig.brandName}
          </span>
          <span
            className={cn(
              "mt-1 font-sans text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.26em]",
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
