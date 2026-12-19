import { settled } from "../../../.storybook/test-helpers";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, screen } from "storybook/test";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "./alert-dialog";
import { Button } from "../../index";

export default { title: "Components/AlertDialog" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    return (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button>删除页面</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>永久删除页面？</AlertDialogTitle>
            <AlertDialogDescription>「本周计划」及其所有子页面将被删除，此操作无法撤销。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel asChild>
              <Button>取消</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button variant="danger">永久删除</Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("alertdialog", { name: "永久删除页面？" });
    await settled(dialog);
    await expect(screen.getByRole("button", { name: "取消" })).toHaveFocus();
    await userEvent.click(document.elementFromPoint(4, 4)!);
    await expect(dialog).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("button", { name: "取消" }));
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    await settled(await screen.findByRole("alertdialog"));
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
