import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type SkeletonProps = ComponentProps<"div">;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div data-slot="skeleton" aria-hidden="true" className={cn("h-4 rounded-md bg-selected", className)} {...props} />
  );
}
