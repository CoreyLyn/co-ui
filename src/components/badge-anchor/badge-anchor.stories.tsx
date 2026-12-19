import type { StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { BadgeAnchor } from "./badge-anchor";
import { Avatar } from "../avatar/avatar";
import { IconButton } from "../icon-button/icon-button";
import { Bell } from "lucide-react";
import { Icon } from "../icon/icon";
const positions = ["top-left", "top-right", "bottom-left", "bottom-right"] as const;
const click = fn();
export default { title: "Components/BadgeAnchor", component: BadgeAnchor };
export const AllStates: StoryObj = {
  render: () => (
    <div className="grid gap-5 p-3">
      {["People", "Inbox"].map((label, i) => (
        <div key={label} className="flex gap-8 items-center">
          <span className="w-20">{label}</span>
          {positions.map((placement, j) => (
            <BadgeAnchor
              key={placement}
              placement={placement}
              shape={i ? "rectangle" : "circle"}
              content={j + 1}
              dot={!i && j % 2 === 0}
              badgeLabel={!i && j === 2 ? "Available" : undefined}
            >
              {i ? (
                <IconButton label={placement} onClick={click}>
                  <Icon icon={Bell} />
                </IconButton>
              ) : (
                <Avatar size="lg" alt={placement} fallback={["JL", "RK", "AL", "MC"][j]} />
              )}
            </BadgeAnchor>
          ))}
        </div>
      ))}
      <BadgeAnchor invisible content="Hidden">
        {null}
      </BadgeAnchor>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    for (const placement of positions) {
      const button = canvas.getByRole("button", { name: placement });
      await expect(button.parentElement).toHaveAttribute("data-placement", placement);
      await expect(getComputedStyle(button.nextElementSibling!).pointerEvents).toBe("none");
      await userEvent.click(button);
    }
    await expect(click).toHaveBeenCalled();
    const avatar = canvas.getByRole("img", { name: "top-left" }).parentElement!;
    const dot = avatar.nextElementSibling!;
    await expect(parseFloat(getComputedStyle(dot).top)).toBeCloseTo(avatar.offsetHeight * 0.12, 1);
    await expect(parseFloat(getComputedStyle(dot).left)).toBeCloseTo(avatar.offsetWidth * 0.12, 1);
    await expect(canvas.getByRole("img", { name: "Available" })).toBeVisible();
    await expect(canvas.getByRole("img", { name: "top-left" }).parentElement?.nextElementSibling).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(canvas.queryByText("Hidden")).toBeNull();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
