import { Button } from "../button/button";
import { useState, type ComponentProps } from "react";
import { cn } from "../../lib/cn";
export type TextDiffSegment = { kind: "equal" | "add" | "remove"; text: string };

type Source =
  | { segments: readonly TextDiffSegment[]; before?: never; after?: never }
  | { before: string; after: string; segments?: never };
export type TextDiffHunk = Source & {
  id: string;
  /** 提供时由调用方控制审批状态。 */
  status?: "pending" | "accepted" | "rejected";
};
type Approval = {
  interactive: true;
  hunks: readonly TextDiffHunk[];
  segments?: never;
  before?: never;
  after?: never;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  acceptLabel: string;
  rejectLabel: string;
  acceptedLabel: string;
  rejectedLabel: string;
};
export type TextDiffProps = Omit<ComponentProps<"div">, "children"> & { mode?: "inline" | "lines" } & (
    (Source & { interactive?: false }) | Approval
  );

function Review({
  hunk,
  mode,
  actions,
}: {
  hunk: TextDiffHunk;
  mode: TextDiffProps["mode"];
  actions: Approval;
}) {
  const [local, set] = useState<TextDiffHunk["status"]>("pending");
  const status = hunk.status ?? local;
  function decide(accept: boolean) {
    if (hunk.status === undefined) set(accept ? "accepted" : "rejected");
    const callback = accept ? actions.onAccept : actions.onReject;
    callback?.(hunk.id);
  }
  return (
    <div data-slot="text-diff-hunk" data-state={status} className="flex flex-col gap-2">
      <TextDiff
        mode={mode}
        {...(hunk.segments ? { segments: hunk.segments } : { before: hunk.before, after: hunk.after })}
      />
      <div className="flex items-center justify-end gap-2 text-sm" aria-live="polite">
        {status === "pending" ? (
          <>
            <Button type="button" size="sm" onClick={() => decide(false)}>
              {actions.rejectLabel}
            </Button>
            <Button type="button" size="sm" variant="primary" onClick={() => decide(true)}>
              {actions.acceptLabel}
            </Button>
          </>
        ) : (
          <span className={status === "accepted" ? "text-success" : "text-danger"}>
            {status === "accepted" ? actions.acceptedLabel : actions.rejectedLabel}
          </span>
        )}
      </div>
    </div>
  );
}
function lines(text: string) {
  return text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
}
function diff(before: string, after: string, mode: TextDiffProps["mode"]) {
  const tokenize = (text: string) =>
    mode === "lines"
      ? lines(text)
      : (text.match(/\p{Script=Han}|(?:(?!\p{Script=Han})[\p{L}\p{N}])+|\s+|./gu) ?? []);
  const a = tokenize(before),
    b = tokenize(after);
  const out: TextDiffSegment[] = [];
  function push(kind: TextDiffSegment["kind"], text: string) {
    if (!text) return;
    const last = out.at(-1);
    if (last?.kind === kind) last.text += text;
    else out.push({ kind, text });
  }
  let i = 0,
    m = a.length,
    n = b.length;
  while (i < m && i < n && a[i] === b[i]) i++;
  push("equal", a.slice(0, i).join(""));
  while (m > i && n > i && a[m - 1] === b[n - 1]) {
    m--;
    n--;
  }
  // 大段替换限制最长公共子序列的内存占用，保留相同首尾。
  const width = n - i + 1,
    start = i;
  if ((m - i + 1) * width > 250000 || m === i || n === i) {
    push("remove", a.slice(i, m).join(""));
    push("add", b.slice(i, n).join(""));
  } else {
    const table = new Uint32Array((m - i + 1) * width);
    const at = (x: number, y: number) => (x - start) * width + y - start;
    for (let x = m - 1; x >= i; x--)
      for (let y = n - 1; y >= i; y--)
        table[at(x, y)] =
          a[x] === b[y] ? 1 + table[at(x + 1, y + 1)]! : Math.max(table[at(x + 1, y)]!, table[at(x, y + 1)]!);
    let j = i;
    while (i < m || j < n) {
      if (i < m && j < n && a[i] === b[j]) {
        push("equal", a[i++]!);
        j++;
      } else if (j === n || (i < m && table[at(i + 1, j)]! >= table[at(i, j + 1)]!)) push("remove", a[i++]!);
      else push("add", b[j++]!);
    }
  }
  push("equal", a.slice(m).join(""));
  return out;
}
export function TextDiff(input: TextDiffProps) {
  if (input.interactive) {
    const {
      interactive,
      hunks,
      mode,
      className,
      onAccept,
      onReject,
      acceptLabel,
      rejectLabel,
      acceptedLabel,
      rejectedLabel,
      ...rest
    } = input;
    const actions = {
      interactive,
      hunks,
      onAccept,
      onReject,
      acceptLabel,
      rejectLabel,
      acceptedLabel,
      rejectedLabel,
    } as const;
    return (
      <div {...rest} data-slot="text-diff" className={cn("flex flex-col gap-4", className)}>
        {hunks.map((hunk) => (
          <Review
            key={JSON.stringify([hunk.id, hunk.before, hunk.after, hunk.segments])}
            hunk={hunk}
            mode={mode}
            actions={actions}
          />
        ))}
      </div>
    );
  }
  const { mode = "inline", segments, before, after, className, interactive, ...props } = input;
  const rows = mode === "lines";
  const parts = segments ?? diff(before, after, mode);
  return (
    <div
      data-slot="text-diff"
      data-interactive={interactive}
      className={cn(
        "wrap-anywhere whitespace-pre-wrap text-fg",
        rows ? "overflow-hidden rounded-lg border border-line font-mono text-sm" : "text-md leading-6",
        className,
      )}
      {...props}
    >
      {parts.flatMap(({ kind, text }, i) => {
        const Tag = kind === "add" ? "ins" : kind === "remove" ? "del" : "span";
        const mark = kind === "add" ? "+" : kind === "remove" ? "-" : " ";
        return (rows ? lines(text) : [text]).map((line, j) => (
          <Tag
            key={i + "-" + j}
            className={cn(
              rows ? "flex min-h-6 gap-3 px-3 leading-6" : "rounded-xs",
              kind === "add" && "bg-success-soft text-success no-underline",
              kind === "remove" && "bg-danger-soft text-danger line-through",
            )}
          >
            {rows && (
              <span aria-hidden="true" className="shrink-0 select-none">
                {mark}
              </span>
            )}
            {line}
          </Tag>
        ));
      })}
    </div>
  );
}
