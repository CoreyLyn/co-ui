import type { StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { DateField } from "./date-field";
import { Field } from "../field/field";
const labels = { yearLabel: "Year", monthLabel: "Month", dayLabel: "Day" };
export default { title: "Components/DateField", component: DateField };
export const AllStates: StoryObj = {
  render: () => (
    <form className="grid gap-4">
      <Field label="Start date">
        {(p) => <DateField {...p} {...labels} name="start" required defaultValue="2024-02-29" />}
      </Field>
      <Field label="结束日期">
        {(p) => <DateField {...p} {...labels} locale="zh-CN" name="end" min="2024-01-01" max="2026-12-31" />}
      </Field>
      <Field label="Due date" error="Choose a later date">
        {(p) => <DateField {...p} {...labels} defaultValue="2023-06-10" />}
      </Field>
      <DateField {...labels} defaultValue="2025-01-20" readOnly />
      <DateField {...labels} defaultValue="2026-03-03" disabled />
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    const fields = canvas.getAllByRole("spinbutton") as HTMLInputElement[];
    await expect(fields.slice(0, 6).map((el) => el.dataset.segment)).toEqual([
      "month",
      "day",
      "year",
      "year",
      "month",
      "day",
    ]);
    const form = fields[0]!.form!;
    await userEvent.click(canvas.getByText("Start date"));
    await expect(fields[0]).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowUp}");
    await expect(new FormData(form).get("start")).toBe("2025-02-28");
    await userEvent.keyboard("{ArrowDown}{ArrowLeft}{Backspace}");
    await expect(fields[1]).toHaveFocus();
    await expect(form.checkValidity()).toBe(false);
    await expect(new FormData(form).get("start")).toBe("");
    form.reset();
    await waitFor(() => expect(new FormData(form).get("start")).toBe("2024-02-29"));
    await userEvent.click(fields[3]!);
    await userEvent.keyboard("202402");
    await expect(fields[5]).toHaveFocus();
    await userEvent.keyboard("29");
    await expect(new FormData(form).get("end")).toBe("2024-02-29");
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}{ArrowDown}");
    await expect(new FormData(form).get("end")).toBe("2024-01-01");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
