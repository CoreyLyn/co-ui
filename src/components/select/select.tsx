import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../icon/icon";
import { fieldClassName } from "../input/input";

export type SelectProps = ComponentProps<"select">;

/**
 * 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。
 * 箭头不用系统自带的（位置和样式无法控制），改为叠一个 lucide 的 ChevronDown，离右边框 8px。
 * `className` 作用在 `<select>` 上。
 */
export function Select({ className, ...props }: SelectProps) {
  return (
    <span data-slot="select-wrapper" className="relative inline-flex min-w-0 max-w-full max-md:w-full">
      <select
        data-slot="select"
        className={cn(fieldClassName, "peer w-full cursor-pointer appearance-none pr-7", className)}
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
