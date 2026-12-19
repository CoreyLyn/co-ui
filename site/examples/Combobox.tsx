import { Combobox } from "../../src";
export default function Example() {
  return (
    <Combobox
      aria-label="城市"
      clearLabel="清除城市"
      placeholder="搜索城市"
      empty="没有匹配城市"
      items={["上海", "北京", "广州"].map((label) => ({ value: label, label }))}
    />
  );
}
