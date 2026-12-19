import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Popover as Primitive } from "radix-ui";
import { floatingPanel } from "../../lib/panels";
export type PopoverProps = ComponentProps<typeof Primitive.Root>;

export function Popover(props: PopoverProps) {
  return <Primitive.Root data-slot="popover" {...props} />;
}

export type PopoverTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function PopoverTrigger(props: PopoverTriggerProps) {
  return <Primitive.Trigger data-slot="popover-trigger" {...props} />;
}

export type PopoverCloseProps = ComponentProps<typeof Primitive.Close>;

export function PopoverClose(props: PopoverCloseProps) {
  return <Primitive.Close data-slot="popover-close" {...props} />;
}

export type PopoverContentProps = ComponentProps<typeof Primitive.Content>;

export function PopoverContent({ className, ...props }: PopoverContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="popover-content"
        sideOffset={6}
        collisionPadding={8}
        className={cn(floatingPanel, "w-72 p-4", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
