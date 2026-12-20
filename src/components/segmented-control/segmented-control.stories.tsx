import type { StoryObj } from "@storybook/react-vite";
import Example from "../../../site/examples/SegmentedControl";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";
import { expect, fn } from "storybook/test";

export default { title: "Components/SegmentedControl" };
export const AllStates: StoryObj = { render: () => <Example /> };
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Navigation: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    const items = canvas.getAllByRole("radio");
    await userEvent.click(items[0]!);
    for (const [key, i] of [
      ["ArrowRight", 1],
      ["End", 2],
      ["ArrowLeft", 1],
      ["Home", 0],
    ] as const) {
      await userEvent.keyboard("{" + key + "}");
      await expect(items[i]).toHaveFocus();
      await expect(items[i]).toBeChecked();
    }
  },
};
const change = fn();
export const Controlled: StoryObj = {
  render: () => (
    <SegmentedControl aria-label="范围" value="a" onValueChange={change}>
      <SegmentedControlItem value="a">本周</SegmentedControlItem>
      <SegmentedControlItem disabled value="b">
        本月
      </SegmentedControlItem>
      <SegmentedControlItem value="c">本年</SegmentedControlItem>
    </SegmentedControl>
  ),
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("radio", { name: "本周" });
    first.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(change).toHaveBeenCalledWith("c");
    await expect(change).toHaveBeenCalledTimes(1);
    await expect(first).toBeChecked();
  },
};
