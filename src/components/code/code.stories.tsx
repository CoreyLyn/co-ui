import type { StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";
import { Code, Snippet } from "./code";
const failed = fn();
const sizes = ["sm", "md", "lg"] as const;
export default { title: "Components/Code", component: Code };
export const AllStates: StoryObj = {
  render: () => (
    <div className="grid gap-5">
      <div className="flex gap-3 items-center">
        {(["default", "accent", "success", "info", "warning", "danger"] as const).map((variant, i) => (
          <Code key={variant} variant={variant} size={sizes[i % 3]}>
            {variant}
          </Code>
        ))}
      </div>
      <Snippet
        symbol="$"
        code="npm run build"
        copyLabel="Copy command"
        copiedLabel="Copied"
        copiedDuration={300}
        onCopyError={failed}
      />
      <Snippet code="npm run check" variant="default" copyLabel="Copy check" copiedLabel="Done" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    for (const [i, label] of ["default", "accent", "success", "info", "warning", "danger"].entries()) {
      await expect(canvas.getByText(label)).toHaveAttribute("data-size", sizes[i % 3]);
      await expect(canvas.getByText(label)).toHaveAttribute("data-variant", label);
    }
    const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    const writeText = fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error());
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    try {
      await expect(canvas.getByText("$")).toHaveAttribute("aria-hidden", "true");
      await userEvent.click(canvas.getByRole("button", { name: "Copy command" }));
      await expect(writeText).toHaveBeenCalledWith("npm run build");
      const done = await canvas.findByRole("button", { name: "Copied" });
      await expect(done.parentElement).toHaveAttribute("data-copied", "true");
      await expect(done.querySelector("svg")).toBeVisible();
      await expect(canvas.getByText("Copied")).toHaveAttribute("aria-live", "polite");
      await userEvent.click(await canvas.findByRole("button", { name: "Copy command" }));
      await waitFor(() => expect(failed).toHaveBeenCalled());
    } finally {
      if (original) Object.defineProperty(navigator, "clipboard", original);
      else Reflect.deleteProperty(navigator, "clipboard");
    }
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
