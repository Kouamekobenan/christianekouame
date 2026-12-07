import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface SignatureProps {
  tone?: "dark" | "light";
  className?: string;
}

export function Signature({ tone = "dark", className }: SignatureProps) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em]",
        tone === "dark"
          ? "text-[var(--ink-on-dark-muted)]"
          : "text-[var(--charcoal-600)]",
        className
      )}
    >
      {siteConfig.signatureItems.map((item, idx) => (
        <li key={item} className="inline-flex items-center gap-4">
          <span>{item}</span>
          {idx < siteConfig.signatureItems.length - 1 ? (
            <span
              aria-hidden="true"
              className="inline-block h-3 w-px bg-[var(--gold-500)]/60"
            />
          ) : null}
        </li>
      ))}
    </ul>
  );
}
