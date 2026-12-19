import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { MoreHorizontal } from "lucide-react";
import { Icon } from "../icon/icon";
import { Button } from "../button/button";

export type PaginationProps = ComponentProps<"nav"> & { "aria-label": string };

export function Pagination({ className, ...props }: PaginationProps) {
  return <nav data-slot="pagination" className={cn("flex justify-center", className)} {...props} />;
}

export type PaginationContentProps = ComponentProps<"ul">;

export function PaginationContent({ className, ...props }: PaginationContentProps) {
  return (
    <ul data-slot="pagination-content" className={cn("flex flex-wrap items-center gap-1", className)} {...props} />
  );
}

export type PaginationItemProps = ComponentProps<"li">;

export function PaginationItem({ className, ...props }: PaginationItemProps) {
  return <li data-slot="pagination-item" className={cn("inline-flex", className)} {...props} />;
}

export type PaginationButtonProps = ComponentProps<"button"> & { active?: boolean };

export function PaginationButton({ active, className, ...props }: PaginationButtonProps) {
  return (
    <Button
      data-slot="pagination-button"
      aria-current={active ? "page" : undefined}
      className={cn(
        "min-w-7.5 px-2 tabular-nums",
        active
          ? "border-accent bg-accent-soft text-accent-strong enabled:hover:bg-accent-soft"
          : "border-transparent bg-transparent enabled:hover:bg-hover",
        className,
      )}
      {...props}
    />
  );
}

export type PaginationEllipsisProps = Omit<ComponentProps<"span">, "children"> & { label?: string };

export function PaginationEllipsis({ label, className, ...props }: PaginationEllipsisProps) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden={label ? undefined : true}
      className={cn("inline-flex size-7.5 items-center justify-center text-fg-muted", className)}
      {...props}
    >
      <Icon icon={MoreHorizontal} />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
