import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { settled } from "../../../.storybook/test-helpers";
import { Kbd, KbdGroup } from "./kbd";

export default { title: "Components/KbdGroup", component: KbdGroup } satisfies Meta<typeof KbdGroup>;

export const AllStates: StoryObj<typeof KbdGroup> = {
  render: () => (
    <div className="flex gap-4">
      <KbdGroup role="group" aria-label="搜索"><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
      <KbdGroup role="group" aria-label="方向" className="gap-2">
        <Kbd>←</Kbd><Kbd>→</Kbd><Kbd>↑</Kbd><Kbd>↓</Kbd>
      </KbdGroup>
    </div>
  ),
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "搜索" });
    const style = await settled(group);
    await expect(style.flexWrap).toBe("wrap");
    await expect(canvas.getByText("K").getBoundingClientRect().left -
      canvas.getByText("⌘").getBoundingClientRect().right).toBe(4);
    await expect((await settled(canvas.getByRole("group", { name: "方向" }))).gap).toBe("8px");
  },
};
export const AllStatesDark = { ...AllStates, globals: { theme: "dark" } };
