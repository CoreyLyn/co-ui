import { StatCard, StatCardLabel, StatCardValue, Sparkline } from "../../src";
export default function Example() {
  return (
    <StatCard className="w-60 max-w-full">
      <StatCardLabel>过去 7 天 · 请求</StatCardLabel>
      <StatCardValue>8,421</StatCardValue>
      <Sparkline className="w-full h-12" label="请求量上升" data={[12, 24, 21, 28, 20, 34, 48]} smooth fill />
    </StatCard>
  );
}
