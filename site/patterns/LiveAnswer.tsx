import { useEffect, useState } from "react";
import { Check, Copy, RefreshCw, ThumbsUp, ThumbsDown } from "lucide-react";
import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
  SourceStack,
  Citation,
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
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
const answer = "用 ins 和 del 标记修订，让读者能区分新增与删除。把相关操作放在同一工具栏，支持方向键导航。";
export default function LiveAnswer() {
  const [length, setLength] = useState(answer.length);
  const [vote, setVote] = useState("");
  const [copy, setCopy] = useState("");
  const streaming = length < answer.length;
  useEffect(() => {
    if (!streaming) return;
    const timer = setInterval(() => setLength((n) => Math.min(n + 1, answer.length)), 65);
    return () => clearInterval(timer);
  }, [streaming]);
  useEffect(() => {
    if (copy) {
      const timer = setTimeout(() => setCopy(""), 1800);
      return () => clearTimeout(timer);
    }
  }, [copy]);
  function replay() {
    setLength(0);
    setVote("");
    setCopy("");
  }
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Reasoning defaultOpen streaming={streaming} meta={(length * 0.065).toFixed(1) + " s"}>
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
      <TooltipProvider>
        <p className="leading-7">
          {answer.slice(0, length)}{" "}
          {!streaming &&
            sources.map(({ title, excerpt, href }, i) => (
              <Tooltip key={title}>
                <TooltipTrigger asChild>
                  <Citation label={"[" + (i + 1) + "]"} {...{ title, excerpt, href }} className="mx-0.5" />
                </TooltipTrigger>
                <TooltipContent>
                  <strong>{title}</strong>
                  <p>{excerpt}</p>
                </TooltipContent>
              </Tooltip>
            ))}
        </p>
      </TooltipProvider>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SourceStack label="2 个来源" items={sources} />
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
    </div>
  );
}
