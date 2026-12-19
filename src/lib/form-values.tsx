export type FormField = { name?: string; required?: boolean };

export function dateValues(value?: string | { start: string; end: string } | null) {
  if (!value) return [];
  return [typeof value === "string" ? value : value.start + ".." + value.end];
}

// type=hidden 不参与约束校验。空值时用无名的校验控件阻止提交，并将焦点交还给可见控件。
export function FormValues({
  name,
  required,
  values,
  disabled,
  target,
}: FormField & {
  values: string[];
  disabled?: boolean;
  target: string;
}) {
  if (disabled) return null;
  return (
    <>
      {name && values.map((value, i) => <input key={i} type="hidden" name={name} value={value} />)}
      {required && !values.length && (
        <input
          hidden
          type="checkbox"
          required
          onInvalid={(event) => {
            event.preventDefault();
            const proxy = event.currentTarget;
            const control = proxy.nextElementSibling?.matches(target)
              ? (proxy.nextElementSibling as HTMLElement)
              : proxy.parentElement?.querySelector<HTMLElement>(target);
            control?.focus();
          }}
        />
      )}
    </>
  );
}
