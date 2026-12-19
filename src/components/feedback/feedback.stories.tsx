import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Button } from "../button/button";
import { Banner, EmptyState } from "./feedback";

export default { title: "Components/Feedback" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="grid gap-3">
      <EmptyState title="No entries" description="Create an entry to begin." actions={<Button>Create</Button>} />
      <Banner role="status" title="Offline" description="Changes are saved locally." />
      <Banner tone="success" title="Success" />
      <Banner tone="info" title="Info" />
      <Banner role="alert" tone="danger" title="Save failed" actions={<Button>Retry</Button>} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Offline");
    await expect(canvas.getByRole("alert")).toHaveTextContent("Save failed");
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Create" })).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Retry" })).toHaveFocus();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
