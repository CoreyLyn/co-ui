import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type BadgeAnchorPlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export type BadgeAnchorVariant = "danger" | "accent" | "success" | "warning" | "info" | "default" | "muted";

export type BadgeAnchorProps = Omit<ComponentProps<"span">, "content"> & {
  /** 被附着的目标元素（如 Avatar / IconButton） */
  children: ReactNode;
  /** 角标显示内容（数字或短文本）；dot 为 true 时忽略 */
  content?: ReactNode;
  /** 红点/状态点模式，默认 false */
  dot?: boolean;
  /** 四角定位，默认 "top-right" */
  placement?: BadgeAnchorPlacement;
  /** 目标形状；"circle" 适配圆形 Avatar，自动向圆周内收，默认 "rectangle" */
  shape?: "rectangle" | "circle";
  /** 角标语义色，默认 "danger" */
  variant?: BadgeAnchorVariant;
  /** 隐藏角标，默认 false */
  invisible?: boolean;
  /** 角标可选可访问名称；未提供且为 dot 模式时自动设 aria-hidden="true" */
  badgeLabel?: string;
  /** 角标元素的额外类名 */
  badgeClassName?: string;
};
const positions = {
  "top-right": "translate-x-1/3 -translate-y-1/3",
  "top-left": "-translate-x-1/3 -translate-y-1/3",
  "bottom-left": "-translate-x-1/3 translate-y-1/3",
  "bottom-right": "translate-x-1/3 translate-y-1/3",
};
const colors = {
  danger: "bg-danger text-canvas",
  accent: "bg-accent text-accent-fg",
  success: "bg-success text-canvas",
  warning: "bg-warning text-canvas",
  info: "bg-info text-canvas",
  default: "bg-badge text-badge-fg",
  muted: "bg-selected text-fg",
};

export function BadgeAnchor({
  children,
  content,
  dot,
  placement = "top-right",
  shape = "rectangle",
  variant = "danger",
  invisible,
  badgeLabel,
  badgeClassName,
  className,
  ...props
}: BadgeAnchorProps) {
  return (
    <span
      {...props}
      data-slot="badge-anchor"
      data-placement={placement}
      data-shape={shape}
      className={cn("relative inline-flex shrink-0", className)}
    >
      {children}
      {!invisible && (dot || content != null) && (
        <span
          data-slot="badge-anchor-badge"
          data-variant={variant}
          data-dot={dot || undefined}
          role={badgeLabel ? "img" : undefined}
          aria-label={badgeLabel}
          aria-hidden={(dot && !badgeLabel) || undefined}
          className={cn(
            "pointer-events-none absolute rounded-full ring-2 ring-canvas",
            dot
              ? "size-2.5"
              : "inline-flex h-4 min-w-4 items-center justify-center px-1 text-xs leading-none font-medium tabular-nums",
            positions[placement],
            shape === "rectangle" && (placement.startsWith("top") ? "top-0" : "bottom-0"),
            shape === "rectangle" && (placement.endsWith("right") ? "end-0" : "start-0"),
            colors[variant],
            badgeClassName,
          )}
        >
          {dot ? null : content}
        </span>
      )}
    </span>
  );
}
