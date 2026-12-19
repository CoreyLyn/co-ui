import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Progress } from "./progress";

function Grid() {
  return (
    <div className="flex w-96 flex-col gap-4 text-md">
      {(["Importing", "Interrupted", "Preparing"] as const).map((name, i) => (
        <div key={name} className="flex flex-col gap-1.5">
          <div className="flex justify-between">
            <span id={name}>{name}</span>
            <span className="text-fg-muted">{["65%", "40%"][i]}</span>
          </div>
          <Progress aria-labelledby={name} max={20} value={[13, 8][i]} tone={i === 1 ? "danger" : "accent"} />
        </div>
      ))}
      <Progress aria-label="Processing" tone="info" value={60} />
      <Progress aria-label="Completed" tone="success" value={100} />
    </div>
  );
}

const play: Story["play"] = async ({ canvas }) => {
  const bar = canvas.getByRole("progressbar", { name: "Importing" });
  await expect(bar.getBoundingClientRect().width).toBeGreaterThan(0);
  await expect(bar).toHaveAttribute("aria-valuemax", "20");
  await expect(bar).toHaveAttribute("aria-valuenow", "13");
  await expect(canvas.getByRole("progressbar", { name: "Preparing" })).not.toHaveAttribute("aria-valuenow");
};

export default { title: "Components/Progress", component: Progress };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };
