import type { StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { useState } from "react";
import { Chip, TagGroup } from "./chip";
import { expectFocusRing } from "../../../.storybook/test-helpers";

function Grid() {
  const [removed, setRemoved] = useState<string[]>([]);
  return (
    <TagGroup aria-label="Filters" className="w-96">
      {(["default", "accent", "muted", "danger"] as const).map((variant, i) => {
        const name = ["Design", "Selected", "Draft", "Failed"][i]!;
        return (
          !removed.includes(name) && (
            <Chip
              key={variant}
              variant={variant}
              onRemove={() => setRemoved([...removed, name])}
              removeLabel={`Remove ${name}`}
            >
              {name}
            </Chip>
          )
        );
      })}
      <Chip variant="success">Success</Chip>
      <Chip variant="info">Info</Chip>
      <Chip disabled removeLabel="Remove locked" onRemove={() => setRemoved([])}>
        Locked
      </Chip>
      <Chip variant="accent">Shared</Chip>
    </TagGroup>
  );
}

const play: Story["play"] = async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("list", { name: "Filters" })).toBeVisible();
  await expect(canvas.getAllByRole("listitem")).toHaveLength(8);
  await expect(canvas.getByRole("button", { name: "Remove locked" })).toBeDisabled();
  await userEvent.tab();
  await expectFocusRing(canvas.getByRole("button", { name: "Remove Design" }));
  await userEvent.keyboard("{Enter}");
  await waitFor(() => expect(canvas.getByRole("button", { name: "Remove Selected" })).toHaveFocus());
  await expect(canvas.queryByText("Design")).toBeNull();
  await userEvent.click(canvas.getByRole("button", { name: "Remove Draft" }));
  await expect(canvas.getAllByRole("listitem")).toHaveLength(6);
};

export default { title: "Components/Chip", component: Chip };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };
