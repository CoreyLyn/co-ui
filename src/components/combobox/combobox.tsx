import { FormValues, type FormField } from "../../lib/form-values";
import { useLayoutEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Check, X, ChevronDown } from "lucide-react";
import { Icon } from "../icon/icon";
import { Chip } from "../chip/chip";
import { Input } from "../input/input";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";
import { floatingPanel } from "../../lib/panels";
import { useSelection, type Selection } from "../../lib/selection";
import type { AccessibleName } from "../../lib/accessible-name";

export type ComboboxItem = { value: string; label: string; disabled?: boolean };
export type ComboboxProps = FormField & Selection &
  AccessibleName &
  Pick<
    ComponentProps<"input">,
    | "id"
    | "aria-label"
    | "aria-labelledby"
    | "aria-describedby"
    | "aria-invalid"
    | "placeholder"
    | "disabled"
    | "readOnly"
    | "className"
  > & {
    items: readonly ComboboxItem[];
    empty: ReactNode;
    clearLabel?: string;
    filter?: (item: ComboboxItem, query: string) => boolean;
    onQueryChange?: (query: string) => void;
  };
export function Combobox(props: ComboboxProps) {
  const { multiple, selected, choose, rest } = useSelection(props);
  const {
    name,
    required,
    items,
    empty,
    clearLabel,
    filter = (item, q) => item.label.toLocaleLowerCase().includes(q.toLocaleLowerCase()),
    onQueryChange,
    className,
    disabled,
    readOnly,
    ...input
  } = rest;
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>();
  const visible = open && !disabled && !readOnly;
  const panel = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);
  useLayoutEffect(() => {
    if (visible || !exiting) return;
    const animations = panel.current?.getAnimations() ?? [];
    if (!animations.length) {
      setExiting(false);
      return;
    }
    let cancelled = false;
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (!cancelled) setExiting(false);
    });
    return () => { cancelled = true; };
  }, [visible, exiting]);
  const matches = items.filter((item) => filter(item, query));
  const enabled = matches.filter((i) => !i.disabled);
  const current = enabled.find((i) => i.value === active) ?? enabled[0];
  const label = (v: string) => items.find((i) => i.value === v)?.label ?? v;
  function search(q: string) {
    setQuery(q);
    onQueryChange?.(q);
    setActive(undefined);
  }
  function close() {
    setExiting(visible);
    setOpen(false);
    search("");
  }
  function pick(key: string) {
    choose(key);
    if (multiple) search("");
    else close();
  }
  return (
    <div
      data-slot="combobox"
      className={cn("relative w-56 max-w-full", className)}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <FormValues name={name} required={required && !readOnly} disabled={disabled} values={selected} target="input[role=combobox]" />
      {multiple && selected.length > 0 && (
        <div className="mb-1 flex flex-wrap gap-1">
          {selected.map((v) => (
            <Chip key={v} variant="accent" disabled={disabled}>
              {label(v)}
            </Chip>
          ))}
        </div>
      )}
      <div className="relative">
        <Input
          {...input}
          ref={ref}
          className="w-full pr-8"
          disabled={disabled}
          readOnly={readOnly}
          autoComplete="off"
          role="combobox"
          aria-required={required}
          aria-autocomplete="list"
          aria-expanded={visible}
          aria-controls={visible ? id : undefined}
          aria-activedescendant={visible && current ? id + "-" + matches.indexOf(current) : undefined}
          value={visible ? query : multiple ? "" : selected.map(label).join("")}
          onClick={() => {
            if (!readOnly) setOpen(true);
          }}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            setOpen(true);
            search(e.target.value);
          }}
          onKeyDown={(e) => {
            if (readOnly) return;
            if (e.nativeEvent.isComposing || e.keyCode === 229) {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) e.preventDefault();
              return;
            }
            if (e.key === "Escape" && visible) {
              e.preventDefault();
              e.stopPropagation();
              close();
            }
            if (e.key === "Enter" && visible) {
              e.preventDefault();
              if (current) pick(current.value);
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setOpen(true);
              const step = e.key === "ArrowDown" ? 1 : -1;
              const index = visible && current ? enabled.indexOf(current) + step : step === 1 ? 0 : -1;
              setActive(enabled.at((index + enabled.length) % enabled.length)?.value);
            }
          }}
        />
        {clearLabel && !disabled && !readOnly && (selected.length > 0 || query) ? (
          <button
            type="button"
            aria-label={clearLabel}
            className={cn("absolute top-1/2 right-2 -translate-y-1/2 rounded-sm text-fg-muted", focusRing)}
            onClick={() => {
              choose(null);
              close();
              ref.current?.focus();
            }}
          >
            <Icon icon={X} />
          </button>
        ) : (
          <Icon
            icon={ChevronDown}
            className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-fg-muted"
          />
        )}
      </div>
      {(visible || exiting) && (
        <div
          ref={panel}
          aria-hidden={!visible}
          data-state={visible ? "open" : "closed"}
          inert={!visible}
          id={id}
          role="listbox"
          aria-label={input["aria-label"]}
          aria-labelledby={input["aria-labelledby"]}
          aria-multiselectable={multiple}
          data-slot="combobox-list"
          className={cn(floatingPanel, "absolute top-full mt-1 max-h-60 w-full p-1")}
          onMouseDown={(e) => e.preventDefault()}
        >
          {matches.map((item, i) => (
            <div
              role="option"
              id={id + "-" + i}
              key={item.value}
              aria-disabled={item.disabled}
              aria-selected={selected.includes(item.value)}
              ref={(node) => {
                if (visible && node && item === current) node.scrollIntoView({ block: "nearest" });
              }}
              onMouseMove={() => {
                if (!item.disabled) setActive(item.value);
              }}
              onClick={() => {
                if (!item.disabled) pick(item.value);
              }}
              className={cn(
                "flex cursor-pointer items-center rounded-md px-2 py-1.5 aria-disabled:cursor-default aria-disabled:opacity-50",
                item === current && "bg-selected",
              )}
            >
              {item.label}
              {selected.includes(item.value) && <Icon icon={Check} className="ml-auto" />}
            </div>
          ))}
          {!matches.length && (
            <div role="option" aria-selected="false" aria-disabled="true" className="p-2 text-fg-muted">
              {empty}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
