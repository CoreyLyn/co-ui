import type { Meta, StoryObj } from "@storybook/react-vite";
import { Folder, Search, Settings, Star } from "lucide-react";
import { expect } from "storybook/test";
import { Icon } from "./icon";

const meta = {
  title: "Foundations/Icon",
  component: Icon,
  args: { icon: Search },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

function AllStatesGrid() {
  return (
    <div className="flex items-center gap-4 text-fg-muted">
      <Icon icon={Search} />
      <Icon icon={Folder} />
      <Icon icon={Settings} />
      <Icon icon={Star} className="text-highlight" />
    </div>
  );
}

export const AllStates: Story = { render: () => <AllStatesGrid /> };
export const AllStatesDark: Story = { render: () => <AllStatesGrid />, globals: { theme: "dark" } };

/** 统一 16px、线宽 2；默认对读屏隐藏。 */
export const Decorative: Story = {
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg")!;
    await expect(svg).toHaveAttribute("width", "16");
    await expect(svg).toHaveAttribute("height", "16");
    await expect(svg).toHaveAttribute("stroke-width", "2");
    await expect(svg).toHaveAttribute("aria-hidden", "true");
  },
};

/** 传入 aria-label 后作为图片暴露给读屏。 */
export const Labelled: Story = {
  args: { "aria-label": "Search" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Search" })).toBeInTheDocument();
  },
};
