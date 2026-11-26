import type { ReactNode } from "react";

type Variant = "neutral" | "success" | "warning" | "info";

const variants: Record<Variant, string> = {
  neutral: "bg-background text-muted shadow-(--neo-shadow-inset-sm)",
  success: "bg-secondary-soft text-[#0b7a6e]",
  warning: "bg-accent-soft text-[#8a5a00]",
  info: "bg-primary-soft text-primary",
};

export function Badge({
  children,
  variant = "neutral",
}: {
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
