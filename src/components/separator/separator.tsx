import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Separator as Primitive } from "radix-ui";

export type SeparatorProps = ComponentProps<typeof Primitive.Root>;

export function Separator({ className, orientation = "horizontal", decorative = true, ...props }: SeparatorProps) {
  return (
    <Primitive.Root
      data-slot="separator"
      orientation={orientation}
      decorative={decorative}
      className={cn(orientation === "vertical" ? "w-px self-stretch" : "h-px w-full", "shrink-0 bg-line", className)}
      {...props}
    />
  );
}
