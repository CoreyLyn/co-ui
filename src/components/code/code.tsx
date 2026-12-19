import { useState, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { IconButton } from "../icon-button/icon-button";
import { Icon } from "../icon/icon";
import { Check, Copy } from "lucide-react";
import { cva } from "class-variance-authority";

export type CodeProps = ComponentProps<"code"> & {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "accent" | "success" | "info" | "warning" | "danger";
};

export type SnippetProps = Omit<ComponentProps<"div">, "children" | "onCopy"> & {
  /** 要复制的纯文本；未传 children 时同时作为展示文本 */
  code: string;
  /** 可选自定义展示内容（如带高亮的节点），复制仍使用 code */
  children?: ReactNode;
  /** 可选命令行提示符（如 "$"），纯装饰不参与复制 */
  symbol?: string;
  /** 复制按钮的可访问名称（必填，零硬编码文案） */
  copyLabel: string;
  /** 复制成功后的按钮标签与读屏播报文案（必填，零硬编码文案） */
  copiedLabel: string;
  /** 复制成功态保持毫秒数，默认 1600 */
  copiedDuration?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "surface" | "bordered";
  /** 隐藏复制按钮，默认 false */
  hideCopyButton?: boolean;
  /** 复制成功回调 */
  onCopy?: (code: string) => void;
  /** 复制失败回调（如浏览器禁用 Clipboard API） */
  onCopyError?: (error: unknown) => void;
};

export const codeVariants = cva("inline-block rounded-sm font-mono align-baseline", {
  variants: {
    size: { sm: "px-1 py-0 text-xs", md: "px-1.5 py-0.5 text-sm", lg: "px-2 py-0.5 text-md" },
    variant: {
      default: "border border-line bg-surface text-fg",
      accent: "bg-accent-soft text-accent-strong",
      success: "bg-success-soft text-success",
      info: "bg-info-soft text-info",
      warning: "bg-warning-soft text-warning",
      danger: "bg-danger-soft text-danger",
    },
  },
  defaultVariants: { size: "md", variant: "default" },
});

export function Code({ size = "md", variant = "default", className, ...props }: CodeProps) {
  return (
    <code
      data-slot="code"
      data-size={size}
      data-variant={variant}
      className={cn(codeVariants({ size, variant }), className)}
      {...props}
    />
  );
}
export const snippetVariants = cva(
  "inline-flex max-w-full items-center gap-2 rounded-lg border font-mono text-fg",
  {
    variants: {
      size: { sm: "px-2.5 py-1 text-xs", md: "px-3 py-1.5 text-sm", lg: "px-3.5 py-2 text-md" },
      variant: {
        surface: "border-line bg-surface",
        default: "border-border bg-canvas",
        bordered: "border-border bg-transparent",
      },
    },
    defaultVariants: { size: "md", variant: "surface" },
  },
);

export function Snippet({
  size = "md",
  variant = "surface",
  code,
  children,
  symbol,
  copyLabel,
  copiedLabel,
  copiedDuration = 1600,
  hideCopyButton,
  onCopy,
  onCopyError,
  className,
  ...props
}: SnippetProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  const request = useRef(0);
  useEffect(() => {
    setCopied(false);
    return () => {
      request.current++;
      window.clearTimeout(timer.current);
    };
  }, [code]);
  async function copy() {
    const id = ++request.current;
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(code);
    } catch (error) {
      if (id === request.current) {
        setCopied(false);
        onCopyError?.(error);
      }
      return;
    }
    if (id !== request.current) return;
    setCopied(true);
    timer.current = window.setTimeout(() => setCopied(false), copiedDuration);
    onCopy?.(code);
  }
  return (
    <div
      data-slot="snippet"
      data-size={size}
      data-variant={variant}
      data-copied={copied || undefined}
      className={cn(snippetVariants({ size, variant }), className)}
      {...props}
    >
      {symbol && (
        <span data-slot="snippet-symbol" aria-hidden="true">
          {symbol}
        </span>
      )}
      <pre data-slot="snippet-pre" className="min-w-0 flex-1 overflow-x-auto whitespace-pre">
        <code data-slot="snippet-code">{children ?? code}</code>
      </pre>
      {!hideCopyButton && (
        <IconButton
          data-slot="snippet-copy"
          variant="ghost"
          size="sm"
          label={copied ? copiedLabel : copyLabel}
          onClick={copy}
        >
          <Icon icon={copied ? Check : Copy} className={copied ? "text-success" : undefined} />
        </IconButton>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? copiedLabel : null}
      </span>
    </div>
  );
}
