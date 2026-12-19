import { Children, cloneElement, isValidElement, type ComponentProps, type SyntheticEvent } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";

export type LinkProps = ComponentProps<"a"> & {
  variant?: "default" | "accent" | "muted";
  underline?: "hover" | "always" | "none";
  asChild?: boolean;
  disabled?: boolean;
};

function block(event: SyntheticEvent) {
  event.preventDefault();
  event.stopPropagation();
}

export function Link({
  variant = "default",
  underline = "hover",
  disabled = false,
  asChild = false,
  children,
  className,
  ...props
}: LinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  const inactive = disabled
    ? {
        href: undefined,
        role: "link",
        "aria-disabled": true,
        tabIndex: -1,
        onClick: block,
        onClickCapture: block,
        onAuxClick: block,
      }
    : undefined;
  // Slot 优先调用子元素事件，禁用时也要移除子元素自己的目标和处理函数。
  const child = disabled && asChild ? Children.only(children) : children;
  return (
    <Comp
      {...props}
      {...inactive}
      data-slot="link"
      className={cn(
        "rounded-xs underline-offset-2 outline-offset-2",
        focusRing,
        { default: "text-fg", accent: "text-accent-strong", muted: "text-fg-muted" }[variant],
        underline === "always" && "underline",
        !disabled && underline === "hover" && "hover:underline focus-visible:underline",
        disabled && "cursor-default opacity-50",
        className,
      )}
    >
      {disabled && asChild && isValidElement<ComponentProps<"a">>(child)
        ? cloneElement(child, inactive)
        : child}
    </Comp>
  );
}
