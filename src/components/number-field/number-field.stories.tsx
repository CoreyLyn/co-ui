import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { NumberField } from "./number-field";
import { useState } from "react";
export default { title: "Components/NumberField" } satisfies Meta;
type Story = StoryObj;
const buttons = { incrementLabel: "增加", decrementLabel: "减少" };
function Controlled() {
  const [value, setValue] = useState(0.2);
  return (
    <NumberField {...buttons} aria-label="数量" min={0} max={1} step={0.1} value={value} onValueChange={setValue} />
  );
}
function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span className="w-12 shrink-0">默认</span>
        <NumberField aria-label="默认" {...buttons} min={0} max={10} defaultValue={5} />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="w-12 shrink-0">最小值</span>
        <NumberField aria-label="最小值" {...buttons} min={0} max={10} defaultValue={0} />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="w-12 shrink-0">最大值</span>
        <NumberField aria-label="最大值" {...buttons} min={0} max={10} defaultValue={10} />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="w-12 shrink-0">只读</span>
        <NumberField aria-label="只读" {...buttons} min={0} max={10} defaultValue={4} readOnly />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="w-12 shrink-0">无效</span>
        <NumberField aria-label="无效" {...buttons} min={0} max={10} defaultValue={8} aria-invalid />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="w-12 shrink-0">禁用</span>
        <NumberField aria-label="禁用" {...buttons} min={0} max={10} defaultValue={3} disabled />
      </div>
    </div>
  );
}
export const AllStates: Story = { render: States };
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: Story = {
  render: Controlled,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("spinbutton");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowUp}");
    await expect(input).toHaveValue(0.3);
    await userEvent.keyboard("{ArrowDown}");
    await expect(input).toHaveValue(0.2);
    await userEvent.keyboard("{Home}");
    await expect(canvas.getByRole("button", { name: "减少" })).toBeDisabled();
    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("button", { name: "增加" })).toBeDisabled();
    await userEvent.clear(input);
    await userEvent.keyboard("23{Enter}");
    await expect(input).toHaveValue(1);
    await userEvent.clear(input);
    await userEvent.keyboard("-2");
    await userEvent.tab();
    await expect(input).toHaveValue(0);
    await userEvent.click(canvas.getByRole("button", { name: "增加" }));
    await expect(input).toHaveValue(0.1);
  },
};

export const Uncontrolled: Story = {
  render: States,
  play: async ({ canvas, userEvent }) => {
    const field = (name: string) => canvas.getByRole("spinbutton", { name });
    await userEvent.click(field("默认"));
    await userEvent.keyboard("{ArrowDown}");
    await expect(field("默认")).toHaveValue(4);
    await userEvent.click(field("只读"));
    await userEvent.keyboard("{Home}{ArrowDown}");
    await expect(field("只读")).toHaveValue(4);
    await expect(field("禁用")).toBeDisabled();
    await expect(field("无效")).toBeInvalid();
  },
};
