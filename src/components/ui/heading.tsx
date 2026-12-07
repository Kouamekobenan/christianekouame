import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface HeadingProps {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "display" | "h1" | "h2" | "h3";
  eyebrow?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  children: ReactNode;
}

export function Heading({
  as: Tag = "h2",
  size = "h2",
  eyebrow,
  tone = "light",
  align = "left",
  className,
  children,
}: HeadingProps) {
  const sizeClass =
    size === "display"
      ? "text-[length:var(--text-display)] leading-[1.06]"
      : size === "h1"
        ? "text-[length:var(--text-h1)] leading-[1.1]"
        : size === "h2"
          ? "text-[length:var(--text-h2)] leading-[1.14]"
          : "text-[length:var(--text-h3)] leading-[1.22]";

  return (
    <div
      className={cn(
        align === "center" && "text-center flex flex-col items-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow mb-4 inline-flex items-center gap-3",
            tone === "dark"
              ? "text-[var(--gold-500)]"
              : "text-[var(--gold-700)]"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-px w-8",
              tone === "dark" ? "bg-[var(--gold-500)]" : "bg-[var(--gold-700)]"
            )}
          />
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={cn(
          "font-serif font-medium tracking-[-0.015em]",
          sizeClass,
          tone === "dark" ? "text-[var(--ivory-100)]" : "text-[var(--navy-900)]"
        )}
      >
        {children}
      </Tag>
    </div>
  );
}
