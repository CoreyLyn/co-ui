import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, waitFor } from "storybook/test";
import { ListBox, ListBoxGroup, ListBoxLabel, ListBoxOption } from "../list-box/list-box";
import { Combobox } from "./combobox";
export default { title: "Components/Combobox" } satisfies Meta;
const options = {
  items: ["上海", "珠海", "海口", "威海", "北京", "深圳"].map((label) => ({
    label,
    value: label,
    disabled: label === "珠海",
  })),
  empty: "没有匹配城市",
  placeholder: "输入城市名",
};
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-start gap-6 p-3">
      <ListBox aria-label="分类" selectionMode="multiple" defaultValue={["design", "review"]}>
        <ListBoxGroup aria-labelledby="work">
          <ListBoxLabel id="work">工作</ListBoxLabel>
          <ListBoxOption value="design">设计</ListBoxOption>
          <ListBoxOption value="dev" disabled>
            开发
          </ListBoxOption>
          <ListBoxOption value="review">评审</ListBoxOption>
        </ListBoxGroup>
        <ListBoxGroup aria-labelledby="more">
          <ListBoxLabel id="more">其他</ListBoxLabel>
          <ListBoxOption value="read">阅读</ListBoxOption>
          <ListBoxOption value="notes">笔记</ListBoxOption>
        </ListBoxGroup>
      </ListBox>
      <div className="space-y-2">
        <p>搜索城市</p>
        <Combobox {...options} aria-label="城市" clearLabel="清除" />
      </div>
      <div className="space-y-2">
        <p>多选</p>
        <Combobox
          {...options}
          selectionMode="multiple"
          defaultValue={["上海", "深圳"]}
          aria-label="多选城市"
          clearLabel="清空"
        />
        <Combobox {...options} aria-label="只读" readOnly defaultValue="北京" />
        <Combobox {...options} aria-label="无效" aria-invalid />
        <Combobox {...options} aria-label="禁用" disabled />
      </div>
    </div>
  ),
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "城市" });
    await userEvent.type(input, "海");
    await fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    await fireEvent.keyDown(input, { key: "Enter", keyCode: 229 });
    await expect(input).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(input).toHaveValue("海口");
    await userEvent.click(canvas.getByRole("button", { name: "清除" }));
    await userEvent.type(input, "xyz");
    await waitFor(() => expect(canvas.getByText("没有匹配城市")).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await expect(input).toHaveValue("");
    await userEvent.click(canvas.getByRole("combobox", { name: "只读" }));
    await expect(canvas.getByRole("combobox", { name: "只读" })).toHaveAttribute("aria-expanded", "false");
  },
};

export const Multiple: StoryObj = {
  render: () => (
    <Combobox
      {...options}
      selectionMode="multiple"
      aria-label="地区"
      filter={(item, q) => item.label.startsWith(q)}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox");
    await userEvent.type(input, "海");
    await expect(canvas.getAllByRole("option")).toHaveLength(1);
    await userEvent.keyboard("{Enter}{ArrowUp}{Enter}{Escape}");
    await waitFor(() => expect(canvas.getByText("海口")).toBeVisible());
    await expect(canvas.getByText("深圳")).toBeVisible();
  },
};
