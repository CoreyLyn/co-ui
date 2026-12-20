import type { ComponentProps } from "react";
import { Check, Copy } from "lucide-react";
import { IconButton } from "../icon-button/icon-button";
import { Icon } from "../icon/icon";
import { cn } from "../../lib/cn";
import { useCopy } from "../../lib/use-copy";

export type CodeBlockProps = Omit<ComponentProps<"div">, "children"> & {
  code: string;
  filename?: string;
  language?: string;
  showLineNumbers?: boolean;
  /** 从 1 开始的高亮行号。 */
  highlightLines?: readonly number[];
  /** 提供复制按钮名称后显示复制操作。 */
  copyLabel?: string;
  copiedLabel?: string;
  onCopyError?: (error: unknown) => void;
};
export function CodeBlock({
  code,
  filename,
  language,
  showLineNumbers,
  highlightLines,
  copyLabel,
  copiedLabel,
  onCopyError,
  className,
  ...props
}: CodeBlockProps) {
  const { copy, copied } = useCopy(code, undefined, undefined, onCopyError);
  const highlight = new Set(highlightLines);
  const lines = code.split(/\r?\n/);
  return (
    <div
      data-slot="code-block"
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-xl border bg-surface text-sm text-fg",
        className,
      )}
      {...props}
    >
      {(filename || language || copyLabel) && (
        <div data-slot="code-block-header" className="flex items-center gap-3 border-b border-line px-3 py-2">
          {filename && <span className="truncate font-medium">{filename}</span>}
          {language && <span className="font-mono text-fg-muted">{language}</span>}
          {copyLabel && (
            <IconButton
              className="ml-auto"
              variant="ghost"
              size="sm"
              label={copied && copiedLabel ? copiedLabel : copyLabel}
              onClick={copy}
            >
              <Icon icon={copied ? Check : Copy} className={copied ? "text-success" : undefined} />
            </IconButton>
          )}
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? copiedLabel : null}
          </span>
        </div>
      )}
      <pre data-slot="code-block-pre" tabIndex={0} className="overflow-x-auto py-2 font-mono leading-6">
        <code className="block w-max min-w-full">
          {lines.map((line, i) => (
            <span
              key={i}
              data-slot="code-block-line"
              className={cn("flex min-h-6 gap-4 px-3", highlight.has(i + 1) && "bg-accent-soft")}
            >
              {showLineNumbers && (
                <span aria-hidden="true" className="select-none text-fg-muted">
                  {String(i + 1).padStart(String(lines.length).length)}
                </span>
              )}
              {line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
