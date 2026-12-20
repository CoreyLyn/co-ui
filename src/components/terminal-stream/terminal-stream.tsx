import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { ScrollShadow } from "../scroll-shadow/scroll-shadow";
export type TerminalStreamProps = ComponentProps<"div"> & {
  header?: ReactNode;
  maxHeight?: "max-h-40" | "max-h-64" | "max-h-80" | "max-h-96" | "max-h-none";
};
const heights = {
  "max-h-40": "max-h-40",
  "max-h-64": "max-h-64",
  "max-h-80": "max-h-80",
  "max-h-96": "max-h-96",
  "max-h-none": "max-h-none",
};
export function TerminalStream({
  header,
  maxHeight = "max-h-64",
  className,
  children,
  ...props
}: TerminalStreamProps) {
  return (
    <div
      data-slot="terminal-stream"
      className={cn(
        "flex min-w-0 flex-col gap-1 overflow-hidden rounded-xl border border-line bg-surface text-fg",
        className,
      )}
      {...props}
    >
      {header != null && (
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2 text-sm font-medium">
          {header}
        </div>
      )}
      <ScrollShadow
        role="log"
        tabIndex={0}
        orientation="both"
        className={cn(
          "flex flex-col gap-1 overflow-auto px-3 py-2 font-mono text-sm motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
          heights[maxHeight],
        )}
      >
        {children}
      </ScrollShadow>
    </div>
  );
}
export type TerminalStreamLineProps = ComponentProps<"div"> & {
  lineNumber?: number;
  level?: "default" | "info" | "success" | "warning" | "danger" | "muted";
};
export function TerminalStreamLine({
  lineNumber,
  level = "default",
  className,
  children,
  ...props
}: TerminalStreamLineProps) {
  return (
    <div
      data-slot="terminal-stream-line"
      className={cn(
        "flex w-max min-w-full gap-3 whitespace-pre",
        {
          default: "text-fg",
          muted: "text-fg-muted",
          success: "text-success",
          info: "text-info",
          warning: "text-warning",
          danger: "text-danger",
        }[level],
        className,
      )}
      {...props}
    >
      {lineNumber != null && (
        <span aria-hidden="true" className="min-w-5 text-right text-fg-muted select-none">
          {lineNumber}
        </span>
      )}
      {children}
    </div>
  );
}
