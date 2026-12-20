import type { StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Form } from "./form";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { Button } from "../button/button";
const clear = fn(),
  submit = fn((e: React.SyntheticEvent) => e.preventDefault());
export default { title: "Components/Form", component: Form };
export const AllStates: StoryObj = {
  render: () => (
    <Form
      className="grid gap-4 rounded-lg border border-line p-5"
      validationBehavior="aria"
      onSubmit={submit}
      onClearError={clear}
      validationErrors={{ email: "Already registered", alias: "Unavailable" }}
    >
      <Field label="Name" name="name">
        {(p) => <Input {...p} name="name" required />}
      </Field>
      <Field label="Email" name="email">
        {(p) => <Input {...p} name="email" defaultValue="alex@example.com" />}
      </Field>
      <Field name="alias" label="Alias" error="Choose a longer name">
        {(p) => <Input {...p} name="alias" defaultValue="al" />}
      </Field>
      <div className="flex gap-3">
        <Button variant="primary" type="submit">
          Save
        </Button>
        <Button type="reset">Reset</Button>
      </div>
    </Form>
  ),
  play: async ({ canvas, userEvent }) => {
    submit.mockClear();
    const email = canvas.getByRole("textbox", { name: "Email" }),
      name = canvas.getByRole("textbox", { name: "Name" });
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toHaveAccessibleDescription("Already registered");
    await expect(canvas.getByRole("textbox", { name: "Alias" })).toHaveAccessibleDescription(
      "Choose a longer name",
    );
    await userEvent.type(email, "x");
    await expect(clear).toHaveBeenCalledWith("email");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(submit).not.toHaveBeenCalled();
    await expect(name).toHaveFocus();
    await expect(name).toHaveAccessibleDescription((name as HTMLInputElement).validationMessage);
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(name).not.toHaveAttribute("aria-invalid");
    await userEvent.type(name, "Alex");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(submit).toHaveBeenCalled();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };

export const SubmitSpacing: StoryObj = {
  render: () => (
    <Form>
      <Input aria-label="Name" />
      <Button type="submit">Save</Button>
    </Form>
  ),
  play: async ({ canvas }) => {
    const field = canvas.getByRole("textbox").getBoundingClientRect();
    const submit = canvas.getByRole("button", { name: "Save" }).getBoundingClientRect();
    await expect(submit.top - field.bottom).toBe(12);
  },
};
