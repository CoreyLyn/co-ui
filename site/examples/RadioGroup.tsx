import { RadioGroup, RadioGroupItem } from "../../src";
export default function Example() {
  return (
    <RadioGroup aria-label="主题" defaultValue="auto">
      <label className="inline-flex items-center gap-2">
        <RadioGroupItem value="auto" /> 跟随系统
      </label>
      <label className="inline-flex items-center gap-2">
        <RadioGroupItem value="light" /> 浅色
      </label>
    </RadioGroup>
  );
}
