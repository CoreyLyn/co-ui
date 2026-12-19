import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { Checkbox, Radio } from "./choice";

export default { title: "Components/Checkbox and Radio" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-3">
      <label><Checkbox /> Include</label>
      <label><Checkbox disabled defaultChecked /> Locked</label>
      <label><Checkbox aria-invalid /> Required</label>
      <fieldset className="flex gap-3">
        <legend>View</legend>
        <label><Radio name="view" defaultChecked /> List</label>
        <label><Radio name="view" disabled /> Grid</label>
        <label><Radio name="view" aria-invalid /> Table</label>
      </fieldset>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Include" });
    await userEvent.tab();
    await expectFocusRing(box);
    await userEvent.keyboard(" ");
    await expect(box).toBeChecked();
    await userEvent.tab();
    const invalid = canvas.getByRole("checkbox", { name: "Required" });
    await expect(invalid).toHaveFocus();
    await expect(getComputedStyle(invalid).boxShadow).not.toBe("none");
    await userEvent.tab();
    await expectFocusRing(canvas.getByRole("radio", { name: "List" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "Table" })).toBeChecked();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
