import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      "bg-[var(--color-gold-500)] text-[var(--color-ink-950)] hover:bg-[var(--color-gold-400)] shadow-[0_8px_30px_rgba(217,165,70,0.28)]",
    secondary:
      "bg-transparent text-[var(--color-text-100)] border border-[var(--color-gold-500)] hover:bg-[rgba(217,165,70,0.12)]",
    ghost:
      "bg-transparent text-[var(--color-text-200)] hover:text-[var(--color-text-100)] hover:bg-[rgba(255,255,255,0.08)]",
  };

  const sizeStyles: Record<ButtonSize, string> = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-sm",
    lg: "h-12 px-7 text-base",
  };

  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold tracking-[0.02em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold-500)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-950)]",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );
}
