import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Slider } from "./slider";
import { expectFocusRing } from "../../../.storybook/test-helpers";
export default { title: "Components/Slider" } satisfies Meta;
type Story = StoryObj;

function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <span>音量</span>
      <Slider aria-label="音量" className="w-full" defaultValue={[40]} step={2} />
      <span>范围</span>
      <Slider className="w-full" thumbLabels={["起点", "终点"]} defaultValue={[20, 75]} />
      <span>禁用</span>
      <Slider aria-label="禁用" className="w-full" disabled defaultValue={[60]} />
      <span>垂直</span>
      <Slider aria-label="垂直" orientation="vertical" defaultValue={[65]} />
    </div>
  );
}
export const AllStates: Story = { render: States };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: Story = {
  render: States,
  play: async ({ canvas, userEvent }) => {
    const volume = canvas.getByRole("slider", { name: "音量" });
    await userEvent.tab();
    await expectFocusRing(volume);
    for (const [key, next] of [
      ["ArrowRight", 42],
      ["PageUp", 62],
      ["PageDown", 42],
      ["Home", 0],
      ["End", 100],
    ]) {
      await userEvent.keyboard("{" + key + "}");
      await expect(volume).toHaveAttribute("aria-valuenow", String(next));
    }
    await userEvent.tab();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("slider", { name: "起点" })).toHaveAttribute("aria-valuenow", "19");
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole("slider", { name: "垂直" })).toHaveFocus();
  },
};
