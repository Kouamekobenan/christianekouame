import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2.5 whitespace-nowrap",
    "font-sans text-xs font-semibold uppercase tracking-[0.18em]",
    "transition-all duration-300 ease-out rounded-[var(--radius-xs)]",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--gold-500)]",
    "disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--gold-500)] text-[var(--navy-950)] hover:bg-[var(--gold-200)] border border-[var(--gold-500)]",
        secondary:
          "bg-[var(--navy-900)] text-[var(--ivory-100)] hover:bg-[var(--navy-800)] border border-[var(--navy-900)]",
        outlineDark:
          "bg-transparent text-[var(--ivory-100)] border border-[var(--border-dark-strong)] hover:border-[var(--gold-500)] hover:text-[var(--gold-200)]",
        outlineLight:
          "bg-transparent text-[var(--navy-900)] border border-[var(--border-light-strong)] hover:border-[var(--navy-900)] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-100)]",
        ghost:
          "bg-transparent text-current hover:text-[var(--gold-500)] px-0",
      },
      size: {
        sm: "h-10 px-5 text-[11px]",
        md: "h-12 px-7 text-xs",
        lg: "h-14 px-9 text-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
