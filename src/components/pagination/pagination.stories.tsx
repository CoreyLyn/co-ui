import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { Pagination, PaginationContent, PaginationButton, PaginationItem, PaginationEllipsis } from "./pagination";
import { Icon } from "../icon/icon";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default { title: "Components/Pagination", component: Pagination } satisfies Meta<typeof Pagination>;
type Story = StoryObj;
function Example() {
  const [page, setPage] = useState(1);
  return (
    <Pagination aria-label="Pages">
      <PaginationContent>
        <PaginationItem>
          <PaginationButton aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}>
            <Icon icon={ChevronLeft} />
          </PaginationButton>
        </PaginationItem>
        {[1, 2, 3, 4, 5, 6, 7].map((n) =>
          Math.abs(n - page) <= 1 || n === 1 || n === 7 ? (
            <PaginationItem key={n}>
              <PaginationButton aria-label={`Page ${n}`} active={page === n} onClick={() => setPage(n)}>
                {n}
              </PaginationButton>
            </PaginationItem>
          ) : Math.abs(n - page) === 2 ? (
            <PaginationItem key={n}>
              <PaginationEllipsis label="More pages" />
            </PaginationItem>
          ) : null,
        )}
        <PaginationItem>
          <PaginationButton aria-label="Next page" disabled={page === 7} onClick={() => setPage(page + 1)}>
            <Icon icon={ChevronRight} />
          </PaginationButton>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
export const AllStates: Story = {
  render: () => <Example />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Previous page" })).toBeDisabled();
    await userEvent.tab();
    const first = canvas.getByRole("button", { name: "Page 1" });
    await expectFocusRing(first);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(first).not.toHaveAttribute("aria-current");
    await expect(canvas.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  },
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
