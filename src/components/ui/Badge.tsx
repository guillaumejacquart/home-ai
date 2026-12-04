import type { HTMLAttributes } from "react";

export type BadgeVariant = "default" | "success" | "danger" | "neutral";

const VARIANTS: Record<BadgeVariant, string> = {
  default: "bg-brand-soft text-brand",
  success: "bg-ok-soft text-ok",
  danger: "bg-danger-soft text-danger",
  neutral: "bg-surface text-muted",
};

export function Badge({
  variant = "default",
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}