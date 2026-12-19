import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";
import { useReturnFocus } from "../../lib/return-focus";
import { Icon } from "../icon/icon";

export type DialogProps = ComponentProps<typeof DialogPrimitive.Root>;
export type DialogTriggerProps = ComponentProps<typeof DialogPrimitive.Trigger>;
export type DialogCloseProps = ComponentProps<typeof DialogPrimitive.Close>;
export type DialogOverlayProps = ComponentProps<typeof DialogPrimitive.Overlay>;

/** 对话框。焦点、Esc 关闭和焦点归还由 Radix Dialog 处理。 */
export function Dialog(props: DialogProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

export function DialogTrigger(props: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

/** 关闭对话框。常用 `asChild` 包一个 Button。 */
export function DialogClose(props: DialogCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn("fixed inset-0 z-50 bg-backdrop", className)}
      {...props}
    />
  );
}

export type DialogContentProps = ComponentProps<typeof DialogPrimitive.Content> & {
  /** 右上角关闭按钮的读屏文字。不传就不显示这个按钮。 */
  closeLabel?: string;
};

/**
 * 对话框本体，自带遮罩，渲染到 body 末尾。
 * 关闭后焦点回到打开前聚焦的元素（不一定是 DialogTrigger）。
 * 里面必须有 DialogTitle；没有 DialogDescription 时传 `aria-describedby={undefined}`。
 */
export function DialogContent({
  className,
  children,
  closeLabel,
  onOpenAutoFocus,
  onCloseAutoFocus,
  ...props
}: DialogContentProps) {
  const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "fixed inset-x-6 top-1/2 z-50 mx-auto flex max-w-120 dialog-height overflow-y-auto -translate-y-1/2 flex-col gap-4 rounded-2xl border border-line bg-canvas p-5 text-fg shadow-overlay outline-none",
          className,
        )}
        {...props}
        {...returnFocus}
      >
        {children}
        {closeLabel !== undefined && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            aria-label={closeLabel}
            className={cn("absolute top-3 right-3 inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-hover hover:text-fg", focusRing)}
          >
            <Icon icon={X} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export type DialogHeaderProps = ComponentProps<"div">;

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div data-slot="dialog-header" className={cn("flex flex-col gap-1 pr-6", className)} {...props} />;
}

export type DialogTitleProps = ComponentProps<typeof DialogPrimitive.Title>;

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-snug font-semibold", className)}
      {...props}
    />
  );
}

export type DialogDescriptionProps = ComponentProps<typeof DialogPrimitive.Description>;

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-md text-fg-muted", className)}
      {...props}
    />
  );
}

export type DialogFooterProps = ComponentProps<"div">;

/** 对话框底部的按钮行，靠右排列。 */
export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div data-slot="dialog-footer" className={cn("flex justify-end gap-2", className)} {...props} />;
}
