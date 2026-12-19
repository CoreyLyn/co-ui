import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { Select, SelectOptGroup, SelectOption } from "./select";

const options = (
  <>
    <SelectOption value="auto">Automatic</SelectOption>
    <SelectOption value="light">Light</SelectOption>
    <SelectOption value="dark">Dark</SelectOption>
  </>
);

const meta = {
  title: "Components/Select",
  component: Select,
  args: { "aria-label": "Appearance", children: options, onChange: fn() },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function AllStatesGrid() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Select aria-label="Default">{options}</Select>
      <Select aria-label="Locked" readOnly>{options}</Select>
      <Select aria-label="Invalid" aria-invalid>{options}</Select>
      <Select aria-label="Grouped" defaultValue="b">
        <SelectOptGroup label="Group one">
          <SelectOption value="a">Option A</SelectOption>
          <SelectOption value="b">Option B</SelectOption>
        </SelectOptGroup>
        <SelectOptGroup label="Group two">
          <SelectOption value="c">Option C</SelectOption>
        </SelectOptGroup>
      </Select>
      <Select aria-label="Disabled" disabled>
        {options}
      </Select>
    </div>
  );
}

export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };

/** Tab 聚焦显示焦点环，选择后触发 onChange。 */
export const Keyboard: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const select = canvas.getByRole("combobox", { name: "Appearance" });
    await userEvent.tab();
    await expectFocusRing(select);
    await userEvent.selectOptions(select, "dark");
    await expect(select).toHaveValue("dark");
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
};

/** 箭头是 lucide 的 ChevronDown，离右边框 8px，并且不挡住点击。 */
export const Chevron: Story = {
  play: async ({ canvas, canvasElement }) => {
    const select = canvas.getByRole("combobox", { name: "Appearance" });
    await expect(getComputedStyle(select).appearance).toBe("none");
    const icon = canvasElement.querySelector<SVGElement>('[data-slot="select-icon"]')!;
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    await expect(getComputedStyle(icon).pointerEvents).toBe("none");
    const gap = select.getBoundingClientRect().right - icon.getBoundingClientRect().right;
    await expect(gap).toBe(8);
  },
};

export const ReadOnlyAndNarrow: Story = {
  render: () => (
    <form aria-label="Options" className="flex w-32 flex-col gap-2">
      <Select name="view" aria-label="Locked" defaultValue="light" readOnly>{options}</Select>
      <Select aria-label="Invalid" aria-invalid>{options}</Select>
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    const form = canvas.getByRole<HTMLFormElement>("form");
    const locked = canvas.getByRole("combobox", { name: "Locked" });
    await userEvent.tab();
    await expectFocusRing(locked);
    const keyboard = import.meta.env.MODE === "test" ? (await import("vitest/browser")).userEvent : userEvent;
    await keyboard.keyboard("{ArrowDown}d");
    await expect(new FormData(form).get("view")).toBe("light");
    await userEvent.tab();
    const invalid = canvas.getByRole("combobox", { name: "Invalid" });
    await expect(invalid).toHaveFocus();
    await expect(getComputedStyle(invalid).borderColor).not.toBe(getComputedStyle(locked).borderColor);
    await expect(form.scrollWidth).toBeLessThanOrEqual(form.clientWidth);
  },
};
