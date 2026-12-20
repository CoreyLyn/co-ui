import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../button/button";
import Nested from "../../../site/examples/ContextMenu";
import { screen, expect, waitFor, fireEvent } from "storybook/test";

import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
} from "./context-menu";

export default { title: "Components/ContextMenu", component: ContextMenu } satisfies Meta<typeof ContextMenu>;
type Story = StoryObj<typeof ContextMenu>;
function Example({ modal = true }: { modal?: boolean }) {
  const [checked, setChecked] = useState(true);
  return (
    <ContextMenu modal={modal}>
      <ContextMenuTrigger asChild>
        <Button>Weekly review</Button>
      </ContextMenuTrigger>
      <ContextMenuContent className="min-w-56">
        <ContextMenuGroup>
          <ContextMenuLabel>Page actions</ContextMenuLabel>
          <ContextMenuItem>
            Rename<ContextMenuShortcut>F2</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>Move to…</ContextMenuItem>
          <ContextMenuItem>
            Duplicate<ContextMenuShortcut>⌘ D</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={checked} onCheckedChange={(value) => setChecked(value === true)}>
          Show details
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
async function openMenu(trigger: HTMLElement) {
  await fireEvent.contextMenu(trigger, { button: 2, clientX: 96, clientY: 54 });
  return screen.findByRole("menu");
}
export const Default: Story = { render: () => <Example /> };
export const AllStates: Story = {
  render: () => <Example modal={false} />,
  play: async ({ canvas }) => {
    await openMenu(canvas.getByRole("button"));
    await expect(screen.getByRole("menuitemcheckbox")).toBeChecked();
    await expect(screen.getByRole("menuitem", { name: "Move to…" })).toHaveAttribute("aria-disabled", "true");
  },
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: Story = {
  ...Default,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    await openMenu(trigger);
    await userEvent.keyboard("{Home}{ArrowDown}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: /Duplicate/ })).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await openMenu(trigger);
    await expect(screen.getByRole("menuitemcheckbox")).not.toBeChecked();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};

export const Submenu: StoryObj = {
  render: () => <Nested />,
  play: async ({ canvas, userEvent }) => {
    await openMenu(canvas.getByRole("button"));
    const trigger = await screen.findByRole("menuitem", { name: "移动到" });
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "工作区" })).toHaveFocus());
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await waitFor(() => expect(screen.queryByRole("menuitem", { name: "工作区" })).toBeNull());
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "工作区" })).toHaveFocus());
  },
};
export const SubmenuDark: StoryObj = { ...Submenu, globals: { theme: "dark" } };
