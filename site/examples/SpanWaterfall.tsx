import { useState } from "react";
import { SpanWaterfall } from "../../src";
const items = [
  { label: "执行", start: 0, duration: 900, meta: "900 ms" },
  { label: "检索", depth: 1, start: 60, duration: 380, meta: "380 ms", tone: "info" },
  { label: "分析", depth: 1, start: 160, duration: 560, meta: "560 ms", tone: "success" },
] as const;
export default function Example() {
  const [i, set] = useState(1);
  return (
    <div className="grid w-full gap-2">
      <SpanWaterfall totalDuration={900} items={items} selectedIndex={i} onSelectRow={set} />
      <p className="text-sm text-fg-muted">
        {items[i]!.label} · 从 {items[i]!.start} ms 开始
      </p>
    </div>
  );
}
