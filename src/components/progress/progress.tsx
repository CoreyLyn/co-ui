import type { ComponentProps } from "react";
import type { AccessibleName } from "../../lib/accessible-name";
import { cn } from "../../lib/cn";

export type ProgressProps = Omit<ComponentProps<"div">, "children"> &
  AccessibleName & {
    size?: "sm" | "md" | "lg";
    value?: number;
    max?: number;
    tone?: "neutral" | "warning" | "accent" | "danger" | "success" | "info";
  };

export function Progress({ size = "md", value, max = 100, tone = "accent", className, ...props }: ProgressProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const current = value === undefined || Number.isNaN(value) ? undefined : Math.min(limit, Math.max(0, value));
  return (
    <div
      {...props}
      data-slot="progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={current}
      className={cn(
        { sm: "h-1", md: "h-1.5", lg: "h-2" }[size],
        "w-full overflow-hidden rounded-full bg-selected",
        className,
      )}
    >
      <div
        data-slot="progress-indicator"
        className={cn(
          "h-full rounded-full",
          {
            warning: "bg-warning",
            neutral: "bg-fg-muted",
            accent: "bg-accent",
            danger: "bg-danger",
            success: "bg-success",
            info: "bg-info",
          }[tone],
          current === undefined && "mx-auto w-1/3",
        )}
        style={current === undefined ? undefined : { width: `${(current / limit) * 100}%` }}
      />
    </div>
  );
}
