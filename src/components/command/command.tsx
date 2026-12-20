import { Command as CommandPrimitive, useCommandState } from "cmdk";
import { Dialog as DialogPrimitive } from "radix-ui";
import { createContext, useContext, useLayoutEffect, useRef, type ComponentProps, type Ref, type RefObject } from "react";
import { cn } from "../../lib/cn";
import { useReturnFocus } from "../../lib/return-focus";
import { Kbd, type KbdProps } from "../kbd/kbd";

export type CommandProps = ComponentProps<typeof CommandPrimitive> & {
  /** 输入框和结果列表的读屏名称。 */
  label: string;
  inputLabel?: string;
  listLabel?: string;
};

/**
 * 可搜索的命令列表。输入过滤、方向键移动、回车选中、输入法选字由 cmdk 处理。
 * 结果由外部搜索得到时，传 `shouldFilter={false}`，只渲染外部给出的条目。
 */
export function Command({ className, label, inputLabel, listLabel, ...props }: CommandProps) {
  return (
    <CommandLabel value={listLabel ?? label}>
      <CommandPrimitive
        label={inputLabel ?? label}
        data-slot="command"
        className={cn("flex flex-col overflow-hidden bg-canvas text-fg", className)}
        {...props}
      />
    </CommandLabel>
  );
}

// 列表可指定独立的读屏名称。
const CommandLabelContext = createContext("");
const CommandLabel = CommandLabelContext.Provider;

export type CommandDialogProps = ComponentProps<typeof DialogPrimitive.Root> &
  Pick<ComponentProps<typeof DialogPrimitive.Content>, "onOpenAutoFocus" | "onCloseAutoFocus"> &
  CommandProps & {
    contentRef?: Ref<HTMLDivElement>;
    /** 加在浮层外框上的类名；`className` 加在 Command 上。 */
    contentClassName?: string;
  };

/** 浮在页面上方的命令面板：点遮罩或按 Esc 关闭，关闭后焦点回到打开前聚焦的元素。 */
export function CommandDialog({
  open,
  defaultOpen,
  onOpenChange,
  modal,
  label,
  contentRef,
  onOpenAutoFocus,
  onCloseAutoFocus,
  contentClassName,
  children,
  ...props
}: CommandDialogProps) {
  const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
  return (
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} modal={modal}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay data-slot="command-overlay" className="fixed inset-0 z-50 bg-backdrop" />
        <DialogPrimitive.Content
          ref={contentRef}
          data-slot="command-dialog"
          aria-describedby={undefined}
          {...returnFocus}
          className={cn(
            "fixed inset-x-6 top-28 z-50 mx-auto max-w-150 overflow-hidden rounded-2xl border border-line bg-canvas shadow-overlay outline-none",
            contentClassName,
          )}
        >
          <DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title>
          <Command label={label} {...props}>
            {children}
          </Command>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export type CommandInputProps = ComponentProps<typeof CommandPrimitive.Input>;

/** 搜索框。占位文字用 `placeholder` 传入。 */
export function CommandInput({ className, ref, ...props }: CommandInputProps) {
  const input = useRef<HTMLInputElement | null>(null);
  useActiveDescendant(input);

  return (
    <CommandPrimitive.Input
      ref={mergeRefs(input, ref)}
      data-slot="command-input"
      className={cn(
        "h-11.5 w-full border-b border-line bg-transparent px-4 text-lg text-fg outline-none placeholder:text-fg-faint",
        className,
      )}
      {...props}
    />
  );
}

/**
 * cmdk 1.1.1 在输入过滤后不更新 aria-activedescendant，读屏会停在已被过滤掉的旧条目上。
 * 每次渲染后按当前选中的值，把元素的 aria-activedescendant 重新指向对应的条目。
 */
function useActiveDescendant(target: RefObject<HTMLElement | null>) {
  const value = useCommandState((state) => state.value);
  useLayoutEffect(() => {
    const element = target.current;
    if (!element) return;
    const root = element.closest("[cmdk-root]");
    const selected = value ? root?.querySelector(`[cmdk-item][data-value="${CSS.escape(value)}"]`) : null;
    if (selected?.id) element.setAttribute("aria-activedescendant", selected.id);
    else element.removeAttribute("aria-activedescendant");
  });
}

function mergeRefs<T>(own: RefObject<T | null>, ref: Ref<T> | undefined) {
  return (element: T | null) => {
    own.current = element;
    if (typeof ref === "function") ref(element);
    else if (ref) ref.current = element;
  };
}

export type CommandListProps = ComponentProps<typeof CommandPrimitive.List>;

/** 结果列表。没有条目时整个隐藏，CommandEmpty 要放在它外面。 */
export function CommandList({ className, ref, ...props }: CommandListProps) {
  const list = useRef<HTMLDivElement | null>(null);
  useActiveDescendant(list);
  const label = useContext(CommandLabelContext);
  const count = useCommandState((state) => state.filtered.count);
  return (
    <CommandPrimitive.List
      ref={mergeRefs(list, ref)}
      data-slot="command-list"
      label={label}
      hidden={count === 0}
      className={cn("max-h-90 scroll-py-1.5 overflow-y-auto p-1.5", className)}
      {...props}
    />
  );
}

export type CommandEmptyProps = ComponentProps<typeof CommandPrimitive.Empty>;

/** 没有任何条目时显示，文字由 children 传入。放在 CommandList 后面，不要放进列表里。 */
export function CommandEmpty({ className, ...props }: CommandEmptyProps) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("px-2.5 py-3.5 text-fg-muted", className)}
      {...props}
    />
  );
}

export type CommandItemProps = ComponentProps<typeof CommandPrimitive.Item>;

/** 一条结果。回车或点击时触发 `onSelect`；按 `value`（默认是文字内容）过滤。 */
export function CommandItem({ className, ...props }: CommandItemProps) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "flex min-h-8.5 cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-1 select-none aria-disabled:cursor-default aria-disabled:opacity-50 aria-selected:bg-selected",
        className,
      )}
      {...props}
    />
  );
}

export type CommandItemTitleProps = ComponentProps<"span">;

/** 条目标题，过长时截断。 */
export function CommandItemTitle({ className, ...props }: CommandItemTitleProps) {
  return <span data-slot="command-item-title" className={cn("max-w-3/5 flex-none truncate", className)} {...props} />;
}

export type CommandItemDescriptionProps = ComponentProps<"span">;

/** 标题后面的补充说明，占满剩余宽度，过长时截断。 */
export function CommandItemDescription({ className, ...props }: CommandItemDescriptionProps) {
  return (
    <span
      data-slot="command-item-description"
      className={cn("min-w-0 flex-1 truncate text-md text-fg-muted", className)}
      {...props}
    />
  );
}

export type CommandShortcutProps = KbdProps;

/** 条目末尾的快捷键。 */
export function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return <Kbd data-slot="command-shortcut" className={cn("ml-auto inline-flex flex-wrap items-center gap-1", className)} {...props} />;
}
