import { useState, type ComponentProps } from "react";
import { InputGroup } from "../input-group/input-group";
import { cn } from "../../lib/cn";
export type TimeFieldProps = Pick<
  ComponentProps<"input">,
  "aria-invalid" | "aria-describedby" | "disabled" | "readOnly" | "className" | "name" | "required" | "id"
> & {
  hourLabel: string;
  minuteLabel: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
const separator = ":";
export function TimeField({
  hourLabel,
  minuteLabel,
  value,
  defaultValue = "",
  onValueChange,
  className,
  id,
  name,
  ...props
}: TimeFieldProps) {
  const [local, set] = useState(defaultValue);
  const time = value ?? local;
  const [draft, edit] = useState<{ index: number; text: string }>();
  // 缺一段时只保留编辑草稿，避免提交不完整的时间。
  const [partial, setPartial] = useState<{ base: string; parts: string[] }>();
  if (partial && partial.base !== time) setPartial(undefined);
  const incomplete = partial?.base === time;
  const parts = incomplete ? partial.parts : time.split(separator);
  function commit(index: number, n: number) {
    const filled = String(n).padStart(2, "0");
    const other = parts[1 - index] ?? "00";
    const pair = index === 0 ? [filled, other] : [other, filled];
    if (incomplete && !other) {
      setPartial({ base: time, parts: pair });
      return;
    }
    setPartial(undefined);
    const next = pair.map((part) => part || "00").join(separator);
    if (value === undefined) set(next);
    onValueChange?.(next);
  }
  function segment(index: number, label: string, max: number) {
    const part = parts[index] ?? "";
    const shown = draft?.index === index ? draft.text : part;
    return (
      <input
        {...props}
        id={index === 0 ? id : undefined}
        role="spinbutton"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={shown ? Number(shown) : undefined}
        value={shown}
        inputMode="numeric"
        className="w-5 rounded-sm bg-transparent text-center outline-none focus:bg-selected"
        onFocus={(e) => e.currentTarget.select()}
        onClick={(e) => e.currentTarget.select()}
        onBlur={() => {
          if (draft?.index === index && shown) commit(index, Number(shown));
          edit(undefined);
        }}
        onChange={(e) => {
          if (props.readOnly || props.disabled) return;
          const text = e.target.value;
          if (!text) {
            edit(undefined);
            if (parts[1 - index]) {
              const remaining = [...parts];
              remaining[index] = "";
              setPartial({ base: time, parts: remaining });
              return;
            }
            setPartial(undefined);
            if (value === undefined) set("");
            onValueChange?.("");
            return;
          }
          if (!/^\d{1,2}$/.test(text) || Number(text) > max) return;
          if (text.length === 1 && Number(text) <= Math.floor(max / 10)) {
            edit({ index, text });
            return;
          }
          edit(undefined);
          commit(index, Number(text));
          if (index === 0)
            queueMicrotask(() => e.target.parentElement?.querySelectorAll("input")[1]?.focus());
          else queueMicrotask(() => e.target.select());
        }}
        onKeyDown={(e) => {
          if (props.readOnly || props.disabled) return;
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            edit(undefined);
            commit(index, (Number(shown) + (e.key === "ArrowUp" ? 1 : -1) + max + 1) % (max + 1));
            const el = e.currentTarget;
            queueMicrotask(() => el.select());
          }
        }}
      />
    );
  }
  return (
    <InputGroup
      data-slot="time-field"
      aria-invalid={props["aria-invalid"]}
      className={cn(
        "border-border bg-canvas px-2 text-fg tabular-nums outline-accent aria-invalid:border-danger aria-invalid:outline-danger",
        props.readOnly && "bg-surface text-fg-muted",
        props.disabled && "opacity-50",
        className,
      )}
    >
      {segment(0, hourLabel, 23)}
      <span aria-hidden="true">{separator}</span>
      {segment(1, minuteLabel, 59)}
      {name && <input type="hidden" name={name} value={incomplete ? "" : time} disabled={props.disabled} />}
    </InputGroup>
  );
}
