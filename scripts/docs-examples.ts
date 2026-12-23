import ts from "typescript";
import type { Plugin } from "vite";
import dictionary from "../site/i18n/dictionary.ts";
import references from "../site/i18n/references.en.json" with { type: "json" };

const messages: Record<string, string> = { ...dictionary, ...references };

export function toEnglish(text: string) {
  if (!/[\p{Script=Han}。]/u.test(text)) return text;
  const result = messages[text];
  if (result === undefined) throw Error("缺少英文翻译 · " + text);
  return result;
}

const parse = (code: string) =>
  ts.createSourceFile("sample.tsx", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

// 示例同时用于预览、复制和 AI 参考。仅翻译文本节点和字面量，保留独立可运行的 TSX。
export function englishExample(code: string, file: string) {
  const edits: [number, number, string][] = [];
  const overrides: Record<string, Record<string, string>> = {
    Avatar: { 周: "Z" },
    Fieldset: { 陈: "Chen" },
    ApprovalQueue: { 通过: "Approve" },
    Accordion: { 指南: " guide" },
    Table: { 选择: "Select ", 操作: " actions" },
  };
  const local = overrides[file.split("/").pop()!.replace(".tsx", "")];
  function visit(node: ts.Node) {
    if (ts.isJsxText(node) || ts.isStringLiteral(node)) {
      const value = node.text.trim();
      const translated = value === "zh-CN" || value === "zh" ? "en" : local?.[value] ?? toEnglish(value);
      if (translated !== value) {
        if (ts.isJsxText(node)) {
          const start = node.pos + node.text.indexOf(value);
          edits.push([start, start + value.length, translated]);
        } else {
          const text = node.text.replace(value, () => translated);
          edits.push([node.getStart(), node.end, JSON.stringify(text)]);
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(parse(code));
  for (const [start, end, text] of edits.reverse()) code = code.slice(0, start) + text + code.slice(end);
  return code;
}

function scenarioCode(code: string) {
  const demos: Record<string, Record<string, string>> = {};
  function collect(node: ts.Node) {
    if (ts.isPropertyAssignment(node) && ts.isArrowFunction(node.initializer)) {
      const owner = node.parent.parent;
      if (ts.isPropertyAssignment(owner)) {
        const name = node.name;
        if (ts.isIdentifier(name) || ts.isStringLiteral(name))
          (demos[owner.name.getText()] ??= {})[name.text] = node.initializer.body.getText();
      }
    }
    ts.forEachChild(node, collect);
  }
  collect(parse(code));
  return demos;
}

export function docsExamples(): Plugin {
  return {
    name: "docs-examples",
    enforce: "pre",
    transform(original, id) {
      const [file, query] = id.split("?");
      const lang = new URLSearchParams(query).get("sample");
      if (!file?.endsWith(".tsx") || (lang !== "zh" && lang !== "en")) return;
      const code = lang === "en" ? englishExample(original, file) : original;
      if (file.endsWith("/data/scenarios.tsx")) {
        return code + "\nexport const demos = " + JSON.stringify(scenarioCode(code));
      }
      return code + "\nexport const source = " + JSON.stringify(code.replaceAll("../../src", "coui"));
    },
  };
}
