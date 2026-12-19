import type { StoryObj } from "@storybook/react-vite";
import { expect, fn, within, waitFor } from "storybook/test";
import { CloseButton } from "./close-button";
import { Dialog, DialogTrigger, DialogClose, DialogContent, DialogTitle } from "../dialog/dialog";
const click = fn();
export default { title: "Components/CloseButton", component: CloseButton };
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex items-center gap-4">
      {(["ghost", "default"] as const).map((variant) =>
        (["sm", "md", "lg"] as const).map((size) => (
          <CloseButton
            key={variant + size}
            variant={variant}
            size={size}
            label={variant + " " + size}
            onClick={click}
          />
        )),
      )}
      <Dialog>
        <DialogTrigger>Preview</DialogTrigger>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Details</DialogTitle>
          <DialogClose asChild>
            <CloseButton label="Dismiss" />
          </DialogClose>
        </DialogContent>
      </Dialog>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const close = canvas.getByRole("button", { name: "ghost sm" });
    await userEvent.click(close);
    await expect(click).toHaveBeenCalled();
    await expect(close.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    const trigger = canvas.getByRole("button", { name: "Preview" });
    await userEvent.click(trigger);
    await userEvent.click(await within(document.body).findByRole("button", { name: "Dismiss" }));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
