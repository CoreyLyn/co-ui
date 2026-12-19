import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const badgeVariants = cva("inline-block min-w-5 rounded-sm text-center whitespace-nowrap", {
  variants: {
    size: { sm: "px-1 text-xs leading-4", md: "px-1.5 text-sm leading-4.5", lg: "px-2 text-md leading-5.5" },
    variant: {
      warning: "bg-warning-soft text-warning",
      default: "bg-badge text-badge-fg",
      accent: "bg-accent-soft text-accent-strong",
      success: "bg-success-soft text-success",
      info: "bg-info-soft text-info",
      danger: "bg-danger-soft text-danger",
      muted: "bg-hover text-fg-muted",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "default",
  },
});

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

/** 计数或简短标签。 */
export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}
