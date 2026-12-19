import { type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Slot } from "radix-ui";
import { cva } from "class-variance-authority";

export type SurfaceLevel = "canvas" | "default" | "secondary" | "overlay" | "transparent";

export type SurfaceProps = ComponentProps<"div"> & {
  /** 表面层级，默认 "default" */
  level?: SurfaceLevel;
  /** 是否显示边框，默认 false */
  bordered?: boolean;
  /** 是否启用层级阴影，默认 false */
  elevated?: boolean;
  /** 将样式委托给唯一子元素（如 section / aside / main） */
  asChild?: boolean;
};

export const surfaceVariants = cva("rounded-lg text-fg", {
  variants: {
    level: {
      canvas: "bg-canvas",
      default: "bg-surface",
      secondary: "bg-surface-secondary",
      overlay: "bg-overlay",
      transparent: "bg-transparent",
    },
    bordered: { true: "border border-line" },
    elevated: { true: "shadow-surface" },
  },
  compoundVariants: [
    { level: ["secondary", "overlay"], bordered: true, class: "border-border" },
    { level: "overlay", elevated: true, class: "shadow-overlay" },
    { level: "transparent", elevated: true, class: "shadow-none" },
  ],
  defaultVariants: { level: "default" },
});

export function Surface({ asChild, level = "default", bordered, elevated, className, ...props }: SurfaceProps) {
  const Root = asChild ? Slot.Root : "div";
  return (
    <Root
      data-slot="surface"
      data-level={level}
      data-bordered={bordered || undefined}
      data-elevated={elevated || undefined}
      className={cn(surfaceVariants({ level, bordered, elevated }), className)}
      {...props}
    />
  );
}
