import { ActionBar } from "./action-bar";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Example from "../../../site/examples/ActionBar";
import ToolRail from "../../../site/examples/ToolRail";

export default { title: "Components/ActionBar" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
      <div>
        <ToolRail />
      </div>
      <ActionBar size="sm" aria-label="历史操作">
        <button>撤销</button>
        <button disabled>重做</button>
      </ActionBar>{" "}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    button("复制").focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(button("重试")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(button("复制")).toHaveFocus();
    await userEvent.tab();
    await expect(button("文件")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(button("搜索")).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    await expect(button("文件")).toHaveFocus();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
