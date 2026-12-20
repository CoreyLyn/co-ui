import { StatCard, StatCardLabel, StatCardValue, StatCardTrend, StatCardDescription } from "../../src";

export default function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <StatCard>
        <StatCardLabel>本月用量</StatCardLabel>
        <StatCardValue size="lg">
          48,216<StatCardTrend tone="success">+12.8%</StatCardTrend>
        </StatCardValue>
        <StatCardDescription>较上月同期 · Token</StatCardDescription>
      </StatCard>
      <StatCard>
        <StatCardLabel>平均耗时</StatCardLabel>
        <StatCardValue size="lg">
          1.84 s<StatCardTrend tone="warning">+0.21 s</StatCardTrend>
        </StatCardValue>
        <StatCardDescription>最近 7 天 · 324 次运行</StatCardDescription>
      </StatCard>
    </div>
  );
}
