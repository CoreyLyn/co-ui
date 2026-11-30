import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  PageHeader,
  PageTitle,
} from "./page-header";

function Example({ onNavigate }: { onNavigate: () => void }) {
  return (
    <PageHeader>
      <Breadcrumb aria-label="Location">
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <button type="button" onClick={onNavigate}>
              Home
            </button>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#section">Section</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Current page</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
      <PageTitle>Page title</PageTitle>
    </PageHeader>
  );
}

const meta = {
  title: "Components/PageHeader",
  component: Example,
  args: { onNavigate: fn() },
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllStates: Story = {};
export const AllStatesDark: Story = { globals: { theme: "dark" } };

/** 面包屑是带名称的导航区域；分隔符对读屏隐藏；当前页标记为 aria-current。 */
export const Semantics: Story = {
  play: async ({ canvas }) => {
    const nav = canvas.getByRole("navigation", { name: "Location" });
    await expect(nav).toBeInTheDocument();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByText("Current page")).toHaveAttribute("aria-current", "page");
    await expect(canvas.getByRole("heading", { level: 1, name: "Page title" })).toBeInTheDocument();
  },
};

/** Tab 经过面包屑里的链接，Enter 触发导航。 */
export const Keyboard: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const home = canvas.getByRole("button", { name: "Home" });
    await userEvent.tab();
    await expectFocusRing(home);
    await userEvent.keyboard("{Enter}");
    await expect(args.onNavigate).toHaveBeenCalledTimes(1);
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Section" })).toHaveFocus();
  },
};
