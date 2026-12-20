import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { rgb } from "../.storybook/test-helpers";

/** 期望的设计值：[浅色, 深色]。改 theme.css 时这里也要一起改，测试才会通过。 */
const expected: Record<string, [string, string]> = {
  "warning": ["#795313", "#efca82"],
  "surface-secondary": ["#f1f0ed", "#292927"],
  "overlay": ["#ffffff", "#1c1c1b"],
  "field": ["#ffffff", "#1c1c1b"],
  "field-hover": ["#faf9f8", "#222220"],
  "field-border": ["#dcdad5", "#44433f"],
  canvas: ["#ffffff", "#1c1c1b"],
  surface: ["#f8f7f5", "#232321"],
  selected: ["#e9e8e6", "#353431"],
  hover: ["#efeeec", "#2c2b29"],
  line: ["#ededea", "#333230"],
  border: ["#dcdad5", "#44433f"],
  "border-strong": ["#c9c6c0", "#5a5853"],
  fg: ["#272725", "#e6e4df"],
  "fg-muted": ["#66645f", "#a3a09a"],
  "fg-faint": ["#9b9892", "#75726c"],
  accent: ["#93476b", "#d68bb0"],
  "accent-soft": ["#f2e4eb", "#43283a"],
  "accent-strong": ["#7f3c5c", "#e3a5c3"],
  "accent-fg": ["#ffffff", "#1c1c1b"],
  badge: ["#f4e7c8", "#4a3d1f"],
  "badge-fg": ["#7a5a1e", "#e8cf94"],
  "success": ["#306b4c", "#8acba3"],
  "success-soft": ["#eaf5ed", "#203329"],
  "success-line": ["#b5d9bf", "#3d644d"],
  "info": ["#385f86", "#95bfe9"],
  "info-soft": ["#ebf2fa", "#212f40"],
  "info-line": ["#bdcfe5", "#425e7c"],
  danger: ["#b3392f", "#f08a7e"],
  "danger-soft": ["#fcece9", "#392522"],
  "danger-line": ["#edbdb6", "#744039"],
  highlight: ["#c9952b", "#e0b04a"],
  "warning-soft": ["#fbf5e4", "#2e2716"],
  "warning-line": ["#ecd9a8", "#5c4a22"],
  backdrop: ["rgba(39, 39, 37, 0.18)", "rgba(0, 0, 0, 0.45)"],
  shadow: ["rgba(39, 39, 37, 0.18)", "rgba(0, 0, 0, 0.5)"],
};

const asComputed = (value: string) => (value.startsWith("#") ? rgb(value) : value);

function Swatches() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {Object.keys(expected).map((token) => (
        <figure key={token} className="flex items-center gap-2">
          <span
            data-token={token}
            className="size-8 rounded-md border border-line"
            style={{ background: `var(--color-${token})` }}
          />
          <figcaption className="text-sm text-fg-muted">{token}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const meta = {
  title: "Foundations/Theme",
  component: Swatches,
} satisfies Meta<typeof Swatches>;

export default meta;
type Story = StoryObj<typeof meta>;

function luminance(hex: string) {
  const [r = 0, g = 0, b = 0] = (hex.match(/[0-9a-f]{2}/gi) ?? []).map((value) => {
    const c = parseInt(value, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

function checkTokens(scheme: 0 | 1) {
  return async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const fg = luminance(expected.warning![scheme]);
    for (const background of ["warning-soft", "canvas", "surface"]) {
      const bg = luminance(expected[background]![scheme]);
      await expect((Math.max(fg,bg) + 0.05) / (Math.min(fg,bg) + 0.05)).toBeGreaterThanOrEqual(4.5);
    }
    const style = getComputedStyle(canvasElement);
    await expect(style.getPropertyValue("--font-mono").trim()).toContain("ui-monospace");
    for (const [key, value] of Object.entries({
      "duration-spring": "280ms", "duration-fast": "100ms", "duration-normal": "150ms", "duration-slow": "220ms",
      "z-overlay": "40", "z-dialog": "50", "z-dropdown": "60", "z-toast": "70",
      "density-compact": "3.5px", "density-comfortable": "4.5px",
      "blur-xs": "4px", "ease-out": "cubic-bezier(0, 0, 0.2, 1)", "ease-in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
    })) {
      await expect(style.getPropertyValue("--" + key).trim(), key).toBe(value);
    }
    for (const curve of ["spring", "pop"]) {
      const value = style.getPropertyValue("--co-ease-" + curve).trim();
      await expect(value.startsWith(CSS.supports("transition-timing-function", "linear(0, 1)") ? "linear(" : "cubic-bezier(")).toBe(true);
    }
    for (const [level, offset] of Object.entries({ surface: "0 1px 4px", overlay: "0 16px 48px", dialog: "0 24px 72px" })) {
      await expect(style.getPropertyValue("--shadow-" + level).trim().startsWith(offset)).toBe(true);
    }
    for (const [token, values] of Object.entries(expected)) {
      const swatch = canvasElement.querySelector(`[data-token="${token}"]`)!;
      await expect(getComputedStyle(swatch).backgroundColor, token).toBe(asComputed(values[scheme]));
    }
  };
}

/** 不设 data-theme 时跟随系统：<html> 的 color-scheme 同时允许浅色和深色。 */
export const FollowsSystem: Story = {
  globals: { theme: "system" },
  play: async () => {
    await expect(document.documentElement.dataset.theme).toBeUndefined();
    await expect(getComputedStyle(document.documentElement).colorScheme).toBe("light dark");
  },
};

export const Light: Story = {
  globals: { theme: "light" },
  play: async (context) => {
    await expect(getComputedStyle(document.documentElement).colorScheme).toBe("light");
    await checkTokens(0)(context);
  },
};

export const Dark: Story = {
  globals: { theme: "dark" },
  play: async (context) => {
    await expect(getComputedStyle(document.documentElement).colorScheme).toBe("dark");
    await checkTokens(1)(context);
  },
};

/** 覆盖强调色只影响强调色系列，其余设计值不变。 */
export const AccentOverride: Story = {
  globals: { theme: "light", accent: "blue" },
  play: async ({ canvasElement }) => {
    const color = (token: string) =>
      getComputedStyle(canvasElement.querySelector(`[data-token="${token}"]`)!).backgroundColor;
    await expect(color("accent")).toBe(rgb("#2f5fa7"));
    await expect(color("accent-fg")).toBe(rgb("#ffffff"));
    await expect(color("canvas")).toBe(rgb("#ffffff"));
    await expect(color("danger")).toBe(rgb("#b3392f"));
  },
};
