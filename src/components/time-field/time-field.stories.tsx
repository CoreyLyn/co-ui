import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { TimeField } from "./time-field";
export default { title: "Components/TimeField" } satisfies Meta;

export const AllStates: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-start gap-6 p-3">
      <div className="w-66 max-w-full space-y-4">
        {["默认", "已填写", "只读", "错误", "禁用"].map((name, i) => (
          <div key={name} className="flex items-center gap-4">
            <span className="w-12 shrink-0">{name}</span>
            <TimeField
              hourLabel={name + "小时"}
              minuteLabel={name + "分钟"}
              defaultValue={["", "09:30", "12:45", "18:20", "21:00"][i]}
              readOnly={i === 2}
              aria-invalid={i === 3}
              disabled={i === 4}
            />
          </div>
        ))}
      </div>
    </div>
  ),
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    const hour = canvas.getByRole("spinbutton", { name: "默认小时" });
    const minute = canvas.getByRole("spinbutton", { name: "默认分钟" });
    await userEvent.click(hour);
    await userEvent.keyboard("0930");
    await expect(hour).toHaveValue("09");
    await expect(minute).toHaveValue("30");
    await userEvent.keyboard("{ArrowDown}");
    await expect(minute).toHaveValue("29");
    const locked = canvas.getByRole("spinbutton", { name: "只读小时" });
    await userEvent.click(locked);
    await userEvent.keyboard("{ArrowUp}");
    await expect(locked).toHaveValue("12");
    await expect(canvas.getByRole("spinbutton", { name: "错误分钟" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  },
};

const changed = fn();
export const EditSegments: StoryObj = {
  render: () => (
    <TimeField hourLabel="小时" minuteLabel="分钟" defaultValue="09:30" onValueChange={changed} />
  ),
  play: async ({ canvas, userEvent }) => {
    changed.mockClear();
    const hour = canvas.getByRole("spinbutton", { name: "小时" });
    const minute = canvas.getByRole("spinbutton", { name: "分钟" });
    await userEvent.click(hour);
    await userEvent.keyboard("{Backspace}");
    await expect(hour).toHaveValue("");
    await expect(minute).toHaveValue("30");
    await expect(changed).not.toHaveBeenCalled();
    await userEvent.keyboard("12");
    await expect(changed).toHaveBeenLastCalledWith("12:30");
    await userEvent.click(minute);
    await userEvent.keyboard("{Backspace}");
    await expect(hour).toHaveValue("12");
    await userEvent.click(hour);
    await userEvent.keyboard("{Backspace}");
    await expect(changed).toHaveBeenLastCalledWith("");
    await expect(changed).toHaveBeenCalledTimes(2);
  },
};
