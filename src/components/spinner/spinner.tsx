import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type SpinnerProps = ComponentProps<"span"> & { size?: "sm" | "md" | "lg"; label?: string };

export function Spinner({ size = "md", label, className, ...props }: SpinnerProps) {
  return (
    <span
      {...props}
      data-slot="spinner"
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={!label || undefined}
      className={cn(
        "inline-block shrink-0 rounded-full border-2 border-current/25 border-t-current align-middle",
        { sm: "size-3", md: "size-4", lg: "size-6" }[size],
        className,
      )}
    />
  );
}
