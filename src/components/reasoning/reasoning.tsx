import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useState, Children } from "react";
import { ChevronRight } from "lucide-react";
import { Icon } from "../icon/icon";
import { focusRing } from "../../lib/focus";
export type ReasoningProps = ComponentProps<"details"> & {
  /** 展示处理中的脉动指示。 */
  streaming?: boolean;
  /** 显示在触发文字和箭头之间的补充信息。 */
  meta?: ReactNode;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};
export function Reasoning({
  open,
  defaultOpen = false,
  onOpenChange,
  streaming,
  meta,
  className,
  children,
  onClick,
  ...props
}: ReasoningProps) {
  const [local, set] = useState(defaultOpen);
  const expanded = open ?? local;
  const [trigger, ...body] = Children.toArray(children);
  return (
    <details
      data-slot="reasoning"
      open={expanded}
      className={cn("group/reason rounded-xl border border-line bg-surface text-md text-fg", className)}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          !(event.target instanceof Element) ||
          event.target.closest("summary") !== event.currentTarget.firstElementChild
        )
          return;
        event.preventDefault();
        if (open === undefined) set(!expanded);
        onOpenChange?.(!expanded);
      }}
    >
      <summary
        className={cn("flex cursor-pointer list-none items-center gap-2 rounded-xl px-3 py-2", focusRing)}
      >
        {streaming && <span aria-hidden="true" data-pulse="true" className="size-2 rounded-full bg-accent" />}
        {trigger}
        {meta != null && <span className="font-mono text-xs text-fg-muted">{meta}</span>}
        <Icon
          icon={ChevronRight}
          className="text-fg-muted motion-safe:transition-transform group-open/reason:rotate-90"
        />
      </summary>
      <div className="co-fold" inert={!expanded}>
        {body}
      </div>
    </details>
  );
}
export type ReasoningTriggerProps = ComponentProps<"span">;
export function ReasoningTrigger({ className, ...props }: ReasoningTriggerProps) {
  return (
    <span
      data-slot="reasoning-trigger"
      className={cn("flex flex-1 items-center gap-2 font-medium", className)}
      {...props}
    />
  );
}

export type ReasoningContentProps = ComponentProps<"div">;
export function ReasoningContent({ className, ...props }: ReasoningContentProps) {
  return (
    <div
      data-slot="reasoning-content"
      className={cn("mx-3 flex flex-col gap-2 border-t border-line py-3 text-fg-muted", className)}
      {...props}
    />
  );
}
