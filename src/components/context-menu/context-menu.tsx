import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { ContextMenu as Primitive } from "radix-ui";
import { floatingPanel, menuItem } from "../../lib/panels";
import { Icon } from "../icon/icon";
import { Check, Minus, ChevronRight } from "lucide-react";

export type ContextMenuProps = ComponentProps<typeof Primitive.Root>;

export function ContextMenu(props: ContextMenuProps) {
  return <Primitive.Root data-slot="context-menu" {...props} />;
}

export type ContextMenuTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function ContextMenuTrigger(props: ContextMenuTriggerProps) {
  return <Primitive.Trigger data-slot="context-menu-trigger" {...props} />;
}

export type ContextMenuContentProps = ComponentProps<typeof Primitive.Content>;

export function ContextMenuContent({ className, ...props }: ContextMenuContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="context-menu-content"
        collisionPadding={8}
        className={cn(floatingPanel, "min-w-48 p-1", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}

export type ContextMenuGroupProps = ComponentProps<typeof Primitive.Group>;

export function ContextMenuGroup(props: ContextMenuGroupProps) {
  return <Primitive.Group data-slot="context-menu-group" {...props} />;
}

export type ContextMenuLabelProps = ComponentProps<typeof Primitive.Label>;

export function ContextMenuLabel({ className, ...props }: ContextMenuLabelProps) {
  return (
    <Primitive.Label
      data-slot="context-menu-label"
      className={cn("px-2 py-1 text-sm font-medium text-fg-muted", className)}
      {...props}
    />
  );
}

export type ContextMenuItemProps = ComponentProps<typeof Primitive.Item> & { tone?: "default" | "danger" };

export function ContextMenuItem({ className, tone = "default", ...props }: ContextMenuItemProps) {
  return (
    <Primitive.Item
      data-slot="context-menu-item"
      data-tone={tone}
      className={cn(menuItem, tone === "danger" && "text-danger data-highlighted:bg-danger-soft", className)}
      {...props}
    />
  );
}

export type ContextMenuCheckboxItemProps = ComponentProps<typeof Primitive.CheckboxItem>;

export function ContextMenuCheckboxItem({ className, children, ...props }: ContextMenuCheckboxItemProps) {
  return (
    <Primitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(menuItem, "relative pl-8", className)}
      {...props}
    >
      <Primitive.ItemIndicator className="absolute left-2 inline-flex">
        <Icon icon={props.checked === "indeterminate" ? Minus : Check} />
      </Primitive.ItemIndicator>
      {children}
    </Primitive.CheckboxItem>
  );
}

export type ContextMenuSeparatorProps = ComponentProps<typeof Primitive.Separator>;

export function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return (
    <Primitive.Separator
      data-slot="context-menu-separator"
      className={cn("my-1 h-px bg-line", className)}
      {...props}
    />
  );
}

export type ContextMenuShortcutProps = ComponentProps<"span">;

export function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn("ml-auto pl-4 text-sm text-fg-muted", className)}
      {...props}
    />
  );
}

export type ContextMenuSubProps = ComponentProps<typeof Primitive.Sub>;
export function ContextMenuSub(props: ContextMenuSubProps) {
  return <Primitive.Sub data-slot="context-menu-sub" {...props} />;
}
export type ContextMenuSubTriggerProps = ComponentProps<typeof Primitive.SubTrigger>;
export function ContextMenuSubTrigger({ children, className, ...props }: ContextMenuSubTriggerProps) {
  return (
    <Primitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      className={cn(menuItem, "aria-expanded:bg-selected", className)}
      {...props}
    >
      {children}
      <Icon icon={ChevronRight} className="ml-auto text-fg-muted" />
    </Primitive.SubTrigger>
  );
}
export type ContextMenuSubContentProps = ComponentProps<typeof Primitive.SubContent>;
export function ContextMenuSubContent({ className, ...props }: ContextMenuSubContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.SubContent
        data-slot="context-menu-sub-content"
        collisionPadding={8}
        sideOffset={4}
        className={cn(floatingPanel, "min-w-48 p-1", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
