import type { ComponentProps } from "react";
import { Accordion as Primitive } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { Icon } from "../icon/icon";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";

export type AccordionProps = ComponentProps<typeof Primitive.Root>;

export function Accordion({ className, ...props }: AccordionProps) {
  return <Primitive.Root {...props} data-slot="accordion" className={cn("w-full text-md", className)} />;
}

export type AccordionItemProps = ComponentProps<typeof Primitive.Item>;

export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <Primitive.Item
      {...props}
      data-slot="accordion-item"
      className={cn("border-b border-line last:border-b-0", className)}
    />
  );
}

export type AccordionTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function AccordionTrigger({ children, className, ...props }: AccordionTriggerProps) {
  return (
    <Primitive.Header>
      <Primitive.Trigger
        {...props}
        data-slot="accordion-trigger"
        className={cn(
          "group flex w-full items-center justify-between gap-3 rounded-sm px-2 py-2 text-start font-medium text-fg enabled:cursor-pointer enabled:hover:bg-surface disabled:opacity-50 focus-visible:-outline-offset-2",
          focusRing,
          className,
        )}
      >
        {children}
        <Icon
          icon={ChevronDown}
          data-slot="accordion-icon"
          className="text-fg-muted motion-safe:transition-transform group-aria-expanded:rotate-180"
        />
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

export type AccordionContentProps = ComponentProps<typeof Primitive.Content>;

export function AccordionContent({ children, className, ...props }: AccordionContentProps) {
  return (
    <Primitive.Content
      {...props}
      data-slot="accordion-content"
      className={cn("grid px-2 text-fg-muted", className)}
    >
      <div className="co-fold">
        <div className="pb-3">{children}</div>
      </div>
    </Primitive.Content>
  );
}
