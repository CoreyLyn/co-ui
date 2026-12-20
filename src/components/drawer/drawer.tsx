import { backdrops, type BackdropProps } from "../../lib/panels";
import { X } from "lucide-react";
import { Dialog as DrawerPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";
import { useReturnFocus } from "../../lib/return-focus";
import { Icon } from "../icon/icon";

export type DrawerProps = ComponentProps<typeof DrawerPrimitive.Root>;
export type DrawerTriggerProps = ComponentProps<typeof DrawerPrimitive.Trigger>;
export type DrawerCloseProps = ComponentProps<typeof DrawerPrimitive.Close>;
type DrawerOverlayProps = ComponentProps<typeof DrawerPrimitive.Overlay>;

/** 抽屉。焦点、Esc 关闭和焦点归还由 Radix Dialog 处理。 */
export function Drawer(props: DrawerProps) {
  return <DrawerPrimitive.Root data-slot="drawer" {...props} />;
}

export function DrawerTrigger(props: DrawerTriggerProps) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

/** 关闭抽屉。常用 `asChild` 包一个 Button。 */
export function DrawerClose(props: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function DrawerOverlay({ className, ...props }: DrawerOverlayProps) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn("fixed inset-0 z-overlay bg-backdrop", className)}
      {...props}
    />
  );
}

export type DrawerContentProps = ComponentProps<typeof DrawerPrimitive.Content> & BackdropProps & {
  side?: "left" | "right" | "bottom";
  /** 右上角关闭按钮的读屏文字。不传就不显示这个按钮。 */
  closeLabel?: string;
};

/**
 * 抽屉本体，自带遮罩，渲染到 body 末尾。
 * 关闭后焦点回到打开前聚焦的元素（不一定是 DrawerTrigger）。
 * 里面必须有 DrawerTitle；没有 DrawerDescription 时传 `aria-describedby={undefined}`。
 */
export function DrawerContent({
  className,
  children,
  side = "right",
  backdrop = "opaque",
  closeLabel,
  onOpenAutoFocus,
  onCloseAutoFocus,
  ...props
}: DrawerContentProps) {
  const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
  return (
    <DrawerPrimitive.Portal>
      <DrawerOverlay className={backdrops[backdrop]} />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        data-side={side}
        className={cn(
          "fixed z-dialog flex max-h-dvh flex-col overflow-y-auto border-line bg-overlay text-fg shadow-dialog outline-none",
          side === "bottom" ? "inset-x-0 bottom-0 rounded-t-2xl border-t" : "inset-y-0 w-full max-w-104",
          side === "right" && "right-0 border-l",
          side === "left" && "left-0 border-r",
          className,
        )}
        {...props}
        {...returnFocus}
      >
        {children}
        {closeLabel !== undefined && (
          <DrawerPrimitive.Close
            data-slot="drawer-close"
            aria-label={closeLabel}
            className={cn(
              "absolute top-4 right-4 inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-hover hover:text-fg",
              focusRing,
            )}
          >
            <Icon icon={X} />
          </DrawerPrimitive.Close>
        )}
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  );
}

export type DrawerHeaderProps = ComponentProps<"div">;

export function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex shrink-0 flex-col gap-1 border-b border-line p-5 pr-12", className)}
      {...props}
    />
  );
}

export type DrawerTitleProps = ComponentProps<typeof DrawerPrimitive.Title>;

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn("text-lg leading-snug font-semibold", className)}
      {...props}
    />
  );
}

export type DrawerDescriptionProps = ComponentProps<typeof DrawerPrimitive.Description>;

export function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-md text-fg-muted", className)}
      {...props}
    />
  );
}

export type DrawerFooterProps = ComponentProps<"div">;

/** 抽屉底部的按钮行，靠右排列。 */
export function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-4", className)}
      {...props}
    />
  );
}

export type DrawerBodyProps = ComponentProps<"div">;

export function DrawerBody({ className, ...props }: DrawerBodyProps) {
  return (
    <div
      data-slot="drawer-body"
      className={cn("min-h-16 flex-auto overflow-y-auto p-5 focus-visible:-outline-offset-2", focusRing, className)}
      {...props}
    />
  );
}
