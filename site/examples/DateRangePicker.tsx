import { DateRangePicker } from "../../src";
export default function Example() {
  return (
    <DateRangePicker
      locale="zh-CN"
      previousMonthLabel="上个月"
      nextMonthLabel="下个月"
      aria-label="日期"
      placeholder="选择日期"
    />
  );
}
