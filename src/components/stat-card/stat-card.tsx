import { type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Surface } from "../surface/surface";
export type StatCardProps = ComponentProps<"div">;
export function StatCard({ className, ...props }: StatCardProps) {
  return (
    <Surface
      bordered
      data-slot="stat-card"
      className={cn("flex min-w-0 flex-col gap-1.5 rounded-2xl p-4", className)}
      {...props}
    />
  );
}
export type StatCardValueProps = ComponentProps<"div"> & { size?: "sm" | "md" | "lg" };
export function StatCardValue({ size = "md", className, ...props }: StatCardValueProps) {
  return (
    <div
      data-slot="stat-card-value"
      className={cn(
        "flex flex-wrap items-baseline gap-2 font-semibold tabular-nums",
        { sm: "text-lg", md: "text-xl", lg: "text-2xl" }[size],
        className,
      )}
      {...props}
    />
  );
}
export type StatCardTrendProps = ComponentProps<"span"> & {
  tone?: "neutral" | "success" | "warning" | "danger";
};
export function StatCardTrend({ tone = "neutral", className, ...props }: StatCardTrendProps) {
  return (
    <span
      data-slot="stat-card-trend"
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium tabular-nums",
        { neutral: "text-fg-muted", success: "text-success", warning: "text-warning", danger: "text-danger" }[
          tone
        ],
        className,
      )}
      {...props}
    />
  );
}
export type StatCardLabelProps = ComponentProps<"div">;
export function StatCardLabel({ className, ...props }: StatCardLabelProps) {
  return (
    <div
      data-slot="stat-card-label"
      className={cn("flex items-center gap-2 text-md font-medium text-fg-muted", className)}
      {...props}
    />
  );
}

export type StatCardDescriptionProps = ComponentProps<"div">;
export function StatCardDescription({ className, ...props }: StatCardDescriptionProps) {
  return (
    <div data-slot="stat-card-description" className={cn("text-sm text-fg-muted", className)} {...props} />
  );
}
