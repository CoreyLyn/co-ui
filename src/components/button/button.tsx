import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border px-3",
    "whitespace-nowrap select-none",
    "focus-visible:outline-2 focus-visible:outline-accent",
    "disabled:cursor-default disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default: "border-border bg-canvas text-fg focus-visible:-outline-offset-1 enabled:hover:bg-surface",
        // 实心按钮的焦点环画在外侧，否则会和同色的边框重叠看不见。
        primary:
          "border-accent bg-accent text-accent-fg focus-visible:outline-offset-1 enabled:hover:bg-accent-strong",
        danger:
          "border-danger bg-danger text-canvas focus-visible:outline-offset-1 focus-visible:outline-danger enabled:hover:bg-danger/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** 把样式交给唯一的子元素（例如链接）渲染，而不是渲染 `<button>`。 */
    asChild?: boolean;
  };

export function Button({ className, variant, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      type={asChild ? type : (type ?? "button")}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
