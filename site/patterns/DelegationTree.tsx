import { useState, useEffect } from "react";
import { Tree, TreeItem, StatusPill, Progress, ThinkingIndicator, Button } from "../../src";
const agents = [
  { name: "研究员", job: "收集参考资料" },
  { name: "审查员", job: "检查引用完整性" },
];
export default function DelegationTree() {
  const [selected, select] = useState("协调者");
  const [paused, pause] = useState(false);
  const [tick, set] = useState(0);
  const done = tick >= 38;
  useEffect(() => {
    if (paused || done) return;
    const timer = setInterval(() => set((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, [paused, done]);
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="grid content-start gap-3">
        <Tree aria-label="委派关系" defaultExpandedKeys={["协调者"]} selectedKey={selected} onSelect={select}>
          <TreeItem label="协调者" value="协调者">
            {agents.map((a) => (
              <TreeItem key={a.name} value={a.name} label={a.name} />
            ))}
          </TreeItem>
        </Tree>
        <p className="text-sm text-fg-muted">
          {agents.find((a) => a.name === selected)?.job ?? "分配任务与汇总结果"}
        </p>
        <Button
          size="sm"
          onClick={() => {
            if (done) set(0);
            pause(done ? false : !paused);
          }}
        >
          {done ? "重新运行" : paused ? "继续" : "暂停"}
        </Button>
      </div>
      <div className="grid gap-3 md:col-span-2">
        {agents.map((a, i) => {
          const value = Math.min(100, (i ? 24 : 54) + 2 * tick);
          const active = value < 100 && !paused;
          return (
            <div key={a.name} className="grid gap-2 rounded-xl bg-surface p-3">
              <div className="flex items-center justify-between">
                <strong>{a.name}</strong>
                <StatusPill pulse={active} tone={value === 100 ? "success" : active ? "accent" : "default"}>
                  {value === 100 ? "已完成" : paused ? "暂停" : value + "%"}
                </StatusPill>
              </div>
              <Progress aria-label={a.job} value={value} />
              {active && (
                <ThinkingIndicator variant="dots" size="sm">
                  {a.job}
                </ThinkingIndicator>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
