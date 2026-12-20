import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { CheckboxGroup, RadioGroup, RadioGroupItem } from "./choice-group";
import { Checkbox } from "../choice/choice";
import { within, waitFor } from "storybook/test";
export default { title: "Components/ChoiceGroup" } satisfies Meta;
type Story = StoryObj;

function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      {["垂直", "水平", "禁用", "无效"].map((name, index) => {
        const options = {
          orientation: index === 0 ? ("vertical" as const) : ("horizontal" as const),
          disabled: index === 2,
          "aria-invalid": index === 3,
        };
        return (
          <div key={name} className="flex flex-col gap-2 rounded-lg border border-border p-3">
            <h3 className="font-medium">{name}</h3>
            <CheckboxGroup {...options} aria-label={name + "多选"} defaultValue={["页面"]}>
              {["页面", "列表", "文件"].map((item) => (
                <label className="flex items-center gap-2" key={item}>
                  <Checkbox value={item} />
                  {item}
                </label>
              ))}
            </CheckboxGroup>
            <RadioGroup {...options} aria-label={name + "单选"} defaultValue="每天">
              {["每天", "每周", "每月"].map((item) => (
                <label className="flex items-center gap-2" key={item}>
                  <RadioGroupItem value={item} />
                  {item}
                </label>
              ))}
            </RadioGroup>
          </div>
        );
      })}
    </div>
  );
}
export const AllStates: Story = { render: States };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: Story = {
  render: States,
  play: async ({ canvas, userEvent }) => {
    const group = within(canvas.getByRole("group", { name: "垂直多选" }));
    await userEvent.tab();
    await userEvent.keyboard(" {Tab} ");
    await expect(group.getByRole("checkbox", { name: "页面" })).not.toBeChecked();
    await expect(group.getByRole("checkbox", { name: "列表" })).toBeChecked();
    await userEvent.tab();
    await userEvent.tab();
    const radio = within(canvas.getByRole("radiogroup", { name: "垂直单选" }));
    await expect(radio.getByRole("radio", { name: "每天" })).toHaveFocus();
    // Radix 延后移动焦点，等焦点和选中项同步后再松键。
    await userEvent.keyboard("{ArrowUp>}");
    await waitFor(() => expect(radio.getByRole("radio", { name: "每月" })).toBeChecked());
    await userEvent.keyboard("{/ArrowUp}");
    await expect(radio.getByRole("radio", { name: "每天" })).not.toBeChecked();
    await expect(within(canvas.getByRole("group", { name: "禁用多选" })).getAllByRole("checkbox")[0]).toBeDisabled();
  },
};

export const InlineLabel: Story = {
  render: () => (
    <RadioGroup aria-label="布局">
      <label>
        <RadioGroupItem value="row" /> <span>单行</span>
      </label>
    </RadioGroup>
  ),
  play: async ({ canvas }) => {
    const dot = canvas.getByRole("radio", { name: "单行" }).getBoundingClientRect();
    const text = canvas.getByText("单行").getBoundingClientRect();
    await expect(dot.right).toBeLessThanOrEqual(text.left);
    await expect(Math.abs(dot.top + dot.height / 2 - text.top - text.height / 2)).toBeLessThanOrEqual(1);
  },
};
