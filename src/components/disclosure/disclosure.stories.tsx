import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { expectFocusRing, settled } from "../../../.storybook/test-helpers";
import { Disclosure, DisclosureContent, DisclosureTrigger } from "./disclosure";

export default { title: "Components/Disclosure" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <>
      <Disclosure>
        <DisclosureTrigger>Details</DisclosureTrigger>
        <DisclosureContent>Hidden initially</DisclosureContent>
      </Disclosure>
      <Disclosure open>
        <DisclosureTrigger>More</DisclosureTrigger>
        <DisclosureContent>Expanded</DisclosureContent>
      </Disclosure>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText("Details");
    await userEvent.tab();
    await expectFocusRing(trigger);
    // 原生 summary 的键盘默认行为需要浏览器产生可信事件。
    const keyboard = import.meta.env.MODE === "test" ? (await import("vitest/browser")).userEvent : null;
    if (keyboard) await keyboard.keyboard("{Enter}");
    else await userEvent.click(trigger);
    await expect(canvas.getByText("Hidden initially")).toBeVisible();
    await expect((await settled(trigger.querySelector("svg")!)).rotate).toBe("90deg");
    if (keyboard) await keyboard.keyboard(" ");
    else await userEvent.click(trigger);
    await expect(canvas.getByText("Hidden initially")).not.toBeVisible();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
