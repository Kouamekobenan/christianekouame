import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

const baseFieldClass = [
  "w-full rounded-[var(--radius-xs)] border border-[var(--border-light-strong)]",
  "bg-[var(--ivory-50)] px-4 py-3 text-sm text-[var(--navy-900)]",
  "placeholder:text-[var(--charcoal-600)]/70",
  "transition-colors duration-200",
  "focus:border-[var(--navy-900)] focus:outline-none focus:ring-2 focus:ring-[var(--gold-500)]/40",
  "aria-[invalid=true]:border-red-700",
];

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(baseFieldClass, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(baseFieldClass, "min-h-[140px] resize-y", className)}
      {...props}
    />
  );
}

export function Select({
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(baseFieldClass, className)} {...props} />;
}
