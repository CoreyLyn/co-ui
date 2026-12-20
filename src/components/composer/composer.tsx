import { type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { useImperativeHandle, useLayoutEffect, useRef } from "react";
export type ComposerInputProps = Omit<ComponentProps<"textarea">, "onSubmit"> & {
  /** 达到行数上限后改为内部滚动。 */
  maxRows?: number;
  /** 允许单独按 Enter 提交，Shift + Enter 换行。 */
  submitOnEnter?: boolean;
  /** 收到输入文本，提交后由调用方决定是否清空。 */
  onSubmit?: (value: string) => void;
};
function resize(el: HTMLTextAreaElement, maxRows: number) {
  const style = getComputedStyle(el);
  const limit =
    parseFloat(style.lineHeight) * Math.max(1, maxRows) +
    parseFloat(style.paddingTop) +
    parseFloat(style.paddingBottom) +
    parseFloat(style.borderTopWidth) +
    parseFloat(style.borderBottomWidth);
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight + el.offsetHeight - el.clientHeight, Math.ceil(limit)) + "px";
}
export function ComposerInput({
  ref,
  maxRows = 8,
  submitOnEnter = false,
  onSubmit,
  onKeyDown,
  onInput,
  className,
  value,
  ...props
}: ComposerInputProps) {
  const input = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  useLayoutEffect(() => {
    const el = input.current!;
    let width = el.clientWidth;
    resize(el, maxRows);
    const observer = new ResizeObserver(() => {
      if (width !== el.clientWidth) {
        width = el.clientWidth;
        resize(el, maxRows);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, maxRows]);
  return (
    <textarea
      data-slot="composer-input"
      ref={input}
      rows={1}
      value={value}
      className={cn(
        "block w-full resize-none bg-transparent text-base leading-6 text-fg outline-none placeholder:text-fg-muted",
        className,
      )}
      {...props}
      onInput={(e) => {
        resize(e.currentTarget, maxRows);
        onInput?.(e);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (
          !onSubmit ||
          e.defaultPrevented ||
          e.nativeEvent.isComposing ||
          e.nativeEvent.keyCode === 229 ||
          e.key !== "Enter" ||
          e.shiftKey ||
          e.altKey ||
          e.currentTarget.readOnly
        )
          return;
        if (submitOnEnter || e.metaKey || e.ctrlKey) {
          e.preventDefault();
          onSubmit(e.currentTarget.value);
        }
      }}
    />
  );
}
export type ComposerProps = ComponentProps<"div">;
export function Composer({ className, ...props }: ComposerProps) {
  return (
    <div
      data-slot="composer"
      className={cn(
        "flex min-w-0 flex-col gap-3 rounded-2xl border border-field-border bg-field p-3 shadow-surface focus-within:border-accent focus-within:outline-2 focus-within:outline-accent-soft",
        className,
      )}
      {...props}
    />
  );
}

export type ComposerAttachmentsProps = ComponentProps<"div">;
export function ComposerAttachments({ className, ...props }: ComposerAttachmentsProps) {
  return (
    <div
      data-slot="composer-attachments"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
      {...props}
    />
  );
}

export type ComposerFooterProps = ComponentProps<"div">;
export function ComposerFooter({ className, ...props }: ComposerFooterProps) {
  return (
    <div
      data-slot="composer-footer"
      className={cn("flex items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export type ComposerActionsProps = ComponentProps<"div">;
export function ComposerActions({ className, ...props }: ComposerActionsProps) {
  return <div data-slot="composer-actions" className={cn("flex items-center gap-1", className)} {...props} />;
}
