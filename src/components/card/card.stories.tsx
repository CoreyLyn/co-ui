import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { rgb } from "../../../.storybook/test-helpers";
import { Button } from "../button/button";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { Card, CardTitle, CardHeader, CardDescription, CardContent, CardFooter } from "./card";

const meta = {
  title: "Components/Card",
  component: Card,
  args: { children: "Card content" },
  argTypes: { tone: { control: "inline-radio", options: ["default", "muted", "info", "success", "warning", "danger"] } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function AllStatesGrid() {
  return (
    <div className="flex flex-col gap-3">
      <Card>Default tone</Card>
      <Card tone="muted">Muted tone</Card>
      <Card tone="success">Success tone</Card>
      <Card tone="info">Info tone</Card>
      <Card tone="danger">Danger tone</Card>
      <Card tone="warning">Warning tone</Card>
    </div>
  );
}

export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };

export const Tones: Story = {
  render: () => <AllStatesGrid />,
  globals: { theme: "light" },
  play: async ({ canvas }) => {
    const bg = (text: string) => getComputedStyle(canvas.getByText(text)).backgroundColor;
    await expect(bg("Default tone")).toBe(rgb("#ffffff"));
    await expect(bg("Muted tone")).toBe(rgb("#f8f7f5"));
    await expect(bg("Danger tone")).toBe(rgb("#fcece9"));
    await expect(bg("Warning tone")).toBe(rgb("#fbf5e4"));
  },
};

export const ClassNameOverride: Story = {
  args: { className: "p-6" },
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByText("Card content")).paddingTop).toBe("24px");
  },
};

export const Composed: Story = {
  render: () => (
    <div className="grid max-w-88 gap-4">
      {(["default", "muted"] as const).map((tone, i) => (
        <Card key={tone} tone={tone} className="p-4">
          <CardHeader>
            <CardTitle>{i ? "Archived pages" : "Published pages"}</CardTitle>
            <CardDescription>{i ? "Hidden from the main list." : "Visible to everyone with access."}</CardDescription>
          </CardHeader>
          <CardContent className="text-lg font-semibold tabular-nums">{i ? 12 : 48} pages</CardContent>
          <CardFooter>
            <Button>{i ? "Browse archive" : "View pages"}</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("heading")).toHaveLength(2);
    await userEvent.tab();
    await expectFocusRing(canvas.getByRole("button", { name: "View pages" }));
  },
};
export const ComposedDark: Story = { ...Composed, globals: { theme: "dark" } };
