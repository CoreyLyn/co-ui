import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Example from "../../../site/examples/StatusPill";

export default { title: "Components/StatusPill" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByText("2.4s")).fontFamily).toContain("mono");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
