import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: readonly string[];
  tone?: "dark" | "light";
  className?: string;
}

export function Marquee({ items, tone = "dark", className }: MarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-label={items.join(" • ")}
      className={cn(
        "relative w-full overflow-hidden border-y py-2.5 sm:py-3 select-none",
        tone === "dark"
          ? "border-[var(--border-dark)] bg-[var(--navy-950)] text-[var(--gold-200)]"
          : "border-[var(--border-light)] bg-[var(--ivory-200)] text-[var(--navy-900)]",
        className
      )}
    >
      <div className="animate-marquee flex items-center gap-6 sm:gap-10">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            aria-hidden={idx >= items.length}
            className="inline-flex items-center gap-6 sm:gap-10 font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.26em] whitespace-nowrap"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-[var(--gold-500)]"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
