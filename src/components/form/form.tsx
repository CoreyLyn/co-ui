import { cn } from "../../lib/cn";
import { createContext, useContext, useState, useRef, type ComponentProps, type ReactNode } from "react";

export type FormValidationErrors = Record<string, ReactNode | ReactNode[]>;
export type FormValidationBehavior = "native" | "aria";

export type FormProps = ComponentProps<"form"> & {
  /** 外部/服务端按字段 name 映射的校验错误 */
  validationErrors?: FormValidationErrors;
  /**
   * 校验展示模式：
   * - "native"（默认）：保留浏览器原生校验气泡，同时透传 validationErrors 至 Field
   * - "aria"：自动加 noValidate，捕获原生 Constraint Validation 的 validationMessage 并渲染至对应 FieldError
   */
  validationBehavior?: FormValidationBehavior;
  /** 当用户修改已有 validationErrors 的字段时触发，方便外部清除该字段服务端错误 */
  onClearError?: (name: string) => void;
};

/** 供自定义表单控件在 Form 子树内读取当前字段错误消息 */
export function useFormFieldError(name?: string) {
  const errors = useContext(FormContext);
  return name && Object.hasOwn(errors, name) ? errors[name] : undefined;
}
const FormContext = createContext<FormValidationErrors>({});

function controlName(el: Element) {
  return el.getAttribute("name") || el.getAttribute("data-field-name");
}

export function Form({
  validationErrors,
  validationBehavior = "native",
  onClearError,
  onInput,
  onChange,
  onSubmit,
  onReset,
  noValidate,
  className,
  children,
  ...props
}: FormProps) {
  const [errors, setErrors] = useState<FormValidationErrors>({});
  const last = useRef<Event>(null);
  function clear(event: React.SyntheticEvent) {
    if (last.current === event.nativeEvent || !(event.target instanceof Element)) return;
    last.current = event.nativeEvent;
    const name = controlName(event.target);
    if (!name) return;
    if (Object.hasOwn(errors, name))
      setErrors((old) => {
        const next = { ...old };
        delete next[name];
        return next;
      });
    if (validationErrors && Object.hasOwn(validationErrors, name)) onClearError?.(name);
  }
  const aria = validationBehavior === "aria";
  return (
    <FormContext value={{ ...(aria ? errors : {}), ...validationErrors }}>
      <form
        {...props}
        data-slot="form"
        className={cn("grid gap-3", className)}
        data-validation-behavior={validationBehavior}
        noValidate={aria || noValidate}
        onInput={(e) => {
          clear(e);
          onInput?.(e);
        }}
        onChange={(e) => {
          clear(e);
          onChange?.(e);
        }}
        onReset={(e) => {
          onReset?.(e);
          if (!e.defaultPrevented) setErrors({});
        }}
        onSubmit={(e) => {
          if (aria) {
            const next: FormValidationErrors = Object.create(null);
            let first: HTMLElement | undefined;
            for (const el of e.currentTarget.elements) {
              const name = controlName(el);
              if (
                name &&
                el instanceof HTMLElement &&
                "checkValidity" in el &&
                typeof el.checkValidity === "function" &&
                !el.checkValidity() &&
                "validationMessage" in el
              ) {
                first ??= el;
                next[name] ??= String(el.validationMessage);
              }
            }
            setErrors(next);
            if (first) {
              e.preventDefault();
              first.focus();
              return;
            }
          }
          onSubmit?.(e);
        }}
      >
        {children}
      </form>
    </FormContext>
  );
}
