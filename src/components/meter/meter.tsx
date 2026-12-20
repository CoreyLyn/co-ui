import { type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import type { AccessibleName } from "../../lib/accessible-name";

export type MeterTone = "auto" | "accent" | "success" | "warning" | "danger" | "info" | "neutral";

const colors = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  accent: "bg-accent",
  neutral: "bg-fg-muted",
};
export type MeterSegment = { id: string; value: number; tone?: Exclude<MeterTone, "auto">; label?: string };
export type MeterProps = Omit<ComponentProps<"div">, "children"> &
  AccessibleName &
  (
    | { value: number; segments?: never }
    | {
        value?: number;
        /** 各段按量程绘制，未指定 value 时以各段合计作为读屏值。 */
        segments: readonly MeterSegment[];
      }
  ) & {
    showLegend?: boolean;
    min?: number;
    max?: number;
    /** 低区间阈值（参考 HTML <meter>） */
    low?: number;
    /** 高区间阈值（参考 HTML <meter>） */
    high?: number;
    /** 最优参考值（参考 HTML <meter>） */
    optimum?: number;
    /** 语义色；默认 "auto" 按区间自动计算 */
    tone?: MeterTone;
    size?: "sm" | "md" | "lg";
    "aria-valuetext"?: string;
  };

export function Meter({
  min = 0,
  max = 100,
  value,
  segments,
  showLegend = true,
  low,
  high,
  optimum = min,
  tone = "auto",
  size = "md",
  className,
  ...props
}: MeterProps) {
  const start = Number.isFinite(min) ? min : 0;
  const end = Number.isFinite(max) && max > start ? max : start + 1;
  const clamp = (n: number) => (Number.isNaN(n) ? start : Math.min(end, Math.max(start, n)));
  const amount = (n: number) => (Number.isFinite(n) ? Math.max(0, n) : 0);
  const current = clamp(value ?? start + segments!.reduce((sum, s) => sum + amount(s.value), 0)),
    ratio = (current - start) / (end - start);
  const lower = clamp(low ?? start),
    upper = Math.max(lower, clamp(high ?? end));
  const zone = (n: number) => (n < lower ? 0 : n > upper ? 2 : 1);
  const distance = Math.abs(zone(current) - zone(clamp(optimum)));
  const auto =
    low === undefined && high === undefined
      ? ratio < 0.7
        ? "success"
        : ratio < 0.9
          ? "warning"
          : "danger"
      : (["success", "warning", "danger"] as const)[distance]!;
  const color = tone === "auto" ? auto : tone;
  const bar = (
    <div
      {...props}
      data-slot="meter"
      data-tone={color}
      data-size={size}
      role="meter"
      aria-valuemin={start}
      aria-valuemax={end}
      aria-valuenow={current}
      className={cn(
        "w-full overflow-hidden rounded-full bg-selected",
        { sm: "h-1", md: "h-1.5", lg: "h-2" }[size],
        segments && "flex",
        className,
      )}
    >
      {segments ? (
        segments.map((s) => (
          <div
            key={s.id}
            data-slot="meter-segment"
            className={cn("h-full shrink-0", colors[s.tone ?? color])}
            style={{ width: (amount(s.value) / (end - start)) * 100 + "%" }}
          />
        ))
      ) : (
        <div
          data-slot="meter-indicator"
          className={cn("h-full rounded-full", colors[color])}
          style={{ width: ratio * 100 + "%" }}
        />
      )}
    </div>
  );
  if (!showLegend || !segments?.some((s) => s.label)) return bar;
  return (
    <div className="grid gap-2">
      {bar}
      <div data-slot="meter-legend" className="flex flex-wrap gap-3 text-sm text-fg-muted">
        {segments.map(
          (s) =>
            s.label && (
              <span key={s.id} className="inline-flex items-center gap-1">
                <span className={cn("size-2 rounded-full", colors[s.tone ?? color])} />
                {s.label}
              </span>
            ),
        )}
      </div>
    </div>
  );
}
