import { type FieldSize } from "../input/input";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { InputGroup, InputGroupInput, type InputGroupInputProps } from "../input-group/input-group";
import { Icon } from "../icon/icon";
import { IconButton } from "../icon-button/icon-button";

export type NumberFieldProps = Omit<
  InputGroupInputProps,
  "size" | "type" | "value" | "defaultValue" | "min" | "max" | "step"
> & {
  size?: FieldSize | number;
  incrementLabel: string;
  decrementLabel: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
};

export function NumberField({
  size,
  className,
  incrementLabel,
  decrementLabel,
  value,
  defaultValue = 0,
  min,
  max,
  step = 1,
  onValueChange,
  onKeyDown,
  onBlur,
  onChange,
  disabled,
  readOnly,
  ...props
}: NumberFieldProps) {
  const lower = min ?? -Infinity;
  const upper = max ?? Infinity;
  const clamp = (n: number) => Math.max(lower, Math.min(upper, n));
  const [local, setLocal] = useState(() => clamp(defaultValue));
  const current = value ?? local;
  // 编辑期间保留空串和越界值，提交时再裁剪。
  const [draft, setDraft] = useState<string>();
  const parsed = draft ? Number(draft) : current;
  const locked = disabled || readOnly;
  function commit(n: number) {
    if (locked) return;
    const next = clamp(n);
    setDraft(undefined);
    if (value === undefined) setLocal(next);
    if (next !== current) onValueChange?.(next);
  }
  function move(direction: number) {
    commit(Number((parsed + direction * step).toPrecision(15)));
  }
  return (
    <InputGroup size={typeof size === "string" ? size : undefined} className={className}>
      <IconButton
        label={decrementLabel}
        size="sm"
        disabled={locked || parsed <= lower}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => move(-1)}
      >
        <Icon icon={Minus} />
      </IconButton>
      <InputGroupInput
        {...props}
        size={typeof size === "number" ? size : undefined}
        data-slot="number-field"
        className="text-center tabular-nums"
        type="number"
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        readOnly={readOnly}
        value={draft ?? current}
        onChange={(e) => {
          setDraft(e.currentTarget.value);
          onChange?.(e);
        }}
        onBlur={(e) => {
          commit(parsed);
          onBlur?.(e);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (locked || e.defaultPrevented || e.nativeEvent.isComposing) return;
          if (e.key === "ArrowUp") move(1);
          else if (e.key === "ArrowDown") move(-1);
          else if (e.key === "Home" && min !== undefined) commit(min);
          else if (e.key === "End" && max !== undefined) commit(max);
          else if (e.key === "Enter") commit(parsed);
          else return;
          e.preventDefault();
        }}
      />
      <IconButton
        label={incrementLabel}
        size="sm"
        disabled={locked || parsed >= upper}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => move(1)}
      >
        <Icon icon={Plus} />
      </IconButton>
    </InputGroup>
  );
}
