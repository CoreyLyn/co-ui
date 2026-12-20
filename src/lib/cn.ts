import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// 让 tailwind-merge 认识 theme.css 里的设计值，否则 `text-md`（字号）会被当成颜色，
// 和 `text-fg-muted` 合并时互相覆盖。改 theme.css 时同步这里。
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      duration: [{ duration: ["fast", "normal", "slow", "spring"] }],
      z: [{ z: ["dropdown", "overlay", "dialog", "toast"] }],
    },
  },
  override: {
    theme: {
      text: ["xs", "sm", "md", "base", "lg", "xl", "2xl"],
      radius: ["xs", "sm", "md", "lg", "xl", "2xl", "full"],
      blur: ["xs"],
      shadow: ["surface", "overlay", "dialog"],
      ease: ["out", "in-out", "spring", "pop"],
      leading: ["none", "snug", "normal"],
      "font-weight": ["normal", "medium", "semibold", "bold"],
      font: ["sans", "mono"],
      breakpoint: ["md"],
      color: [
        "warning", "surface-secondary", "overlay", "field", "field-hover", "field-border",
        "canvas", "surface", "selected", "hover", "line", "border", "border-strong",
        "fg", "fg-muted", "fg-faint",
        "accent", "accent-soft", "accent-strong", "accent-fg",
        "badge", "badge-fg", "danger", "danger-soft", "danger-line", "highlight", "warning-soft", "warning-line",
        "success", "success-soft", "success-line", "info", "info-soft", "info-line",
        "backdrop", "shadow",
      ],
    },
  },
});

/** 合并类名；冲突时后面的（通常是外部传入的 className）生效。 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
