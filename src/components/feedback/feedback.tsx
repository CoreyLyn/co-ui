import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Card, type CardProps } from "../card/card";

export type BannerProps = Omit<CardProps, "title" | "children"> & {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};
export type EmptyStateProps = BannerProps;

function Feedback({ title, description, actions, className, ...props }: BannerProps) {
  return (
    <Card className={cn("flex flex-col items-start gap-2 wrap-anywhere", className)} {...props}>
      {title != null && <div data-slot="feedback-title" className="font-semibold">{title}</div>}
      {description != null && <div data-slot="feedback-description">{description}</div>}
      {actions != null && <div data-slot="feedback-actions" className="flex flex-wrap gap-2">{actions}</div>}
    </Card>
  );
}

export function EmptyState({ className, ...props }: EmptyStateProps) {
  return <Feedback data-slot="empty-state" tone="muted" className={cn("gap-3 p-5", className)} {...props} />;
}

export function Banner({ className, ...props }: BannerProps) {
  return <Feedback data-slot="banner" tone="warning" className={cn("py-3.5", className)} {...props} />;
}
