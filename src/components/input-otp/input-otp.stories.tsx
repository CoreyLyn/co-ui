import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { InputOTP } from "./input-otp";
export default { title: "Components/InputOTP" } satisfies Meta;

export const AllStates: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-start gap-6 p-3">
      <div className="space-y-4">
        {["已填写", "空白", "错误", "禁用"].map((name, i) => (
          <div key={name} className="flex items-center gap-4">
            <span className="w-12">{name}</span>
            <InputOTP
              aria-label={name}
              defaultValue={["428196", "", "305827", "690428"][i]}
              aria-invalid={i === 2}
              disabled={i === 3}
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
    const field = canvas.getByRole("textbox", { name: "空白" });
    field.focus();
    await userEvent.keyboard("123{ArrowLeft}{Backspace}");
    await expect(field).toHaveValue("13");
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.paste("654321");
    await expect(field).toHaveValue("654321");
    await expect(canvas.getByRole("textbox", { name: "禁用" })).toBeDisabled();
  },
};

export const Overwrite: StoryObj = {
  render: () => <InputOTP aria-label="验证码" defaultValue="123456" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("3"));
    await userEvent.keyboard("98");
    await expect(canvas.getByRole("textbox", { name: "验证码" })).toHaveValue("129856");
  },
};
