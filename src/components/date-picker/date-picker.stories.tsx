import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";
import { DatePicker, DateRangePicker } from "./date-picker";
export default { title: "Components/DatePicker" } satisfies Meta;
const options = {
  locale: "zh-CN",
  previousMonthLabel: "上个月",
  nextMonthLabel: "下个月",
  today: "2026-12-19",
};
const range = { start: "2026-12-09", end: "2026-12-17" };
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-start gap-6 p-3">
      <div className="w-72 space-y-2">
        <p>日期</p>
        <DatePicker
          presets={[{ label: "今天", value: options.today }]}
          {...options}
          aria-label="选择日期"
          placeholder="请选择日期"
          clearLabel="清除日期"
        />
      </div>
      <div className="space-y-3">
        {["日期范围", "禁用", "错误", "只读"].map((name, i) => (
          <div key={name} className="space-y-1">
            <p>{name}</p>
            <DateRangePicker
              presets={[{ label: "上期", value: { start: "2026-12-02", end: "2026-12-06" } }]}
              {...options}
              aria-label={name}
              defaultValue={i === 2 ? null : range}
              placeholder="请选择日期范围"
              disabled={i === 1}
              aria-invalid={i === 2}
              readOnly={i === 3}
              clearLabel="清除范围"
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
    const trigger = canvas.getByRole("button", { name: /^选择日期 / });
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    const dialog = await within(document.body).findByRole("dialog");
    await waitFor(() => expect(within(dialog).getByRole("button", { name: /月19日/ })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "清除日期" }));
    await expect(trigger).toHaveTextContent("请选择日期");
    await userEvent.click(trigger);
    await userEvent.click(await within(document.body).findByRole("button", { name: "今天" }));
    await expect(trigger).toHaveTextContent("19");
    await userEvent.click(canvas.getByRole("button", { name: /^日期范围 / }));
    const presetPopup = await within(document.body).findByRole("dialog");
    await userEvent.click(within(presetPopup).getByRole("button", { name: "上期" }));
    await waitFor(() => expect(canvas.getByRole("button", { name: /^日期范围 / })).toHaveFocus());
    await expect(canvas.getByRole("button", { name: /^日期范围 / })).toHaveTextContent(
      new Intl.DateTimeFormat("zh-CN", {
        dateStyle: "medium",
        timeZone: "UTC",
        calendar: "gregory",
      }).formatRange(new Date("2026-12-02"), new Date("2026-12-06")),
    );
    await userEvent.click(canvas.getByRole("button", { name: /^日期范围 / }));
    const popup = await within(document.body).findByRole("dialog");
    await userEvent.click(within(popup).getByRole("button", { name: /月10日/ }));
    await userEvent.click(within(popup).getByRole("button", { name: /月13日/ }));
    await waitFor(() => expect(canvas.getByRole("button", { name: /^日期范围 / })).toHaveFocus());
  },
};
