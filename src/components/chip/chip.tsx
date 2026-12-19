import { Children, type ComponentProps } from "react";
import { X } from "lucide-react";
import type { AccessibleName } from "../../lib/accessible-name";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";
import { Icon } from "../icon/icon";

export type ChipProps = ComponentProps<"span"> & {
  variant?: "default" | "accent" | "muted" | "danger" | "success" | "info";
  disabled?: boolean;
} & ({ onRemove: () => void; removeLabel: string } | { onRemove?: never; removeLabel?: never });

export function Chip({
  children,
  variant = "default",
  disabled,
  onRemove,
  removeLabel,
  className,
  ...props
}: ChipProps) {
  return (
    <span
      {...props}
      data-slot="chip"
      aria-disabled={disabled}
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-md border px-2 text-sm font-medium",
        {
          default: "border-border bg-canvas text-fg",
          accent: "border-transparent bg-accent-soft text-accent-strong",
          muted: "border-transparent bg-surface text-fg-muted",
          success: "border-success-line bg-success-soft text-success",
          info: "border-info-line bg-info-soft text-info",
          danger: "border-danger-line bg-danger-soft text-danger",
        }[variant],
        onRemove && "pe-0",
        disabled && "opacity-50",
        className,
      )}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          data-slot="chip-remove"
          disabled={disabled}
          aria-label={removeLabel}
          onClick={(event) => {
            const button = event.currentTarget;
            const group = button.closest('[data-slot="tag-group"]');
            const buttons = Array.from(
              group?.querySelectorAll<HTMLButtonElement>('[data-slot="chip-remove"]:enabled') ?? [],
            );
            const index = buttons.indexOf(button);
            onRemove();
            // 等待调用方移除标签，避免抢走确认对话框等控件的焦点。
            requestAnimationFrame(() => {
              if (!button.isConnected && button.ownerDocument.activeElement === button.ownerDocument.body) {
                (buttons[index + 1] ?? buttons[index - 1])?.focus();
              }
            });
          }}
          className={cn(
            "inline-flex size-6 items-center justify-center rounded-md enabled:cursor-pointer enabled:hover:bg-current/10 focus-visible:-outline-offset-2",
            focusRing,
          )}
        >
          <Icon icon={X} />
        </button>
      )}
    </span>
  );
}

export type TagGroupProps = ComponentProps<"div"> & AccessibleName;

export function TagGroup({ children, className, ...props }: TagGroupProps) {
  return (
    <div
      {...props}
      role="list"
      data-slot="tag-group"
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {Children.map(children, (child) =>
        child != null && typeof child !== "boolean" ? (
          <div role="listitem" className="flex">
            {child}
          </div>
        ) : null,
      )}
    </div>
  );
}
