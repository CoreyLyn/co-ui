import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { SearchField } from "./search-field";
import { useState } from "react";
export default { title: "Components/SearchField" } satisfies Meta;
type Story = StoryObj;
function Controlled() {
  const [value, setValue] = useState("");
  return <SearchField aria-label="搜索" clearLabel="清除" value={value} onValueChange={setValue} />;
}
function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <SearchField className="w-full" aria-label="空搜索" placeholder="搜索页面" clearLabel="清除" />
      <SearchField className="w-full" aria-label="有值" defaultValue="季度计划" clearLabel="清除" />
      <SearchField className="w-full" aria-label="只读" readOnly defaultValue="已归档" clearLabel="清除" />
      <SearchField className="w-full" aria-label="禁用" disabled defaultValue="暂停搜索" clearLabel="清除" />
      <SearchField className="w-full" aria-label="无效" aria-invalid defaultValue="日期格式错误" clearLabel="清除" />
    </div>
  );
}
export const AllStates: Story = { render: States };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: Story = {
  render: Controlled,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("searchbox");
    await userEvent.tab();
    await userEvent.keyboard("abc{Escape}");
    await expect(input).toHaveValue("");
    await expect(input).toHaveFocus();
    await userEvent.keyboard("xyz");
    await expect(input).toHaveValue("xyz");
    await userEvent.click(canvas.getByRole("button", { name: "清除" }));
    await expect(input).toHaveValue("");
    await expect(input).toHaveFocus();
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};
