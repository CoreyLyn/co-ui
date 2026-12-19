import { Spinner } from "../spinner/spinner";
import { cloneElement, isValidElement, type ReactNode, type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border",
    "whitespace-nowrap select-none",
    focusRing,
  ],
  {
    variants: {
      loading: {
        true: "cursor-progress gap-1",
        false: "gap-2 aria-busy:cursor-progress aria-busy:border-dashed disabled:cursor-default disabled:opacity-50",
      },
      size: { sm: "h-6.5 px-2 text-sm", md: "h-7.5 px-3", lg: "h-9 px-4 text-lg" },
      variant: {
        ghost:
          "border-transparent bg-transparent text-fg-muted enabled:hover:bg-hover enabled:hover:text-fg aria-pressed:bg-selected",
        default: [
          "border-border bg-canvas text-fg focus-visible:-outline-offset-1 enabled:hover:bg-surface",
          "aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent-strong",
          "aria-pressed:enabled:hover:bg-accent-soft aria-pressed:enabled:hover:text-accent-strong",
        ],
        // 实心按钮的焦点环画在外侧，否则会和同色的边框重叠看不见。
        primary:
          "border-accent bg-accent text-accent-fg focus-visible:outline-offset-1 enabled:hover:bg-accent-strong aria-pressed:bg-accent-strong aria-pressed:border-accent-strong",
        danger:
          "border-danger bg-danger text-canvas focus-visible:outline-offset-1 focus-visible:outline-danger enabled:hover:bg-danger/90 aria-pressed:bg-danger-pressed aria-pressed:enabled:hover:bg-danger-pressed",
      },
    },
    compoundVariants: [
      { loading: false, variant: "default", class: "aria-busy:border-fg-muted" },
      { loading: false, variant: ["primary", "danger"], class: "aria-busy:border-current/75" },
      { loading: false, variant: "primary", class: "aria-pressed:aria-busy:border-current/75" },
    ],
    defaultVariants: {
      loading: false,
      size: "md",
      variant: "default",
    },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** 把样式交给唯一的子元素（例如链接）渲染，而不是渲染 `<button>`。 */
    asChild?: boolean;
    /** 显式传入布尔值时，预留加载图标的宽度。 */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  loading,
  children,
  asChild = false,
  type,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  const visualSize = size ?? "md";
  const busyContent = (label: ReactNode) => (
    <>
      <Spinner size={visualSize} />
      {label}
    </>
  );
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      type={asChild ? type : (type ?? "button")}
      className={cn(
        buttonVariants({ variant, size, loading }),
        // 两侧内边距之差合计为 Spinner 宽度加一格间距。
        loading === false && { sm: "px-3", md: "px-4.5", lg: "px-5.5" }[visualSize],
        loading && { sm: "px-1", md: "px-2", lg: "px-2" }[visualSize],
        className,
      )}
      {...props}
      disabled={loading || props.disabled}
      aria-busy={loading || props["aria-busy"]}
      aria-disabled={loading || props["aria-disabled"]}
      onClickCapture={
        loading
          ? (event) => {
              event.preventDefault();
              event.stopPropagation();
            }
          : props.onClickCapture
      }
    >
      {!loading
        ? children
        : asChild && isValidElement<{ children?: ReactNode }>(children)
          ? cloneElement(children, {}, busyContent(children.props.children))
          : busyContent(children)}
    </Comp>
  );
}
