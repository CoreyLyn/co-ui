import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { fieldClassName } from "../input/input";
export type TextareaProps = ComponentProps<"textarea">;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldClassName,
        "h-auto w-full resize-y py-1.5 placeholder:text-fg-faint",
        props.readOnly && "bg-surface text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
