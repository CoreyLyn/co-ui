import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type KbdProps = ComponentProps<"kbd">;

/** 键盘按键或快捷键。 */
export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "rounded-sm border border-line bg-surface px-1.5 py-px font-sans text-sm whitespace-nowrap text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

export type KbdGroupProps = ComponentProps<"span">;

/** 可换行的多键组合。 */
export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return <span data-slot="kbd-group" className={cn("inline-flex flex-wrap items-center gap-1", className)} {...props} />;
}
