import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
export type FieldsetProps = ComponentProps<"fieldset">;
export function Fieldset({ className, ...props }: FieldsetProps) {
  return (
    <fieldset
      data-slot="fieldset"
      className={cn("min-w-0 rounded-lg border border-border p-4", className)}
      {...props}
    />
  );
}
export type FieldsetLegendProps = ComponentProps<"legend">;
export function FieldsetLegend({ className, ...props }: FieldsetLegendProps) {
  return <legend data-slot="fieldset-legend" className={cn("px-1 font-semibold", className)} {...props} />;
}
export type FieldsetDescriptionProps = ComponentProps<"div">;
export function FieldsetDescription({ className, ...props }: FieldsetDescriptionProps) {
  return <div data-slot="fieldset-description" className={cn("mb-3 text-md text-fg-muted", className)} {...props} />;
}
export type FieldsetContentProps = ComponentProps<"div">;
export function FieldsetContent({ className, ...props }: FieldsetContentProps) {
  return <div data-slot="fieldset-content" className={cn("flex flex-col gap-4", className)} {...props} />;
}
