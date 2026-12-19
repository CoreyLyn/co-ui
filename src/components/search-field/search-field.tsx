import { useState } from "react";
import { Search, X } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput, type InputGroupInputProps } from "../input-group/input-group";
import { Icon } from "../icon/icon";
import { IconButton } from "../icon-button/icon-button";

export type SearchFieldProps = Omit<InputGroupInputProps, "type" | "value" | "defaultValue"> & {
  clearLabel: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export function SearchField({
  className,
  clearLabel,
  value,
  defaultValue = "",
  onValueChange,
  onChange,
  onKeyDown,
  disabled,
  readOnly,
  ...props
}: SearchFieldProps) {
  const [local, setLocal] = useState(defaultValue);
  const current = value ?? local;
  const canClear = !!current && !disabled && !readOnly;
  function update(next: string) {
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }
  return (
    <InputGroup className={className}>
      <InputGroupAddon>
        <Icon icon={Search} />
      </InputGroupAddon>
      <InputGroupInput
        {...props}
        data-slot="search-field"
        role="searchbox"
        disabled={disabled}
        readOnly={readOnly}
        value={current}
        onChange={(event) => {
          onChange?.(event);
          update(event.currentTarget.value);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (canClear && event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing) {
            event.preventDefault();
            event.stopPropagation();
            update("");
          }
        }}
      />
      {canClear && (
        <IconButton
          label={clearLabel}
          size="sm"
          onClick={(event) => {
            event.currentTarget.parentElement?.querySelector("input")?.focus();
            update("");
          }}
        >
          <Icon icon={X} />
        </IconButton>
      )}
    </InputGroup>
  );
}
