import { t } from "../i18n";
import { useState, createElement, type ComponentType } from "react";
import { Star } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  SegmentedControl,
  SegmentedControlItem,
  ThinkingIndicator,
  CodeBlock,
  Sparkline,
  SpanWaterfall,
  FileDropzone,
  StatusPill,
  Reasoning,
  ReasoningTrigger,
  ReasoningContent,
  StatCard,
  StatCardLabel,
  StatCardValue,
  StatCardTrend,
  TextDiff,
  TerminalStream,
  TerminalStreamLine,
  Composer,
  ComposerInput,
  ActionBar,
  ToolRail,
  TreeItem,
  Timeline,
  TimelineItem,
  TimelineHeader,
  TimelineTitle,
  TimelineBody,
  Citation,
  SourceStack,
  Tree as FileTree,
  Button,
  IconButton,
  Icon,
  ToggleButton,
  ToggleButtonGroup,
  Input,
  Textarea,
  Select,
  SelectOption,
  Switch,
  Checkbox,
  Badge,
  Chip,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Progress,
  Meter,
  ProgressCircle,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerClose,
  FieldLabel,
  DrawerTitle,
  DrawerDescription,
  Card,
  Surface,
  Banner,
  Slider,
  CloseButton,
  Code,
  Snippet,
} from "../../src";
import { Tasks, tableSource } from "../i18n/samples";
import { CodeBlock as SourceCode } from "./CodeBlock";
const size = ["md", "sm", "lg"],
  variant = ["default", "muted", "accent", "info", "success", "warning", "danger"],
  tone = ["accent", "info", "success", "warning", "danger"],
  backdrop = ["opaque", "blur", "transparent"];
const field = { size, disabled: false, readOnly: false, "aria-invalid": false };
const metric = { size, tone, value: 64, indeterminate: false };
const card = { tone: ["default", "muted", "info", "success", "warning", "danger"] };
type Options = Record<string, string[] | boolean | number>;
const configs: Record<string, Options> = {
  DropdownMenu: { modal: false, disabled: false },
  DropdownMenuSub: { modal: false, disabled: false },
  ContextMenu: { modal: false, disabled: false },
  ContextMenuSub: { modal: false, disabled: false },
  Sparkline: { tone, fill: true, smooth: true },
  SpanWaterfall: { totalDuration: 90 },
  FileDropzone: { disabled: false, multiple: true },
  HoverCard: { openDelay: 80 },
  SegmentedControl: { size, fullWidth: false, disabled: false },
  ThinkingIndicator: { variant: ["shimmer", "dots", "pulse", "bars"], size: ["md", "sm"] },
  CodeBlock: { showLineNumbers: true },
  StatusPill: { tone: [...tone, "default"], size: ["md", "sm"], pulse: true },
  Timeline: {
    status: ["active", "pending", "done", "warning", "error"],
    collapsible: true,
    defaultOpen: true,
  },
  Reasoning: { streaming: true, defaultOpen: true },
  StatCard: { size, tone: ["success", "neutral", "warning", "danger"] },
  TextDiff: { mode: ["inline", "lines"], interactive: true },
  TerminalStream: { level: ["info", "success", "warning", "danger", "muted", "default"] },
  Composer: { disabled: false, readOnly: false, maxRows: 3 },
  ActionBar: { variant: ["plain", "floating"], size: ["md", "sm"] },
  ToolRail: { disabled: false },
  Tree: { disabled: false },
  Citation: { disabled: false },
  SourceStack: { max: 2 },
  Button: { variant: ["default", "primary", "danger", "ghost"], size, loading: false, disabled: false },
  IconButton: { variant: ["ghost", "default", "primary", "danger"], size, disabled: false },
  ToggleButton: {
    variant: ["default", "ghost"],
    size,
    selectionMode: ["single", "multiple"],
    orientation: ["horizontal", "vertical"],
  },
  Input: field,
  Textarea: { disabled: false, readOnly: false, "aria-invalid": false },
  Select: field,
  Switch: { size, checked: true, disabled: false },
  Checkbox: { size, checked: true, disabled: false, indeterminate: false },
  Badge: { variant, size },
  Chip: { variant, size, removable: false, disabled: false },
  Tabs: { variant: ["segmented", "underline"], size },
  Progress: metric,
  ProgressCircle: metric,
  Meter: { size, value: 78 },
  Table: {
    density: ["default", "compact", "comfortable"],
    selectionMode: ["multiple", "single", "none"],
    stickyHeader: true,
    loading: false,
    empty: false,
  },
  Dialog: { backdrop },
  Drawer: { side: ["right", "left", "bottom"], backdrop },
  Card: card,
  Surface: {
    level: ["default", "secondary", "overlay", "canvas", "transparent"],
    bordered: true,
    elevated: false,
  },
  Banner: card,
  CloseButton: { size, variant: ["ghost", "default"] },
  Code: { size, variant: ["default", "accent", "success", "info", "warning", "danger"] },
  Snippet: { size, variant: ["default", "bordered", "surface"], hideCopyButton: false },
};
const components = {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  SegmentedControl,
  SegmentedControlItem,
  ThinkingIndicator,
  CodeBlock,
  Sparkline,
  SpanWaterfall,
  FileDropzone,
  StatusPill,
  Reasoning,
  ReasoningTrigger,
  ReasoningContent,
  StatCard,
  StatCardLabel,
  StatCardValue,
  StatCardTrend,
  TextDiff,
  TerminalStream,
  TerminalStreamLine,
  Composer,
  ComposerInput,
  ActionBar,
  ToolRail,
  TreeItem,
  Timeline,
  TimelineItem,
  TimelineHeader,
  TimelineTitle,
  TimelineBody,
  Citation,
  SourceStack,
  Tree: FileTree,
  Button,
  IconButton,
  Icon,
  ToggleButtonGroup,
  ToggleButton,
  Input,
  Textarea,
  Select,
  SelectOption,
  Switch,
  Checkbox,
  Badge,
  Chip,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Progress,
  Meter,
  ProgressCircle,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerClose,
  FieldLabel,
  DrawerTitle,
  DrawerDescription,
  Card,
  Surface,
  Banner,
  CloseButton,
  Code,
  Snippet,
  Tasks,
};
type Name = keyof typeof components;
type Values = Record<string, string | boolean | number>;
type Tree = { tag: Name; props: Record<string, unknown>; children: (Tree | string)[] };
function node(tag: Name, props: Tree["props"], ...children: Tree["children"]): Tree {
  return { tag, props, children };
}
function draw(t: Tree | string, i = 0): React.ReactNode {
  if (typeof t === "string") return t;
  return createElement(
    components[t.tag] as ComponentType<Record<string, unknown>>,
    { ...t.props, key: i },
    ...t.children.map(draw),
  );
}
function print(tree: Tree | string, pad = ""): string {
  if (typeof tree === "string") return pad + tree;
  const attributes = Object.entries(tree.props).map(([k, v]) => {
    if (v === true) return k;
    if (typeof v === "string" && !v.includes("\n")) return k + "=" + JSON.stringify(v);
    const code =
      {
        icon: "Star",
        onFiles: "(files: File[]) => console.log(files)",
        onRemove: `() => console.log(${JSON.stringify(t("移除"))})`,
        ref: "el => { if (el) el.indeterminate = true }",
      }[k] ?? JSON.stringify(v);
    return k + "={" + code + "}";
  });
  const start = pad + "<" + [tree.tag, ...attributes].join(" ");
  if (!tree.children.length) return start + " />";
  return (
    start +
    ">" +
    (typeof tree.children[0] === "string"
      ? tree.children[0]
      : "\n" + tree.children.map((c) => print(c, pad + "  ")).join("\n") + "\n" + pad) +
    "</" +
    tree.tag +
    ">"
  );
}
function build(name: Name | "Table", values: Values) {
  const { indeterminate, removable, checked, ...attrs } = values;
  const props: Tree["props"] = { ...attrs };
  if (indeterminate) delete props.value;
  if (checked !== undefined) props.defaultChecked = checked;
  if (indeterminate && name === "Checkbox")
    props.ref = (el: HTMLInputElement | null) => {
      if (el) el.indeterminate = true;
    };
  if (removable) Object.assign(props, { removeLabel: t("移除"), onRemove: () => console.log(t("移除")) });
  switch (name) {
    case "DropdownMenu":
    case "DropdownMenuSub":
    case "ContextMenu":
    case "ContextMenuSub": {
      const menu = name.startsWith("Context") ? "ContextMenu" : "DropdownMenu";
      return node(
        menu,
        { modal: props.modal },
        node(
          `${menu}Trigger`,
          { asChild: true },
          node("Button", {}, menu === "ContextMenu" ? t("右键 · 更多操作") : t("点击 · 更多操作")),
        ),
        node(
          `${menu}Content`,
          {},
          node(`${menu}Item`, {}, t("收藏")),
          node(
            `${menu}Sub`,
            {},
            node(`${menu}SubTrigger`, { disabled: props.disabled }, t("移动到")),
            node(`${menu}SubContent`, {}, node(`${menu}Item`, {}, t("归档")), node(`${menu}Item`, {}, t("收件箱"))),
          ),
        ),
      );
    }
    case "Sparkline":
      return node(name, { ...props, label: t("趋势"), data: [3, 4, 2, 6, 5, 9] });
    case "SpanWaterfall":
      return node(name, {
        ...props,
        className: "w-60 max-w-full",
        items: [
          { label: t("读取"), start: 0, duration: 30 },
          { label: t("写入"), start: 30, duration: 30, tone: "info" },
        ],
      });
    case "FileDropzone":
      return node(name, { ...props, label: t("选择文件"), onFiles: (files: File[]) => console.log(files) });
    case "ThinkingIndicator":
      return node(name, props, t("生成摘要"));
    case "CodeBlock":
      return node(name, { ...props, code: "const a = 1;\nexport { a };", highlightLines: [2] });
    case "HoverCard":
      return node(
        name,
        props,
        node("HoverCardTrigger", { href: "#/components/hover-card" }, t("预览")),
        node("HoverCardContent", {}, t("摘要内容")),
      );
    case "SegmentedControl":
      return node(
        name,
        { ...props, "aria-label": t("范围"), defaultValue: "day" },
        node("SegmentedControlItem", { value: "day" }, t("日")),
        node("SegmentedControlItem", { value: "month" }, t("月")),
      );
    case "StatusPill":
      return node(name, { ...props, meta: "1.2 s" }, t("同步"));
    case "Timeline":
      return node(
        name,
        {},
        node(
          "TimelineItem",
          props,
          node("TimelineHeader", {}, node("TimelineTitle", {}, t("读取文档"))),
          node("TimelineBody", {}, t("12 份记录")),
        ),
      );
    case "Reasoning":
      return node(
        name,
        { ...props, meta: "1.2 s" },
        node("ReasoningTrigger", {}, t("分析记录")),
        node("ReasoningContent", {}, t("正在核对时间顺序。")),
      );
    case "StatCard":
      return node(
        name,
        {},
        node("StatCardLabel", {}, t("每分钟请求")),
        node("StatCardValue", { size: values.size }, "128"),
        node("StatCardTrend", { tone: values.tone }, "+12%"),
      );
    case "TextDiff":
      if (props.interactive)
        return node(name, {
          ...props,
          hunks: [{ id: "days", before: t("保留 7 天"), after: t("保留 30 天") }],
          acceptLabel: t("接受"),
          rejectLabel: t("拒绝"),
          acceptedLabel: t("已接受"),
          rejectedLabel: t("已拒绝"),
        });
      return node(name, { ...props, before: t("保留 7 天"), after: t("保留 30 天") });
    case "TerminalStream":
      return node(
        name,
        { header: t("同步日志") },
        node("TerminalStreamLine", props, "[" + values.level + "] cache.log"),
      );
    case "Composer":
      return node(
        name,
        {},
        node("ComposerInput", {
          ...props,
          "aria-label": t("消息"),
          defaultValue: t("第一行\n第二行\n第三行\n第四行"),
        }),
      );
    case "ActionBar":
    case "ToolRail":
      return node(
        name,
        { "aria-label": t("文档操作"), ...(name === "ActionBar" ? props : {}) },
        node("Button", { size: "sm", variant: "ghost" }, t("查看")),
        node("Button", { size: "sm", variant: "ghost", ...(name === "ToolRail" ? props : {}) }, t("编辑")),
      );
    case "Tree":
      return node(
        name,
        { "aria-label": t("目录"), defaultExpandedKeys: ["docs"] },
        node(
          "TreeItem",
          { value: "docs", label: t("文档") },
          node("TreeItem", { ...props, value: "draft", label: t("草稿") }),
        ),
      );
    case "Citation":
      return node(name, {
        ...props,
        label: "[1]",
        title: "HTML",
        href: "https://developer.mozilla.org/",
        excerpt: t("查看元素参考。"),
      });
    case "SourceStack":
      return node(name, {
        ...props,
        label: t("3 个来源"),
        items: [{ label: t("文档") }, { label: t("手册") }, { label: t("指南") }],
      });
    case "Table":
      return node("Tasks", props);
    case "Button":
      return node(name, props, t("保存修改"));
    case "IconButton":
      return node(name, { ...props, label: t("收藏") }, node("Icon", { icon: Star }));
    case "ToggleButton":
      return node(
        "ToggleButtonGroup",
        { ...props, "aria-label": t("排列") },
        node(name, { value: "list" }, t("列表")),
        node(name, { value: "grid" }, t("网格")),
      );
    case "Input":
    case "Textarea":
      return node(name, { ...props, "aria-label": t("名称"), defaultValue: t("设计清单") });
    case "Select":
      return node(
        name,
        { ...props, "aria-label": t("周期") },
        node("SelectOption", { value: "day" }, t("每天")),
        node("SelectOption", { value: "week" }, t("每周")),
      );
    case "Switch":
    case "Checkbox":
      return node(name, { ...props, "aria-label": t("自动同步") });
    case "Badge":
    case "Chip":
      return node(name, props, t("进行中"));
    case "Tabs":
      return node(
        name,
        { ...props, defaultValue: "a" },
        node(
          "TabsList",
          { "aria-label": t("视图") },
          node("TabsTrigger", { value: "a" }, t("动态")),
          node("TabsTrigger", { value: "b" }, t("评论")),
        ),
        node("TabsContent", { value: "a" }, t("已更新标题")),
        node("TabsContent", { value: "b" }, t("暂无评论")),
      );
    case "Progress":
    case "Meter":
    case "ProgressCircle":
      return node(name, { ...props, "aria-label": t("同步") });
    case "Drawer":
      return node(
        name,
        {},
        node("DrawerTrigger", { asChild: true }, node("Button", {}, t("打开面板"))),
        node(
          "DrawerContent",
          {
            ...props,
            closeLabel: t("关闭"),
            ...(props.side === "bottom" && { className: "mx-auto max-w-160" }),
          },
          node(
            "DrawerHeader",
            {},
            node("DrawerTitle", {}, t("工作区设置")),
            node("DrawerDescription", {}, t("更新所有成员可见的名称和简介。")),
          ),
          node(
            "DrawerBody",
            { className: "grid content-start gap-2" },
            node("FieldLabel", { htmlFor: "workspace-name" }, t("工作区名称")),
            node("Input", { id: "workspace-name", defaultValue: t("设计团队"), className: "w-full" }),
            node("FieldLabel", { htmlFor: "workspace-description", className: "mt-2" }, t("简介")),
            node("Textarea", {
              id: "workspace-description",
              defaultValue: t("共享设计资源与项目进度"),
              className: "w-full",
            }),
          ),
          node(
            "DrawerFooter",
            {},
            node("DrawerClose", { asChild: true }, node("Button", {}, t("取消"))),
            node("DrawerClose", { asChild: true }, node("Button", { variant: "primary" }, t("保存"))),
          ),
        ),
      );
    case "Dialog":
      return node(
        name,
        {},
        node(`${name}Trigger`, { asChild: true }, node("Button", {}, t("打开面板"))),
        node(
          `${name}Content`,
          { ...props, closeLabel: t("关闭") },
          node(`${name}Title`, {}, t("工作区")),
          node(`${name}Description`, {}, t("查看工作区配置。")),
        ),
      );
    case "Banner":
      return node(name, { ...props, title: t("同步状态"), description: t("上次更新于 10:24") });
    case "CloseButton":
      return node(name, { ...props, label: t("关闭") });
    case "Snippet":
      return node(name, { ...props, code: "npm run build", copyLabel: t("复制"), copiedLabel: t("已复制") });
    default:
      return node(name, { ...props, className: "p-4" }, t("工作区"));
  }
}
export function Playground({ name }: { name: string }) {
  const config = configs[name];
  const [state, set] = useState<Values>({});
  if (!config) return null;
  const values = Object.fromEntries(
    Object.entries(config).map(([key, v]) => [key, state[key] ?? (Array.isArray(v) ? v[0]! : v)]),
  );
  const tree = build(name as Name, values);
  function change(k: string, v: string | number | boolean) {
    set({ ...state, [k]: v });
  }
  return (
    <>
      <h2>Props Playground</h2>
      <Card className="overflow-hidden p-0">
        <div className="grid md:grid-cols-3">
          <div
            key={JSON.stringify(values)}
            className="flex min-h-44 min-w-0 items-center justify-center overflow-auto p-4 md:col-span-2"
          >
            <div
              className={
                ["Table", "Progress", "Meter", "Composer"].includes(name) ? "w-full min-w-0" : "max-w-full"
              }
            >
              {draw(tree)}
            </div>
          </div>
          <div className="grid content-center gap-3 border-line bg-surface p-4 text-md md:border-l">
            {Object.entries(config).map(([key, v]) => (
              <div key={key} className="flex flex-wrap items-center justify-between gap-1">
                <code>{key}</code>
                {Array.isArray(v) ? (
                  <Select
                    aria-label={key}
                    size="sm"
                    value={String(values[key])}
                    onChange={(e) => change(key, e.target.value)}
                  >
                    {v.map((opt) => (
                      <SelectOption key={opt} value={opt}>
                        {opt}
                      </SelectOption>
                    ))}
                  </Select>
                ) : typeof v === "boolean" ? (
                  <Switch aria-label={key} checked={!!values[key]} onCheckedChange={(x) => change(key, x)} />
                ) : (
                  <>
                    <span>{values[key]}</span>
                    <Slider
                      aria-label={key}
                      min={key === "maxRows" ? 1 : 0}
                      max={key === "maxRows" ? 8 : key === "max" ? 3 : 100}
                      value={[Number(values[key])]}
                      onValueChange={(x) => change(key, x[0]!)}
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
        <SourceCode
          code={
            name === "Table"
              ? `export default function Demo() {
  return ${print(tree)};
}

${tableSource.replace("export default function Example", "function Tasks")}`
              : (name === "IconButton" ? 'import { Star } from "lucide-react";\n' : "") + print(tree)
          }
        />
      </Card>
    </>
  );
}
