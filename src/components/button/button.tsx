import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border px-3",
    "whitespace-nowrap select-none",
    focusRing,
    "aria-busy:cursor-progress aria-busy:border-dashed",
    "disabled:cursor-default disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default: [
          "border-border bg-canvas text-fg focus-visible:-outline-offset-1 enabled:hover:bg-surface",
          "aria-busy:border-fg-muted aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent-strong",
          "aria-pressed:enabled:hover:bg-accent-soft aria-pressed:enabled:hover:text-accent-strong",
        ],
        // 实心按钮的焦点环画在外侧，否则会和同色的边框重叠看不见。
        primary:
          "border-accent bg-accent text-accent-fg focus-visible:outline-offset-1 enabled:hover:bg-accent-strong aria-busy:border-current/75 aria-pressed:bg-accent-strong aria-pressed:border-accent-strong aria-pressed:aria-busy:border-current/75",
        danger:
          "border-danger bg-danger text-canvas focus-visible:outline-offset-1 focus-visible:outline-danger enabled:hover:bg-danger/90 aria-busy:border-current/75 aria-pressed:bg-danger-pressed aria-pressed:enabled:hover:bg-danger-pressed",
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
