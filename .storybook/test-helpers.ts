import { expect } from "storybook/test";

/** "#93476b" → "rgb(147, 71, 107)"，和 getComputedStyle 的输出格式一致。 */
export function rgb(hex: string) {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
}

/** 断言元素有可见的键盘焦点环。 */
export async function expectFocusRing(element: Element) {
  await expect(element).toHaveFocus();
  await expect(element.matches(":focus-visible")).toBe(true);
  const style = getComputedStyle(element);
  await expect(style.outlineStyle).toBe("solid");
  await expect(style.outlineWidth).toBe("2px");
}

/** 等元素上的 CSS 过渡结束，再读计算后的样式。 */
export async function settled(element: Element) {
  await Promise.all(element.getAnimations().map((animation) => animation.finished));
  return getComputedStyle(element);
}
