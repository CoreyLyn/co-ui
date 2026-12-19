import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "3" },
  argTypes: { variant: { control: "inline-radio", options: ["default", "accent", "muted", "info", "success", "danger"] } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

function AllStatesGrid() {
  return (
    <div className="flex items-center gap-3">
      <Badge>3</Badge>
      <Badge>128</Badge>
      <Badge variant="accent">New</Badge>
      <Badge variant="accent">7</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="muted">Archived</Badge>
      <Badge variant="muted">12</Badge>
    </div>
  );
}

export const Default: Story = {};
export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };
