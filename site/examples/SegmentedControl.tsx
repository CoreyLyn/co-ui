import { SegmentedControl, SegmentedControlItem } from "../../src";
export default function Example() {
  return (
    <div className="flex flex-col items-start gap-4">
      {(["sm", "md", "lg"] as const).map((size, i) => (
        <SegmentedControl
          key={size}
          aria-label={size}
          size={size}
          fullWidth={size === "lg"}
          defaultValue={String(i)}
        >
          <SegmentedControlItem value="0">全部</SegmentedControlItem>
          <SegmentedControlItem value="1">处理中</SegmentedControlItem>
          <SegmentedControlItem value="2">已完成</SegmentedControlItem>
        </SegmentedControl>
      ))}
    </div>
  );
}
