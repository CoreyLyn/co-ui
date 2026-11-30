import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Button } from "../button/button";
import { List, ListRow, ListRowActions, ListRowDescription, ListRowMain, ListRowTitle } from "./list";

function Example() {
  return (
    <List>
      <ListRow>
        <ListRowMain>
          <ListRowTitle>First item</ListRowTitle>
          <ListRowDescription>Secondary details</ListRowDescription>
        </ListRowMain>
        <ListRowActions>
          <Button>Open</Button>
        </ListRowActions>
      </ListRow>
      <ListRow>
        <ListRowMain>
          <ListRowTitle>Second item with a longer title</ListRowTitle>
          <ListRowDescription tone="danger">Something went wrong</ListRowDescription>
        </ListRowMain>
        <ListRowActions>
          <Button>Retry</Button>
          <Button variant="danger">Remove</Button>
        </ListRowActions>
      </ListRow>
      <ListRow>
        <ListRowMain>
          <ListRowTitle>Title only</ListRowTitle>
        </ListRowMain>
      </ListRow>
    </List>
  );
}

const meta = {
  title: "Components/List",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllStates: Story = {};
export const AllStatesDark: Story = { globals: { theme: "dark" } };

/** 读屏能识别为列表；Tab 按行内顺序经过每个操作按钮。 */
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("list")).toBeInTheDocument();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    for (const name of ["Open", "Retry", "Remove"]) {
      await userEvent.tab();
      await expect(canvas.getByRole("button", { name })).toHaveFocus();
    }
  },
};
