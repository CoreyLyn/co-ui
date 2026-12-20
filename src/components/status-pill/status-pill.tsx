import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { cva, type VariantProps } from "class-variance-authority";
export const statusPillVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border whitespace-nowrap font-medium",
  {
    variants: {
      size: { sm: "px-2 py-0.5 text-xs", md: "px-2.5 py-1 text-sm" },
      tone: {
        default: "bg-surface border-border text-fg-muted",
        accent: "bg-accent-soft border-accent/25 text-accent-strong",
        success: "bg-success-soft border-success-line text-success",
        warning: "bg-warning-soft border-warning-line text-warning",
        danger: "bg-danger-soft border-danger-line text-danger",
        info: "bg-info-soft border-info-line text-info",
      },
    },
    defaultVariants: { size: "md", tone: "default" },
  },
);
export type StatusPillProps = ComponentProps<"span"> &
  VariantProps<typeof statusPillVariants> & { pulse?: boolean; meta?: ReactNode; icon?: ReactNode };
export function StatusPill({
  tone = "default",
  size = "md",
  pulse,
  icon,
  meta,
  className,
  children,
  ...props
}: StatusPillProps) {
  return (
    <span
      data-slot="status-pill"
      data-tone={tone}
      className={cn(statusPillVariants({ tone, size }), className)}
      {...props}
    >
      {icon ?? (
        <span
          aria-hidden="true"
          data-pulse={pulse || undefined}
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
      )}
      {children}
      {meta != null && (
        <span className="border-s border-current/25 ps-1.5 font-mono text-xs font-normal">{meta}</span>
      )}
    </span>
  );
}
