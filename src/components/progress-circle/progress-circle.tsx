import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import type { AccessibleName } from "../../lib/accessible-name";

export type ProgressCircleTone = "accent" | "neutral" | "info" | "success" | "warning" | "danger";

export type ProgressCircleProps = Omit<ComponentProps<"div">, "children"> &
  AccessibleName & {
    /** 省略或 NaN 时进入不确定态 */
    value?: number;
    /** 最大值，默认 100 */
    max?: number;
    /** 尺寸档：sm=20px / md=32px / lg=44px，默认 "md" */
    size?: "sm" | "md" | "lg";
    tone?: ProgressCircleTone;
    /** 可选中心插槽内容（如百分比数字或图标，由调用方传入，零硬编码文案） */
    children?: ReactNode;
  };
const circumference = 2 * Math.PI * 15;

export function ProgressCircle({
  size = "md",
  tone = "accent",
  value,
  max = 100,
  children,
  className,
  ...props
}: ProgressCircleProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const current = value === undefined || Number.isNaN(value) ? undefined : Math.min(limit, Math.max(0, value));
  const shape = {
    cx: 18,
    cy: 18,
    r: 15,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: size === "sm" ? 3.5 : 3,
  };
  return (
    <div
      {...props}
      role="progressbar"
      data-slot="progress-circle"
      data-tone={tone}
      data-size={size}
      data-indeterminate={current === undefined || undefined}
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={current}
      className={cn(
        "relative inline-flex shrink-0",
        { sm: "size-5", md: "size-8", lg: "size-11" }[size],
        className,
      )}
    >
      <svg viewBox="0 0 36 36" aria-hidden="true" className="size-full -rotate-90">
        <circle {...shape} data-slot="progress-circle-track" className="text-selected" />
        <circle
          {...shape}
          data-slot="progress-circle-indicator"
          className={
            {
              accent: "text-accent",
              neutral: "text-fg-muted",
              success: "text-success",
              danger: "text-danger",
              warning: "text-warning",
              info: "text-info",
            }[tone]
          }
          strokeLinecap="round"
          strokeDasharray={current === undefined ? circumference * 0.28 + " " + circumference : circumference}
          strokeDashoffset={current === undefined ? 0 : circumference * (1 - current / limit)}
        />
      </svg>
      {children != null && (
        <span
          data-slot="progress-circle-label"
          className={cn(
            "absolute inset-0 flex items-center justify-center font-medium tabular-nums text-fg",
            size === "lg" ? "text-sm" : "text-xs",
          )}
        >
          {children}
        </span>
      )}
    </div>
  );
}
