import { settled } from "../../../.storybook/test-helpers";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../index";
import { useState } from "react";
import Nested from "../../../site/examples/DropdownMenu";
import { expect, waitFor, screen } from "storybook/test";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "./dropdown-menu";

export default { title: "Components/DropdownMenu" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    const [checked, setChecked] = useState(false);
    return (
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button className="mx-auto mt-8 flex">更多操作</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>页面操作</DropdownMenuLabel>
            <DropdownMenuItem>
              复制链接<DropdownMenuShortcut>⌘ C</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>移动到</DropdownMenuItem>
            <DropdownMenuItem>
              重命名<DropdownMenuShortcut>F2</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem checked={checked} onCheckedChange={setChecked}>
            显示摘要
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="danger">删除页面</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    const first = await screen.findByRole("menuitem", { name: /复制链接/ });
    await waitFor(() => expect(first).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    await expect(screen.getByRole("menuitem", { name: /重命名/ })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    await expect(await screen.findByRole("menuitemcheckbox")).toBeChecked();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    await settled(await screen.findByRole("menu"));
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };

export const Modal: StoryObj = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>页面操作</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>重命名</DropdownMenuItem>
        <DropdownMenuItem tone="danger">删除</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    await userEvent.click(trigger);
    await settled(await screen.findByRole("menu"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};

export const Submenu: StoryObj = {
  render: () => <Nested />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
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
