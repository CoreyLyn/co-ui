import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const cardVariants = cva("rounded-xl border px-3.5 py-2.5", {
  variants: {
    tone: {
      default: "border-line bg-canvas",
      muted: "border-transparent bg-surface",
      success: "border-success-line bg-success-soft text-success",
      info: "border-info-line bg-info-soft text-info",
      danger: "border-danger-line bg-danger-soft",
      warning: "border-warning-line bg-warning-soft",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

export type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;

/** 带圆角和内边距的容器。内部排版交给使用者。 */
export function Card({ className, tone, ...props }: CardProps) {
  return (
    <div data-slot="card" data-tone={tone ?? "default"} className={cn(cardVariants({ tone }), className)} {...props} />
  );
}

export type CardHeaderProps = ComponentProps<"div">;

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div data-slot="card-header" className={cn("flex flex-col gap-1", className)} {...props} />;
}

export type CardTitleProps = ComponentProps<"h3">;

export function CardTitle({ className, ...props }: CardTitleProps) {
  return <h3 data-slot="card-title" className={cn("text-lg leading-snug font-semibold", className)} {...props} />;
}

export type CardDescriptionProps = ComponentProps<"p">;

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <p data-slot="card-description" className={cn("text-md text-fg-muted", className)} {...props} />;
}

export type CardContentProps = ComponentProps<"div">;

export function CardContent({ className, ...props }: CardContentProps) {
  return <div data-slot="card-content" className={cn("py-3", className)} {...props} />;
}

export type CardFooterProps = ComponentProps<"div">;

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div data-slot="card-footer" className={cn("flex flex-wrap items-center gap-2", className)} {...props} />;
}
