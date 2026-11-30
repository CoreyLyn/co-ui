import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { expectFocusRing, rgb, settled } from "../../../.storybook/test-helpers";
import { Switch } from "./switch";

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: { "aria-label": "Notifications", onCheckedChange: fn() },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function AllStatesGrid() {
  return (
    <div className="flex flex-col gap-3">
      {[
        { label: "Off", props: {} },
        { label: "On", props: { defaultChecked: true } },
        { label: "Disabled off", props: { disabled: true } },
        { label: "Disabled on", props: { disabled: true, defaultChecked: true } },
      ].map(({ label, props }) => (
        <label key={label} className="flex items-center gap-2 text-fg-muted">
          <Switch {...props} />
          {label}
        </label>
      ))}
    </div>
  );
}

export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };

/** Tab 聚焦，Space 和 Enter 都能切换；打开后轨道显示强调色。 */
export const Keyboard: Story = {
  globals: { theme: "light" },
  play: async ({ canvas, userEvent, args }) => {
    const control = canvas.getByRole("switch", { name: "Notifications" });
    await expect(control).toHaveAttribute("aria-checked", "false");

    await userEvent.tab();
    await expectFocusRing(control);
    await userEvent.keyboard(" ");
    await expect(control).toHaveAttribute("aria-checked", "true");
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true);
    await expect((await settled(control)).backgroundColor).toBe(rgb("#93476b"));

    await userEvent.keyboard("{Enter}");
    await expect(control).toHaveAttribute("aria-checked", "false");
  },
};

/** 点击关联的 label 也能切换。 */
export const WithLabel: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Switch {...args} aria-label={undefined} id="sync" />
      <label htmlFor="sync">Sync</label>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole("switch", { name: "Sync" });
    await userEvent.click(canvas.getByText("Sync"));
    await expect(control).toHaveAttribute("aria-checked", "true");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const control = canvas.getByRole("switch");
    await userEvent.click(control);
    await expect(control).toHaveAttribute("aria-checked", "false");
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};
