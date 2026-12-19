import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import { Icon, IconButton, SearchField } from "../../index";
import { Copy, Wallet } from "lucide-react";
import { settled } from "../../../.storybook/test-helpers";
export default { title: "Components/InputGroup" } satisfies Meta;
type Story = StoryObj;

function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <h3 className="font-semibold">组合输入</h3>
      <InputGroup className="w-full" role="group" aria-label="链接">
        <InputGroupAddon>https://</InputGroupAddon>
        <InputGroupInput aria-label="网址" defaultValue="example.com" />
        <IconButton label="复制" size="sm">
          <Icon icon={Copy} />
        </IconButton>
      </InputGroup>
      <InputGroup className="w-full">
        <InputGroupAddon>
          <Icon icon={Wallet} />
        </InputGroupAddon>
        <InputGroupInput aria-label="金额" defaultValue="128.00" />
        <InputGroupAddon>USD</InputGroupAddon>
      </InputGroup>
      <h3 className="mt-2 font-semibold">搜索</h3>
      <SearchField className="w-full" clearLabel="清除" aria-label="搜索0" placeholder="搜索页面" />
      <SearchField className="w-full" clearLabel="清除" aria-label="搜索1" defaultValue="季度计划" />
      <SearchField className="w-full" clearLabel="清除" aria-label="搜索2" defaultValue="已归档" readOnly />
      <SearchField className="w-full" clearLabel="清除" aria-label="搜索3" defaultValue="暂停搜索" disabled />
      <SearchField className="w-full" clearLabel="清除" aria-label="搜索4" defaultValue="日期格式错误" aria-invalid />
    </div>
  );
}
export const AllStates: Story = { render: States };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: Story = {
  render: States,
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group");
    await userEvent.tab();
    await expect((await settled(group)).height).toBe("30px");
    await expect((await settled(group)).outlineWidth).toBe("2px");
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "复制" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("searchbox", { name: "搜索1" }));
    await userEvent.keyboard("{Escape}");
    await expect(canvas.getByRole("searchbox", { name: "搜索1" })).toHaveValue("");
  },
};

export const Validation: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <InputGroup role="group" aria-label="正常">
        <InputGroupInput aria-label="名称" />
      </InputGroup>
      <InputGroup role="group" aria-label="错误">
        <InputGroupInput aria-label="地址" aria-invalid />
      </InputGroup>
      <InputGroup role="group" aria-label="只读">
        <InputGroupInput aria-label="编号" readOnly />
      </InputGroup>
      <InputGroup role="group" aria-label="禁用">
        <InputGroupInput aria-label="备注" disabled />
      </InputGroup>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const style = (name: string) => settled(canvas.getByRole("group", { name }));
    const normal = await style("正常");
    await expect((await style("错误")).borderColor).not.toBe(normal.borderColor);
    await expect((await style("只读")).backgroundColor).not.toBe(normal.backgroundColor);
    await expect((await style("禁用")).opacity).toBe("0.5");
    await userEvent.tab();
    await userEvent.tab();
    const invalid = await style("错误");
    await expect(invalid.outlineColor).toBe(invalid.borderColor);
  },
};
