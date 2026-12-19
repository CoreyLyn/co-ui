import { Card, CardHeader, CardTitle, CardDescription } from "../../src";
export default function Example() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {([
        ["default", "本周计划", "共 12 项任务"],
        ["muted", "已归档", "上周的 8 项任务"],
        ["info", "进行中", "3 项正在处理"],
        ["success", "已完成", "6 项已交付"],
        ["warning", "待确认", "2 项等待审核"],
        ["danger", "已逾期", "1 项需要重新排期"],
      ] as const).map(([tone, title, description]) => (
        <Card key={tone} tone={tone}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
