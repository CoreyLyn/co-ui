import { CheckboxContext } from "./checkbox-context";
import { useContext, type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";

export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & { size?: "sm" | "md" | "lg" };
export type RadioProps = CheckboxProps;

function Choice({ size = "md", className, type, ...props }: CheckboxProps & { type: "checkbox" | "radio" }) {
  return (
    <input
      {...props}
      type={type}
      aria-readonly={type === "checkbox" ? props.readOnly : undefined}
      aria-disabled={type === "radio" && props.readOnly ? true : props["aria-disabled"]}
      onChange={props.readOnly ? undefined : props.onChange}
      onClick={(event) => {
        if (props.readOnly) event.preventDefault();
        props.onClick?.(event);
      }}
      onKeyDown={(event) => {
        if (props.readOnly && (event.key === " " || event.key.startsWith("Arrow"))) event.preventDefault();
        props.onKeyDown?.(event);
      }}
      data-slot={type}
      className={cn(
        { sm: "size-3.5", md: "size-4", lg: "size-5" }[size],
        "m-0 shrink-0 cursor-pointer align-middle accent-accent disabled:cursor-default disabled:opacity-50",
        focusRing,
        "focus-visible:outline-offset-2 aria-invalid:ring-1 aria-invalid:ring-danger",
        type === "radio" ? "rounded-full" : "rounded-xs",
        className,
      )}
    />
  );
}

export function Checkbox(props: CheckboxProps) {
  const group = useContext(CheckboxContext);
  if (!group) return <Choice {...props} type="checkbox" />;
  const item = String(props.value ?? "on");
  return (
    <Choice
      {...props}
      type="checkbox"
      defaultChecked={undefined}
      disabled={group.disabled || props.disabled}
      aria-invalid={props["aria-invalid"] ?? group.invalid}
      checked={group.selected.includes(item)}
      onChange={(event) => {
        props.onChange?.(event);
        if (!event.defaultPrevented) group.toggle(item, event.currentTarget.checked);
      }}
    />
  );
}

export function Radio(props: RadioProps) {
  return <Choice {...props} type="radio" />;
}
