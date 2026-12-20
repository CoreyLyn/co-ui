import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Meter } from "./meter";
const values = [42, 70, 90];
export default { title: "Components/Meter", component: Meter };
export const AllStates: StoryObj = {
  render: () => (
    <div className="grid gap-4">
      {(["sm", "md", "lg"] as const).map((size, i) => (
        <div key={size}>
          Storage · {values[i]}%<Meter size={size} aria-label={size} value={values[i]!} />
        </div>
      ))}
      <Meter aria-label="Quality" value={15} low={30} high={60} optimum={80} />
      <Meter
        aria-label="Context"
        segments={[
          { id: "system", value: 20, label: "System", tone: "accent" },
          { id: "tools", value: 30, label: "Tools", tone: "info" },
        ]}
      />
      <Meter aria-label="Capacity" value={120} tone="info" />
    </div>
  ),
  play: async ({ canvas }) => {
    for (const [i, color] of ["success", "warning", "danger", "danger", "success", "info"].entries())
      await expect(canvas.getAllByRole("meter")[i]).toHaveAttribute("data-tone", color);
    await expect(canvas.getByRole("meter", { name: "Context" })).toHaveAttribute("aria-valuenow", "50");
    await expect(canvas.getByRole("meter", { name: "Capacity" })).toHaveAttribute("aria-valuenow", "100");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
