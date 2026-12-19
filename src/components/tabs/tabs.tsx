import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Tabs as Primitive } from "radix-ui";
import { focusRing } from "../../lib/focus";
export type TabsProps = ComponentProps<typeof Primitive.Root> & {
  size?: "sm" | "md" | "lg";
  variant?: "segmented" | "underline";
};

export function Tabs({ size = "md", variant = "segmented", className, ...props }: TabsProps) {
  return (
    <Primitive.Root
      data-slot="tabs"
      data-size={size}
      data-variant={variant}
      className={cn("min-w-0", className)}
      {...props}
    />
  );
}

export type TabsListProps = ComponentProps<typeof Primitive.List>;

export function TabsList({ className, ...props }: TabsListProps) {
  return <Primitive.List data-slot="tabs-list" className={cn("inline-flex gap-1", className)} {...props} />;
}

export type TabsTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <Primitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        focusRing,
        "cursor-pointer font-medium text-fg-muted enabled:hover:text-fg aria-selected:text-accent-strong aria-selected:enabled:hover:text-accent-strong disabled:cursor-default disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export type TabsContentProps = ComponentProps<typeof Primitive.Content>;

export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <Primitive.Content
      data-slot="tabs-content"
      className={cn(focusRing, "mt-3 rounded-md", className)}
      {...props}
    />
  );
}
