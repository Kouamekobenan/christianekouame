import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "dark" | "light" | "gold";
}

export function Badge({
  tone = "light",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-xs)] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em]",
        tone === "dark" &&
          "border border-[var(--border-dark-strong)] bg-[var(--navy-800)] text-[var(--gold-200)]",
        tone === "light" &&
          "border border-[var(--border-light)] bg-[var(--ivory-50)] text-[var(--navy-900)]",
        tone === "gold" &&
          "border border-[var(--gold-500)] bg-[var(--gold-500)] text-[var(--navy-950)]",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
