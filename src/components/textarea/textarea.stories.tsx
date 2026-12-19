import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Textarea } from "./textarea";
import { Field, Separator, Skeleton } from "../../index";

function LoadingCard() {
  return (
    <div
      aria-label="加载中"
      role="group"
      className="flex max-w-120 items-center gap-3 rounded-xl border border-line p-4"
    >
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="w-1/3" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
}

export default { title: "Components/Textarea" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    return (
      <div className="mx-auto flex max-w-120 flex-col gap-4 p-4">
        <Field label="页面摘要" description="显示在列表预览中">
          {(control) => <Textarea {...control} placeholder="简要描述页面内容" rows={3} />}
        </Field>
        <Field label="修改原因" error="请填写修改原因">
          {(control) => <Textarea {...control} />}
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="原始备注">{(control) => <Textarea {...control} readOnly defaultValue="已归档的记录" />}</Field>
          <Field label="补充说明">{(control) => <Textarea {...control} disabled defaultValue="暂不可用" />}</Field>
        </div>
        <Separator />
        <div className="flex items-center gap-3 font-medium">
          相关页面
          <Separator orientation="vertical" />
          <span className="text-md text-fg-muted">正在加载</span>
        </div>
        <LoadingCard />
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "页面摘要" });
    await userEvent.type(input, "周报");
    await expect(input).toHaveValue("周报");
    await userEvent.clear(input);
    const error = canvas.getByRole("textbox", { name: "修改原因" });
    await expect(error).toBeInvalid();
    await expect(error).toHaveAccessibleDescription("请填写修改原因");
    await expect(canvas.getByRole("textbox", { name: "原始备注" })).toHaveAttribute("readonly");
    await expect(canvas.getByRole("textbox", { name: "补充说明" })).toBeDisabled();
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
