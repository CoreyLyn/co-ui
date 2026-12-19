import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { SectionTitle } from "./section-title";

const meta = {
  title: "Components/SectionTitle",
  component: SectionTitle,
  args: { children: "Section" },
} satisfies Meta<typeof SectionTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Section" })).toBeInTheDocument();
  },
};

export const AllStates: Story = { ...Default };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };

/** asChild 换成其他级别的标题，样式不变。 */
export const OtherLevel: Story = {
  render: () => (
    <SectionTitle asChild>
      <h3>Level three</h3>
    </SectionTitle>
  ),
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", { level: 3, name: "Level three" });
    await expect(getComputedStyle(heading).fontWeight).toBe("600");
  },
};
