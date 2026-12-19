import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { ProgressCircle } from "./progress-circle";
const tones = ["accent", "neutral", "success", "warning", "danger", "info"] as const;
export default { title: "Components/ProgressCircle", component: ProgressCircle };
export const AllStates: StoryObj = {
  render: () => (
    <div className="grid gap-3">
      {tones.map((tone) => (
        <div key={tone} className="flex items-center gap-6">
          <span className="w-20 capitalize">{tone}</span>
          {[65, undefined].map((value) =>
            (["sm", "md", "lg"] as const).map((size) => (
              <ProgressCircle
                key={size + value}
                tone={tone}
                size={size}
                aria-label={tone + " " + size}
                value={value}
              >
                {size === "lg" && value}
              </ProgressCircle>
            )),
          )}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const bars = canvas.getAllByRole("progressbar");
    await expect(bars).toHaveLength(36);
    for (const [i, bar] of bars.entries()) {
      await expect(bar).toHaveAttribute("data-tone", tones[Math.floor(i / 6)]);
      await expect(bar.offsetWidth).toBe([20, 32, 44][i % 3]);
      if (i % 6 < 3) {
        await expect(bar).toHaveAttribute("aria-valuenow", "65");
        await expect(
          Number(bar.querySelector("[stroke-dashoffset]")?.getAttribute("stroke-dashoffset")),
        ).toBeCloseTo(30 * Math.PI * 0.35);
      } else {
        await expect(bar).not.toHaveAttribute("aria-valuenow");
        await expect(bar).toHaveAttribute("data-indeterminate", "true");
      }
    }
    await expect(canvas.getAllByText("65")).toHaveLength(6);
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
