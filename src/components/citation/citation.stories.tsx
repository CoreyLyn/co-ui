import { settled } from "../../../.storybook/test-helpers";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import Example from "../../../site/examples/Citation";
import SourceStack from "../../../site/examples/SourceStack";

export default { title: "Components/Citation" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
      <div>
        <SourceStack />
      </div>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "[1]" });

    await userEvent.click(trigger);
    await settled(await screen.findByRole("dialog"));
    await expect(await screen.findByRole("link", { name: "文档编辑元素" })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.click(canvas.getByRole("button", { name: "查看 4 个来源" }));
    await settled(await screen.findByRole("dialog"));
    await expect(await screen.findByRole("link", { name: "React" })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
