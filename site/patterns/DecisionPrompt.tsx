import { useState } from "react";
import { RadioGroup, RadioGroupItem, Input, Button } from "../../src";
export default function DecisionPrompt() {
  const [format, choose] = useState("要点摘要");
  const [draft, set] = useState("");
  const [answer, send] = useState("");
  const value = format === "自定义" ? draft.trim() : format;
  return (
    <div className="grid gap-3">
      <strong>本次调研需要哪种交付格式？</strong>
      {answer ? (
        <p role="status" className="wrap-anywhere">
          已选择 · {answer}
        </p>
      ) : (
        <>
          <RadioGroup aria-label="交付格式" value={format} onValueChange={choose}>
            {["要点摘要", "详细报告", "自定义"].map((f) => (
              <label key={f} className="flex items-center gap-2 rounded-lg bg-surface p-3">
                <RadioGroupItem value={f} />
                {f}
              </label>
            ))}
          </RadioGroup>
          {format === "自定义" && (
            <Input
              aria-label="自定义格式"
              placeholder="例如，列出三组对照表"
              value={draft}
              onChange={(e) => set(e.target.value)}
            />
          )}
        </>
      )}
      <Button
        className="justify-self-end"
        variant="primary"
        disabled={!answer && !value}
        onClick={() => send(answer ? "" : value)}
      >
        {answer ? "重新选择" : "确认选择"}
      </Button>
    </div>
  );
}
