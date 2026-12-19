import { useFormFieldError } from "../form/form";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type FieldControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};

export type FieldProps = Omit<ComponentProps<"div">, "children"> & {
  controlId?: string;
  name?: string;
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  describedBy?: string;
  children: (control: FieldControlProps) => ReactNode;
};

export type FieldLabelProps = ComponentProps<"label">;
export type FieldDescriptionProps = ComponentProps<"div">;
export type FieldErrorProps = ComponentProps<"div">;

export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return <label data-slot="field-label" className={cn("font-medium", className)} {...props} />;
}

export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return <div data-slot="field-description" className={cn("text-md text-fg-muted", className)} {...props} />;
}

export function FieldError({ className, ...props }: FieldErrorProps) {
  return <div data-slot="field-error" className={cn("text-md text-danger", className)} {...props} />;
}

function hasContent(value: ReactNode) {
  return value != null && typeof value !== "boolean" && value !== "";
}

export function Field({
  controlId,
  name,
  label,
  description,
  error: explicit,
  describedBy,
  children,
  className,
  ...props
}: FieldProps) {
  const inherited = useFormFieldError(name);
  const error = explicit === undefined ? inherited : explicit;
  const generated = useId();
  const id = controlId ?? generated;
  const hintId = hasContent(description) ? generated + "-description" : undefined;
  const errorId = hasContent(error) ? generated + "-error" : undefined;
  return (
    <div data-slot="field" className={cn("flex min-w-0 flex-col items-start gap-1.5", className)} {...props}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children({
        id,
        "aria-describedby": [describedBy, hintId, errorId].filter(Boolean).join(" ") || undefined,
        "aria-invalid": errorId ? true : undefined,
      })}
      {hintId && <FieldDescription id={hintId}>{description}</FieldDescription>}
      {errorId && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
