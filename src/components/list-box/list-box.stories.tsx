import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { ListBox, ListBoxGroup, ListBoxLabel, ListBoxOption } from "../list-box/list-box";
export default { title: "Components/ListBox" } satisfies Meta;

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
    </div>
  ),
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown} ");
    const item = canvas.getByRole("option", { name: "评审" });
    await expect(item).toHaveFocus();
    await expect(item).toHaveAttribute("aria-selected", "false");
    await userEvent.keyboard("{End}{Enter}");
    await expect(canvas.getByRole("option", { name: "笔记" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Home}");
    await expect(canvas.getByRole("option", { name: "设计" })).toHaveFocus();
  },
};

export const Controlled: StoryObj = {
  render: () => (
    <ListBox aria-label="分类" value="one">
      <ListBoxOption value="one">工作</ListBoxOption>
      <ListBoxOption value="two">生活</ListBoxOption>
    </ListBox>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("option", { name: "生活" }));
    await expect(canvas.getByRole("option", { name: "工作" })).toHaveAttribute("aria-selected", "true");
  },
};
