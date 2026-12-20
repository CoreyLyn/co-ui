import { DatePicker } from "../../src";
export default function Example() {
  return (
    <DatePicker
      presets={[
        { label: "月初", value: "2026-12-01" },
        { label: "月末", value: "2026-12-31" },
      ]}
      locale="zh-CN"
      previousMonthLabel="上个月"
      nextMonthLabel="下个月"
      aria-label="日期"
      clearLabel="清除日期"
      placeholder="选择日期"
    />
  );
}
