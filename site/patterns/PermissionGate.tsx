import { useState } from "react";
import { Banner, TerminalStream, TerminalStreamLine, RadioGroup, RadioGroupItem, Button } from "../../src";
export default function PermissionGate() {
  const [policy, setPolicy] = useState("先备份");
  const [decision, setDecision] = useState("");
  if (decision)
    return (
      <div className="flex flex-wrap items-center gap-3">
        <div role="status">
          <Banner
            tone={decision === "拒绝" ? "info" : "success"}
            title={decision === "拒绝" ? "已拒绝" : decision + " · " + policy}
            description="仅模拟审批，未执行命令或保存权限。"
          />
        </div>
        <Button
          onClick={() => {
            setDecision("");
            setPolicy("先备份");
          }}
        >
          重置
        </Button>
      </div>
    );
  return (
    <div className="grid gap-3">
      <Banner
        tone="warning"
        title="将覆盖现有配置"
        description="请核对目标文件。始终允许仅适用于当前工作区的同一命令。"
      />
      <TerminalStream header="待执行 · 本地模拟">
        <TerminalStreamLine className="w-full whitespace-pre-wrap">
          $ {policy === "先备份" && "cp config.json config.bak && "}cp draft.json config.json
        </TerminalStreamLine>
      </TerminalStream>
      <RadioGroup
        aria-label="写入策略"
        value={policy}
        onValueChange={setPolicy}
        className="flex flex-wrap gap-4"
      >
        {["先备份", "直接覆盖"].map((p) => (
          <label key={p} className="inline-flex items-center gap-2">
            <RadioGroupItem value={p} />
            {p}
          </label>
        ))}
      </RadioGroup>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {["拒绝", "始终允许", "允许本次"].map((d) => (
          <Button
            key={d}
            size="sm"
            variant={d === "拒绝" ? "ghost" : d === "允许本次" ? "primary" : "default"}
            onClick={() => setDecision(d)}
          >
            {d}
          </Button>
        ))}
      </div>
    </div>
  );
}
