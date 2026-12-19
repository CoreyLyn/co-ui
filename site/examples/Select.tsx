import { Select, SelectOption } from "../../src";
export default function Example() {
  return (
    <Select aria-label="频率">
      <SelectOption value="day">每天</SelectOption>
      <SelectOption value="week">每周</SelectOption>
    </Select>
  );
}
