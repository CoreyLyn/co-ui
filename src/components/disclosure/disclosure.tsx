import type { ComponentProps } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";
import { Icon } from "../icon/icon";

export type DisclosureProps = ComponentProps<"details">;
export type DisclosureTriggerProps = ComponentProps<"summary">;
export type DisclosureContentProps = ComponentProps<"div">;

export function Disclosure({ className, ...props }: DisclosureProps) {
  return <details data-slot="disclosure" className={cn("min-w-0", className)} {...props} />;
}

export function DisclosureTrigger({ className, children, ...props }: DisclosureTriggerProps) {
  return (
    <summary data-slot="disclosure-trigger" className={cn(
      "inline-flex cursor-pointer list-none items-center gap-1.5 rounded-sm text-md font-semibold text-fg-muted select-none hover:text-fg",
      focusRing, "focus-visible:outline-offset-1", className,
    )} {...props}>
      <Icon icon={ChevronRight} data-slot="disclosure-icon" className="transition-transform" />
      {children}
    </summary>
  );
}

export function DisclosureContent({ className, ...props }: DisclosureContentProps) {
  return <div data-slot="disclosure-content" className={cn("pt-3", className)} {...props} />;
}
