import { t, english } from "../i18n";
import { useState } from "react";
import { Button } from "../../src";
import { CopyButton } from "./CopyButton";
type Lang = "tsx" | "css" | "bash" | "text";
const patterns = {
  tsx: /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[\w.]+|[\w-]+|./gsy,
  css: /\/\*[\s\S]*?(?:\*\/|$)|"[^"]*"|'[^']*'|#[\da-f]+|@?[\w%-]+|./gisy,
  bash: /#[^\n]*|"[^"]*"|'[^']*'|[\w-]+|./gsy,
};
function highlight(code: string, lang: Lang) {
  if (lang === "text") return code;
  const parts = [];
  const re = patterns[lang];
  re.lastIndex = 0;
  let m;
  while ((m = re.exec(code))) {
    const word = m[0],
      next = code[re.lastIndex];
    const color = /^['"`]/.test(word)
      ? "string"
      : word.startsWith("/") || (lang === "bash" && word.startsWith("#"))
        ? "comment"
        : /^(import|export|from|default|function|return|const|let|type|interface|as|true|false|null|undefined|npm|pnpm|bun|npx|node|git)$|^@/.test(
              word,
            )
          ? "keyword"
          : word.startsWith("<") || next === "("
            ? "tag"
            : /^[0-9#]/.test(word)
              ? "number"
              : next === "=" || next === ":" || word.startsWith("-")
                ? "attr"
                : "";
    parts.push(
      color ? (
        <span key={m.index} style={{ color: "var(--hl-" + color + ")" }}>
          {word}
        </span>
      ) : (
        word
      ),
    );
  }
  return parts;
}
export function CodeBlock({
  code,
  language = "tsx",
  filename,
  collapsible = true,
  maxCollapsedLines = 16,
}: {
  code: string;
  language?: Lang;
  filename?: string;
  collapsible?: boolean;
  maxCollapsedLines?: number;
}) {
  const [open, set] = useState(false);
  const lines = code.split("\n"),
    long = collapsible && lines.length > maxCollapsedLines;
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3 py-1 font-mono text-sm text-fg-muted">
        {filename ?? language.toUpperCase()}
        <CopyButton value={code} />
      </div>
      <pre tabIndex={0} className="overflow-auto p-4 font-mono text-md">
        <code>
          {highlight(long && !open ? lines.slice(0, maxCollapsedLines).join("\n") : code, language)}
        </code>
      </pre>
      {long && (
        <Button variant="ghost" className="w-full" onClick={() => set(!open)}>
          {open ? t("收起代码") : english ? `Show all ${lines.length} lines` : `展开全部代码（共 ${lines.length} 行）`}
        </Button>
      )}
    </div>
  );
}
