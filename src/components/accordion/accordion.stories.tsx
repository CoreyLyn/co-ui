import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./accordion";
import { expectFocusRing } from "../../../.storybook/test-helpers";

function Grid() {
  return (
    <div className="flex w-96 flex-col gap-6">
      {(["single", "multiple"] as const).map((type) => (
        <Accordion
          key={type}
          {...(type === "single"
            ? { type, collapsible: true, defaultValue: "Overview" }
            : { type, defaultValue: ["Details"] })}
        >
          {(type === "single" ? ["Overview", "Permissions", "History"] : ["Details", "Storage"]).map(
            (name, i) => (
              <AccordionItem key={name} value={name} disabled={name === "Permissions"}>
                <AccordionTrigger>{name}</AccordionTrigger>
                <AccordionContent>
                  {
                    [
                      "View the latest changes and activity.",
                      "Manage access and preferences.",
                      "Browse earlier versions.",
                    ][i]
                  }
                </AccordionContent>
              </AccordionItem>
            ),
          )}
        </Accordion>
      ))}
    </div>
  );
}

const play: Story["play"] = async ({ canvas, userEvent }) => {
  const [first, disabled, last, a, b] = [
    canvas.getByRole("button", { name: "Overview" }),
    canvas.getByRole("button", { name: "Permissions" }),
    canvas.getByRole("button", { name: "History" }),
    canvas.getByRole("button", { name: "Details" }),
    canvas.getByRole("button", { name: "Storage" }),
  ];
  await expect(disabled).toBeDisabled();
  await userEvent.tab();
  await expectFocusRing(first);
  await userEvent.keyboard("{ArrowDown}");
  await expect(last).toHaveFocus();
  await userEvent.keyboard("{ArrowUp}");
  await expect(first).toHaveFocus();
  await userEvent.keyboard("{End}{Enter}");
  await expect(last).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await userEvent.keyboard("{Home} ");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await userEvent.keyboard("{Enter}");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(b);
  for (const button of [a, b]) await expect(button).toHaveAttribute("aria-expanded", "true");
};

export default { title: "Components/Accordion", component: Accordion };
type Story = StoryObj;
export const AllStates: Story = { render: () => <Grid /> };
export const Dark: Story = { ...AllStates, globals: { theme: "dark" } };
export const Behavior: Story = { ...AllStates, play };
