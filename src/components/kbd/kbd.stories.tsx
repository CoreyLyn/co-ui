import type { Meta, StoryObj } from "@storybook/react-vite";
import { Kbd } from "./kbd";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  args: { children: "⌘K" },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

function AllStatesGrid() {
  return (
    <p className="flex items-center gap-2 text-fg-muted">
      Press <Kbd>⌘K</Kbd> or <Kbd>Ctrl</Kbd> <Kbd>Shift</Kbd> <Kbd>P</Kbd>
    </p>
  );
}

export const Default: Story = {};
export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };
