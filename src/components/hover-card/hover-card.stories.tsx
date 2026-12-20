import type { StoryObj } from "@storybook/react-vite";
import Example from "../../../site/examples/HoverCard";
import { expect, screen } from "storybook/test";

export default { title: "Components/HoverCard" };
export const AllStates: StoryObj = { render: () => <Example /> };
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Preview: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("link"));
    await expect(await screen.findByText("十二月更新")).toBeInTheDocument();
  },
};
export const PreviewDark: StoryObj = { ...Preview, globals: { theme: "dark" } };
