import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Surface } from "./surface";
export default { title: "Components/Surface", component: Surface };
export const AllStates: StoryObj = {
  render: () => (
    <Surface level="canvas" bordered className="grid gap-4 p-5">
      Canvas
      <Surface bordered className="grid gap-4 p-5">
        Default
        <Surface level="secondary" bordered className="grid grid-cols-2 gap-4 p-5">
          <span className="col-span-2">Secondary</span>
          <Surface asChild elevated level="overlay" className="p-5">
            <section>Overlay</section>
          </Surface>
          <Surface bordered level="transparent" className="p-5">
            Transparent
          </Surface>
        </Surface>
      </Surface>
    </Surface>
  ),
  play: async ({ canvas }) => {
    for (const level of ["Canvas", "Default", "Secondary", "Overlay", "Transparent"])
      await expect(canvas.getByText(level).closest('[data-slot="surface"]')).toHaveAttribute(
        "data-level",
        level.toLowerCase(),
      );
    const panel = canvas.getByText("Overlay");
    await expect(panel.tagName).toBe("SECTION");
    await expect(panel).toHaveAttribute("data-elevated", "true");
    await expect(getComputedStyle(panel).paddingTop).toBe("20px");
    await expect(canvas.getByText("Default")).toHaveAttribute("data-bordered", "true");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
