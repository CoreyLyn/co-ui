import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { fieldClassName } from "../input/input";

export type SelectProps = ComponentProps<"select">;

/** 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。 */
export function Select({ className, ...props }: SelectProps) {
  return <select data-slot="select" className={cn(fieldClassName, "cursor-pointer", className)} {...props} />;
}

export type SelectOptionProps = ComponentProps<"option">;

export function SelectOption(props: SelectOptionProps) {
  return <option data-slot="select-option" {...props} />;
}

export type SelectOptGroupProps = ComponentProps<"optgroup">;

export function SelectOptGroup(props: SelectOptGroupProps) {
  return <optgroup data-slot="select-optgroup" {...props} />;
}
