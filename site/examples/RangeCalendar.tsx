import { RangeCalendar } from "../../src";
export default function Example() {
  return (
    <RangeCalendar
      locale="zh-CN"
      previousMonthLabel="上个月"
      nextMonthLabel="下个月"
      defaultValue={{ start: "2026-12-10", end: "2026-12-16" }}
    />
  );
}
