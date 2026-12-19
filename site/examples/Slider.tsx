import { Slider } from "../../src";
export default function Example() {
  return (
    <div className="grid w-64 max-w-full gap-2 text-md">
      音量
      <Slider aria-label="音量" defaultValue={[60]} className="w-full" />
      价格范围
      <Slider thumbLabels={["最低价", "最高价"]} defaultValue={[20, 80]} className="w-full" />
    </div>
  );
}
