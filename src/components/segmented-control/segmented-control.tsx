import { useLayoutEffect, useRef, type ComponentProps } from "react";
import { RadioGroup } from "radix-ui";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";

export type SegmentedControlProps = Omit<
  ComponentProps<typeof RadioGroup.Root>,
  "orientation" | "asChild"
> & {
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
};

export function SegmentedControl({
  children,
  size = "md",
  fullWidth,
  className,
  onKeyDownCapture,
  ...props
}: SegmentedControlProps) {
  const indicator = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const block = indicator.current!;
    const group = block.parentElement!;
    function measure() {
      const selected = group.querySelector<HTMLElement>(':scope > [aria-checked="true"]');
      block.hidden = !selected;
      if (!selected) return;
      block.style.width = selected.offsetWidth + "px";
      block.style.transform = "translateX(" + selected.offsetLeft + "px)";
    }
    const resize = new ResizeObserver(measure);
    function observe() {
      resize.disconnect();
      resize.observe(group);
      group.querySelectorAll(':scope > [role="radio"]').forEach((item) => resize.observe(item));
      measure();
    }
    observe();
    const changes = new MutationObserver(observe);
    changes.observe(group, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-checked", "dir"],
    });
    return () => {
      changes.disconnect();
      resize.disconnect();
    };
  }, []);
  return (
    <RadioGroup.Root
      {...props}
      orientation="horizontal"
      data-slot="segmented-control"
      data-size={size}
      data-sm={size === "sm" || undefined}
      data-lg={size === "lg" || undefined}
      className={cn(
        "group/segment relative inline-flex items-stretch gap-0.5 rounded-xl bg-surface-secondary p-1",
        fullWidth && "w-full",
        className,
      )}
      onKeyDownCapture={(event) => {
        onKeyDownCapture?.(event);
        if (
          event.defaultPrevented ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
        )
          return;
        // 在同一次按键中完成选中与聚焦，避免快速松键时仅移动焦点。
        event.preventDefault();
        const items = event.currentTarget.querySelectorAll<HTMLButtonElement>(
          ':scope > [role="radio"]:enabled',
        );
        const current = Array.from(items).findIndex((item) => item === event.target);
        if (current < 0) return;
        const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
        const step = (event.key === "ArrowRight") !== rtl ? 1 : -1;
        let index = current + step;
        if (event.key === "Home") index = 0;
        else if (event.key === "End") index = items.length - 1;
        else if (props.loop !== false) index = (index + items.length) % items.length;
        const item = items[index];
        item?.click();
        item?.focus();
      }}
    >
      <span
        ref={indicator}
        aria-hidden="true"
        data-slot="segmented-indicator"
        className="pointer-events-none absolute inset-y-1 left-0 rounded-lg bg-overlay shadow-surface"
      />
      {children}
    </RadioGroup.Root>
  );
}
export type SegmentedControlItemProps = ComponentProps<typeof RadioGroup.Item>;
export function SegmentedControlItem({ className, ...props }: SegmentedControlItemProps) {
  return (
    <RadioGroup.Item
      data-slot="segmented-control-item"
      className={cn(
        "relative inline-flex grow cursor-pointer items-center justify-center gap-2 rounded-lg px-3 h-7.5 whitespace-nowrap text-md font-medium text-fg-muted aria-checked:text-fg enabled:hover:text-fg disabled:cursor-default disabled:opacity-50 group-data-sm/segment:h-6 group-data-sm/segment:px-2 group-data-sm/segment:text-sm group-data-lg/segment:h-9 group-data-lg/segment:px-4 group-data-lg/segment:text-lg",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}
