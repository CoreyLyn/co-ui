import { useEffect, useRef, useState, useImperativeHandle, type ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type ScrollShadowVisibility = {
  top: boolean;
  bottom: boolean;
  left: boolean;
  right: boolean;
};

export type ScrollShadowProps = ComponentProps<"div"> & {
  /** 监测方向，默认 "vertical" */
  orientation?: "vertical" | "horizontal" | "both";
  /** 边缘渐变尺寸，默认 "md"（sm=20px / md=32px / lg=48px） */
  size?: "sm" | "md" | "lg";
  /** 是否隐藏原生滚动条，默认 false */
  hideScrollBar?: boolean;
  /** 是否启用遮罩效果，默认 true */
  isEnabled?: boolean;
  /** 边缘判定容差（px），默认 1 */
  offset?: number;
  /** 溢出状态变化回调 */
  onVisibilityChange?: (visibility: ScrollShadowVisibility) => void;
};
const empty = { top: false, bottom: false, left: false, right: false };

export function ScrollShadow({
  orientation = "vertical",
  size = "md",
  hideScrollBar,
  isEnabled = true,
  offset = 1,
  onVisibilityChange,
  ref,
  className,
  children,
  ...props
}: ScrollShadowProps) {
  const root = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!, []);
  const [visible, set] = useState(empty);
  const previous = useRef(empty);
  const callback = useRef(onVisibilityChange);
  useEffect(() => {
    callback.current = onVisibilityChange;
  }, [onVisibilityChange]);
  useEffect(() => {
    const el = root.current!;
    let frame = 0;
    function measure() {
      const v = isEnabled && orientation !== "horizontal",
        h = isEnabled && orientation !== "vertical";
      const next = {
        top: v && el.scrollTop > offset,
        bottom: v && el.scrollTop + el.clientHeight < el.scrollHeight - offset,
        left: h && el.scrollLeft > offset,
        right: h && el.scrollLeft + el.clientWidth < el.scrollWidth - offset,
      };
      if ((Object.keys(next) as (keyof typeof next)[]).every((key) => previous.current[key] === next[key])) return;
      previous.current = next;
      set(next);
      callback.current?.(next);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    el.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
    };
  }, [orientation, isEnabled, offset, children]);
  return (
    <div
      ref={root}
      tabIndex={0}
      {...props}
      data-slot="scroll-shadow"
      data-orientation={orientation}
      data-shadow-size={size}
      data-hide-scrollbar={hideScrollBar || undefined}
      data-top-scroll={visible.top || undefined}
      data-bottom-scroll={visible.bottom || undefined}
      data-left-scroll={visible.left || undefined}
      data-right-scroll={visible.right || undefined}
      className={cn(
        { vertical: "overflow-y-auto", horizontal: "overflow-x-auto", both: "overflow-auto" }[orientation],
        className,
      )}
    >
      {children}
    </div>
  );
}
