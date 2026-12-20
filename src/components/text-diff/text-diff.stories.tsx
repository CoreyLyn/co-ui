import type { Meta, StoryObj } from "@storybook/react-vite";
import Example from "../../../site/examples/TextDiff";
import { TextDiff } from "./text-diff";
import { expect, fn } from "storybook/test";

export default { title: "Components/TextDiff" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("每天").tagName).toBe("DEL");
    await expect(canvas.getByText("每小时").tagName).toBe("INS");
    await expect(canvas.getByText(/interval: 3600/).tagName).toBe("INS");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Review: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    canvas.getAllByRole("button", { name: "接受" })[0]!.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.click(canvas.getAllByRole("button", { name: "拒绝" })[0]!);
    await expect(canvas.getByText("已接受")).toBeVisible();
    await expect(canvas.getByText("已拒绝")).toBeVisible();
  },
};
const accept = fn(),
  reject = fn();
export const Controlled: StoryObj = {
  render: () => (
    <TextDiff
      interactive
      hunks={[{ id: "interval", before: "每天", after: "每周", status: "pending" }]}
      acceptLabel="接受"
      rejectLabel="拒绝"
      acceptedLabel="已接受"
      rejectedLabel="已拒绝"
      onAccept={accept}
      onReject={reject}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "接受" }));
    await expect(accept).toHaveBeenCalledWith("interval");
    await userEvent.click(canvas.getByRole("button", { name: "拒绝" }));
    await expect(reject).toHaveBeenCalledWith("interval");
  },
};
