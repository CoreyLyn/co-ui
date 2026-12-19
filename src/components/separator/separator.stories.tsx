import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Separator } from "./separator";

export default { title: "Components/Separator" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          全部
          <Separator orientation="vertical" decorative={false} />
          收藏
        </div>
        <Separator decorative={false} />
        最近浏览
        <Separator />
      </div>
    );
  },
  play: async ({ canvas }) => {
    const lines = canvas.getAllByRole("separator");
    await expect(lines).toHaveLength(2);
    await expect(lines[0]).toHaveAttribute("aria-orientation", "vertical");
    await expect(lines[0]).toHaveStyle({ width: "1px" });
    await expect(lines[0]!.clientHeight).toBeGreaterThan(0);
    await expect(lines[1]).toHaveStyle({ height: "1px" });
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
