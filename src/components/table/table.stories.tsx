import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect } from "storybook/test";
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption } from "./table";
import { Pagination, PaginationContent, PaginationButton, PaginationItem } from "../pagination/pagination";
import {
  TableSelectAllCell,
  TableSelectionCell,
  TableEmpty,
  TableLoadingRows,
  type TableSortDescriptor,
} from "./table";
import { within } from "storybook/test";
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
            <TableCell className="text-right tabular-nums">
              {rows.reduce((sum, row) => sum + row.views, 0)}
            </TableCell>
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

function DataExample() {
  const [sort, setSort] = useState<TableSortDescriptor | null>(null);
  const rows = [...names].sort((a, b) =>
    sort ? a.localeCompare(b) * (sort.direction === "ascending" ? 1 : -1) : 0,
  );
  return (
    <div className="grid gap-6">
      <Table
        aria-label="Pages"
        stickyHeader
        containerClassName="max-h-52"
        selectionMode="multiple"
        sortDescriptor={sort}
        onSortChange={setSort}
        allRowKeys={names.filter((n) => n !== "Design guidelines")}
      >
        <TableHeader>
          <TableRow>
            <TableSelectAllCell label="Select all" />
            <TableHead sortable columnKey="name">
              Page
            </TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Access</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((name) => (
            <TableRow key={name} rowKey={name} disabled={name === "Design guidelines"}>
              <TableSelectionCell label={name} rowKey={name} />
              <TableCell>{name}</TableCell>
              <TableCell>{["Alex", "Jamie", "Morgan"][names.indexOf(name) % 3]}</TableCell>
              <TableCell>{name === "Design guidelines" ? "Locked" : "Shared"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="grid grid-cols-3 gap-4">
        {(["compact", "default", "comfortable"] as const).map((density) => (
          <Table key={density} aria-label={density} density={density} selectionMode="single">
            <TableHeader>
              <TableRow>
                <TableSelectAllCell label="Selection" />
                <TableHead sortable columnKey="page">
                  {density}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {names.slice(0, 3).map((name) => (
                <TableRow key={name} rowKey={name}>
                  <TableSelectionCell label={name} rowKey={name} />
                  <TableCell>{name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[true, false].map((empty) => (
          <Table key={String(empty)}>
            <TableHeader>
              <TableRow>
                <TableHead>Page</TableHead>
                <TableHead>Owner</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {empty ? (
                <TableEmpty colSpan={2}>No pages</TableEmpty>
              ) : (
                <TableLoadingRows columns={2} rows={3} label="Loading pages" />
              )}
            </TableBody>
          </Table>
        ))}
      </div>
    </div>
  );
}
export const DataTable: Story = {
  render: () => <DataExample />,
  play: async ({ canvas, userEvent }) => {
    for (const name of ["Page", "compact"]) {
      const button = canvas.getByRole("button", { name });
      await expect(button).not.toHaveAttribute("aria-sort");
      await expect(button.closest("th")).toHaveAttribute("aria-sort", "none");
      for (const order of ["ascending", "descending", "ascending"]) {
        await userEvent.click(button);
        await expect(button.closest("th")).toHaveAttribute("aria-sort", order);
      }
    }
    const all = canvas.getByRole("checkbox", { name: "Select all" });
    const row = canvas.getByRole("checkbox", { name: "Archive" });
    await userEvent.click(row);
    await expect(row.closest("tr")).toHaveAttribute("aria-selected", "true");
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    await expect(all).toBeChecked();
    const locked = canvas.getByRole("checkbox", { name: "Design guidelines" });
    await expect(locked).toBeDisabled();
    await expect(locked).not.toBeChecked();
    await userEvent.click(all);
    await expect(row).not.toBeChecked();
    await expect(all).not.toBeChecked();
    await expect(
      getComputedStyle(canvas.getByRole("table", { name: "Pages" }).querySelector("thead")!).position,
    ).toBe("sticky");
    for (const [i, name] of ["compact", "default", "comfortable"].entries()) {
      const table = canvas.getByRole("table", { name });
      await expect(table.parentElement).toHaveAttribute("data-density", name);
      await expect(getComputedStyle(table.querySelector("td")!).paddingTop).toBe([3.5, 8, 13.5][i] + "px");
      const [a, b] = within(table).getAllByRole("radio");
      await expect(textOffset(a!, within(table).getByText(names[0]!))).toBeLessThanOrEqual(1);
      await userEvent.click(a!);
      await userEvent.click(b!);
      await expect(b).toBeChecked();
      await expect(a).not.toBeChecked();
    }
    await expect(canvas.getByText("No pages")).toHaveAttribute("colspan", "2");
    await expect(canvas.getByRole("status")).toHaveTextContent("Loading pages");
  },
};
export const DataTableDark: Story = { ...DataTable, globals: { theme: "dark" } };

function textOffset(control: HTMLElement, text: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(text);
  const label = range.getBoundingClientRect();
  const box = control.getBoundingClientRect();
  return Math.abs(box.top + box.height / 2 - label.top - label.height / 2);
}

const densities = ["compact", "default", "comfortable"] as const;
export const SelectionAlignment: Story = {
  render: () => (
    <div className="grid gap-4">
      {densities.map((density) => (
        <Table key={density} density={density} aria-label={density} selectionMode="multiple" allRowKeys={["task"]}>
          <TableHeader>
            <TableRow className="align-baseline">
              <TableSelectAllCell label="全选" />
              <TableHead columnKey="task" sortable>
                <span>任务名称</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow rowKey="task" className="align-baseline">
              <TableSelectionCell label="选择任务" rowKey="task" />
              <TableCell><span>构建组件库</span></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const density of densities) {
      const table = within(canvas.getByRole("table", { name: density }));
      for (const [name, title] of [["全选", "任务名称"], ["选择任务", "构建组件库"]] as const) {
        const control = table.getByRole("checkbox", { name });
        await expect(textOffset(control, table.getByText(title))).toBeLessThanOrEqual(1);
      }
    }
  },
};
export const SelectionAlignmentDark: Story = { ...SelectionAlignment, globals: { theme: "dark" } };
