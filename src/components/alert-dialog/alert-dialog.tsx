import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { AlertDialog as Primitive } from "radix-ui";
import { dialogPanel, backdrops, type BackdropProps } from "../../lib/panels";
export type AlertDialogProps = ComponentProps<typeof Primitive.Root>;

export function AlertDialog(props: AlertDialogProps) {
  return <Primitive.Root data-slot="alert-dialog" {...props} />;
}

export type AlertDialogTriggerProps = ComponentProps<typeof Primitive.Trigger>;

export function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return <Primitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

export type AlertDialogContentProps = ComponentProps<typeof Primitive.Content> & BackdropProps;

export function AlertDialogContent({ backdrop = "opaque", className, ...props }: AlertDialogContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className={cn("fixed inset-0 z-overlay", backdrops[backdrop])} data-slot="alert-dialog-overlay" />
      <Primitive.Content data-slot="alert-dialog-content" className={cn(dialogPanel, className)} {...props} />
    </Primitive.Portal>
  );
}

export type AlertDialogHeaderProps = ComponentProps<"div">;

export function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return <div data-slot="alert-dialog-header" className={cn("flex flex-col gap-1", className)} {...props} />;
}

export type AlertDialogTitleProps = ComponentProps<typeof Primitive.Title>;

export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <Primitive.Title
      data-slot="alert-dialog-title"
      className={cn("text-lg leading-snug font-semibold", className)}
      {...props}
    />
  );
}

export type AlertDialogDescriptionProps = ComponentProps<typeof Primitive.Description>;

export function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <Primitive.Description
      data-slot="alert-dialog-description"
      className={cn("text-md text-fg-muted", className)}
      {...props}
    />
  );
}

export type AlertDialogFooterProps = ComponentProps<"div">;

export function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return <div data-slot="alert-dialog-footer" className={cn("flex justify-end gap-2", className)} {...props} />;
}

export type AlertDialogCancelProps = ComponentProps<typeof Primitive.Cancel>;

export function AlertDialogCancel(props: AlertDialogCancelProps) {
  return <Primitive.Cancel data-slot="alert-dialog-cancel" {...props} />;
}

export type AlertDialogActionProps = ComponentProps<typeof Primitive.Action>;

export function AlertDialogAction(props: AlertDialogActionProps) {
  return <Primitive.Action data-slot="alert-dialog-action" {...props} />;
}
