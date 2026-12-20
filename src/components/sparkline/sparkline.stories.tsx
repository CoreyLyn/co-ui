import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Sparkline } from "./sparkline";
export default { title: "Components/Sparkline" };
function Demo() {
  return (
    <>
      <Sparkline label="趋势" data={[4, 7, 2, 8]} fill smooth />
      <Sparkline label="持平" data={[4, 4]} tone="success" />
      <Sparkline label="空" data={[]} />
      <Sparkline label="单点" data={[1]} />
    </>
  );
}
export const AllStates: StoryObj = {
  render: () => <Demo />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "趋势" })).toBeVisible();
    await expect(canvas.getAllByRole("img")).toHaveLength(4);
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
