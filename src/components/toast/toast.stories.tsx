import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";
import { rgb } from "../../../.storybook/test-helpers";
import { Button } from "../button/button";
import { Toaster, toast } from "./toast";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  args: { label: "Notifications" },
  // 提示是全局状态，每个 story 结束后清掉，免得留到下一个 story。
  beforeEach: () => () => {
    toast.dismiss();
  },
  render: (args) => (
    <>
      <Button onClick={() => toast("Saved")}>Save</Button>
      <Toaster {...args} />
    </>
  ),
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const showMany: Story["play"] = async () => {
  toast("Saved");
  toast("Item archived", { action: { label: "Undo", onClick: () => {} } });
  toast("Could not run the command: the file is open in another window and cannot be changed right now.");
  await waitFor(() => expect(screen.getByText("Saved")).toBeVisible());
};

export const AllStates: Story = { args: { duration: Infinity, expand: true }, play: showMany };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };

/** 提示出现在带名称的 aria-live 区域里，读屏会读出；到时间后自动消失。 */
export const ShowAndDismiss: Story = {
  args: { duration: 600 },
  globals: { theme: "light" },
  play: async ({ canvas, userEvent }) => {
    const region = screen.getByRole("region", { name: "Notifications" });
    await expect(region).toHaveAttribute("aria-live", "polite");

    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    const message = await screen.findByText("Saved");
    await expect(region).toContainElement(message);

    const box = message.closest("[data-sonner-toast]");
    await expect(getComputedStyle(box as Element).backgroundColor).toBe(rgb("#f8f7f5"));
    await expect(getComputedStyle(box as Element).color).toBe(rgb("#272725"));

    await waitFor(() => expect(screen.queryByText("Saved")).toBeNull(), { timeout: 3000 });
  },
};

/** 带操作按钮的提示使用强调色按钮，点击后触发回调。 */
export const WithAction: Story = {
  args: { duration: Infinity },
  globals: { theme: "dark" },
  play: async ({ userEvent }) => {
    const onUndo = fn();
    toast("Item archived", { action: { label: "Undo", onClick: onUndo } });

    const message = await screen.findByText("Item archived");
    const box = message.closest("[data-sonner-toast]");
    await expect(getComputedStyle(box as Element).backgroundColor).toBe(rgb("#232321"));
    await expect(getComputedStyle(box as Element).color).toBe(rgb("#e6e4df"));

    const undo = await screen.findByRole("button", { name: "Undo" });
    await expect(getComputedStyle(undo).color).toBe(rgb("#d68bb0"));
    await expect(getComputedStyle(undo).cursor).toBe("pointer");

    await userEvent.click(undo);
    await expect(onUndo).toHaveBeenCalledTimes(1);
  },
};
