import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type TableProps = ComponentProps<"table">;

export function Table({ className, ...props }: TableProps) {
  return (
    <div data-slot="table-container" className="w-full overflow-x-auto">
      <table data-slot="table" className={cn("w-full caption-bottom text-left text-md", className)} {...props} />
    </div>
  );
}

export type TableHeaderProps = ComponentProps<"thead">;

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead data-slot="table-header" className={cn("bg-surface text-fg-muted", className)} {...props} />;
}

export type TableBodyProps = ComponentProps<"tbody">;

export function TableBody(props: TableBodyProps) {
  return <tbody data-slot="table-body" {...props} />;
}

export type TableFooterProps = ComponentProps<"tfoot">;

export function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot data-slot="table-footer" className={cn("bg-surface font-medium", className)} {...props} />;
}

export type TableRowProps = ComponentProps<"tr">;

export function TableRow({ className, ...props }: TableRowProps) {
  return <tr data-slot="table-row" className={cn("border-b border-line hover:bg-hover", className)} {...props} />;
}

export type TableHeadProps = ComponentProps<"th">;

export function TableHead({ className, ...props }: TableHeadProps) {
  return <th data-slot="table-head" className={cn("whitespace-nowrap px-3 py-2 font-medium", className)} {...props} />;
}

export type TableCellProps = ComponentProps<"td">;

export function TableCell({ className, ...props }: TableCellProps) {
  return <td data-slot="table-cell" className={cn("whitespace-nowrap px-3 py-2", className)} {...props} />;
}

export type TableCaptionProps = ComponentProps<"caption">;

export function TableCaption({ className, ...props }: TableCaptionProps) {
  return <caption data-slot="table-caption" className={cn("pt-2 text-sm text-fg-muted", className)} {...props} />;
}
