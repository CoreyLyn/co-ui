import { DateRangePicker } from "../../src";
export default function Example() {
  return (
    <DateRangePicker
      presets={[
        { label: "上期", value: { start: "2026-12-07", end: "2026-12-13" } },
        { label: "本期", value: { start: "2026-12-14", end: "2026-12-20" } },
      ]}
      locale="zh-CN"
      previousMonthLabel="上个月"
      nextMonthLabel="下个月"
      aria-label="日期范围"
      clearLabel="清除日期范围"
      placeholder="选择起止日期"
    />
  );
}
