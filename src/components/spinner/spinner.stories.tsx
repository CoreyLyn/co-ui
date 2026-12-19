import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Spinner } from "./spinner";
import { Button } from "../button/button";

function Grid() {
  return (
    <div className="flex items-center gap-5">
      <Spinner size="sm" label="Loading" />
      <Spinner label="Saving" />
      <Spinner size="lg" label="Uploading" className="text-accent" />
      <Button aria-busy>
        <Spinner size="sm" />
        Saving
      </Button>
    </div>
  );
}

const play: Story["play"] = async ({ canvas }) => {
  await expect(canvas.getAllByRole("status").map((el) => el.offsetWidth)).toEqual([12, 16, 24]);
  await expect(canvas.getByRole("status", { name: "Uploading" })).toBeVisible();
  await expect(canvas.getByRole("button", { name: "Saving" })).toHaveAttribute("aria-busy", "true");
};

export default { title: "Components/Spinner", component: Spinner };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };
