import { type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { useLayoutEffect, useImperativeHandle, useRef } from "react";
type Bar = ComponentProps<"div">;
function controls(root: HTMLElement, includeDisabled = false) {
  return Array.from(
    root.querySelectorAll<HTMLElement>('button,a[href],input,select,[role="button"],[tabindex]'),
  ).filter(
    (el) =>
      (includeDisabled || !el.matches(':disabled,[aria-disabled="true"]')) &&
      el.closest('[role="toolbar"]') === root &&
      el.getClientRects().length,
  );
}
function useToolbar({ ref, onKeyDown, onFocus, ...props }: Bar, vertical: boolean): Bar {
  const root = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!, []);
  useLayoutEffect(() => {
    const node = root.current!;
    function sync() {
      const items = controls(node);
      const active =
        items.find((el) => el === document.activeElement) ??
        items.find((el) => el.getAttribute("tabindex") === "0") ??
        items[0];
      controls(node, true).forEach((el) => (el.tabIndex = el === active ? 0 : -1));
    }
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(node, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled", "aria-disabled", "hidden"],
    });
    return () => observer.disconnect();
  }, []);
  return {
    ...props,
    ref: root,
    role: "toolbar",
    "aria-orientation": vertical ? "vertical" : "horizontal",
    onFocus: (e) => {
      onFocus?.(e);
      const items = controls(e.currentTarget);
      if (items.includes(e.target)) items.forEach((el) => (el.tabIndex = el === e.target ? 0 : -1));
    },
    onKeyDown: (e) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      const items = controls(e.currentTarget);
      const index = items.indexOf(e.target as HTMLElement);
      if (index < 0) return;
      const next = vertical ? "ArrowDown" : "ArrowRight",
        prev = vertical ? "ArrowUp" : "ArrowLeft";
      if (![next, prev, "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      items[
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? items.length - 1
            : (index + items.length + (e.key === next ? 1 : -1)) % items.length
      ]?.focus();
    },
  };
}
export type ActionBarProps = Bar & { variant?: "plain" | "floating"; size?: "sm" | "md" };
export function ActionBar({ variant = "plain", size = "md", className, ...props }: ActionBarProps) {
  return (
    <div
      data-slot="action-bar"
      className={cn(
        "inline-flex items-center gap-1 rounded-xl",
        size === "sm" ? "p-0.5 text-sm" : "p-1 text-md",
        variant === "floating" && "border border-line bg-overlay shadow-surface",
        className,
      )}
      {...useToolbar(props, false)}
    />
  );
}
export type ToolRailProps = Bar & { orientation?: "vertical" };
export function ToolRail({ orientation = "vertical", className, ...props }: ToolRailProps) {
  return (
    <div
      data-slot="tool-rail"
      className={cn(
        "inline-flex flex-col items-center gap-1 self-start rounded-xl border border-line bg-surface p-1",
        className,
      )}
      {...useToolbar(props, orientation === "vertical")}
    />
  );
}
