import { references } from "./docs-references.ts";
import ts from "typescript";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { catalog } from "../site/data/catalog.ts";
const read = (file) => readFileSync(file, "utf8");
const { version } = JSON.parse(read("package.json"));
const program = ts.createProgram(["src/index.ts"], {
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  target: ts.ScriptTarget.ESNext,
});
const checker = program.getTypeChecker();
const index = program.getSourceFile("src/index.ts");
const api = Object.fromEntries(catalog.map((item) => [item.name, []]));
const descriptions = {
  "aria-label": "可访问名称",
  "aria-labelledby": "提供名称的元素 ID",
  "aria-invalid": "标记输入无效",
  "aria-busy": "标记正在更新",
  className: "追加样式",
  presets: "快捷日期选项，选择后提交并关闭日历",
  totalDuration: "时间轴总长，与起点和时长使用相同单位",
  selectedIndex: "选中行的索引，从零开始",
  onSelectRow: "选择时返回行索引",
  depth: "缩进层级",
  smooth: "使用平滑曲线",
  fill: "绘制渐变面积",
  onFiles: "接收符合条件的文件",
  accept: "文件扩展名或 MIME 类型，多个条件用逗号分隔",
  removeLabel: "提供移除操作时必填",
  showLegend: "显示有标签的分段图例",
  children: "子内容",
  disabled: "禁用控件",
  required: "必填",
  name: "表单字段名",
  readOnly: "只读",
  value: "受控值",
  defaultValue: "初始值",
  onClick: "点击回调",
  onChange: "内容变化回调",
  onSubmit: "提交回调",
  onValueChange: "值变化回调",
  selectionMode: "选择模式",
  size: "尺寸",
  variant: "外观变体",
  tone: "语义色",
  open: "受控打开状态",
  defaultOpen: "初始打开状态",
  onOpenChange: "打开状态变化回调",
  asChild: "将行为交给唯一子元素",
  autoFocus: "挂载时聚焦",
  checked: "选中状态",
  defaultChecked: "初始选中状态",
  label: "可访问名称",
  type: "类型",
  orientation: "排列方向",
  scope: "表头关联范围",
  colSpan: "跨列数",
  rowSpan: "跨行数",
};
const native = new Set(
  "scope colSpan rowSpan className children disabled readOnly required name type value defaultValue aria-invalid aria-label aria-labelledby aria-busy asChild placeholder checked defaultChecked href onChange onClick onSubmit autoFocus min max step multiple".split(
    " ",
  ),
);
// 这些原生属性直接控制配方里的交互，保留在部件 API 中。
const interactionProps = {
  Reasoning: ["open"],
  ComposerInput: ["value", "defaultValue", "placeholder", "onChange", "onKeyDown", "rows"],
  Citation: ["onClick"],
  SourceStack: ["onClick"],
};
for (const ex of checker.getExportsOfModule(checker.getSymbolAtLocation(index))) {
  const name = ex.name;
  if (!/^[A-Z]/.test(name)) continue;
  const symbol = ex.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(ex) : ex;
  const node = symbol.valueDeclaration;
  if (!node) continue;
  const sig = checker.getTypeOfSymbolAtLocation(symbol, node).getCallSignatures()[0];
  if (!sig) continue;
  const owner =
    catalog.filter((c) => name.startsWith(c.name)).sort((a, b) => b.name.length - a.name.length)[0]?.name ??
    {
      AttachmentItem: "FileDropzone",
      AttachmentList: "FileDropzone",
      PageTitle: "PageHeader",
      TagGroup: "Chip",
      ScrollBar: "ScrollArea",
      Toaster: "Toast",
    }[name];
  if (!owner) throw Error(name);
  const param = sig.parameters[0];
  const type = param && checker.getTypeOfSymbolAtLocation(param, node);
  const defaults = {};
  // 兼容函数形参以及函数体内从 props、rest 解构的默认值。
  function readDefaults(binding) {
    if (binding && ts.isObjectBindingPattern(binding))
      for (const b of binding.elements)
        if (b.initializer) defaults[(b.propertyName ?? b.name).getText()] = b.initializer.getText();
  }
  readDefaults(node.parameters?.[0]?.name);
  for (const statement of node.body?.statements ?? []) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const decl of statement.declarationList.declarations)
      if (["props", "rest"].includes(decl.initializer?.getText())) readDefaults(decl.name);
  }
  const props = {};
  for (const branch of type?.isUnion() ? type.types : type ? [type] : [])
    for (const p of branch.getProperties()) {
      const loc = p.declarations?.[0];
      const dom = loc?.getSourceFile().fileName.includes("@types/react/");
      const interaction = interactionProps[name]?.includes(p.name);
      if (!interaction && !native.has(p.name) && (!loc || dom)) continue;
      if (
        dom &&
        !interaction &&
        ![
          "scope",
          "rowSpan",
          "colSpan",
          "className",
          "children",
          "aria-label",
          "aria-labelledby",
          "aria-busy",
          "aria-invalid",
          "disabled",
          "readOnly",
          "required",
          "name",
          "href",
        ].includes(p.name) &&
        !/^(Button|IconButton|Select|Input|Textarea|Checkbox|Radio|Switch|SearchField|Form|ToggleButton|Link|Slider|NumberField|CloseButton)/.test(
          name,
        )
      )
        continue;
      if (dom && p.name === "onSubmit" && name !== "Form") continue;
      if (
        dom &&
        ["defaultChecked", "checked"].includes(p.name) &&
        !["Switch", "Checkbox", "Radio", "Input"].includes(name)
      )
        continue;
      if (p.name === "ref" || p.name.startsWith("__")) continue;
      const pt = checker.getTypeOfSymbolAtLocation(p, node);
      const text = checker
        .typeToString(pt, node, ts.TypeFormatFlags.NoTruncation)
        .replace(/ \| undefined$/, "")
        .replace(/import\("[^"]+"\)\./g, "");
      if (text === "undefined") continue;
      const prev = props[p.name];
      const hint = catalog
        .find((x) => x.name === owner)
        .props.find((row) => row[0] === (name === owner ? p.name : name + "." + p.name));
      props[p.name] = {
        name: p.name,
        type: [...new Set([...(prev?.type.split(" | ") ?? []), ...text.split(" | ")])].join(" | "),
        required:
          !(p.flags & ts.SymbolFlags.Optional) &&
          !!type.getProperty(p.name) &&
          !((type.getProperty(p.name)?.flags ?? 0) & ts.SymbolFlags.Optional),
        initial: defaults[p.name] ?? (owner === name && hint?.[2] !== "必填" ? hint?.[2] : null) ?? "—",
        doc:
          (!dom && ts.displayPartsToString(p.getDocumentationComment(checker))) ||
          hint?.[3] ||
          descriptions[p.name] ||
          "",
      };
    }
  const helper = {
    DatePicker: "Picker",
    DateRangePicker: "Picker",
    DrawerContent: "DrawerOverlay",
    Banner: "Feedback",
    EmptyState: "Feedback",
  }[name];
  const local =
    helper &&
    node.getSourceFile().statements.find((n) => ts.isFunctionDeclaration(n) && n.name?.text === helper);
  const slots = [...(node.getText() + (local?.getText() ?? "")).matchAll(/data-slot="([^"]+)"/g)].map(
    (m) => m[1],
  );
  if (["Checkbox", "Radio"].includes(name)) slots.push(name.toLowerCase());
  if (["DatePicker", "DateRangePicker", "Calendar", "RangeCalendar"].includes(name))
    slots.push(catalog.find((c) => c.name === name).slug);
  api[owner].push({
    name,
    props: Object.values(props).sort(
      (a, b) =>
        Number(b.required) - Number(a.required) || Number(native.has(a.name)) - Number(native.has(b.name)),
    ),
    slots: [...new Set(slots)],
  });
}
const tokens = Object.fromEntries(
  [
    ...read("src/theme.css")
      .split("}")[0]
      .matchAll(/^ {2}(--[\w-]+): (.+);/gm),
  ].map((m) => [m[1], m[2]]),
);
const colors = Object.entries(tokens)
  .filter(([key]) => key.startsWith("--color-"))
  .map(([key, v]) => {
    const [, light, dark] = v.match(/^light-dark\((.+?), (?=#|rgba)(.+)\)$/);
    return { key, light, dark };
  });
const parse = (file) =>
  ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const anatomy = {};
for (const item of catalog) {
  const parts = api[item.name].map((p) => p.name);
  function tree(n) {
    const children = [];
    ts.forEachChild(n, (child) => {
      children.push(...tree(child));
    });
    const tag = n.openingElement?.tagName ?? (ts.isJsxSelfClosingElement(n) ? n.tagName : null);
    if (!tag || !parts.includes(tag.getText())) return children;
    const name = tag.getText();
    const content = [...new Set(children)].join("\n");
    return [
      content ? "<" + name + ">\n" + content.replace(/^/gm, "  ") + "\n</" + name + ">" : "<" + name + " />",
    ];
  }
  const nodes = tree(parse("site/examples/" + item.name + ".tsx"));
  anatomy[item.name] = [...new Set(nodes)].join("\n") || "<" + parts[0] + " />";
}
const { brief, full } = references({ version, api, anatomy, tokens });
for (const [file, data] of Object.entries({
  "site/data/generated-api.ts": `// Generated by npm run docs:meta · coui v${version}\nexport const anatomy:Record<string,string>=${JSON.stringify(anatomy, null, 2)}\nexport type Part={name:string;slots:string[];props:{name:string;type:string;initial:string;required:boolean;doc:string}[]}\nexport const api:Record<string,Part[]>=${JSON.stringify(api, null, 2)}\nexport const colors=${JSON.stringify(colors, null, 2)}\nexport const tokens:Record<string,string>=${JSON.stringify(tokens, null, 2)}\n`,
  "llms.txt": brief,
  "llms-full.txt": full,
})) {
  if (!process.argv.includes("--check")) writeFileSync(file, data);
  else if (!existsSync(file) || read(file) !== data) {
    console.error(file + " 已过期，请运行 npm run docs:meta");
    process.exitCode = 1;
  }
}
