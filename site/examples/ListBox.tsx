import { ListBox, ListBoxOption } from "../../src";
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <div className="grid gap-2">
        状态 · 单选
        <ListBox aria-label="状态" defaultValue="todo">
          <ListBoxOption value="todo">待处理</ListBoxOption>
          <ListBoxOption value="doing">进行中</ListBoxOption>
          <ListBoxOption value="done">已完成</ListBoxOption>
        </ListBox>
      </div>
      <div className="grid gap-2">
        渠道 · 多选
        <ListBox aria-label="渠道" selectionMode="multiple" defaultValue={["mail", "push"]}>
          <ListBoxOption value="mail">邮件</ListBoxOption>
          <ListBoxOption value="sms">短信</ListBoxOption>
          <ListBoxOption value="push">推送</ListBoxOption>
        </ListBox>
      </div>
    </div>
  );
}
