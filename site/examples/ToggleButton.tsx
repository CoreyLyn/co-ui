import { ToggleButton, ToggleButtonGroup } from "../../src";
export default function Example() {
  return (
    <ToggleButtonGroup aria-label="视图" defaultValue="list">
      <ToggleButton value="list">列表</ToggleButton>
      <ToggleButton value="grid">网格</ToggleButton>
    </ToggleButtonGroup>
  );
}
