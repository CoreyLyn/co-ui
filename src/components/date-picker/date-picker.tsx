import { Button } from "../button/button";
import { FormValues, dateValues } from "../../lib/form-values";
import { useState, useRef, type ComponentProps } from "react";
import { CalendarDays, X } from "lucide-react";
import {
  Calendar,
  RangeCalendar,
  type CalendarProps,
  type RangeCalendarProps,
  type DateRange,
} from "../calendar/calendar";
import { Popover, PopoverTrigger, PopoverContent } from "../popover/popover";
import { Icon } from "../icon/icon";
import { fieldClassName } from "../input/input";
import { focusRing } from "../../lib/focus";
import { cn } from "../../lib/cn";
type Trigger = Pick<ComponentProps<"button">, "disabled" | "aria-invalid" | "aria-describedby" | "id"> & {
  placeholder: string;
  clearLabel?: string;
  readOnly?: boolean;
  "aria-label": string;
};
export type DatePickerProps = Trigger &
  CalendarProps & { presets?: readonly { label: string; value: string }[] };
export type DateRangePickerProps = Trigger &
  RangeCalendarProps & { presets?: readonly { label: string; value: DateRange }[] };
export function DatePicker(props: DatePickerProps) {
  return <Picker {...props} range={false} />;
}
export function DateRangePicker(props: DateRangePickerProps) {
  return <Picker {...props} range />;
}
function Picker(props: (DatePickerProps & { range: false }) | (DateRangePickerProps & { range: true })) {
  const {
    placeholder,
    clearLabel,
    disabled,
    readOnly,
    className,
    locale = "en",
    previousMonthLabel,
    nextMonthLabel,
    minValue,
    maxValue,
    weekStartsOn,
    today,
    isDateDisabled,
  } = props;
  const options = {
    locale,
    previousMonthLabel,
    nextMonthLabel,
    minValue,
    maxValue,
    weekStartsOn,
    today,
    isDateDisabled,
    className: "border-0",
  };
  const [local, set] = useState(props.defaultValue);
  const value = props.value === undefined ? local : props.value;
  const [open, show] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const locked = disabled || readOnly;
  const formatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
    calendar: "gregory",
  });
  const date = (s: string) => new Date(s + "T00:00:00Z");
  const text = !value
    ? placeholder
    : typeof value === "string"
      ? formatter.format(date(value))
      : formatter.formatRange(date(value.start), date(value.end));
  function commit(next: string | DateRange | null) {
    if (props.value === undefined) set(next);
    if (props.range) props.onValueChange?.(typeof next === "object" ? next : null);
    else props.onValueChange?.(typeof next === "string" ? next : null);
    show(false);
    button.current?.focus();
  }
  return (
    <Popover open={open && !locked} onOpenChange={(next) => show(!locked && next)}>
      <div
        data-slot={props.range ? "date-range-picker" : "date-picker"}
        className={cn("relative max-w-full", props.range ? "w-72" : "w-50", className)}
      >
        <FormValues
          name={props.name}
          required={props.required && !readOnly}
          disabled={disabled}
          values={dateValues(value)}
          target="button"
        />
        <PopoverTrigger asChild>
          <button
            type="button"
            ref={button}
            id={props.id}
            disabled={disabled}
            aria-disabled={readOnly}
            aria-invalid={props["aria-invalid"]}
            aria-describedby={props["aria-describedby"]}
            aria-label={[props["aria-label"], text].join(" ")}
            className={cn(
              fieldClassName,
              "flex w-full items-center gap-2",
              readOnly && "bg-surface text-fg-muted",
              clearLabel && value && !locked && "pr-8",
            )}
            onKeyDown={(e) => {
              if (!locked && e.key === "ArrowDown") {
                e.preventDefault();
                show(true);
              }
            }}
          >
            <Icon icon={CalendarDays} className="text-fg-muted" />
            <span className={cn("truncate", !value && "text-fg-muted")}>{text}</span>
          </button>
        </PopoverTrigger>
        {clearLabel && value && !locked && (
          <button
            type="button"
            aria-label={clearLabel}
            className={cn("absolute top-1/2 right-2 -translate-y-1/2 rounded-sm text-fg-muted", focusRing)}
            onClick={() => commit(null)}
          >
            <Icon icon={X} />
          </button>
        )}
      </div>
      <PopoverContent
        align="start"
        aria-label={props["aria-label"]}
        className="w-fit p-0"
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.target as HTMLElement).querySelector<HTMLButtonElement>("table button[tabindex='0']")?.focus();
        }}
      >
        {!!props.presets?.length && (
          <div data-slot="date-picker-presets" className="flex flex-wrap gap-1 border-b border-line p-2">
            {props.presets.map(({ label, value }) => {
              const days = typeof value === "string" ? [value] : [value.start, value.end];
              const unavailable = days.some(
                (day) =>
                  (minValue && day < minValue) ||
                  (maxValue && day > maxValue) ||
                  isDateDisabled?.(day) ||
                  !Number.isFinite(date(day).getTime()) ||
                  date(day).toISOString().slice(0, 10) !== day,
              );
              return (
                <Button
                  key={label}
                  size="sm"
                  variant="ghost"
                  disabled={unavailable || (typeof value !== "string" && value.end < value.start)}
                  onClick={() => commit(value)}
                >
                  {label}
                </Button>
              );
            })}
          </div>
        )}
        {props.range ? (
          <RangeCalendar
            {...options}
            value={typeof value === "object" ? value : null}
            onValueChange={commit}
          />
        ) : (
          <Calendar {...options} value={typeof value === "string" ? value : null} onValueChange={commit} />
        )}
      </PopoverContent>
    </Popover>
  );
}
