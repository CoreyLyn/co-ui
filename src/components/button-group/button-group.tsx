import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type ButtonGroupProps = ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" };

export function ButtonGroup({ orientation = "horizontal", className, ...props }: ButtonGroupProps) {
  return (
    <div
      {...props}
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(
        "inline-flex items-stretch *:relative *:hover:z-10 *:focus-visible:z-20",
        orientation === "vertical"
          ? "flex-col *:not-first:-mt-px *:not-first:rounded-t-none *:not-last:rounded-b-none"
          : "*:not-first:-ms-px *:not-first:rounded-s-none *:not-last:rounded-e-none",
        className,
      )}
    />
  );
}
