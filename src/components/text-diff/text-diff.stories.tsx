import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Example from "../../../site/examples/TextDiff";

export default { title: "Components/TextDiff" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("每天").tagName).toBe("DEL");
    await expect(canvas.getByText("每小时").tagName).toBe("INS");
    await expect(canvas.getByText(/interval: 3600/).tagName).toBe("INS");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
