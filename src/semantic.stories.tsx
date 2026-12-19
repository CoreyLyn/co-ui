import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Badge, Banner, Card, Chip, Progress } from "./index";
import { settled } from "../.storybook/test-helpers";

export default { title: "Foundations/Semantic" };

function luminance(rgb: string) {
  const [r = 0, g = 0, b = 0] = rgb.match(/\d+/g)!.map((channel) => {
    const value = Number(channel) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function color(token: string) {
  const sample = document.createElement("span");
  sample.style.color = `var(--color-${token})`;
  document.body.append(sample);
  const result = getComputedStyle(sample).color;
  sample.remove();
  return result;
}

async function checkText(element: Element, tone: string, bordered: boolean) {
  const style = await settled(element);
  await expect(style.color).toBe(color(tone));
  await expect(style.backgroundColor).toBe(color(`${tone}-soft`));
  if (bordered) await expect(style.borderTopColor).toBe(color(`${tone}-line`));
  await expect(contrast(style.color, style.backgroundColor)).toBeGreaterThanOrEqual(4.5);
}

const tones = ["default", "muted", "info", "success", "warning", "danger"] as const;
export const Feedback: StoryObj = {
  globals: { theme: "light" },
  render: () => (
    <div className="grid grid-cols-2 gap-4 p-4">
      <h2 className="text-xl font-semibold">Banner</h2>
      <h2 className="text-xl font-semibold">Card</h2>
      {tones.map((tone) => (
        <div className="contents" key={tone}>
          <Banner tone={tone} title={tone} description="页面更新通知" />
          <Card tone={tone} className="flex items-center">{tone}</Card>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const tone of ["info", "success"]) {
      const [title, card] = canvas.getAllByText(tone);
      await checkText(title!.parentElement!, tone, true);
      await checkText(card!, tone, true);
    }
  },
};
export const FeedbackDark: StoryObj = { ...Feedback, globals: { theme: "dark" } };

const variants = ["default", "muted", "accent", "info", "success", "danger"] as const;
export const Status: StoryObj = {
  globals: { theme: "light" },
  render: () => (
    <div className="grid grid-cols-3 items-center gap-6 p-4">
      <h2 className="text-xl font-semibold">Badge</h2>
      <h2 className="text-xl font-semibold">Chip</h2>
      <h2 className="text-xl font-semibold">Progress</h2>
      {variants.map((variant) => (
        <div className="contents" key={variant}>
          <Badge className="justify-self-start" variant={variant}>{variant}</Badge>
          <Chip className="justify-self-start" variant={variant}>{variant}</Chip>
          {variant === "default" || variant === "muted" ? (
            <span className="text-fg-muted">—</span>
          ) : (
            <Progress aria-label={variant} tone={variant} value={72} />
          )}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const tone of ["info", "success", "danger"]) {
      const [badge, chip] = canvas.getAllByText(tone);
      await checkText(badge!, tone, false);
      await checkText(chip!, tone, true);
      const bar = canvas.getByRole("progressbar", { name: tone });
      const fill = (await settled(bar.firstElementChild!)).backgroundColor;
      await expect(fill).toBe(color(tone));
      await expect(contrast(fill, (await settled(bar)).backgroundColor)).toBeGreaterThanOrEqual(3);
    }
  },
};
export const StatusDark: StoryObj = { ...Status, globals: { theme: "dark" } };
