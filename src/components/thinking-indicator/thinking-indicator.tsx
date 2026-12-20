import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
export type ThinkingIndicatorProps = ComponentProps<"span"> & {
  variant?: "shimmer" | "bars" | "pulse" | "dots";
  size?: "sm" | "md";
};
export function ThinkingIndicator({
  variant = "shimmer",
  size = "md",
  className,
  children,
  ...props
}: ThinkingIndicatorProps) {
  const small = size === "sm";
  const mark = variant === "shimmer" && !children ? "dots" : variant;
  return (
    <span
      data-slot="thinking-indicator"
      data-variant={variant}
      data-size={size}
      className={cn("inline-flex items-center gap-2 text-fg-muted", small ? "text-sm" : "text-md", className)}
      {...props}
    >
      {mark === "pulse" ? (
        <span
          aria-hidden="true"
          data-slot="thinking-pulse"
          className={cn("relative rounded-full bg-current", small ? "size-1.5" : "size-2")}
        />
      ) : (
        mark !== "shimmer" && (
          <span
            aria-hidden="true"
            data-slot={mark === "bars" ? "thinking-bars" : "thinking-dots"}
            className="inline-flex items-center gap-0.5"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  "rounded-full bg-current",
                  mark === "bars" ? (small ? "h-3 w-0.5" : "h-4 w-1") : small ? "size-1" : "size-1.5",
                )}
              />
            ))}
          </span>
        )
      )}
      {children != null && <span data-slot="thinking-text">{children}</span>}
    </span>
  );
}
