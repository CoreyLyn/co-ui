import type { ComponentProps } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";

export type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root> & { size?: "sm" | "md" | "lg" };

/**
 * 开关。需要可读的名称：用 `<label htmlFor>` 关联，或传入 `aria-label`。
 */
export function Switch({ size = "md", className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center rounded-full bg-fg-faint p-0.5 align-middle",
        { sm: "h-3.5 w-6", md: "h-4 w-7", lg: "h-5 w-9" }[size],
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
        className={cn(
          "pointer-events-none block rounded-full bg-canvas transition-transform duration-spring ease-spring state-checked:bg-accent-fg",
          {
            sm: "size-2.5 state-checked:translate-x-2.5",
            md: "size-3 state-checked:translate-x-3",
            lg: "size-4 state-checked:translate-x-4",
          }[size],
        )}
      />
    </SwitchPrimitive.Root>
  );
}
