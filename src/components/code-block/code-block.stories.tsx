import type { StoryObj } from "@storybook/react-vite";
import Example from "../../../site/examples/CodeBlock";
import { expect, fn } from "storybook/test";

export default { title: "Components/CodeBlock" };
export const AllStates: StoryObj = { render: () => <Example /> };
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Copy: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    const writeText = fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    try {
      await userEvent.click(canvas.getByRole("button", { name: "复制代码" }));
      await expect(writeText).toHaveBeenCalledWith(
        "export const settings = {\n  cache: true,\n  limit: 20,\n  delay: 250,\n}",
      );
      await expect(canvas.getByRole("status")).toHaveTextContent("已复制");
    } finally {
      if (original) Object.defineProperty(navigator, "clipboard", original);
      else Reflect.deleteProperty(navigator, "clipboard");
    }
  },
};
