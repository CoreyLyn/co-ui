import { DatePicker } from "../../src";
export default function Example() {
  return (
    <DatePicker
      locale="zh-CN"
      previousMonthLabel="上个月"
      nextMonthLabel="下个月"
      aria-label="日期"
      clearLabel="清除日期"
      placeholder="选择日期"
    />
  );
}
