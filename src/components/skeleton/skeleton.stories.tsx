import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Skeleton } from "./skeleton";

export default { title: "Components/Skeleton" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    return (
      <div
        aria-label="加载中"
        role="group"
        className="flex max-w-120 items-center gap-3 rounded-xl border border-line p-4"
      >
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="w-1/3" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      </div>
    );
  },
  play: async ({ canvas }) => {
    const card = canvas.getByRole("group");
    await expect(card.children[0]).toHaveAttribute("aria-hidden", "true");
    await expect(card.children[0]).toHaveStyle({ height: "40px" });
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
