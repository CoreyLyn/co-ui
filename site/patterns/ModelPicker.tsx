import { ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  SegmentedControl,
  SegmentedControlItem,
  Icon,
  Badge,
  Button,
} from "../../src";
const models = [
  { name: "Atlas", kind: "通用", speed: 96, context: 128 },
  { name: "Swift", kind: "通用", speed: 180, context: 64 },
  { name: "Nova", kind: "推理", speed: 48, context: 256 },
];
export default function ModelPicker() {
  const [model, pick] = useState(models[0]!);
  const [kind, filter] = useState("全部");
  const [open, show] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Popover open={open} onOpenChange={show}>
        <PopoverTrigger asChild>
          <Button>
            <span>模型 · {model.name}</span>
            <Icon icon={ChevronDown} />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" aria-label="选择模型" className="grid gap-3">
          <SegmentedControl fullWidth aria-label="任务类型" value={kind} onValueChange={filter}>
            {["全部", "通用", "推理"].map((k) => (
              <SegmentedControlItem value={k} key={k}>
                {k}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          {models
            .filter((m) => kind === "全部" || kind === m.kind)
            .map((m) => (
              <button
                key={m.name}
                aria-pressed={m === model}
                className="grid gap-1 rounded-lg p-2 text-left hover:bg-surface aria-pressed:bg-accent-soft"
                onClick={() => {
                  pick(m);
                  show(false);
                }}
              >
                <span className="flex items-center gap-2">
                  {m.name}
                  {m === models[0] && <Badge variant="accent">推荐</Badge>}
                  {m === model && "✓"}
                </span>
                <span className="text-sm text-fg-muted">
                  {m.speed} token/s · {m.context}k 上下文
                </span>
              </button>
            ))}
        </PopoverContent>
      </Popover>
      <Badge variant="muted">{model.kind}</Badge>
      <span className="text-sm text-fg-muted">
        {model.speed} token/s · {model.context}k 上下文
      </span>
    </div>
  );
}
