import { Progress } from "../../src";
export default function Example() {
  return (
    <div className="grid w-72 max-w-full gap-3 text-md">
      {([
        ["等待确认", "warning", 36],
        ["已暂停", "neutral", 57],
        ["上传中", "accent", 68],
        ["已完成", "success", 100],
        ["传输中断", "danger", 42],
        ["正在准备", "info", undefined],
      ] as const).map(([label, tone, value]) => (
        <div key={label} className="grid gap-1">
          <div className="flex justify-between">
            {label}
            {value !== undefined && <span>{value}%</span>}
          </div>
          <Progress aria-label={label} tone={tone} value={value} />
        </div>
      ))}
    </div>
  );
}
