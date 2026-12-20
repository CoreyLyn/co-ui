import { useState, type ComponentProps } from "react";
import { RadioGroup as Primitive } from "radix-ui";
import { CheckboxContext } from "../choice/checkbox-context";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

type Orientation = "horizontal" | "vertical";
function layout(orientation: Orientation) {
  return orientation === "horizontal" ? "flex flex-wrap items-center gap-4" : "flex flex-col items-start gap-2";
}

export type CheckboxGroupProps = Omit<ComponentProps<"div">, "defaultValue"> & {
  orientation?: Orientation;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  disabled?: boolean;
};
export function CheckboxGroup({
  orientation = "vertical",
  value,
  defaultValue = [],
  onValueChange,
  disabled,
  className,
  ...props
}: CheckboxGroupProps) {
  const [local, setLocal] = useState(defaultValue);
  const selected = value ?? local;
  function toggle(item: string, checked: boolean) {
    const next = checked ? [...selected, item] : selected.filter((v) => v !== item);
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }
  return (
    <CheckboxContext value={{ selected, toggle, disabled, invalid: props["aria-invalid"] }}>
      <div
        {...props}
        role="group"
        aria-disabled={disabled}
        data-slot="checkbox-group"
        className={cn(layout(orientation), className)}
      />
    </CheckboxContext>
  );
}

export type RadioGroupProps = ComponentProps<typeof Primitive.Root>;
export type RadioGroupItemProps = ComponentProps<typeof Primitive.Item> & { size?: "sm" | "md" | "lg" };

export function RadioGroup({ orientation = "vertical", className, ...props }: RadioGroupProps) {
  return (
    <Primitive.Root
      data-slot="radio-group"
      loop
      orientation={orientation}
      className={cn("group/radio", layout(orientation), className)}
      {...props}
    />
  );
}

export function RadioGroupItem({ size = "md", className, ...props }: RadioGroupItemProps) {
  return (
    <Primitive.Item
      data-slot="radio-group-item"
      className={cn(
        { sm: "size-3.5", md: "size-4", lg: "size-5" }[size],
        "inline-flex shrink-0 align-middle cursor-pointer items-center justify-center rounded-full border border-fg-muted bg-canvas state-checked:border-accent disabled:cursor-default disabled:opacity-50",
        "group-aria-invalid/radio:ring-1 group-aria-invalid/radio:ring-danger",
        focusRing,
        "focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    >
      <Primitive.Indicator
        data-slot="radio-group-indicator"
        className={cn("rounded-full bg-accent", { sm: "size-2", md: "size-2.5", lg: "size-3" }[size])}
      />
    </Primitive.Item>
  );
}
