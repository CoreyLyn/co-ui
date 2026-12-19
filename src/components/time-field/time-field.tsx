import { useState, type ComponentProps } from "react";
import { InputGroup } from "../input-group/input-group";
import { cn } from "../../lib/cn";
export type TimeFieldProps = Pick<
  ComponentProps<"input">,
  "aria-invalid" | "aria-describedby" | "disabled" | "readOnly" | "className" | "name"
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
  name,
  ...props
}: TimeFieldProps) {
  const [local, set] = useState(defaultValue);
  const time = value ?? local;
  const [draft, edit] = useState<{ index: number; text: string }>();
  const parts = time.split(separator);
  function commit(index: number, n: number) {
    const next = [0, 1]
      .map((i) => (i === index ? String(n).padStart(2, "0") : parts[i] || "00"))
      .join(separator);
    if (value === undefined) set(next);
    onValueChange?.(next);
  }
  function segment(index: number, label: string, max: number) {
    const part = parts[index] ?? "";
    const shown = draft?.index === index ? draft.text : part;
    return (
      <input
        {...props}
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
      {name && <input type="hidden" name={name} value={time} disabled={props.disabled} />}
    </InputGroup>
  );
}
