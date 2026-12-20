import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { useState } from "react";
import { SpanWaterfall } from "./span-waterfall";
export default { title: "Components/SpanWaterfall" };
function Demo() {
  const [i, set] = useState(0);
  return (
    <SpanWaterfall
      totalDuration={10}
      selectedIndex={i}
      onSelectRow={set}
      items={[
        { label: "执行", start: 0, duration: 10 },
        { label: "分析", depth: 1, start: 3, duration: 5, tone: "success" },
      ]}
    />
  );
}
export const AllStates: StoryObj = {
  render: () => <Demo />,
  play: async ({ canvas, userEvent }) => {
    const row = canvas.getByRole("button", { name: "分析" });
    await userEvent.click(row);
    await expect(row).toHaveAttribute("aria-pressed", "true");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
