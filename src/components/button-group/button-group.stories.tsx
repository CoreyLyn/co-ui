import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { Button } from "../button/button";
import { IconButton } from "../icon-button/icon-button";
import { Icon } from "../icon/icon";
import { ButtonGroup } from "./button-group";
import { expectFocusRing } from "../../../.storybook/test-helpers";

function Grid() {
  return (
    <div className="flex items-center gap-8">
      <ButtonGroup aria-label="View">
        <Button>List</Button>
        <Button aria-pressed>Grid</Button>
        <Button>Table</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Export">
        <Button>Export</Button>
        <IconButton variant="default" label="Options">
          <Icon icon={ChevronDown} />
        </IconButton>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <IconButton variant="default" label="Zoom in">
          <Icon icon={Plus} />
        </IconButton>
        <IconButton variant="default" label="Zoom out">
          <Icon icon={Minus} />
        </IconButton>
      </ButtonGroup>
    </div>
  );
}

const play: Story["play"] = async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole("group")).toHaveLength(3);
  const [list, grid, exportButton, options, zoomIn, zoomOut] = [
    canvas.getByRole("button", { name: "List" }),
    canvas.getByRole("button", { name: "Grid" }),
    canvas.getByRole("button", { name: "Export" }),
    canvas.getByRole("button", { name: "Options" }),
    canvas.getByRole("button", { name: "Zoom in" }),
    canvas.getByRole("button", { name: "Zoom out" }),
  ];
  await expect(list.getBoundingClientRect().right - grid.getBoundingClientRect().left).toBe(1);
  await expect(getComputedStyle(list).borderTopRightRadius).toBe("0px");
  await expect(exportButton.offsetHeight).toBe(options.offsetHeight);
  await expect(zoomIn.getBoundingClientRect().bottom - zoomOut.getBoundingClientRect().top).toBe(1);
  await userEvent.tab();
  await expectFocusRing(list);
  await expect(getComputedStyle(list).zIndex).toBe("20");
};

export default { title: "Components/ButtonGroup", component: ButtonGroup };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };
