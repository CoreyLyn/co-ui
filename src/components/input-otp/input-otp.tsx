import { useState, useRef, type ComponentProps } from "react";
import { cn } from "../../lib/cn";

import type { AccessibleName } from "../../lib/accessible-name";

export type InputOTPProps = AccessibleName &
  Pick<
    ComponentProps<"input">,
    "aria-invalid" | "aria-describedby" | "id" | "name" | "disabled" | "readOnly" | "className" | "required"
  > & {
    length?: number;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
  };
export function InputOTP({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  className,
  ...props
}: InputOTPProps) {
  const [local, set] = useState(defaultValue);
  const [position, move] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  const digits = (s: string) => s.replace(/\D/g, "").slice(0, length);
  const code = digits(value ?? local);
  function update(next: string, caret: number) {
    if (props.disabled || props.readOnly) return;
    if (value === undefined) set(next);
    onValueChange?.(next);
    move(caret);
    queueMicrotask(() => ref.current?.setSelectionRange(caret, caret));
  }
  return (
    <div
      data-slot="input-otp"
      className={cn(
        "group relative inline-flex max-w-full gap-1.5 tabular-nums",
        props.disabled && "opacity-50",
        className,
      )}
    >
      <input
        {...props}
        ref={ref}
        pattern={props.required ? "[0-9]{" + length + "}" : undefined}
        autoComplete="one-time-code"
        type="text"
        inputMode="numeric"
        className="pointer-events-none absolute inset-0 size-full opacity-0"
        value={code}
        onSelect={(e) => move(e.currentTarget.selectionStart ?? 0)}
        onChange={(e) => {
          const el = e.currentTarget;
          const caret = digits(el.value.slice(0, el.selectionStart ?? 0)).length;
          // 原生输入会插入并右移尾部数字。按格覆盖时跳过被挤到光标右边的旧数字。
          const raw = el.value.replace(/\D/g, "");
          const inserted = Math.max(0, raw.length - code.length);
          update(digits(raw.slice(0, caret) + raw.slice(caret + inserted)), caret);
        }}
        onPaste={(e) => {
          e.preventDefault();
          const part = digits(e.clipboardData.getData("text"));
          if (!part) return;
          const start = part.length === length ? 0 : (e.currentTarget.selectionStart ?? 0);
          const end = Math.max(start + part.length, e.currentTarget.selectionEnd ?? start);
          update(digits(code.slice(0, start) + part + code.slice(end)), Math.min(start + part.length, length));
        }}
      />
      {Array.from({ length }, (_, i) => (
        <span
          key={i}
          data-slot="input-otp-slot"
          aria-hidden="true"
          onMouseDown={(e) => {
            e.preventDefault();
            const el = ref.current;
            el?.focus();
            el?.setSelectionRange(i, i + 1);
            move(Math.min(i, code.length));
          }}
          className={cn(
            "flex h-10 w-8 cursor-text items-center justify-center rounded-md border bg-canvas text-lg font-medium",
            props["aria-invalid"] && props["aria-invalid"] !== "false"
              ? "border-danger outline-danger"
              : "border-border outline-accent",
            i === Math.min(position, length - 1) &&
              "group-focus-within:outline-2 group-focus-within:-outline-offset-1",
          )}
        >
          {code[i]}
        </span>
      ))}
    </div>
  );
}
