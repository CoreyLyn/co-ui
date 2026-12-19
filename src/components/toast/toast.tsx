import { Toaster as Sonner, type ToasterProps as SonnerProps } from "sonner";
import { focusRing } from "../../lib/focus";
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
    <div data-slot="toaster" className="contents">
      <Sonner
        customAriaLabel={label}
        offset={offset}
        duration={duration}
        className={cn("z-toast font-sans", className)}
        toastOptions={{
          unstyled: true,
          ...toastOptions,
          classNames: {
            toast: "flex w-fit max-w-full items-center gap-3 rounded-lg border border-border bg-surface px-3.5 py-2 text-md text-fg shadow-overlay",
            content: "min-w-0 flex-1",
            title: "min-w-0 break-words font-medium",
            description: "text-sm text-fg-muted",
            actionButton: cn("ml-auto inline-flex h-6 shrink-0 cursor-pointer items-center rounded-sm px-2 text-sm font-medium text-accent transition-colors hover:bg-accent-soft hover:text-accent-strong", focusRing),
            cancelButton: cn("inline-flex h-6 shrink-0 cursor-pointer items-center rounded-sm px-2 text-sm text-fg-muted transition-colors hover:bg-hover hover:text-fg", focusRing),
            ...toastOptions?.classNames,
          },
        }}
        {...props}
      />
    </div>
  );
}
