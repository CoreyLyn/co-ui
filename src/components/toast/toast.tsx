import { Toaster as Sonner, type ToasterProps as SonnerProps } from "sonner";
import { cn } from "../../lib/cn";

export { toast } from "sonner";

export type ToasterProps = Omit<SonnerProps, "customAriaLabel" | "containerAriaLabel" | "closeButton"> & {
  /** 提示区域的读屏名称。 */
  label: string;
};

/**
 * 提示的显示位置，整个应用放一个。用 `toast(message)` 显示提示，默认 5 秒后消失；
 * 鼠标停在提示上时暂停计时。提示放在 aria-live 区域里，读屏会读出。
 */
export function Toaster({ label, toastOptions, className, offset = 20, duration = 5000, ...props }: ToasterProps) {
  return (
    <Sonner
      customAriaLabel={label}
      offset={offset}
      duration={duration}
      className={cn("font-sans", className)}
      toastOptions={{
        unstyled: true,
        ...toastOptions,
        classNames: {
          toast: "flex w-full items-center gap-2 rounded-xl bg-fg px-3.5 py-2.5 text-base text-canvas",
          title: "min-w-0 break-words",
          description: "text-md",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
}
