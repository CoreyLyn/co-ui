import type { StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { ToggleButton, ToggleButtonGroup } from "./toggle-button";
const buttons = ["List", "Board", "Grid"].map((value) => (
  <ToggleButton key={value} value={value} disabled={value === "Board"}>
    {value}
  </ToggleButton>
));
export default { title: "Components/ToggleButton", component: ToggleButton };
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex flex-col items-start gap-5">
      <ToggleButton>Pin</ToggleButton>
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex gap-6 items-center">
          <span className="w-10">{size}</span>
          {(["default", "ghost"] as const).map((variant) => (
            <ToggleButtonGroup
              key={variant}
              variant={variant}
              size={size}
              aria-label={variant + size}
              defaultValue="List"
              allowEmpty={false}
            >
              {buttons}
            </ToggleButtonGroup>
          ))}
        </div>
      ))}
      <ToggleButtonGroup aria-label="Filters" orientation="vertical" selectionMode="multiple" variant="ghost">
        {buttons}
      </ToggleButtonGroup>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const pin = canvas.getByRole("button", { name: "Pin" });
    await userEvent.click(pin);
    await expect(pin).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(pin).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard("{Enter}");
    await expect(pin).toHaveAttribute("aria-pressed", "true");
    for (const name of ["defaultmd", "Filters"]) {
      const [a, , b] = within(canvas.getByRole("group", { name })).getAllByRole("button");
      const horizontal = name === "defaultmd";
      await userEvent.click(a!);
      await expect(a).toHaveAttribute("aria-pressed", "true");
      await userEvent.keyboard(horizontal ? "{ArrowRight}" : "{ArrowDown}");
      await expect(b).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await expect(b).toHaveAttribute("aria-pressed", "true");
      await expect(a).toHaveAttribute("aria-pressed", String(!horizontal));
      await userEvent.keyboard("{Home}");
      await expect(a).toHaveFocus();
      await userEvent.keyboard(horizontal ? "{ArrowLeft}" : "{ArrowUp}");
      await expect(b).toHaveFocus();
      await userEvent.keyboard("{Home}{End}");
      await expect(b).toHaveFocus();
    }
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
