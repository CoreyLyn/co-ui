import { createContext, useContext, useState, type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import type { AccessibleName } from "../../lib/accessible-name";
import { cva } from "class-variance-authority";
import { type Selection, useSelection } from "../../lib/selection";
import { focusRing } from "../../lib/focus";

export type ToggleButtonProps = Omit<ComponentProps<"button">, "value"> & {
  /** 受控按下状态（独立使用时生效） */
  pressed?: boolean;
  /** 非受控初始按下状态 */
  defaultPressed?: boolean;
  /** 状态变更回调（独立使用时触发） */
  onPressedChange?: (pressed: boolean) => void;
  /** 在 ToggleButtonGroup 中使用的唯一值 */
  value?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "ghost";
};

export type ToggleButtonGroupProps = Omit<ComponentProps<"div">, "defaultValue"> &
  AccessibleName &
  Selection & {
    size?: "sm" | "md" | "lg";
    variant?: "default" | "ghost";
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
    /** 单选模式下是否允许取消全部选中，默认 true */
    allowEmpty?: boolean;
  };
const Group = createContext<
  | (Pick<ToggleButtonGroupProps, "size" | "variant" | "disabled"> & {
      selected: string[];
      toggle: (key: string) => void;
    })
  | null
>(null);

export const toggleButtonVariants = cva(
  [
    "inline-flex items-center justify-center rounded-md border font-medium disabled:opacity-50 focus-visible:z-20",
    focusRing,
  ],
  {
    variants: {
      size: { sm: "h-6.5 px-2 text-sm gap-1.5", md: "h-7.5 px-3 text-base gap-2", lg: "h-9 px-4 text-lg gap-2" },
      variant: { default: "", ghost: "border-transparent" },
      pressed: { true: "z-10" },
    },
    compoundVariants: [
      { variant: "default", pressed: false, class: "border-border bg-canvas text-fg enabled:hover:bg-surface" },
      { variant: "default", pressed: true, class: "border-accent bg-accent-soft text-accent-strong" },
      {
        variant: "ghost",
        pressed: false,
        class: "bg-transparent text-fg-muted enabled:hover:bg-hover enabled:hover:text-fg",
      },
      { variant: "ghost", pressed: true, class: "bg-selected text-fg" },
    ],
    defaultVariants: { size: "md", variant: "default", pressed: false },
  },
);

export function ToggleButton({
  value,
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  disabled,
  className,
  ...props
}: ToggleButtonProps) {
  const group = useContext(Group);
  const [local, set] = useState(defaultPressed);
  const { size = group?.size ?? "md", variant = group?.variant ?? "default", ...rest } = props;
  const active = group && value !== undefined ? group.selected.includes(value) : (pressed ?? local);
  return (
    <button
      type="button"
      {...rest}
      value={value}
      disabled={disabled || group?.disabled}
      data-slot="toggle-button"
      data-size={size}
      data-variant={variant}
      data-state={active ? "on" : "off"}
      aria-pressed={active}
      className={cn(toggleButtonVariants({ size, variant, pressed: active }), className)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (group && value !== undefined) return group.toggle(value);
        if (pressed === undefined) set(!active);
        onPressedChange?.(!active);
      }}
    />
  );
}

export function ToggleButtonGroup(props: ToggleButtonGroupProps) {
  const { selected, choose, multiple, rest } = useSelection(props);
  const {
    size = "md",
    variant = "default",
    disabled,
    orientation = "horizontal",
    allowEmpty = true,
    className,
    onKeyDown,
    ...attrs
  } = rest;
  const vertical = orientation === "vertical";
  function toggle(key: string) {
    if (!multiple && selected.includes(key)) {
      if (allowEmpty) choose(null);
    } else choose(key);
  }
  return (
    <Group value={{ selected, toggle, size, variant, disabled }}>
      <div
        {...attrs}
        role="group"
        data-slot="toggle-button-group"
        data-orientation={orientation}
        data-size={size}
        data-variant={variant}
        className={cn(
          "inline-flex items-stretch",
          vertical && "flex-col",
          variant === "ghost"
            ? "rounded-lg border border-line bg-surface p-0.5 gap-0.5"
            : vertical
              ? "*:not-first:-mt-px *:not-first:rounded-t-none *:not-last:rounded-b-none"
              : "*:not-first:-ms-px *:not-first:rounded-s-none *:not-last:rounded-e-none",
          className,
        )}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          const buttons = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>('button[data-slot="toggle-button"]:enabled'),
          );
          const i = buttons.indexOf(e.target as HTMLButtonElement);
          if (i < 0) return;
          const keys: Record<string, number> = {
            Home: 0,
            End: buttons.length - 1,
            [vertical ? "ArrowUp" : "ArrowLeft"]: i - 1,
            [vertical ? "ArrowDown" : "ArrowRight"]: i + 1,
          };
          if (!Object.hasOwn(keys, e.key)) return;
          e.preventDefault();
          buttons[(keys[e.key]! + buttons.length) % buttons.length]?.focus();
        }}
      />
    </Group>
  );
}
