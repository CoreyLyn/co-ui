import { readFileSync } from "node:fs";
import { catalog, keyboard, byGroup } from "../site/data/catalog.ts";
import { patterns } from "../site/data/patterns.ts";
import type { Part } from "../site/data/generated-api.ts";
import { toEnglish, englishExample } from "./docs-examples.ts";

type Metadata = {
  version: string;
  api: Record<string, Part[]>;
  anatomy: Record<string, string>;
  tokens: Record<string, string>;
};

export function references({ version, api, anatomy, tokens }: Metadata, english = false) {
  const t = (text: string) => english ? toEnglish(text) : text;
  function source(file: string) {
    const code = readFileSync(file, "utf8");
    return (english ? englishExample(code, file) : code).replaceAll("../../src", "coui");
  }
  const header = english ? `# coui v${version}
npm install "github:CoreyLyn/co-ui#v${version}"
Use React 19, lucide-react and Tailwind v4. No global provider is required.
@import "tailwindcss";
@import "coui/theme.css";
@source "../node_modules/coui/dist";
Adjust the source path relative to your stylesheet. Override only accent colors and required fonts. Use design tokens for utilities. ESLint blocks arbitrary values.
Set html[data-theme] to light or dark, or omit it to follow the system. Set data-density to compact or comfortable. The default spacing unit is 4px.
Supply text and accessible names. Pair status colors with text. Follow the examples when nesting composite controls and pair controlled values with change handlers.

## Spacing and layout
At default density, use 2px for navigation, 4px for KbdGroup and Badge, 8px for Inline and Footer, 12px for Stack and Form, and 16–24px between sections.
Use KbdGroup, Stack, Inline, Form or explicit gap-* utilities for adjacent controls. Reserve zero spacing for joined controls.
Stack and Inline accept gap values none / xs / sm / md / lg / xl, corresponding to 0 / 4 / 8 / 12 / 16 / 24px.` : `# coui v${version}
npm install "github:CoreyLyn/co-ui#v${version}"
React 19 + lucide-react + Tailwind v4，无需全局 Provider。
@import "tailwindcss";
@import "coui/theme.css";
@source "../node_modules/coui/dist";
按入口调整路径。仅覆盖强调色与必要字体。使用设计值工具类，ESLint 禁止任意值。
html[data-theme] 支持 light / dark，省略时跟随系统。data-density 为 compact / comfortable，默认 4px。
传入可访问名称与文案，不用颜色单独表达状态。复合控件按示例嵌套，受控值应配合变更回调。

## 间距阶梯与布局原语契约
默认密度下，导航 2px，KbdGroup / Badge 4px，Inline / Footer 8px，Stack / Form 12px，区块 16–24px。
多个原子控件并排或堆叠时必须使用 KbdGroup、Stack、Inline、Form 或显式 gap-*。仅在刻意无缝拼接时使用零间距。
Stack 和 Inline 的 gap 取 none / xs / sm / md / lg / xl，分别对应 0 / 4 / 8 / 12 / 16 / 24px。`;
  const recipes =
    (english
      ? `\n\n## AI agent patterns (${patterns.length}) · #/patterns\n`
      : `\n\n## AI Agent 范式（${patterns.length} 大组合配方） · #/patterns\n`) +
    patterns
      .map(
        ({ title, name, id, description, components }) =>
          `- ${t(title)} · ${name} (#/patterns/${id}) ${t(description)} ${t("推荐组合")} ${components.join(" + ")}`,
      )
      .join("\n");
  let brief = header + recipes + (english ? "\nSee llms-full.en.txt and dist/index.d.ts for details.\n" : "\n详见 coui/llms-full.txt 和 dist/index.d.ts。\n");
  let full =
    header +
    recipes +
    patterns
      .map(
        ({ name, id }) =>
          "\n\n### " + name + "\n" + source("site/patterns/" + id + ".tsx"),
      )
      .join("") +
    `\n\n## ${t("设计令牌")}\n` +
    Object.entries(tokens)
      .map(([k, v]) => k + ": " + v)
      .join("\n") +
    "\n";
  for (const [group, items] of Object.entries(byGroup(catalog))) {
    brief += `\n## ${t(group)}\n`;
    full += `\n## ${t(group)}\n`;
    for (const c of items) {
      const parts = api[c.name]!;
      const names = parts
        .map((p) => p.name)
        .concat(c.name === "Toast" ? ["toast"] : [])
        .join(", ");
      if (!names) throw Error(c.name);
      brief += `- ${names} · ${t(c.title)}\n`;
      full += `\n### ${c.name} · ${t(c.title)}\n${t(c.description)}\nimport { ${names} } from "coui";\nAnatomy\n${anatomy[c.name]}\n${t("示例")}\n${source("site/examples/" + c.name + ".tsx")}\n`;
      full +=
        t("使用建议") + " · " +
        t({
          Table: "调用方必须按 sortDescriptor 排序，不能只改变排序图标。行键应稳定且唯一。",
          Dialog: "标题提供可访问名称，关闭后恢复触发器焦点。",
          Button: "导航使用 asChild 配合链接，避免嵌套按钮。",
          Form: "字段名与验证错误键保持一致，避免遗漏 name。",
          Toast: "在根部挂载一次 Toaster，持续错误改用 Banner。",
        }[c.name] ??
          (keyboard(c.name).length
            ? "提供可访问名称，不要移除键盘焦点环。"
            : "避免硬编码颜色与间距，使用语义令牌。")) +
        "\n";
      for (const part of parts)
        full +=
          `\n#### ${part.name} · data-slot: ${part.slots.join(", ") || "—"}\n` +
          part.props
            .map(
              (p) =>
                `- ${p.name}${p.required ? "" : "?"}: ${p.type}${p.initial === "—" ? "" : " = " + t(p.initial)}${p.doc ? " " + t(p.doc) : ""}\n`,
            )
            .join("");
      for (const [key, action] of keyboard(c.name)) full += t(key!) + " → " + t(action!) + "\n";
    }
  }
  return { brief, full };
}
