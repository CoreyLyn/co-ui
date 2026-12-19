import { RadioGroup, RadioGroupItem } from "../../src";
export default function Example() {
  return (
    <RadioGroup aria-label="主题" defaultValue="auto">
      <label>
        <RadioGroupItem value="auto" /> 跟随系统
      </label>
      <label>
        <RadioGroupItem value="light" /> 浅色
      </label>
    </RadioGroup>
  );
}
