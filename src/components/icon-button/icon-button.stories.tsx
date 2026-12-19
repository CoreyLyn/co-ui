import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { expect, fn } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { Icon } from "../icon/icon";
import { IconButton } from "./icon-button";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  args: { label: "Add", children: <Icon icon={Plus} />, onClick: fn() },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AllStates: Story = {
  render: (args) => (
    <div className="flex gap-3">
      <IconButton {...args} />
      <IconButton {...args} size="sm" label="Pin" aria-pressed />
      <IconButton {...args} variant="default" label="Unavailable" disabled />
      <IconButton {...args} variant="primary" label="Saving" aria-busy />
      <IconButton {...args} variant="danger" label="Remove" />
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const add = canvas.getByRole("button", { name: "Add" });
    await expect(add).toHaveAttribute("title", "Add");
    await expect(add).toHaveAttribute("type", "button");
    await userEvent.tab();
    await expectFocusRing(add);
    await userEvent.keyboard("{Enter}");
    await userEvent.click(canvas.getByRole("button", { name: "Unavailable" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole("button", { pressed: true }).offsetWidth).toBeLessThan(add.offsetWidth);
  },
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
