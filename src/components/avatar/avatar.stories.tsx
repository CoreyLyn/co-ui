import type { StoryObj } from "@storybook/react-vite";
import { settled } from "../../../.storybook/test-helpers";
import { expect, waitFor } from "storybook/test";
import { User } from "lucide-react";
import { Icon } from "../icon/icon";
import { Avatar, AvatarGroup } from "./avatar";

const landscape =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="lightsteelblue"/><circle cx="26" cy="13" r="7" fill="ivory"/><path d="M0 27L12 15L40 37V40H0" fill="slategray"/><path d="M0 40L32 20L40 26V40" fill="darkslategray"/></svg>',
  );

function Grid() {
  return (
    <div className="flex flex-col items-start gap-6">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-4">
          <Avatar size={size} alt={size} src={landscape} fallback="M" />
          <Avatar size={size} alt="Alex" fallback="AL" />
          <Avatar size={size} alt="Guest" src="data:image/png;base64,AA==" fallback={<Icon icon={User} />} />
        </div>
      ))}
      <AvatarGroup aria-label="Members" role="group">
        <Avatar alt="Mountain" src={landscape} fallback="M" />
        <Avatar alt="Alex" fallback="AL" />
        <Avatar alt="Kim" className="bg-accent-soft text-accent-strong" fallback="K" />
        <Avatar alt="Three more" fallback="+3" />
      </AvatarGroup>
    </div>
  );
}

const play: Story["play"] = async ({ canvas }) => {
  for (const [name, size] of [
    ["sm", 24],
    ["md", 32],
    ["lg", 40],
  ] as const) {
    await waitFor(() => expect(canvas.getByRole("img", { name }).offsetWidth).toBe(size));
  }
  await expect(canvas.getAllByRole("img", { name: "Guest" })).toHaveLength(3);
  await settled(canvas.getByText("+3"));
  await expect(canvas.getByText("+3")).toBeVisible();
  const group = canvas.getByRole("group");
  await expect(group.offsetWidth).toBe(104);
};

export default { title: "Components/Avatar", component: Avatar };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };
