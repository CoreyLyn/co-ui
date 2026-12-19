import { IconButton, type IconButtonProps } from "../icon-button/icon-button";
import { Icon } from "../icon/icon";
import { X } from "lucide-react";

export type CloseButtonProps = Omit<IconButtonProps, "children" | "variant" | "size"> & {
  /** 关闭按钮可访问名称（必填，零硬编码文案） */
  label: string;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "default";
};

export function CloseButton({ size = "md", variant = "ghost", ...props }: CloseButtonProps) {
  return (
    <IconButton {...props} data-slot="close-button" size={size} variant={variant}>
      <Icon icon={X} className={{ sm: "size-3.5", md: "size-4", lg: "size-4.5" }[size]} />
    </IconButton>
  );
}
