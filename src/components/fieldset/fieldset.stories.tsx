import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Fieldset, FieldsetContent, FieldsetDescription, FieldsetLegend } from "./fieldset";
import { Field, Input, Switch } from "../../index";
import { within } from "storybook/test";
export default { title: "Components/Fieldset" } satisfies Meta;
type Story = StoryObj;

function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      {[false, true].map((disabled) => (
        <Fieldset key={String(disabled)} disabled={disabled}>
          <FieldsetLegend>{disabled ? "归档设置" : "页面设置"}</FieldsetLegend>
          <FieldsetDescription>{disabled ? "已归档的页面无法修改。" : "设置页面名称和更新提醒。"}</FieldsetDescription>
          <FieldsetContent>
            <Field label="名称">
              {(control) => <Input {...control} className="w-full" defaultValue={disabled ? "上月总结" : "本月计划"} />}
            </Field>
            <label className="flex items-center gap-2">
              <Switch defaultChecked />
              更新提醒
            </label>
          </FieldsetContent>
        </Fieldset>
      ))}
    </div>
  );
}
export const AllStates: Story = { render: States };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: Story = {
  render: States,
  play: async ({ canvas, userEvent }) => {
    const locked = within(canvas.getByRole("group", { name: "归档设置" }));
    await expect(locked.getByRole("textbox")).toBeDisabled();
    await expect(locked.getByRole("switch")).toBeDisabled();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await expect(within(canvas.getByRole("group", { name: "页面设置" })).getByRole("switch")).not.toBeChecked();
  },
};
