import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";
import { Calendar, RangeCalendar } from "./calendar";
export default { title: "Components/Calendar" } satisfies Meta;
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
      <Calendar
        {...options}
        weekStartsOn={1}
        minValue="2026-12-04"
        isDateDisabled={(day) => day === "2026-12-11"}
        defaultValue="2026-12-15"
      />
      <RangeCalendar {...options} defaultValue={range} />
    </div>
  ),
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Keyboard: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    const [single, multi] = canvas.getAllByRole("grid");
    const day = (root: HTMLElement, n: number) =>
      within(root).getByRole("button", { name: new RegExp("月" + n + "日") });
    await userEvent.click(day(single!, 15));
    await userEvent.keyboard("{ArrowRight}{Enter}");
    await expect(day(single!, 16).parentElement).toHaveAttribute("aria-selected", "true");
    await userEvent.click(day(single!, 11));
    await expect(day(single!, 16).parentElement).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{PageDown}");
    await waitFor(() => expect(single).toHaveAccessibleName("2027年1月"));
    await userEvent.click(day(multi!, 23));
    await userEvent.click(day(multi!, 20));
    await expect(day(multi!, 21).parentElement).toHaveAttribute("aria-selected", "true");
  },
};

export const LeapYear: StoryObj = {
  render: () => (
    <Calendar {...options} defaultValue="2024-03-31" minValue="2024-02-28" maxValue="2024-04-01" />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /月31日/ }));
    await userEvent.keyboard("{PageUp}");
    await expect(canvas.getByRole("button", { name: /月29日/ })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    await expect(canvas.getByRole("button", { name: /月28日/ })).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("button", { name: /3月2日/ })).toHaveFocus();
  },
};
