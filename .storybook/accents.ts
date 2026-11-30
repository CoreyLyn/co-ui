/**
 * 工具栏里可选的强调色。default 用 theme.css 里的值；其余是示例，演示应用如何覆盖强调色系列。
 * 每个值都是 [浅色, 深色]。
 */
export const accents = {
  default: null,
  blue: {
    accent: ["#2f5fa7", "#8fb3e8"],
    "accent-soft": ["#e3ebf7", "#1f2d44"],
    "accent-strong": ["#274f8b", "#aac6ef"],
    "accent-fg": ["#ffffff", "#1c1c1b"],
  },
  green: {
    accent: ["#3d7a4f", "#86c79a"],
    "accent-soft": ["#e2efe5", "#1f3326"],
    "accent-strong": ["#33663f", "#a3d6b2"],
    "accent-fg": ["#ffffff", "#1c1c1b"],
  },
} as const;

export type AccentName = keyof typeof accents;

const accentTokens = ["accent", "accent-soft", "accent-strong", "accent-fg"] as const;

/** 和应用覆盖强调色的方式一样：在 <html> 上改写 --color-accent* 变量。 */
export function applyAccent(root: HTMLElement, name: AccentName) {
  const preset = accents[name];
  for (const token of accentTokens) {
    const value = preset?.[token];
    if (value) root.style.setProperty(`--color-${token}`, `light-dark(${value[0]}, ${value[1]})`);
    else root.style.removeProperty(`--color-${token}`);
  }
}
