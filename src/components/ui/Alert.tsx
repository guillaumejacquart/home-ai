import type { ReactNode } from "react";

export type AlertVariant = "danger" | "success" | "info";

const VARIANTS: Record<AlertVariant, string> = {
  danger: "border-danger bg-danger-soft text-danger",
  success: "border-ok bg-ok-soft text-ok",
  info: "border-brand bg-brand-soft text-brand",
};

/**
 * Message banner. `role="alert"` for errors (announced immediately),
 * `role="status"` for everything else (announced without interrupting).
 */
export function Alert({
  variant = "danger",
  className = "",
  children,
}: {
  variant?: AlertVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      role={variant === "danger" ? "alert" : "status"}
      className={`rounded-lg border px-4 py-2 text-sm ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
