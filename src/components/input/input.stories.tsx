import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { Input } from "./input";

const meta = {
  title: "Components/Input",
  component: Input,
  args: { "aria-label": "Name", placeholder: "Type a name" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function AllStatesGrid() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Input aria-label="Empty" placeholder="Placeholder" />
      <Input aria-label="Filled" defaultValue="Filled value" />
      <Input aria-label="Disabled" defaultValue="Disabled" disabled />
      <Input aria-label="Locked" defaultValue="Locked" readOnly />
      <Input aria-label="Invalid" aria-invalid />
      <Input aria-label="Wide" className="w-80" defaultValue="Extra wide" />
    </div>
  );
}

export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };

/** Tab 聚焦后显示焦点环，可以直接输入；禁用的输入框会被跳过。 */
export const Keyboard: Story = {
  render: () => (
    <div className="flex gap-3">
      <Input aria-label="First" />
      <Input aria-label="Skipped" disabled />
      <Input aria-label="Second" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("textbox", { name: "First" });
    await userEvent.tab();
    await expectFocusRing(first);
    await userEvent.keyboard("hello");
    await expect(first).toHaveValue("hello");
    await userEvent.tab();
    await expect(canvas.getByRole("textbox", { name: "Second" })).toHaveFocus();
  },
};

/** 占位文字和读屏名称都来自 props。 */
export const TextFromProps: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Name" });
    await expect(input).toHaveAttribute("placeholder", "Type a name");
  },
};

export const FieldStates: Story = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    const locked = canvas.getByRole("textbox", { name: "Locked" });
    await userEvent.type(locked, "abc");
    await expect(locked).toHaveValue("Locked");
    const invalid = canvas.getByRole("textbox", { name: "Invalid" });
    await expect(getComputedStyle(invalid).borderColor).not.toBe(getComputedStyle(locked).borderColor);
    await expect(getComputedStyle(invalid).backgroundColor).not.toBe(getComputedStyle(locked).backgroundColor);
  },
};
