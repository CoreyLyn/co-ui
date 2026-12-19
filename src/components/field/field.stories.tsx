import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { useState } from "react";
import { Input } from "../input/input";
import { Select, SelectOption } from "../select/select";
import { Field } from "./field";

export default { title: "Components/Field" } satisfies Meta;
function Form() {
  const [name, setName] = useState("");
  return (
    <div className="grid gap-3">
      <Field label="Name" description="Public" error={!name && "Required"}>
        {(control) => <Input {...control} value={name} onChange={(event) => setName(event.target.value)} />}
      </Field>
      <Field label="View" controlId="view">
        {(control) => <Select {...control}><SelectOption>List</SelectOption></Select>}
      </Field>
    </div>
  );
}
export const AllStates: StoryObj = { render: () => <Form /> };
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
export const Validation: StoryObj = {
  ...AllStates,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Name" });
    await expect(input).toHaveAccessibleDescription("Public Required");
    await expect(input).toBeInvalid();
    await userEvent.click(canvas.getByText("Name"));
    await expect(input).toHaveFocus();
    await userEvent.keyboard("A");
    await expect(input).toBeValid();
    await expect(input).toHaveAccessibleDescription("Public");
    await userEvent.tab();
    await expect(canvas.getByRole("combobox", { name: "View" })).toHaveFocus();
  },
};
