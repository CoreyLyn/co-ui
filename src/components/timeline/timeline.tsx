import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Children } from "react";
import { ChevronRight } from "lucide-react";
import { Icon } from "../icon/icon";
import { focusRing } from "../../lib/focus";
export type TimelineItemProps = ComponentProps<"li"> & {
  status?: "pending" | "active" | "done" | "warning" | "error";
  icon?: ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
};
export function TimelineItem({
  status = "pending",
  icon,
  collapsible,
  defaultOpen,
  className,
  children,
  ...props
}: TimelineItemProps) {
  const [header, ...body] = Children.toArray(children);
  return (
    <li
      data-slot="timeline-item"
      data-status={status}
      className={cn(
        "relative flex min-w-0 gap-3 pb-4 last:pb-0 before:absolute before:start-2 before:top-5 before:bottom-0 before:w-px before:bg-border last:before:hidden",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-5 w-4 shrink-0 items-center justify-center",
          {
            pending: "text-fg-faint",
            active: "text-accent",
            done: "text-success",
            warning: "text-warning",
            error: "text-danger",
          }[status],
        )}
      >
        {icon ?? (
          <span
            data-pulse={status === "active" || undefined}
            className={cn(
              "size-2 rounded-full border border-current",
              status !== "pending" && "bg-current",
              status === "active" && "ring-4 ring-accent-soft",
            )}
          />
        )}
      </span>
      {collapsible ? (
        <details open={defaultOpen} className="group flex min-w-0 flex-1 flex-col gap-1">
          <summary className={cn("flex cursor-pointer list-none items-center gap-2 rounded-sm", focusRing)}>
            {header}
            <Icon
              icon={ChevronRight}
              className="text-fg-muted motion-safe:transition-transform group-open:rotate-90"
            />
          </summary>
          {body}
        </details>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
      )}
    </li>
  );
}
export type TimelineProps = ComponentProps<"ol">;
export function Timeline({ className, ...props }: TimelineProps) {
  return (
    <ol
      data-slot="timeline"
      className={cn("flex list-none flex-col gap-0.5 text-md text-fg", className)}
      {...props}
    />
  );
}

export type TimelineHeaderProps = ComponentProps<"span">;
export function TimelineHeader({ className, ...props }: TimelineHeaderProps) {
  return (
    <span
      data-slot="timeline-header"
      className={cn("flex min-w-0 flex-1 items-center justify-between gap-2 leading-5", className)}
      {...props}
    />
  );
}

export type TimelineTitleProps = ComponentProps<"span">;
export function TimelineTitle({ className, ...props }: TimelineTitleProps) {
  return <span data-slot="timeline-title" className={cn("font-medium", className)} {...props} />;
}

export type TimelineMetaProps = ComponentProps<"span">;
export function TimelineMeta({ className, ...props }: TimelineMetaProps) {
  return (
    <span data-slot="timeline-meta" className={cn("font-mono text-xs text-fg-muted", className)} {...props} />
  );
}

export type TimelineBodyProps = ComponentProps<"div">;
export function TimelineBody({ className, ...props }: TimelineBodyProps) {
  return (
    <div
      data-slot="timeline-body"
      className={cn("flex flex-col gap-2 text-md text-fg-muted", className)}
      {...props}
    />
  );
}
