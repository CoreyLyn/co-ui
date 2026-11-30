import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

/** 和 Input、Select 共用的外观：高 30px、细边框、焦点时显示强调色描边。 */
export const fieldClassName = [
  "h-7.5 min-w-50 rounded-md border border-border bg-canvas px-2 text-fg",
  "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-accent",
  "disabled:cursor-default disabled:opacity-50",
  "max-md:w-full max-md:min-w-0",
];

export type InputProps = ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      data-slot="input"
      className={cn(fieldClassName, "placeholder:text-fg-faint", className)}
      {...props}
    />
  );
}
