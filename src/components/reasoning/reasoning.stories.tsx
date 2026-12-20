import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Example from "../../../site/examples/Reasoning";

export default { title: "Components/Reasoning" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText("整理依据");
    const body = canvas.getByText(/已按更新时间/);
    await expect(body).toBeVisible();
    await userEvent.click(trigger);
    await expect(body.closest("details")).not.toHaveAttribute("open");
    await userEvent.click(trigger);
    await expect(body.closest("details")).toHaveAttribute("open");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };

import { Reasoning, ReasoningContent, ReasoningTrigger } from "./reasoning";
import { fn } from "storybook/test";
const change = fn();
export const Controlled: StoryObj = {
  render: () => (
    <Reasoning open={false} onOpenChange={change}>
      <ReasoningTrigger>查看依据</ReasoningTrigger>
      <ReasoningContent>记录</ReasoningContent>
    </Reasoning>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText("查看依据");
    await userEvent.click(trigger);
    await expect(change).toHaveBeenCalledWith(true);
    await expect(trigger.closest("details")).not.toHaveAttribute("open");
  },
};
