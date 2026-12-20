import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";
import type { MeterTone } from "../meter/meter";
export type SpanWaterfallItem = {
  start: number;
  duration: number;
  label: string;
  meta?: ReactNode;
  tone?: Exclude<MeterTone, "auto">;
  depth?: number;
};
export type SpanWaterfallRowProps = SpanWaterfallItem & {
  totalDuration: number;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
};
export type SpanWaterfallProps = ComponentProps<"div"> & {
  totalDuration: number;
  items?: readonly SpanWaterfallItem[];
  selectedIndex?: number;
  onSelectRow?: (index: number) => void;
};
export function SpanWaterfall({
  totalDuration,
  items,
  selectedIndex,
  onSelectRow,
  className,
  children,
  ...props
}: SpanWaterfallProps) {
  return (
    <div {...props} data-slot="span-waterfall" className={cn("grid gap-1", className)}>
      {items?.map((item, i) => (
        <SpanWaterfallRow
          key={i}
          {...item}
          totalDuration={totalDuration}
          selected={selectedIndex === i}
          onSelect={onSelectRow ? () => onSelectRow(i) : undefined}
        />
      ))}
      {children}
    </div>
  );
}
export function SpanWaterfallRow({
  totalDuration,
  start,
  duration,
  label,
  meta,
  depth = 0,
  tone = "accent",
  selected = false,
  onSelect,
  className,
}: SpanWaterfallRowProps) {
  const percent = (n: number) =>
    totalDuration > 0 && Number.isFinite(n) ? Math.max(0, Math.min(100, (n / totalDuration) * 100)) : 0;
  const left = percent(start);
  const Tag = onSelect ? "button" : "div";
  return (
    <Tag
      data-slot="span-waterfall-row"
      type={onSelect ? "button" : undefined}
      aria-pressed={onSelect ? selected : undefined}
      onClick={onSelect}
      className={cn(
        "flex w-full min-w-0 items-center gap-2 rounded-md p-2 text-left text-sm",
        onSelect && [focusRing, "hover:bg-selected"],
        selected && "bg-accent-soft",
        className,
      )}
    >
      <span
        className="w-1/3 truncate"
        title={label}
        style={{ paddingInlineStart: "calc(var(--spacing) * " + Math.min(5, Math.max(0, depth)) * 3 + ")" }}
      >
        {label}
      </span>
      <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-selected">
        <span
          data-slot="span-waterfall-bar"
          className={cn(
            "absolute inset-y-0 rounded-full",
            {
              accent: "bg-accent",
              success: "bg-success",
              warning: "bg-warning",
              info: "bg-info",
              danger: "bg-danger",
              neutral: "bg-fg-muted",
            }[tone],
          )}
          style={{ left: left + "%", width: Math.max(0, percent(start + duration) - left) + "%" }}
        />
      </span>
      {meta != null && <span className="w-16 truncate text-right tabular-nums text-fg-muted">{meta}</span>}
    </Tag>
  );
}
