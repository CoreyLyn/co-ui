import { useState } from "react";
type Values<T> = { value?: T; defaultValue?: T; onValueChange?: (value: T) => void };
export type Selection =
  ({ selectionMode?: "single" } & Values<string | null>) | ({ selectionMode: "multiple" } & Values<string[]>);
export function useSelection<T extends Selection>(props: T) {
  const { selectionMode, value: controlled, defaultValue, onValueChange, ...rest } = props;
  const multiple = selectionMode === "multiple";
  const [local, set] = useState(defaultValue);
  const value = controlled === undefined ? local : controlled;
  const selected = Array.isArray(value) ? value : value == null ? [] : [value];
  function choose(key: string | null) {
    if (selectionMode === "multiple") {
      const next =
        key === null ? [] : selected.includes(key) ? selected.filter((v) => v !== key) : [...selected, key];
      if (props.value === undefined) set(next);
      onValueChange?.(next);
    } else {
      if (props.value === undefined) set(key);
      onValueChange?.(key);
    }
  }
  return { multiple, selected, choose, rest };
}
