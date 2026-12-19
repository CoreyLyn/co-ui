import { settled } from "../../../.storybook/test-helpers";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, screen } from "storybook/test";
import { Popover, PopoverTrigger, PopoverClose, PopoverContent } from "./popover";
import { Button, IconButton, Icon, Kbd, Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "../../index";
import { Copy } from "lucide-react";
function CopyLink() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <IconButton label="复制链接" nativeTitle={false}>
            <Icon icon={Copy} />
          </IconButton>
        </TooltipTrigger>
        <TooltipContent>
          复制链接<Kbd>⌘ C</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export default { title: "Components/Popover" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    return (
      <div className="flex justify-center pt-12">
        <Popover>
          <PopoverTrigger asChild>
            <Button>分享页面</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="分享页面">
            <h3 className="font-semibold">本周计划</h3>
            <div className="my-3 flex items-center justify-between gap-3 text-md text-fg-muted">
              持有链接的人可查看
              <CopyLink />
            </div>
            <PopoverClose asChild>
              <Button>完成</Button>
            </PopoverClose>
          </PopoverContent>
        </Popover>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    await userEvent.click(trigger);
    await settled(await screen.findByRole("dialog"));
    await screen.findByRole("tooltip");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
    await expect(screen.getByRole("dialog")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("button", { name: "完成" }));
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    await userEvent.hover(await screen.findByRole("button", { name: "复制链接" }));
    await screen.findByRole("tooltip", {}, { timeout: 2000 });
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
