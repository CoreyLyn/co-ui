import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import Example from "../../../site/examples/Composer";

import { Composer, ComposerInput } from "./composer";
const send = fn();
export default { title: "Components/Composer" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
      <Composer>
        <ComposerInput aria-label="快捷提交" maxRows={2} onSubmit={send} />
      </Composer>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    send.mockClear();
    const input = canvas.getByRole("textbox", { name: "快捷提交" });
    await userEvent.type(input, "hello");
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", ctrlKey: true, isComposing: true, bubbles: true }),
    );
    await expect(send).not.toHaveBeenCalled();
    await userEvent.keyboard("{Control>}{Enter}{/Control}{Meta>}{Enter}{/Meta}");
    await expect(send).toHaveBeenCalledTimes(2);
    await expect(send).toHaveBeenCalledWith("hello");
    await userEvent.keyboard("{Enter}{Enter}{Enter}");
    await expect(input.scrollHeight).toBeGreaterThan(input.clientHeight);
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };

export const EnterToSubmit: StoryObj = {
  render: () => (
    <Composer>
      <ComposerInput aria-label="回车提交" submitOnEnter onSubmit={send} />
    </Composer>
  ),
  play: async ({ canvas, userEvent }) => {
    send.mockClear();
    await userEvent.type(canvas.getByRole("textbox"), "a{Shift>}{Enter}{/Shift}b{Enter}");
    await expect(send).toHaveBeenCalledTimes(1);
    await expect(send).toHaveBeenCalledWith("a\nb");
  },
};
