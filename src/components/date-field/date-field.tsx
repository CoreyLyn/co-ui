import { useState, useEffect, useRef, useMemo, type ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { InputGroup } from "../input-group/input-group";

export type DateFieldProps = Pick<
  ComponentProps<"input">,
  "id" | "name" | "required" | "disabled" | "readOnly" | "aria-invalid" | "aria-describedby" | "className"
> & {
  /** 年份段读屏名称（必填） */
  yearLabel: string;
  /** 月份段读屏名称（必填） */
  monthLabel: string;
  /** 日期段读屏名称（必填） */
  dayLabel: string;
  /** ISO 8601 日期字符串 "YYYY-MM-DD" 或 "" */
  value?: string;
  /** 非受控初始值 */
  defaultValue?: string;
  /** 完整日期变更或清空时回调 */
  onValueChange?: (value: string) => void;
  /** 决定年/月/日顺序与分隔符的区域设置，默认 "en" */
  locale?: string;
  /** 最小日期 "YYYY-MM-DD" */
  min?: string;
  /** 最大日期 "YYYY-MM-DD" */
  max?: string;
};
type Segment = "year" | "month" | "day";
type Parts = Record<Segment, string>;

function split(iso: string): Parts {
  const [year = "", month = "", day = ""] = iso.split("-");
  return { year, month, day };
}

function days({ year, month }: Parts) {
  if (!month) return 31;
  const date = new Date(0);
  date.setUTCFullYear(Number(year || 2000), Number(month), 0);
  return date.getUTCDate();
}

function layout(locale: string) {
  return new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
  }).formatToParts(new Date(Date.UTC(2024, 10, 22)));
}

export function DateField({
  yearLabel,
  monthLabel,
  dayLabel,
  value,
  defaultValue = "",
  onValueChange,
  locale = "en",
  min,
  max,
  id,
  name,
  className,
  ...props
}: DateFieldProps) {
  const labels = { year: yearLabel, month: monthLabel, day: dayLabel };
  const format = useMemo(() => layout(locale), [locale]);
  const [local, setLocal] = useState(defaultValue);
  const iso = value ?? local;
  const [draft, edit] = useState<{ base: string; parts: Parts; typing?: Segment }>();
  if (draft && draft.base !== iso) edit(undefined);
  const current = draft?.base === iso ? draft : undefined;
  const parts = current?.parts ?? split(iso);
  const root = useRef<HTMLDivElement>(null);
  const composing = useRef(false);
  useEffect(() => {
    const form = root.current?.querySelector("input")?.form;
    function reset() {
      if (value === undefined) setLocal(defaultValue);
      edit(undefined);
    }
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [value, defaultValue]);
  function commit(key: Segment, text: string) {
    const next = { ...parts, [key]: text };
    for (const part of ["year", "month", "day"] as const) {
      if (!next[part]) continue;
      const limit = part === "year" ? 9999 : part === "month" ? 12 : days(next);
      next[part] = String(Math.min(limit, Math.max(1, Number(next[part])))).padStart(part === "year" ? 4 : 2, "0");
    }
    const filled = Object.values(next).filter(Boolean).length;
    if (filled && filled < 3) {
      edit({ base: iso, parts: next });
      return;
    }
    let result = filled ? [next.year, next.month, next.day].join("-") : "";
    if (result && min && result < min) result = min;
    if (result && max && result > max) result = max;
    edit(undefined);
    if (value === undefined) setLocal(result);
    onValueChange?.(result);
  }
  function focus(index: number) {
    const input = root.current?.querySelectorAll<HTMLInputElement>('input[role="spinbutton"]')[index];
    input?.focus();
    input?.select();
  }
  function segment(key: Segment, index: number) {
    const limit = key === "year" ? 9999 : key === "month" ? 12 : days(parts);
    const width = key === "year" ? 4 : 2;
    const shown = parts[key];
    function input(raw: string) {
      const text = raw.replace(/\D/g, "").slice(0, width);
      if (!text && raw) return;
      if (text.length === width || Number(text) > Math.floor(limit / 10)) {
        commit(key, text);
        queueMicrotask(() => focus(Math.min(index + 1, 2)));
      } else if (!text) commit(key, "");
      else edit({ base: iso, parts: { ...parts, [key]: text }, typing: key });
    }
    return (
      <input
        {...props}
        key={key}
        data-field-name={name}
        data-slot="date-field-segment"
        data-segment={key}
        id={index === 0 ? id : undefined}
        role="spinbutton"
        inputMode="numeric"
        aria-label={labels[key]}
        aria-valuemin={1}
        aria-valuemax={limit}
        aria-valuenow={Number(shown) || undefined}
        value={shown}
        className={cn(
          key === "year" ? "w-10" : "w-6",
          "rounded-sm bg-transparent text-center outline-none focus:bg-selected",
        )}
        onFocus={(e) => e.currentTarget.select()}
        onClick={(e) => e.currentTarget.select()}
        onCompositionStart={() => {
          composing.current = true;
        }}
        onCompositionEnd={(e) => {
          composing.current = false;
          input(e.currentTarget.value);
        }}
        onChange={(e) => {
          if (!composing.current) input(e.target.value);
        }}
        onBlur={() => {
          if (current?.typing === key) commit(key, shown);
        }}
        onKeyDown={(e) => {
          if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229) return;
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            focus(index + (e.key === "ArrowLeft" ? -1 : 1));
            return;
          }
          if (props.readOnly || props.disabled) return;
          if (e.key === "Backspace" || e.key === "Delete") {
            e.preventDefault();
            if (shown) commit(key, "");
            else if (e.key === "Backspace") focus(index - 1);
          }
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            const n = Number(shown) + (e.key === "ArrowUp" ? 1 : -1);
            commit(
              key,
              String(key === "year" ? Math.max(1, Math.min(n, limit)) : n < 1 ? limit : n > limit ? 1 : n),
            );
            queueMicrotask(() => focus(index));
          }
        }}
      />
    );
  }
  let index = 0;
  return (
    <InputGroup
      ref={root}
      data-slot="date-field"
      aria-invalid={props["aria-invalid"]}
      className={cn(
        "border-field-border bg-field px-2 text-fg tabular-nums outline-accent aria-invalid:border-danger aria-invalid:outline-danger",
        props.readOnly && "bg-surface text-fg-muted",
        props.disabled && "opacity-50",
        className,
      )}
    >
      {format.map(({ type, value }, i) =>
        type === "literal" ? (
          <span key={i} data-slot="date-field-separator" aria-hidden="true" className="text-fg-faint select-none">
            {value.trim()}
          </span>
        ) : type === "year" || type === "month" || type === "day" ? (
          segment(type, index++)
        ) : null,
      )}
      {name && <input type="hidden" name={name} disabled={props.disabled} value={current ? "" : iso} />}
    </InputGroup>
  );
}
