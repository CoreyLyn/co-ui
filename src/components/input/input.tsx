import type { ComponentProps } from "react";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

/** 和 Input、Select 共用的外观：高 30px、细边框、焦点时显示强调色描边。 */
export const fieldClassName = [
  "h-7.5 min-w-0 max-w-full rounded-md border border-field-border bg-field px-2 text-fg",
  "enabled:hover:not-read-only:bg-field-hover",
  focusRing,
  "focus-visible:-outline-offset-1 aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
  "disabled:cursor-default disabled:opacity-50",
  "max-md:w-full",
];

export type FieldSize = "sm" | "md" | "lg";
export const fieldSizes = { sm: "h-6.5 text-sm", md: "h-7.5", lg: "h-9 text-lg" };
export type InputProps = Omit<ComponentProps<"input">, "size"> & { size?: FieldSize | number };

export function Input({ size = "md", className, ...props }: InputProps) {
  return (
    <input
      data-slot="input"
      size={typeof size === "number" ? size : undefined}
      className={cn(
        fieldClassName,
        typeof size === "string" && fieldSizes[size],
        "w-50 placeholder:text-fg-faint",
        props.readOnly && "bg-surface text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
