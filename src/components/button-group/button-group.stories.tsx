import type { StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { Button } from "../button/button";
import { IconButton } from "../icon-button/icon-button";
import { Icon } from "../icon/icon";
import { ButtonGroup } from "./button-group";
import { ToggleButton, ToggleButtonGroup } from "../toggle-button/toggle-button";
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
  await expect(Number(getComputedStyle(list).zIndex)).toBeGreaterThan(Number(getComputedStyle(grid).zIndex));
};

export default { title: "Components/ButtonGroup", component: ButtonGroup };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };

const views = ["List", "Grid", "Board"];
export const SharedBorders: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      {(["horizontal", "vertical"] as const).map((orientation) => (
        <div key={orientation} className="flex flex-wrap gap-4">
          {views.map((view) => (
            <ButtonGroup key={view} orientation={orientation} aria-label={orientation + view}>
              {views.map((name) => <Button key={name} aria-pressed={name === view}>{name}</Button>)}
            </ButtonGroup>
          ))}
          {views.map((view) => (
            <ToggleButtonGroup key={view} orientation={orientation} aria-label={"Toggle " + orientation + view} defaultValue={view}>
              {views.map((name) => <ToggleButton key={name} value={name}>{name}</ToggleButton>)}
            </ToggleButtonGroup>
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const layer = (button: HTMLElement) => Number(getComputedStyle(button).zIndex);
    for (const group of canvas.getAllByRole("group")) {
      const items = within(group);
      const selected = items.getByRole("button", { pressed: true });
      for (const other of items.getAllByRole("button", { pressed: false })) {
        await expect(layer(selected)).toBeGreaterThan(layer(other));
      }
    }
    for (const group of canvas.getAllByRole("group")) {
      const items = within(group);
      const selected = items.getByRole("button", { pressed: true });
      for (const button of items.getAllByRole("button")) {
        await userEvent.tab();
        if (button === selected) continue;
        await expectFocusRing(button);
        await expect(layer(button)).toBeGreaterThan(layer(selected));
      }
    }
  },
};
