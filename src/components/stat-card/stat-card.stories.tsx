import { StatCard, StatCardValue, StatCardTrend } from "./stat-card";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Example from "../../../site/examples/StatCard";

export default { title: "Components/StatCard" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
      <StatCard>
        <StatCardValue size="sm">
          124 <StatCardTrend tone="neutral">持平</StatCardTrend>
        </StatCardValue>
        <StatCardValue>
          96 <StatCardTrend tone="danger">−18%</StatCardTrend>
        </StatCardValue>
      </StatCard>{" "}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByText("48,216")).fontVariantNumeric).toContain("tabular-nums");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
