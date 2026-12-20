import { useId, type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import type { MeterTone } from "../meter/meter";

export type SparklineProps = Omit<ComponentProps<"svg">, "fill" | "children"> & {
  data: readonly number[];
  tone?: Exclude<MeterTone, "auto">;
  fill?: boolean;
  smooth?: boolean;
  label: string;
};
export function Sparkline({
  data,
  label,
  tone = "accent",
  fill = false,
  smooth = false,
  className,
  ...props
}: SparklineProps) {
  const id = useId();
  const points = data.filter(Number.isFinite);
  const min = Math.min(...points),
    max = Math.max(...points);
  const step = 98 / Math.max(1, points.length - 1);
  const y = (n: number) => (max === min ? 16 : 29 - 26 * ((n - min) / (max - min)));
  const line = points
    .map((v, i) => {
      const x = 1 + i * step;
      if (!i) return "M1 " + y(v);
      const mid = x - step / 2;
      return smooth ? "C" + [mid, y(points[i - 1]!), mid, y(v), x, y(v)].join(" ") : "L" + x + " " + y(v);
    })
    .join(" ");
  return (
    <svg
      {...props}
      data-slot="sparkline"
      role="img"
      aria-label={label}
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className={cn(
        "block h-8 w-24 max-w-full",
        {
          accent: "text-accent",
          success: "text-success",
          warning: "text-warning",
          danger: "text-danger",
          info: "text-info",
          neutral: "text-fg-muted",
        }[tone],
        className,
      )}
    >
      {points.length === 1 ? (
        <circle cx="50" cy="16" r="2" fill="currentColor" />
      ) : (
        points.length > 1 && (
          <>
            {fill && (
              <>
                <defs>
                  <linearGradient id={id} x2="0" y2="1">
                    <stop stopColor="currentColor" stopOpacity=".25" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path data-slot="sparkline-area" fill={"url(#" + id + ")"} d={line + " L99 32 H1 Z"} />
              </>
            )}
            <path
              data-slot="sparkline-line"
              d={line}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )
      )}
    </svg>
  );
}
