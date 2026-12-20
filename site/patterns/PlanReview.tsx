import { useState } from "react";
import {
  Timeline,
  TimelineItem,
  TimelineHeader,
  TimelineTitle,
  StatusPill,
  TextDiff,
  Button,
  Select,
  SelectOption,
} from "../../src";
export default function PlanReview() {
  const [lines, setLines] = useState(false);
  const [status, setStatus] = useState("待评审");
  return (
    <div className="grid gap-4">
      <Timeline>
        <TimelineItem status="done">
          <TimelineHeader>
            <TimelineTitle>核对同步频率</TimelineTitle>
            <StatusPill size="sm" tone="success">
              已完成
            </StatusPill>
          </TimelineHeader>
        </TimelineItem>
        <TimelineItem status={status === "已批准" ? "done" : status === "已打回" ? "warning" : "active"}>
          <TimelineHeader>
            <TimelineTitle>调整自动同步计划</TimelineTitle>
            <StatusPill
              size="sm"
              tone={status === "已批准" ? "success" : status === "已打回" ? "warning" : "accent"}
            >
              {status}
            </StatusPill>
          </TimelineHeader>
        </TimelineItem>
      </Timeline>
      <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
        <span className="font-mono text-sm">schedule.md</span>
        <Select
          wrapperClassName="w-32 max-md:w-32"
          size="sm"
          aria-label="对比模式"
          value={lines ? "lines" : "inline"}
          onChange={(e) => setLines(e.target.value === "lines")}
        >
          <SelectOption value="inline">行内 inline</SelectOption>
          <SelectOption value="lines">逐行 lines</SelectOption>
        </Select>
      </div>
      <TextDiff
        mode={lines ? "lines" : "inline"}
        before="每天同步一次，保留 7 天历史。"
        after="每小时同步一次，保留 30 天历史。"
      />
      <div className="flex justify-end gap-2">
        {status === "待评审" ? (
          <>
            <Button size="sm" onClick={() => setStatus("已打回")}>
              打回
            </Button>
            <Button size="sm" variant="primary" onClick={() => setStatus("已批准")}>
              批准
            </Button>
          </>
        ) : (
          <Button size="sm" onClick={() => setStatus("待评审")}>
            重新评审
          </Button>
        )}
      </div>
    </div>
  );
}
