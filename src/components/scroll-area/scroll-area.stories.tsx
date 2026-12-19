import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { ScrollArea, ScrollBar } from "./scroll-area";
import { Button } from "../button/button";

export default { title: "Components/ScrollArea", component: ScrollArea } satisfies Meta<typeof ScrollArea>;
type Story = StoryObj<typeof ScrollArea>;
export const AllStates: Story = {
  render: () => (
    <ScrollArea
      type="always"
      className="h-64 w-80 rounded-xl border border-line"
      viewportProps={{ role: "region", "aria-label": "Pages" }}
    >
      <ul>
        {[
          "Overview",
          "Getting started",
          "Release notes",
          "Research",
          "Design guidelines",
          "Weekly review",
          "Roadmap",
          "Drafts",
          "Meeting notes",
          "References",
          "Archive",
          "Shared pages",
        ].map((name, i) => (
          <li className="flex justify-between border-b border-line px-2 py-2.5 last:border-0" key={name}>
            {name}
            <span className="text-fg-muted tabular-nums">{32 - i * 2}</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  ),
  play: async ({ canvas, userEvent }) => {
    const area = canvas.getByRole("region");
    await userEvent.tab();
    await expectFocusRing(area);
    await expect(area.scrollHeight).toBeGreaterThan(area.clientHeight);
    area.scrollTo({ top: 100 });
    await waitFor(() => expect(area.scrollTop).toBeGreaterThan(0));
    area.scrollTo({ top: 0 });
  },
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Horizontal: Story = {
  render: () => (
    <ScrollArea
      type="always"
      className="h-14 w-64"
      viewportProps={{ role: "region", "aria-label": "Sections" }}
      scrollbars={<ScrollBar orientation="horizontal" />}
    >
      <div className="flex gap-3">
        {Array.from({ length: 8 }, (_, i) => (
          <Button key={i}>Section {i + 1}</Button>
        ))}
      </div>
    </ScrollArea>
  ),
  play: async ({ canvas, userEvent }) => {
    const area = canvas.getByRole("region");
    await expect(area.scrollWidth).toBeGreaterThan(area.clientWidth);
    await userEvent.tab();
    await userEvent.tab();
    await expectFocusRing(canvas.getByRole("button", { name: "Section 1" }));
  },
};
