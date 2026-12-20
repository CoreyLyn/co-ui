import type { StoryObj } from "@storybook/react-vite";
import Example from "../../../site/examples/ThinkingIndicator";
import { expect } from "storybook/test";

export default { title: "Components/ThinkingIndicator" };
export const AllStates: StoryObj = { render: () => <Example /> };
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Labels: StoryObj = {
  ...AllStates,
  play: async ({ canvas }) => {
    for (const text of ["正在分析请求", "整理参考资料", "检查变更", "准备摘要"])
      await expect(canvas.getByText(text)).toBeVisible();
  },
};
