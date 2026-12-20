import { HoverCard, HoverCardTrigger, HoverCardContent } from "../../src";
export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger className="text-accent-strong underline" href="#overview">
        查看发布摘要
      </HoverCardTrigger>
      <HoverCardContent align="start">
        <strong>十二月更新</strong>
        <span className="text-fg-muted">支持逐段审核改动，新增代码行高亮和多种处理状态。</span>
        <span className="text-sm text-fg-muted">更新于 12 月 20 日</span>
      </HoverCardContent>
    </HoverCard>
  );
}
