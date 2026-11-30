import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * 图标规范：lucide 的 24 格画布，线宽 2，圆头圆角，显示为 16px（实际线宽约 1.33px）。
 * lucide 没有的图标按同一规范绘制，再交给 Icon 渲染。
 */
export const iconSpec = {
  size: 16,
  strokeWidth: 2,
  viewBox: "0 0 24 24",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export type IconProps = Omit<LucideProps, "size" | "strokeWidth" | "absoluteStrokeWidth" | "ref"> & {
  /** lucide-react 导出的图标组件，例如 `Search`。 */
  icon: LucideIcon;
};

/**
 * 按统一尺寸和线宽渲染 lucide 图标。默认是装饰性的（对读屏隐藏）；
 * 传入 `aria-label` 时作为有意义的图片暴露给读屏。
 */
export function Icon({ icon: Glyph, className, ...props }: IconProps) {
  const labelled = props["aria-label"] !== undefined;
  return (
    <Glyph
      size={iconSpec.size}
      strokeWidth={iconSpec.strokeWidth}
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      data-slot="icon"
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
