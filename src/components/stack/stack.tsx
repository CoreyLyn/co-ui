import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn";

const gaps = { none: "gap-0", xs: "gap-1", sm: "gap-2", md: "gap-3", lg: "gap-4", xl: "gap-6" };
const alignment = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};
const distribution = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

export type StackProps = ComponentProps<"div"> & {
  /** 相邻子项间距 */
  gap?: keyof typeof gaps;
  /** 交叉轴对齐 */
  align?: keyof typeof alignment;
  /** 主轴分布 */
  justify?: keyof typeof distribution;
  asChild?: boolean;
};

export function Stack({
  gap = "md", align = "stretch", justify = "start", asChild = false, className, ...props
}: StackProps) {
  const Root = asChild ? Slot.Root : "div";
  return (
    <Root
      data-slot="stack"
      className={cn("flex flex-col", gaps[gap], alignment[align], distribution[justify], className)}
      {...props}
    />
  );
}

export type InlineProps = StackProps & {
  /** 空间不足时允许换行 */
  wrap?: boolean;
};

export function Inline({
  gap = "sm", align = "center", justify = "start", wrap = true, asChild = false, className, ...props
}: InlineProps) {
  const Root = asChild ? Slot.Root : "div";
  return (
    <Root
      data-slot="inline"
      className={cn(
        "flex", wrap ? "flex-wrap" : "flex-nowrap",
        gaps[gap], alignment[align], distribution[justify], className,
      )}
      {...props}
    />
  );
}
