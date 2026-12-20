import { useState } from "react";
import {
  Timeline,
  TimelineItem,
  TimelineHeader,
  TimelineTitle,
  TimelineMeta,
  TimelineBody,
  TerminalStream,
  TerminalStreamLine,
  StatCard,
  StatCardLabel,
  StatCardValue,
  Meter,
  Button,
} from "../../src";
export default function RunTrace() {
  const [usage, setUsage] = useState(76);
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Timeline>
        {["读取索引", "校验引用", "生成摘要"].map((step, i) => (
          <TimelineItem key={step} status={i === 2 ? "active" : "done"} collapsible defaultOpen={i === 0}>
            <TimelineHeader>
              <TimelineTitle>{step}</TimelineTitle>
              <TimelineMeta>{["0.6 s", "1.2 s", "运行中"][i]}</TimelineMeta>
            </TimelineHeader>
            <TimelineBody>
              <TerminalStream>
                <TerminalStreamLine level={i === 2 ? "info" : "success"}>
                  {["✓ 12 files indexed", "✓ 24 links checked", "Writing summary…"][i]}
                </TerminalStreamLine>
              </TerminalStream>
            </TimelineBody>
          </TimelineItem>
        ))}
      </Timeline>
      <div className="grid content-start gap-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            ["总耗时", "3.8 s"],
            ["Token", usage + "k"],
            ["步骤", "3 / 3"],
          ].map(([label, value]) => (
            <StatCard key={label} className="p-2">
              <StatCardLabel>{label}</StatCardLabel>
              <StatCardValue size="sm">{value}</StatCardValue>
            </StatCard>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2 text-sm">
          <span>上下文 · 100k</span>
          <span>
            {usage >= 90 ? "即将耗尽" : usage >= 70 ? "偏高" : "充足"} · {usage}%
          </span>
        </div>
        <Meter aria-label="上下文占用" value={usage} />
        <div className="flex gap-2">
          {[42, 76, 92].map((n) => (
            <Button
              size="sm"
              key={n}
              aria-pressed={usage === n}
              variant={usage === n ? "primary" : "default"}
              onClick={() => setUsage(n)}
            >
              {n}%
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
