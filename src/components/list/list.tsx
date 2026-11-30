import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type ListProps = ComponentProps<"ul">;

/** 一组以分隔线隔开的行。 */
export function List({ className, ...props }: ListProps) {
  return <ul data-slot="list" className={cn("flex flex-col", className)} {...props} />;
}

export type ListRowProps = ComponentProps<"li">;

/** 一行：左边是 ListRowMain，右边是 ListRowActions。 */
export function ListRow({ className, ...props }: ListRowProps) {
  return (
    <li
      data-slot="list-row"
      className={cn("flex min-h-13 items-center gap-4 border-b border-line py-2", className)}
      {...props}
    />
  );
}

export type ListRowMainProps = ComponentProps<"div">;

export function ListRowMain({ className, ...props }: ListRowMainProps) {
  return <div data-slot="list-row-main" className={cn("flex min-w-0 flex-1 flex-col", className)} {...props} />;
}

export type ListRowTitleProps = ComponentProps<"span">;

export function ListRowTitle({ className, ...props }: ListRowTitleProps) {
  return <span data-slot="list-row-title" className={cn("font-medium", className)} {...props} />;
}

export type ListRowDescriptionProps = ComponentProps<"span"> & {
  /** `danger` 用于错误信息。 */
  tone?: "default" | "danger";
};

export function ListRowDescription({ className, tone = "default", ...props }: ListRowDescriptionProps) {
  return (
    <span
      data-slot="list-row-description"
      data-tone={tone}
      className={cn("text-md", tone === "danger" ? "text-danger" : "text-fg-muted", className)}
      {...props}
    />
  );
}

export type ListRowActionsProps = ComponentProps<"div">;

export function ListRowActions({ className, ...props }: ListRowActionsProps) {
  return <div data-slot="list-row-actions" className={cn("flex shrink-0 items-center gap-2", className)} {...props} />;
}
