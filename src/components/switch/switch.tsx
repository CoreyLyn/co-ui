import type { ComponentProps } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

export type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root>;

/**
 * 开关。需要可读的名称：用 `<label htmlFor>` 关联，或传入 `aria-label`。
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full bg-fg-faint p-0.5 transition-colors",
        "state-checked:bg-accent",
        focusRing,
        "focus-visible:outline-offset-2",
        "disabled:cursor-default disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block size-3 rounded-full bg-canvas transition-transform state-checked:translate-x-3 state-checked:bg-accent-fg"
      />
    </SwitchPrimitive.Root>
  );
}
