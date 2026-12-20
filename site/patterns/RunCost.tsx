import { useState } from "react";
import { StatCard, StatCardLabel, StatCardValue, Sparkline, Slider, SourceStack, Button } from "../../src";
const queries = [
  {
    q: "表单验证",
    items: [
      {
        label: "MDN",
        href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation",
      },
      { label: "HTML", href: "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html" },
    ],
  },
  {
    q: "键盘导航",
    items: [{ label: "W3C", href: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/" }],
  },
];
export default function RunCost() {
  const [limit, set] = useState(20);
  const [query, pick] = useState(queries[0]!);
  const over = limit <= 8.42;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <StatCard>
        <StatCardLabel>累计费用 · USD</StatCardLabel>
        <StatCardValue>$8.42</StatCardValue>
        <Sparkline
          className="w-full h-12"
          tone={over ? "danger" : "success"}
          label="本周费用逐日上升"
          data={[1, 2.4, 2.8, 4.9, 5.3, 7.9, 8.42]}
          fill
          smooth
        />
      </StatCard>
      <div className="grid content-center gap-3">
        <strong>预算上限 · ${limit}</strong>
        <Slider aria-label="预算上限" min={1} max={50} value={[limit]} onValueChange={(v) => set(v[0]!)} />
        <span role="status" className={over ? "text-danger" : "text-fg-muted"}>
          {over ? "已超限 · 暂停新查询" : "可用 $" + (limit - 8.42).toFixed(2)}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3 md:col-span-2">
        联网检索
        {queries.map((item) => (
          <Button
            size="sm"
            key={item.q}
            disabled={over}
            aria-pressed={query === item}
            variant={query === item ? "primary" : "default"}
            onClick={() => pick(item)}
          >
            {item.q}
          </Button>
        ))}
        <SourceStack label={query.items.length + " 个来源"} items={query.items} />
      </div>
    </div>
  );
}
