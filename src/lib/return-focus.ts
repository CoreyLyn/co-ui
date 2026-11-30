import { useRef } from "react";

type FocusEventHandler = (event: Event) => void;

/**
 * 关闭浮层后把焦点还给打开前聚焦的元素。
 *
 * Radix Dialog 只会把焦点还给 DialogTrigger；用快捷键或别的按钮打开时没有 Trigger，焦点会掉到 body 上。
 * 这里在打开时记下当时的焦点，关闭时还回去。返回值传给 Content 的 onOpenAutoFocus / onCloseAutoFocus。
 */
export function useReturnFocus(onOpenAutoFocus?: FocusEventHandler, onCloseAutoFocus?: FocusEventHandler) {
  const previous = useRef<HTMLElement | null>(null);
  return {
    onOpenAutoFocus(event: Event) {
      // 这个事件在焦点移进浮层之前触发，此时 activeElement 还是打开前的元素。
      previous.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      onOpenAutoFocus?.(event);
    },
    onCloseAutoFocus(event: Event) {
      onCloseAutoFocus?.(event);
      if (event.defaultPrevented) return;
      const target = previous.current;
      previous.current = null;
      if (target?.isConnected && target !== document.body) {
        event.preventDefault();
        target.focus();
      }
    },
  };
}
