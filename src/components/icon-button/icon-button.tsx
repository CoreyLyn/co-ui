import { cn } from "../../lib/cn";
import { Button, type ButtonProps } from "../button/button";

export type IconButtonProps = Omit<ButtonProps, "size" | "asChild" | "variant" | "aria-label" | "title"> & {
  label: string;
  nativeTitle?: boolean;
  size?: "default" | "sm" | "md" | "lg";
  variant?: "default" | "ghost" | "danger" | "primary";
};

export function IconButton({
  label,
  nativeTitle = true,
  size = "md",
  variant = "ghost",
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size={size === "default" ? "md" : size}
      data-slot="icon-button"
      {...props}
      children={props.loading ? null : props.children}
      data-size={size}
      data-variant={variant}
      aria-label={label}
      title={nativeTitle ? label : undefined}
      className={cn("rounded-sm p-0", size === "sm" ? "size-6" : size === "lg" ? "size-9" : "size-7", className)}
    />
  );
}
