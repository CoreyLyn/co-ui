import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { settled } from "../../../.storybook/test-helpers";
import { Button } from "../button/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerHeader,
  DrawerBody,
  DrawerClose,
  DrawerFooter,
  type DrawerContentProps,
} from "./drawer";

export default { title: "Components/Drawer", component: Drawer } satisfies Meta<typeof Drawer>;
type Story = StoryObj<typeof Drawer>;

function Example({ side, open = false }: { side?: DrawerContentProps["side"]; open?: boolean }) {
  return (
    <Drawer defaultOpen={open}>
      <DrawerTrigger asChild>
        <Button>View activity</Button>
      </DrawerTrigger>
      <DrawerContent side={side} closeLabel="Close">
        <DrawerHeader>
          <DrawerTitle>Recent activity</DrawerTitle>
          <DrawerDescription>Changes to shared pages over the last 30 days.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody role="region" aria-label="Changes" tabIndex={0}>
          <ol>
            {Array.from({ length: 30 }, (_, i) => (
              <li key={i} className="flex items-center justify-between gap-3 border-b border-line py-3 first:pt-0">
                <div>
                  <p className="font-medium">
                    {["Weekly review", "Research notes", "Design guidelines", "Release plan", "Meeting agenda"][i % 5]}
                  </p>
                  <p className="text-sm text-fg-muted">
                    {["Updated by Alex", "Created by Jamie", "Shared by Kim"][i % 3]}
                  </p>
                </div>
                <span className="text-sm text-fg-muted">{i + 1}h ago</span>
              </li>
            ))}
          </ol>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>Cancel</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button variant="primary">Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
export const AllStates: Story = {
  render: () => <Example open />,
  play: async () => {
    const panel = await screen.findByRole("dialog", { name: "Recent activity" });
    await settled(panel);
    await expect(panel.getBoundingClientRect().right).toBeCloseTo(document.documentElement.clientWidth, 0);
    const body = screen.getByRole("region", { name: "Changes" });
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
  },
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Left: Story = { render: () => <Example side="left" open /> };
export const Bottom: Story = { render: () => <Example side="bottom" open /> };
export const Keyboard: Story = {
  render: () => <Example />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    const panel = await screen.findByRole("dialog");
    await settled(panel);
    await userEvent.tab({ shift: true });
    await expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.tab();
    await expect(screen.getByRole("region")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
