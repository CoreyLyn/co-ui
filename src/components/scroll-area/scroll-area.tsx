import type { ComponentProps, ReactNode } from "react";
import { ScrollArea as Primitive } from "radix-ui";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";

export type ScrollAreaProps = ComponentProps<typeof Primitive.Root> & {
  viewportProps?: Omit<ComponentProps<typeof Primitive.Viewport>, "children">;
  scrollbars?: ReactNode;
};

export function ScrollArea({
  children,
  className,
  viewportProps,
  scrollbars = <ScrollBar />,
  ...props
}: ScrollAreaProps) {
  return (
    <Primitive.Root data-slot="scroll-area" className={cn("relative overflow-hidden", className)} {...props}>
      <Primitive.Viewport
        data-slot="scroll-area-viewport"
        tabIndex={0}
        {...viewportProps}
        className={cn("size-full p-2 focus-visible:-outline-offset-2", focusRing, viewportProps?.className)}
      >
        {children}
      </Primitive.Viewport>
      {scrollbars}
      <Primitive.Corner />
    </Primitive.Root>
  );
}

export type ScrollBarProps = ComponentProps<typeof Primitive.Scrollbar>;

export function ScrollBar({ orientation = "vertical", className, ...props }: ScrollBarProps) {
  return (
    <Primitive.Scrollbar
      data-slot="scroll-bar"
      orientation={orientation}
      className={cn(
        "flex touch-none p-0.5 select-none",
        orientation === "vertical" ? "h-full w-2" : "h-2 flex-col",
        className,
      )}
      {...props}
    >
      <Primitive.Thumb
        data-slot="scroll-bar-thumb"
        className="relative flex-1 rounded-full bg-fg-faint hover:bg-fg-muted"
      />
    </Primitive.Scrollbar>
  );
}
