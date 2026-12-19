import type { StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Link } from "./link";
import { expectFocusRing } from "../../../.storybook/test-helpers";

const activate = fn();

function Grid() {
  return (
    <div className="flex flex-col gap-3">
      {(["default", "accent", "muted"] as const).map((variant) => (
        <div key={variant} className="grid grid-cols-4 gap-4">
          <Link href="#overview" variant={variant}>
            Overview
          </Link>
          <Link href="#details" underline="always" variant={variant}>
            Details
          </Link>
          <Link asChild underline="none" variant={variant}>
            <a href="#archive">Archive</a>
          </Link>
          <Link disabled asChild variant={variant}>
            <a href="#closed" onClick={activate}>
              Unavailable
            </a>
          </Link>
        </div>
      ))}
    </div>
  );
}

const play: Story["play"] = async ({ canvas, userEvent }) => {
  const [first, always, never, disabled, next] = [
    canvas.getAllByRole("link", { name: "Overview" })[0]!,
    canvas.getAllByRole("link", { name: "Details" })[0]!,
    canvas.getAllByRole("link", { name: "Archive" })[0]!,
    canvas.getAllByRole("link", { name: "Unavailable" })[0]!,
    canvas.getAllByRole("link", { name: "Overview" })[1]!,
  ];
  await userEvent.tab();
  await expectFocusRing(first);
  await userEvent.hover(first);
  await expect(getComputedStyle(first).textDecorationLine).toBe("underline");
  await expect(getComputedStyle(always).textDecorationLine).toBe("underline");
  await userEvent.hover(never);
  await expect(getComputedStyle(never).textDecorationLine).toBe("none");
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.tab();
  await expect(next).toHaveFocus();
  await expect(disabled).toHaveAttribute("aria-disabled", "true");
  await userEvent.click(disabled);
  await expect(activate).not.toHaveBeenCalled();
};

export default { title: "Components/Link", component: Link };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };
