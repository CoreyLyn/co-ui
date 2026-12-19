import { cn } from "../../lib/cn";
import { Button, type ButtonProps } from "../button/button";

export type IconButtonProps = Omit<ButtonProps, "asChild" | "variant" | "aria-label" | "title"> & {
  label: string;
  size?: "default" | "sm";
  variant?: "default" | "ghost" | "danger" | "primary";
};

export function IconButton({ label, size = "default", variant = "ghost", className, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      variant={variant === "ghost" ? "default" : variant}
      data-slot="icon-button"
      data-size={size}
      data-variant={variant}
      aria-label={label}
      title={label}
      className={cn(
        "rounded-sm p-0",
        size === "sm" ? "size-6" : "size-7",
        variant === "ghost" && "border-transparent bg-transparent text-fg-muted enabled:hover:bg-hover enabled:hover:text-fg",
        className,
      )}
    />
  );
}
