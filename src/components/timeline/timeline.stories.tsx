import { Timeline, TimelineItem, TimelineHeader } from "./timeline";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Example from "../../../site/examples/Timeline";

export default { title: "Components/Timeline" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
      <Timeline>
        <TimelineItem status="warning">
          <TimelineHeader>需要复核</TimelineHeader>
        </TimelineItem>
        <TimelineItem status="error">
          <TimelineHeader>同步失败</TimelineHeader>
        </TimelineItem>
      </Timeline>{" "}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("收集资料"));
    await expect(canvas.getByText("读取了 12 份文档")).toBeVisible();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
