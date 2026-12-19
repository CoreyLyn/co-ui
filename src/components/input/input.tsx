import type { ComponentProps } from "react";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

/** 和 Input、Select 共用的外观：高 30px、细边框、焦点时显示强调色描边。 */
export const fieldClassName = [
  "h-7.5 min-w-0 max-w-full rounded-md border border-border bg-canvas px-2 text-fg",
  focusRing,
  "focus-visible:-outline-offset-1 aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
  "disabled:cursor-default disabled:opacity-50",
  "max-md:w-full",
];

export type InputProps = ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      data-slot="input"
      className={cn(fieldClassName, "w-50 placeholder:text-fg-faint", props.readOnly && "bg-surface text-fg-muted", className)}
      {...props}
    />
  );
}
