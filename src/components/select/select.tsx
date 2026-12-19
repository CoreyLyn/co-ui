import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../icon/icon";
import { fieldClassName, fieldSizes, type FieldSize } from "../input/input";

export type SelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: FieldSize | number;
  readOnly?: boolean;
  wrapperClassName?: string;
};

/**
 * 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。
 * 箭头不用系统自带的（位置和样式无法控制），改为叠一个 lucide 的 ChevronDown，离右边框 8px。
 * `className` 作用在 `<select>` 上。
 */
export function Select({
  size = "md",
  className,
  wrapperClassName,
  readOnly,
  onPointerDown,
  onMouseDown,
  onClick,
  onKeyDown,
  ...props
}: SelectProps) {
  return (
    <span
      data-slot="select-wrapper"
      className={cn("relative inline-flex min-w-0 max-w-full max-md:w-full", wrapperClassName)}
    >
      <select
        data-slot="select"
        size={typeof size === "number" ? size : undefined}
        aria-readonly={readOnly}
        onPointerDown={(event) => {
          if (readOnly) {
            event.preventDefault();
            event.currentTarget.focus();
          }
          onPointerDown?.(event);
        }}
        onClick={(event) => {
          if (readOnly) event.preventDefault();
          onClick?.(event);
        }}
        onMouseDown={(event) => {
          if (readOnly) {
            event.preventDefault();
            event.currentTarget.focus();
          }
          onMouseDown?.(event);
        }}
        onKeyDown={(event) => {
          if (readOnly && event.key !== "Tab" && event.key !== "Escape") event.preventDefault();
          onKeyDown?.(event);
        }}
        className={cn(
          fieldClassName,
          typeof size === "string" && fieldSizes[size],
          "peer w-50 appearance-none pr-7",
          readOnly ? "cursor-default bg-surface text-fg-muted" : "cursor-pointer enabled:hover:bg-field-hover",
          className,
        )}
        {...props}
      />
      <Icon
        icon={ChevronDown}
        data-slot="select-icon"
        className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-fg-muted peer-disabled:opacity-50"
      />
    </span>
  );
}

export type SelectOptionProps = ComponentProps<"option">;

export function SelectOption(props: SelectOptionProps) {
  return <option data-slot="select-option" {...props} />;
}

export type SelectOptGroupProps = ComponentProps<"optgroup">;

export function SelectOptGroup(props: SelectOptGroupProps) {
  return <optgroup data-slot="select-optgroup" {...props} />;
}
