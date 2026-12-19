import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect } from "storybook/test";
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption } from "./table";
import { Pagination, PaginationContent, PaginationButton, PaginationItem } from "../pagination/pagination";

export default { title: "Components/Table", component: Table } satisfies Meta<typeof Table>;
type Story = StoryObj<typeof Table>;
const names = [
  "Getting started",
  "Release notes",
  "Weekly review",
  "Design guidelines",
  "Roadmap",
  "Research",
  "Archive",
  "Drafts",
  "Overview",
  "References",
  "Meeting notes",
  "Shared pages",
  "Updates",
  "Resources",
  "Schedule",
];
function Example() {
  const [page, setPage] = useState(1);
  const rows = names
    .slice((page - 1) * 5, page * 5)
    .map((name, i) => ({ name, author: ["Morgan", "Alex", "Jamie"][i % 3], views: 1560 - page * 122 - i * 245 }));
  return (
    <div className="grid max-w-160 gap-4">
      <Table>
        <TableCaption>Page views this week</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Page</TableHead>
            <TableHead scope="col">Author</TableHead>
            <TableHead scope="col" className="text-right">
              Views
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.author}</TableCell>
              <TableCell className="text-right tabular-nums">{row.views}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row" colSpan={2}>
              Subtotal
            </TableHead>
            <TableCell className="text-right tabular-nums">{rows.reduce((sum, row) => sum + row.views, 0)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <Pagination aria-label="Page views">
        <PaginationContent>
          <PaginationItem>
            <PaginationButton disabled={page === 1} onClick={() => setPage(page - 1)}>
              Previous
            </PaginationButton>
          </PaginationItem>
          {[1, 2, 3].map((n) => (
            <PaginationItem key={n}>
              <PaginationButton aria-label={`Page ${n}`} active={page === n} onClick={() => setPage(n)}>
                {n}
              </PaginationButton>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationButton disabled={page === 3} onClick={() => setPage(page + 1)}>
              Next
            </PaginationButton>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
export const AllStates: Story = {
  render: () => <Example />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("table", { name: "Page views this week" })).toBeVisible();
    const style = getComputedStyle(canvas.getByRole("cell", { name: "1438" }));
    await expect(style.textAlign).toBe("right");
    await expect(style.fontVariantNumeric).toContain("tabular-nums");
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await expect(canvas.getByRole("cell", { name: "Research" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }));
  },
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };
