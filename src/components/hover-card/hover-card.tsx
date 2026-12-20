import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { HoverCard as Primitive } from "radix-ui";
import { floatingPanel } from "../../lib/panels";

export type HoverCardProps = ComponentProps<typeof Primitive.Root>;

export function HoverCard(props: HoverCardProps) {
  return <Primitive.Root openDelay={220} closeDelay={120} data-slot="hover-card" {...props} />;
}

export type HoverCardTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function HoverCardTrigger(props: HoverCardTriggerProps) {
  return <Primitive.Trigger data-slot="hover-card-trigger" {...props} />;
}

export type HoverCardContentProps = ComponentProps<typeof Primitive.Content>;

export function HoverCardContent({ className, ...props }: HoverCardContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="hover-card-content"
        sideOffset={5}
        collisionPadding={8}
        className={cn(floatingPanel, "w-72 flex flex-col gap-2 p-3", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
