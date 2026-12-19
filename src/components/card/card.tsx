import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const cardVariants = cva("rounded-xl border px-3.5 py-2.5", {
  variants: {
    tone: {
      default: "border-line bg-canvas",
      muted: "border-transparent bg-surface",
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
  return <div data-slot="card" data-tone={tone ?? "default"} className={cn(cardVariants({ tone }), className)} {...props} />;
}
