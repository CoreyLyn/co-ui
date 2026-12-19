import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import { expectFocusRing, rgb } from "../../../.storybook/test-helpers";
import { Button } from "../button/button";
import { Input } from "../input/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type DialogProps,
} from "./dialog";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  args: { onOpenChange: fn() },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

function RenameDialog({ closeLabel, ...props }: DialogProps & { closeLabel?: string }) {
  return (
    <Dialog {...props}>
      <DialogTrigger asChild>
        <Button>Rename</Button>
      </DialogTrigger>
      <DialogContent closeLabel={closeLabel}>
        <DialogHeader>
          <DialogTitle>Rename page</DialogTitle>
          <DialogDescription>The new name shows in the sidebar and in search.</DialogDescription>
        </DialogHeader>
        <Input aria-label="Name" defaultValue="Weekly notes" />
        <DialogFooter>
          <DialogClose asChild>
            <Button>Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="primary">Save</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const Default: Story = { render: (args) => <RenameDialog {...args} closeLabel="Close" /> };

export const AllStates: Story = {
  render: (args) => <RenameDialog {...args} defaultOpen closeLabel="Close" />,
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Rename page" });
    await expect(dialog).toHaveAccessibleDescription("The new name shows in the sidebar and in search.");
  },
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };

/** 打开后焦点进入对话框，Tab 不会离开对话框；Esc 关闭，焦点回到触发按钮。 */
export const Keyboard: Story = {
  render: (args) => <RenameDialog {...args} closeLabel="Close" />,
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Rename" });
    await userEvent.tab();
    await expectFocusRing(trigger);
    await userEvent.keyboard("{Enter}");

    const dialog = await screen.findByRole("dialog", { name: "Rename page" });
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
    await expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();

    for (let i = 0; i < 5; i++) {
      await userEvent.tab();
      await expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
    await expect(trigger).toHaveFocus();
  },
};

/** 底部按钮和右上角关闭按钮都会关闭对话框，焦点同样回到触发按钮。 */
export const CloseButtons: Story = {
  render: (args) => <RenameDialog {...args} closeLabel="Close" />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Rename" });

    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};

/** 不传 closeLabel 时没有右上角关闭按钮。 */
export const WithoutCloseButton: Story = {
  render: (args) => <RenameDialog {...args} defaultOpen />,
  play: async () => {
    const dialog = await screen.findByRole("dialog");
    await expect(dialog.querySelectorAll("button")).toHaveLength(2);
  },
};

/** 遮罩使用 backdrop 设计值，对话框使用画布色。 */
export const Colors: Story = {
  render: (args) => <RenameDialog {...args} defaultOpen />,
  globals: { theme: "dark" },
  play: async () => {
    const dialog = await screen.findByRole("dialog");
    await expect(getComputedStyle(dialog).backgroundColor).toBe(rgb("#1c1c1b"));
    const overlay = document.querySelector('[data-slot="dialog-overlay"]');
    await expect(getComputedStyle(overlay as Element).backgroundColor).toBe("rgba(0, 0, 0, 0.45)");
  },
};

function ControlledDialog(props: DialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open from elsewhere</Button>
      <Dialog {...props} open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined} closeLabel="Close">
          <DialogTitle>Details</DialogTitle>
        </DialogContent>
      </Dialog>
    </>
  );
}

/** 不经过 DialogTrigger 打开（比如快捷键或别处的按钮），关闭后焦点同样回到打开前的元素。 */
export const WithoutTrigger: Story = {
  render: (args) => <ControlledDialog {...args} />,
  play: async ({ canvas, userEvent }) => {
    const opener = canvas.getByRole("button", { name: "Open from elsewhere" });
    await userEvent.click(opener);
    const dialog = await screen.findByRole("dialog", { name: "Details" });
    await expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(opener).toHaveFocus();
  },
};

export const ShortViewport: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogTitle>Review</DialogTitle>
        <DialogDescription>Read all entries before continuing.</DialogDescription>
        <div className="h-screen shrink-0">Long content</div>
        <DialogClose asChild><Button>Finish</Button></DialogClose>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Review" });
    await expect(dialog.clientHeight).toBeLessThan(window.innerHeight);
    await expect(dialog.scrollHeight).toBeGreaterThan(dialog.clientHeight);
    await expect(getComputedStyle(dialog).overflowY).toBe("auto");
    screen.getByRole("button", { name: "Finish" }).scrollIntoView();
    await expect(dialog.scrollTop).toBeGreaterThan(0);
  },
};
export const ShortViewportDark: Story = { ...ShortViewport, globals: { theme: "dark" } };
