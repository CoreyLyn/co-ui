import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { expect, fn } from "storybook/test";
import { expectFocusRing, rgb } from "../../../.storybook/test-helpers";
import { Icon } from "../icon/icon";
import { Button } from "./button";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Save", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "primary", "danger"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Primary: Story = { args: { variant: "primary" } };
export const Danger: Story = { args: { variant: "danger", children: "Delete" } };

function AllStatesGrid() {
  return (
    <div className="flex flex-col gap-3">
      {(["default", "primary", "danger"] as const).map((variant) => (
        <div key={variant} className="flex items-center gap-3">
          <Button variant={variant}>{variant}</Button>
          <Button variant={variant}>
            <Icon icon={Plus} />
            {variant} with icon
          </Button>
          <Button variant={variant} aria-pressed>Pressed {variant}</Button>
          <Button variant={variant} aria-busy>Busy {variant}</Button>
          <Button variant={variant} disabled>
            {variant} disabled
          </Button>
        </div>
      ))}
      <div className="flex items-center gap-3">
        <Button asChild variant="primary">
          <a href="#target">Link as button</a>
        </Button>
        <Button className="px-6">Extra padding</Button>
      </div>
    </div>
  );
}

export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };

/** Tab 依次聚焦，Enter 和 Space 都能触发；禁用时不可聚焦也不会触发。 */
export const Keyboard: Story = {
  render: (args) => (
    <div className="flex gap-3">
      <Button {...args}>First</Button>
      <Button {...args} disabled>
        Disabled
      </Button>
      <Button {...args} variant="primary">
        Second
      </Button>
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const first = canvas.getByRole("button", { name: "First" });
    const second = canvas.getByRole("button", { name: "Second" });

    await userEvent.tab();
    await expectFocusRing(first);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await userEvent.tab();
    await expectFocusRing(second);
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledTimes(2);

    await userEvent.click(canvas.getByRole("button", { name: "Disabled" }));
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

/** 不在 form 里提交表单：默认 type 是 button。 */
export const DefaultType: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button")).toHaveAttribute("type", "button");
  },
};

/** 外部追加的类名优先于组件自带的同类样式。 */
export const ClassNameOverride: Story = {
  args: { className: "px-6" },
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByRole("button")).paddingLeft).toBe("24px");
  },
};

/** 主要按钮使用当前强调色：切换深色或替换强调色都会跟着变。 */
export const PrimaryFollowsTheme: Story = {
  args: { variant: "primary" },
  globals: { theme: "dark" },
  play: async ({ canvas }) => {
    const style = getComputedStyle(canvas.getByRole("button"));
    await expect(style.backgroundColor).toBe(rgb("#d68bb0"));
    await expect(style.color).toBe(rgb("#1c1c1b"));
  },
};

export const PrimaryWithCustomAccent: Story = {
  args: { variant: "primary" },
  globals: { theme: "light", accent: "green" },
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByRole("button")).backgroundColor).toBe(rgb("#3d7a4f"));
  },
};

export const StateFeedback: Story = {
  ...AllStates,
  globals: { theme: "light" },
  play: async ({ canvas, userEvent }) => {
    for (const variant of ["default", "primary", "danger"]) {
      const button = (name: string) => canvas.getByRole("button", { name });
      const busy = button(`Busy ${variant}`);
      const normal = button(variant);
      const pressed = button(`Pressed ${variant}`);
      await expect(getComputedStyle(busy).cursor).toBe("progress");
      await expect(getComputedStyle(busy).borderStyle).toBe("dashed");
      await expect(getComputedStyle(busy, "::after").content).toBe("none");
      await expect(getComputedStyle(busy).height).toBe(getComputedStyle(normal).height);
      await expect(getComputedStyle(pressed).backgroundColor).not.toBe(getComputedStyle(normal).backgroundColor);
      await expect(getComputedStyle(pressed).outlineStyle).toBe("none");
      await expect(getComputedStyle(pressed).boxShadow).toBe("none");
      await userEvent.tab();
      await expect(normal).toHaveFocus();
      await userEvent.tab();
      await userEvent.tab();
      await expectFocusRing(pressed);
      await userEvent.tab();
      await expect(busy).toHaveFocus();
    }
  },
};
export const StateFeedbackDark: Story = { ...StateFeedback, globals: { theme: "dark" } };
