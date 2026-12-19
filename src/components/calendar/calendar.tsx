import { FormValues, dateValues } from "../../lib/form-values";
import { useState, useRef, type ComponentProps } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Icon } from "../icon/icon";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";

export type DateRange = { start: string; end: string };
export type CalendarOptions = {
  previousMonthLabel: string;
  nextMonthLabel: string;
  locale?: string;
  weekStartsOn?: 0 | 1;
  today?: string;
  minValue?: string;
  maxValue?: string;
  isDateDisabled?: (date: string) => boolean;
  className?: string;
};
type Props<T> = CalendarOptions & {
  /** 单日提交 YYYY-MM-DD，范围提交 start..end。 */
  name?: string;
  required?: boolean;
  value?: T | null;
  defaultValue?: T | null;
  onValueChange?: (value: T | null) => void;
};
export type CalendarProps = Props<string>;
export type RangeCalendarProps = Props<DateRange>;

// 只在确定本地今天时读取本地时区，所有日历运算与格式化都用 UTC。
function localToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
const date = (day: string) => new Date(day + "T00:00:00Z");
const iso = (d: Date) => d.toISOString().slice(0, 10);
function add(day: string, n: number) {
  const d = date(day);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
}
function month(day: string, n: number) {
  const d = date(day);
  const number = d.getUTCDate();
  d.setUTCMonth(d.getUTCMonth() + n + 1, 0);
  d.setUTCDate(Math.min(number, d.getUTCDate()));
  return iso(d);
}
export function Calendar(props: CalendarProps) {
  return <MonthGrid {...props} range={false} />;
}
export function RangeCalendar(props: RangeCalendarProps) {
  return <MonthGrid {...props} range />;
}
function MonthGrid(props: (CalendarProps & { range: false }) | (RangeCalendarProps & { range: true })) {
  const {
    locale = "en",
    weekStartsOn = 0,
    today = localToday(),
    minValue,
    maxValue,
    isDateDisabled,
    previousMonthLabel,
    nextMonthLabel,
    className,
  } = props;
  const [local, set] = useState(props.defaultValue);
  const selected = props.value === undefined ? local : props.value;
  const [anchor, start] = useState<string>();
  const first = anchor ?? (typeof selected === "string" ? selected : selected?.start);
  const last = anchor ?? (typeof selected === "string" ? selected : selected?.end);
  function clamp(day: string) {
    return minValue && day < minValue ? minValue : maxValue && day > maxValue ? maxValue : day;
  }
  const [cursor, move] = useState(() => clamp(first ?? today));
  const current = clamp(cursor);
  const table = useRef<HTMLTableElement>(null);
  const beginning = current.slice(0, 8) + "01";
  const offset = (date(beginning).getUTCDay() - weekStartsOn + 7) % 7;
  const initial = add(beginning, -offset);
  const count = Math.ceil((offset + date(add(month(beginning, 1), -1)).getUTCDate()) / 7);
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, calendar: "gregory", timeZone: "UTC" });
  const title = format({ year: "numeric", month: "long" }).format(date(current));
  const weekday = format({ weekday: "short" });
  const full = format({ dateStyle: "full" });
  const dayNumber = new Intl.NumberFormat(locale);
  function select(day: string) {
    move(day);
    if (props.range) {
      if (!anchor) {
        start(day);
        return;
      }
      const result = day < anchor ? { start: day, end: anchor } : { start: anchor, end: day };
      start(undefined);
      if (props.value === undefined) set(result);
      props.onValueChange?.(result);
    } else {
      if (props.value === undefined) set(day);
      props.onValueChange?.(day);
    }
  }
  const navigate: ComponentProps<"table">["onKeyDown"] = (e) => {
    const index = (date(current).getUTCDay() - weekStartsOn + 7) % 7;
    const targets: Record<string, () => string> = {
      ArrowLeft: () => add(current, -1),
      ArrowRight: () => add(current, 1),
      ArrowUp: () => add(current, -7),
      ArrowDown: () => add(current, 7),
      PageUp: () => month(current, -1),
      PageDown: () => month(current, 1),
      Home: () => add(current, -index),
      End: () => add(current, 6 - index),
    };
    if (!Object.hasOwn(targets, e.key)) return;
    e.preventDefault();
    move(clamp(targets[e.key]!()));
    queueMicrotask(() => table.current?.querySelector<HTMLButtonElement>("button[tabindex='0']")?.focus());
  };
  function arrow(step: number, label: string) {
    const target = clamp(month(current, step));
    return (
      <button
        type="button"
        aria-label={label}
        disabled={current.slice(0, 7) === target.slice(0, 7)}
        className={cn(
          "flex size-7 items-center justify-center rounded-md hover:bg-selected disabled:opacity-50",
          focusRing,
        )}
        onClick={() => move(target)}
      >
        <Icon icon={step < 0 ? ChevronLeft : ChevronRight} />
      </button>
    );
  }
  return (
    <div
      data-slot={props.range ? "range-calendar" : "calendar"}
      className={cn("w-fit rounded-xl border border-line bg-canvas p-2 text-fg", className)}
    >
      <FormValues name={props.name} required={props.required} values={dateValues(selected)} target="table button[tabindex='0']" />
      <div className="mb-1 flex items-center justify-between">
        {arrow(-1, previousMonthLabel)}
        <span aria-live="polite" className="font-medium">
          {title}
        </span>
        {arrow(1, nextMonthLabel)}
      </div>
      <table
        ref={table}
        role="grid"
        aria-label={title}
        aria-multiselectable={props.range}
        onKeyDown={navigate}
      >
        <thead>
          <tr>
            {Array.from({ length: 7 }, (_, i) => (
              <th key={i} className="h-7 text-sm font-normal text-fg-muted">
                {weekday.format(date(add(initial, i)))}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: count }, (_, row) => (
            <tr key={row}>
              {Array.from({ length: 7 }, (_, col) => {
                const day = add(initial, row * 7 + col);
                if (day.slice(0, 7) !== current.slice(0, 7)) return <td key={col} />;
                const disabled = day !== clamp(day) || isDateDisabled?.(day);
                const edge = day === first || day === last;
                const inside = !!first && !!last && day > first && day < last;
                return (
                  <td key={col} aria-selected={edge || inside} className="py-0.5">
                    <button
                      type="button"
                      aria-label={full.format(date(day))}
                      aria-current={day === today ? "date" : undefined}
                      aria-disabled={disabled}
                      tabIndex={day === current ? 0 : -1}
                      onFocus={() => move(day)}
                      onClick={() => {
                        if (!disabled) select(day);
                      }}
                      className={cn(
                        "relative flex size-9 items-center justify-center tabular-nums focus-visible:-outline-offset-1 aria-disabled:cursor-default aria-disabled:opacity-40",
                        focusRing,
                        edge
                          ? "rounded-md bg-accent text-accent-fg"
                          : inside
                            ? "bg-accent-soft text-accent-strong"
                            : "rounded-md hover:bg-selected",
                        edge && "focus-visible:outline-accent-fg",
                      )}
                    >
                      {dayNumber.format(date(day).getUTCDate())}
                      {day === today && <span className="absolute bottom-1 size-1 rounded-full bg-current" />}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
