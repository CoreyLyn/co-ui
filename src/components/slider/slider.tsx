import { Slider as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

export type SliderProps = Omit<ComponentProps<typeof Primitive.Root>, "children"> &
  ({ thumbLabels: readonly [string, string] } | { thumbLabels?: never; "aria-label": string });
export function Slider({
  className,
  thumbLabels,
  "aria-label": label,
  orientation = "horizontal",
  min = 0,
  max = 100,
  defaultValue,
  value,
  disabled,
  ...props
}: SliderProps) {
  const vertical = orientation === "vertical";
  const values = defaultValue ?? (thumbLabels ? [min, max] : [min]);
  return (
    <Primitive.Root
      {...props}
      data-slot="slider"
      min={min}
      max={max}
      defaultValue={values}
      value={value}
      disabled={disabled}
      orientation={orientation}
      className={cn(
        "relative flex touch-none items-center select-none",
        vertical ? "h-40 w-6 flex-col" : "h-6 w-50 min-w-0 max-w-full",
        disabled && "opacity-50",
        className,
      )}
    >
      <Primitive.Track
        data-slot="slider-track"
        className={cn("relative grow overflow-hidden rounded-full bg-line", vertical ? "w-1" : "h-1")}
      >
        <Primitive.Range
          data-slot="slider-range"
          className={cn("absolute bg-accent", vertical ? "w-full" : "h-full")}
        />
      </Primitive.Track>
      {(value ?? values).map((_, index) => (
        <Primitive.Thumb
          key={index}
          data-slot="slider-thumb"
          aria-label={thumbLabels?.[index] ?? label}
          aria-invalid={props["aria-invalid"]}
          aria-disabled={disabled}
          aria-describedby={props["aria-describedby"]}
          className={cn(
            "block size-4 rounded-full border-2 border-accent bg-canvas aria-invalid:border-danger",
            !disabled && "cursor-pointer hover:bg-accent-soft",
            focusRing,
            "focus-visible:outline-offset-2",
          )}
        />
      ))}
    </Primitive.Root>
  );
}
