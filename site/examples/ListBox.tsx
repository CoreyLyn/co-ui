import { ListBox, ListBoxOption } from "../../src";
export default function Example() {
  return (
    <ListBox aria-label="状态" defaultValue="todo">
      <ListBoxOption value="todo">待处理</ListBoxOption>
      <ListBoxOption value="done">已完成</ListBoxOption>
    </ListBox>
  );
}
