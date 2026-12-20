import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Tooltip as Primitive } from "radix-ui";

export type TooltipProviderProps = ComponentProps<typeof Primitive.Provider>;

export function TooltipProvider(props: TooltipProviderProps) {
  return <Primitive.Provider data-slot="tooltip-provider" {...props} />;
}

export type TooltipProps = ComponentProps<typeof Primitive.Root>;

export function Tooltip(props: TooltipProps) {
  return <Primitive.Root data-slot="tooltip" {...props} />;
}

export type TooltipTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function TooltipTrigger(props: TooltipTriggerProps) {
  return <Primitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

export type TooltipContentProps = ComponentProps<typeof Primitive.Content>;

export function TooltipContent({ className, ...props }: TooltipContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="tooltip-content"
        sideOffset={6}
        collisionPadding={8}
        className={cn("co-pop z-dropdown flex items-center gap-2 rounded-md bg-fg px-2 py-1 text-sm text-canvas", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
