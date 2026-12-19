import { fieldSizes, type FieldSize } from "../input/input";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { focusWithinRing } from "../../lib/focus";

export type InputGroupProps = ComponentProps<"div"> & { size?: FieldSize };
export type InputGroupAddonProps = ComponentProps<"span">;
export type InputGroupInputProps = ComponentProps<"input">;

export function InputGroup({ size = "md", className, ...props }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      className={cn(
        "flex w-50 min-w-0 max-w-full items-center gap-1 rounded-md border px-0.5 max-md:w-full",
        fieldSizes[size],
        focusWithinRing,
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupAddon({ className, ...props }: InputGroupAddonProps) {
  return (
    <span
      data-slot="input-group-addon"
      className={cn("flex shrink-0 items-center px-1 text-fg-muted", className)}
      {...props}
    />
  );
}

export function InputGroupInput({ className, ...props }: InputGroupInputProps) {
  return (
    <input
      data-slot="input-group-input"
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-faint first:pl-1.5 last:pr-1.5",
        className,
      )}
      {...props}
    />
  );
}
