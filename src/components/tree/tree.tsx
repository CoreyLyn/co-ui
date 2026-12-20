import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Children, isValidElement, useState, useId, Fragment, type KeyboardEvent } from "react";
import { ChevronRight } from "lucide-react";
import { Icon } from "../icon/icon";
export type TreeItemProps = ComponentProps<"div"> & {
  /** 整棵树内唯一且稳定的节点标识。 */
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
};
export function TreeItem({
  value,
  label,
  icon,
  meta,
  disabled,
  children,
  className,
  ...props
}: TreeItemProps) {
  // 分离行和子组，避免展开时读屏把后代名称拼入当前行。
  const id = useId();
  return (
    <li role="none" className="flex flex-col gap-0.5">
      <div
        role="treeitem"
        data-slot="tree-item"
        data-value={value}
        aria-disabled={disabled || undefined}
        aria-owns={children ? id : undefined}
        aria-labelledby={id + "-row"}
        className={cn("flex min-w-0 flex-col gap-0.5 outline-none", className)}
        {...props}
      >
        <span
          id={id + "-row"}
          className={cn(
            "flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1",
            disabled
              ? "cursor-default text-fg-muted"
              : props["aria-selected"]
                ? "bg-selected font-medium"
                : "hover:bg-hover",
          )}
        >
          <span className="size-4 shrink-0 text-fg-muted">
            {props["aria-expanded"] !== undefined && (
              <Icon
                icon={ChevronRight}
                className={cn("motion-safe:transition-transform", props["aria-expanded"] && "rotate-90")}
              />
            )}
          </span>
          {icon}
          <span className="truncate">{label}</span>
          {meta != null && <span className="ms-auto text-xs text-fg-muted">{meta}</span>}
        </span>
      </div>
      {children && (
        <ul id={id} role="group" className="ms-4 flex flex-col gap-0.5 border-s border-line ps-1">
          {children}
        </ul>
      )}
    </li>
  );
}
export type TreeProps = Omit<ComponentProps<"ul">, "onSelect"> & {
  expandedKeys?: readonly string[];
  defaultExpandedKeys?: readonly string[];
  onExpandedChange?: (keys: string[]) => void;
  selectedKey?: string | null;
  defaultSelectedKey?: string | null;
  onSelect?: (key: string) => void;
};
export function Tree({
  expandedKeys,
  defaultExpandedKeys = [],
  onExpandedChange,
  selectedKey,
  defaultSelectedKey = null,
  onSelect,
  className,
  children,
  ...props
}: TreeProps) {
  const [expanded, setExpanded] = useState(defaultExpandedKeys);
  const [selected, setSelected] = useState(defaultSelectedKey);
  const [focus, setFocus] = useState<string>();
  const keys = new Set(expandedKeys ?? expanded);
  const current = selectedKey === undefined ? selected : selectedKey;
  const visible: string[] = [];
  const parents = new Map<string, string>();
  function collect(nodes: ReactNode): ReactNode {
    return Children.map(nodes, (node) => {
      if (isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment)
        return collect(node.props.children);
      if (!isValidElement<TreeItemProps>(node) || node.type !== TreeItem) return null;
      const { value, disabled, children: sub, onClick, onKeyDown, onFocus, ...rest } = node.props;
      const branch = Children.toArray(sub).length > 0;
      const open = !disabled && branch && keys.has(value);
      function toggle() {
        const next = new Set(keys);
        if (open) next.delete(value);
        else next.add(value);
        if (!expandedKeys) setExpanded([...next]);
        onExpandedChange?.([...next]);
      }
      function select() {
        if (selectedKey === undefined) setSelected(value);
        onSelect?.(value);
      }
      function navigate(e: KeyboardEvent<HTMLDivElement>) {
        const index = visible.indexOf(value);
        let target: string | undefined;
        switch (e.key) {
          case "ArrowDown":
            target = visible[index + 1];
            break;
          case "ArrowUp":
            target = visible[index - 1];
            break;
          case "Home":
            target = visible[0];
            break;
          case "End":
            target = visible.at(-1);
            break;
          case "ArrowRight":
            if (branch && !open) toggle();
            else if (open && parents.get(visible[index + 1]!) === value) target = visible[index + 1];
            break;
          case "ArrowLeft":
            if (open) toggle();
            else target = parents.get(value);
            break;
          case "Enter":
          case " ":
            select();
            break;
          default:
            return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (target !== undefined)
          Array.from(
            e.currentTarget.closest('[role="tree"]')!.querySelectorAll<HTMLElement>('[role="treeitem"]'),
          )
            .find((el) => el.dataset.value === target)
            ?.focus();
      }
      return (
        <TreeItem
          {...rest}
          value={value}
          disabled={disabled}
          aria-selected={current === value}
          aria-expanded={branch ? open : undefined}
          tabIndex={!disabled && value === entry ? 0 : -1}
          onFocus={(e) => {
            if (e.target === e.currentTarget) {
              setFocus(value);
              onFocus?.(e);
            }
          }}
          onClick={(e) => {
            if (disabled) return;
            onClick?.(e);
            if (e.defaultPrevented) return;
            e.currentTarget.focus();
            select();
            if (branch) toggle();
          }}
          onKeyDown={(e) => {
            if (disabled || e.target !== e.currentTarget) return;
            onKeyDown?.(e);
            if (!e.defaultPrevented) navigate(e);
          }}
        >
          {open && collect(sub)}
        </TreeItem>
      );
    });
  }

  // 先按可见顺序记录可聚焦行，再确定唯一的 Tab 入口。
  function scan(nodes: ReactNode, parent?: string) {
    Children.forEach(nodes, (node) => {
      if (!isValidElement<TreeItemProps>(node)) return;
      if (node.type === Fragment) return scan(node.props.children, parent);
      if (node.type !== TreeItem) return;
      const { value, disabled, children } = node.props;
      if (!disabled) visible.push(value);
      if (parent !== undefined) parents.set(value, parent);
      if (!disabled && keys.has(value)) scan(children, value);
    });
  }
  scan(children);
  const entry = [focus, current].find((key) => key != null && visible.includes(key)) ?? visible[0];
  return (
    <ul
      role="tree"
      data-slot="tree"
      className={cn("flex min-w-0 flex-col gap-0.5 text-md text-fg", className)}
      {...props}
    >
      {collect(children)}
    </ul>
  );
}
