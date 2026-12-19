import { Calendar } from "../../src";
export default function Example() {
  return (
    <Calendar
      locale="zh-CN"
      weekStartsOn={1}
      previousMonthLabel="上个月"
      nextMonthLabel="下个月"
      defaultValue="2026-12-16"
    />
  );
}
