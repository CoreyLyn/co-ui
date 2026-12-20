import { useState } from "react";
import {
  SegmentedControl,
  SegmentedControlItem,
  StatusPill,
  TextDiff,
  Button,
  type TextDiffHunk,
} from "../../src";
const changes = [
  { id: "同步频率", before: "每天同步一次", after: "每小时同步一次" },
  { id: "归档规则", before: "保留 7 天历史", after: "保留 30 天历史" },
];
export default function PlanReview() {
  const [lines, set] = useState("inline");
  const [decisions, update] = useState<Record<string, TextDiffHunk["status"]>>({});
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong>schedule.md · {Object.keys(decisions).length} / 2</strong>
        <SegmentedControl size="sm" aria-label="对比模式" value={lines} onValueChange={set}>
          <SegmentedControlItem value="inline">行内</SegmentedControlItem>
          <SegmentedControlItem value="lines">逐行</SegmentedControlItem>
        </SegmentedControl>
      </div>
      {changes.map((change, i) => {
        const status = decisions[change.id] ?? "pending";
        return (
          <div key={change.id} className="grid gap-2 border-t border-line pt-3">
            <div className="flex flex-wrap items-center gap-2">
              {i + 1}. {change.id}
              <StatusPill
                tone={status === "pending" ? "default" : status === "accepted" ? "success" : "warning"}
              >
                {{ pending: "待审核", accepted: "已批准", rejected: "已打回" }[status]}
              </StatusPill>
              {status !== "pending" && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    const next = { ...decisions };
                    delete next[change.id];
                    update(next);
                  }}
                >
                  撤销
                </Button>
              )}
            </div>
            <TextDiff
              interactive
              mode={lines === "lines" ? "lines" : "inline"}
              hunks={[{ ...change, status }]}
              acceptLabel="接受"
              rejectLabel="拒绝"
              acceptedLabel="已接受"
              rejectedLabel="已拒绝"
              onAccept={(id) => update({ ...decisions, [id]: "accepted" })}
              onReject={(id) => update({ ...decisions, [id]: "rejected" })}
            />
          </div>
        );
      })}
    </div>
  );
}
