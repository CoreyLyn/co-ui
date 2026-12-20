import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { DropdownMenu as Primitive } from "radix-ui";
import { floatingPanel, menuItem } from "../../lib/panels";
import { Icon } from "../icon/icon";
import { Check, Minus, ChevronRight } from "lucide-react";

export type DropdownMenuProps = ComponentProps<typeof Primitive.Root>;

export function DropdownMenu(props: DropdownMenuProps) {
  return <Primitive.Root data-slot="dropdown-menu" {...props} />;
}

export type DropdownMenuTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  return <Primitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

export type DropdownMenuContentProps = ComponentProps<typeof Primitive.Content>;

export function DropdownMenuContent({ className, ...props }: DropdownMenuContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={5}
        collisionPadding={8}
        className={cn(floatingPanel, "min-w-48 p-1", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}

export type DropdownMenuGroupProps = ComponentProps<typeof Primitive.Group>;

export function DropdownMenuGroup(props: DropdownMenuGroupProps) {
  return <Primitive.Group data-slot="dropdown-menu-group" {...props} />;
}

export type DropdownMenuLabelProps = ComponentProps<typeof Primitive.Label>;

export function DropdownMenuLabel({ className, ...props }: DropdownMenuLabelProps) {
  return (
    <Primitive.Label
      data-slot="dropdown-menu-label"
      className={cn("px-2 py-1 text-sm font-medium text-fg-muted", className)}
      {...props}
    />
  );
}

export type DropdownMenuItemProps = ComponentProps<typeof Primitive.Item> & {
  tone?: "default" | "danger";
  variant?: "default" | "danger";
};

export function DropdownMenuItem({
  className,
  variant,
  tone = variant ?? "default",
  ...props
}: DropdownMenuItemProps) {
  return (
    <Primitive.Item
      data-slot="dropdown-menu-item"
      data-tone={tone}
      data-variant={tone}
      className={cn(menuItem, tone === "danger" && "text-danger data-highlighted:bg-danger-soft", className)}
      {...props}
    />
  );
}

export type DropdownMenuCheckboxItemProps = ComponentProps<typeof Primitive.CheckboxItem>;

export function DropdownMenuCheckboxItem({ className, children, ...props }: DropdownMenuCheckboxItemProps) {
  return (
    <Primitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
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

export type DropdownMenuSeparatorProps = ComponentProps<typeof Primitive.Separator>;

export function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <Primitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("my-1 h-px bg-line", className)}
      {...props}
    />
  );
}

export type DropdownMenuShortcutProps = ComponentProps<"span">;

export function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ml-auto pl-4 text-sm text-fg-muted", className)}
      {...props}
    />
  );
}

export type DropdownMenuSubProps = ComponentProps<typeof Primitive.Sub>;
export function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <Primitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}
export type DropdownMenuSubTriggerProps = ComponentProps<typeof Primitive.SubTrigger>;
export function DropdownMenuSubTrigger({ children, className, ...props }: DropdownMenuSubTriggerProps) {
  return (
    <Primitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      className={cn(menuItem, "aria-expanded:bg-selected", className)}
      {...props}
    >
      {children}
      <Icon icon={ChevronRight} className="ml-auto text-fg-muted" />
    </Primitive.SubTrigger>
  );
}
export type DropdownMenuSubContentProps = ComponentProps<typeof Primitive.SubContent>;
export function DropdownMenuSubContent({ className, ...props }: DropdownMenuSubContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.SubContent
        data-slot="dropdown-menu-sub-content"
        collisionPadding={8}
        sideOffset={4}
        className={cn(floatingPanel, "min-w-48 p-1", className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
