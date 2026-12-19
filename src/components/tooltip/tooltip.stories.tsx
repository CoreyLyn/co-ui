import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, screen } from "storybook/test";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "./tooltip";
import { IconButton, Icon, Kbd } from "../../index";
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

export default { title: "Components/Tooltip" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    return (
      <div className="flex justify-center p-16">
        <CopyLink />
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "复制链接" });
    await expect(button).not.toHaveAttribute("title");
    await userEvent.tab();
    await expect(await screen.findByRole("tooltip")).toHaveTextContent("⌘ C");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
    await userEvent.hover(button);
    await screen.findByRole("tooltip", {}, { timeout: 2000 });
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
