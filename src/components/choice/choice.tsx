import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";

export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size">;
export type RadioProps = CheckboxProps;

function Choice({ className, type, ...props }: CheckboxProps & { type: "checkbox" | "radio" }) {
  return (
    <input
      {...props}
      type={type}
      data-slot={type}
      className={cn(
        "size-4 shrink-0 cursor-pointer accent-accent disabled:cursor-default disabled:opacity-50",
        focusRing,
        "focus-visible:outline-offset-2 aria-invalid:ring-1 aria-invalid:ring-danger",
        type === "radio" ? "rounded-full" : "rounded-xs",
        className,
      )}
    />
  );
}

export function Checkbox(props: CheckboxProps) {
  return <Choice {...props} type="checkbox" />;
}

export function Radio(props: RadioProps) {
  return <Choice {...props} type="radio" />;
}
