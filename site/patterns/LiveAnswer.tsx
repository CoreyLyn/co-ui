import { useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Copy, RefreshCw, ThumbsUp, ThumbsDown } from "lucide-react";
import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
  SourceStack,
  Chip,
  Button,
  ThinkingIndicator,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  ActionBar,
  IconButton,
  Icon,
  Switch,
} from "../../src";
const sources = [
  {
    label: "MDN",
    title: "文本编辑元素",
    excerpt: "用 ins 和 del 表示新增与删除。",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ins",
  },
  {
    label: "W3C",
    title: "工具栏键盘导航",
    excerpt: "Tab 进入工具栏，方向键切换操作。",
    href: "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/",
  },
];
const original = "用 ins 和 del 标记修订，让读者能区分新增与删除。把相关操作放在同一工具栏，支持方向键导航。";
const answers = [
  original,
  "在正文中用 ins 标出新增，del 标出删除。工具栏用方向键切换焦点。",
  "先按 Tab 进入工具栏，再用左右键浏览操作。用 ins 和 del 呈现修改。",
];
function ResponseVersions({ index, onChange }: { index: number; onChange: (i: number) => void }) {
  return (
    <div className="inline-flex items-center gap-2 text-sm tabular-nums">
      <Button
        variant="ghost"
        size="sm"
        aria-label="上一版"
        disabled={!index}
        onClick={() => onChange(index - 1)}
      >
        <Icon icon={ChevronLeft} />
      </Button>
      {index + 1} / {answers.length}
      <Button
        variant="ghost"
        size="sm"
        aria-label="下一版"
        disabled={index === answers.length - 1}
        onClick={() => onChange(index + 1)}
      >
        <Icon icon={ChevronRight} />
      </Button>
    </div>
  );
}
export default function LiveAnswer() {
  const [version, setVersion] = useState(0);
  const [question, ask] = useState("");
  const answer =
    question === "如何标记修订？"
      ? "例如将「每天」放入 del，将「每周」放入 ins。"
      : question
        ? "按 Tab 聚焦工具栏，方向键移动，空格执行。"
        : answers[version]!;
  const [length, setLength] = useState(answer.length);
  const [vote, setVote] = useState("");
  const [copy, setCopy] = useState("");
  const streaming = length < answer.length;
  useEffect(() => {
    if (!streaming) return;
    const timer = setInterval(() => setLength((n) => Math.min(n + 1, answer.length)), 65);
    return () => clearInterval(timer);
  }, [streaming, answer]);
  useEffect(() => {
    if (copy) {
      const timer = setTimeout(() => setCopy(""), 1800);
      return () => clearTimeout(timer);
    }
  }, [copy]);
  function replay() {
    setLength(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? Infinity : 0);
    setVote("");
    setCopy("");
  }
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Reasoning
          defaultOpen
          streaming={streaming}
          meta={(Math.min(length, answer.length) * 0.065).toFixed(1) + " s"}
        >
          <ReasoningTrigger>{streaming ? "正在核对资料" : "已核对 2 个来源"}</ReasoningTrigger>
          <ReasoningContent>先确认修订语义，再核对键盘操作。</ReasoningContent>
        </Reasoning>
        <label className="flex items-center gap-2 text-sm">
          <Switch
            size="sm"
            checked={streaming}
            onCheckedChange={(v) => (v ? replay() : setLength(answer.length))}
          />
          流式
        </label>
      </div>
      {streaming && <ThinkingIndicator variant="shimmer">正在组织回答</ThinkingIndicator>}
      {question && (
        <div className="flex items-center gap-2">
          {question}
          <Button
            size="sm"
            onClick={() => {
              ask("");
              replay();
            }}
          >
            返回原回答
          </Button>
        </div>
      )}
      <p className="leading-7">
        {answer.slice(0, length)}{" "}
        {!streaming &&
          sources.map(({ title, href, excerpt }, i) => (
            <HoverCard key={title}>
              <HoverCardTrigger
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={"[" + (i + 1) + "] " + title}
                className="mx-1 rounded-md bg-accent-soft px-1 text-sm text-accent-strong"
              >
                [{i + 1}]
              </HoverCardTrigger>
              <HoverCardContent>
                <strong>{title}</strong>
                {excerpt}
              </HoverCardContent>
            </HoverCard>
          ))}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SourceStack label="2 个来源" items={sources} />
        {!question && (
          <ResponseVersions
            index={version}
            onChange={(i) => {
              setVersion(i);
              replay();
            }}
          />
        )}
        <ActionBar aria-label="回答操作">
          <IconButton
            label={copy || "复制回答"}
            disabled={streaming}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(answer);
                setCopy("已复制");
              } catch {
                setCopy("请手动复制");
              }
            }}
          >
            <Icon icon={copy === "已复制" ? Check : Copy} />
          </IconButton>
          <IconButton label="重新生成" onClick={replay}>
            <Icon icon={RefreshCw} />
          </IconButton>
          {["赞", "踩"].map((v) => (
            <IconButton
              key={v}
              label={v}
              aria-pressed={vote === v}
              variant={vote === v ? "primary" : "ghost"}
              onClick={() => setVote(vote === v ? "" : v)}
            >
              <Icon icon={v === "赞" ? ThumbsUp : ThumbsDown} />
            </IconButton>
          ))}
        </ActionBar>
      </div>
      <div className="flex flex-wrap gap-2">
        {["如何标记修订？", "键盘怎么操作？"].map((q) => (
          <button
            key={q}
            onClick={() => {
              ask(q);
              replay();
            }}
          >
            <Chip variant="muted">{q}</Chip>
          </button>
        ))}
      </div>
    </div>
  );
}
