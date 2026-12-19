import { FormValues, type FormField } from "../../lib/form-values";
import { useRef, useState, createContext, useContext, type ComponentProps } from "react";
import { Check } from "lucide-react";
import { Icon } from "../icon/icon";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";
import { useSelection, type Selection } from "../../lib/selection";
import type { AccessibleName } from "../../lib/accessible-name";

const Context = createContext<ReturnType<typeof useSelection> | null>(null);
type Div = ComponentProps<"div">;
export type ListBoxProps = Omit<Div, "defaultValue"> & FormField & Selection & AccessibleName;
export function ListBox(props: ListBoxProps) {
  const state = useSelection(props);
  const [inside, focus] = useState(false);
  const search = useRef({ prefix: "", time: 0 });
  const { name, required, className, onKeyDown, onFocus, onBlur, ...rest } = state.rest;
  return (
    <Context value={state}>
      <FormValues name={name} required={required} values={state.selected} target="[role=listbox]" />
      <div
        {...rest}
        role="listbox"
        data-slot="list-box"
        aria-required={required}
        aria-multiselectable={state.multiple}
        tabIndex={inside ? -1 : 0}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            search.current = { prefix: "", time: 0 };
            focus(false);
          }
          onBlur?.(e);
        }}
        className={cn("w-56 max-w-full rounded-xl border border-line bg-canvas p-1 text-fg", className)}
        onFocus={(e) => {
          onFocus?.(e);
          focus(true);
          if (e.target === e.currentTarget) {
            const items = options(e.currentTarget);
            (items.find((el) => el.ariaSelected === "true") ?? items[0])?.focus();
          }
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return;
          const items = options(e.currentTarget);
          const i = items.indexOf(e.target as HTMLElement);
          if (i < 0) return;
          const keys: Record<string, number> = {
            ArrowDown: Math.min(i + 1, items.length - 1),
            ArrowUp: Math.max(i - 1, 0),
            Home: 0,
            End: items.length - 1,
          };
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            items[i]?.click();
          } else if (Object.hasOwn(keys, e.key)) {
            e.preventDefault();
            items[keys[e.key]!]?.focus();
          } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const key = e.key.toLocaleLowerCase();
            const previous = e.timeStamp - search.current.time < 600 ? search.current.prefix : "";
            const prefix = previous === key ? key : previous + key;
            search.current = { prefix, time: e.timeStamp };
            const start = prefix.length === 1 ? i + 1 : i;
            const ordered = [...items.slice(start), ...items.slice(0, start)];
            ordered
              .find((item) => (item.ariaLabel ?? item.textContent)?.trim().toLocaleLowerCase().startsWith(prefix))
              ?.focus();
          }
        }}
      />
    </Context>
  );
}
function options(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])'));
}
export type ListBoxOptionProps = Div & { value: string; disabled?: boolean };
export function ListBoxOption({ value, disabled, children, className, onClick, ...rest }: ListBoxOptionProps) {
  const state = useContext(Context)!;
  const selected = state.selected.includes(value);
  return (
    <div
      {...rest}
      data-slot="list-box-option"
      role="option"
      aria-selected={selected}
      aria-disabled={disabled}
      tabIndex={disabled ? undefined : -1}
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 focus-visible:-outline-offset-1 hover:bg-surface aria-selected:bg-selected aria-disabled:cursor-default aria-disabled:opacity-50",
        focusRing,
        className,
      )}
      onClick={(e) => {
        if (disabled) return;
        onClick?.(e);
        if (!e.defaultPrevented) state.choose(value);
      }}
    >
      {children}
      {selected && <Icon icon={Check} className="ml-auto text-accent-strong" />}
    </div>
  );
}
export type ListBoxGroupProps = Div & AccessibleName;
export function ListBoxGroup(props: ListBoxGroupProps) {
  return <div {...props} role="group" data-slot="list-box-group" />;
}
export type ListBoxLabelProps = Div;
export function ListBoxLabel({ className, ...rest }: Div) {
  return (
    <div
      {...rest}
      data-slot="list-box-label"
      className={cn("px-2 py-1 text-sm font-medium text-fg-muted", className)}
    />
  );
}
export type ListBoxEmptyProps = Div;
export function ListBoxEmpty({ className, ...rest }: Div) {
  return (
    <div
      {...rest}
      role="option"
      aria-disabled="true"
      aria-selected="false"
      data-slot="list-box-empty"
      className={cn("p-2 text-fg-muted", className)}
    />
  );
}
