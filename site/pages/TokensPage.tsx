import { ScrollableTabsList } from "../components/ScrollableTabsList";
import {
  PageTitle,
  Surface,
  Button,
  IconButton,
  Icon,
  Input,
  Select,
  SelectOption,
  Switch,
  Checkbox,
  Badge,
  Chip,
  Progress,
  Meter,
  ProgressCircle,
  Snippet,
  Card,
  Tabs,
  TabsTrigger,
  TabsContent,
} from "../../src";
import { Copy, Check, Plus } from "lucide-react";
import { ThemeControls } from "../components/ThemeControls";
import { CodeBlock } from "../components/CodeBlock";
import { useCopy } from "../components/CopyButton";
import { useTheme, generateThemeCss } from "../theme-state";
import { colors, tokens } from "../data/generated-api";
import { byGroup } from "../data/catalog";
import Toggle from "../examples/ToggleButton";
import theme from "../../src/theme.css?raw";
function Swatch({ color }: { color: (typeof colors)[number] }) {
  const { copy, message } = useCopy(color.key, 1500);
  return (
    <button
      className="overflow-hidden rounded-lg border border-line text-left hover:border-accent"
      onClick={copy}
    >
      <span className="block h-12 border-b border-line" style={{ background: "var(" + color.key + ")" }} />
      <span className="grid gap-1 p-3 font-mono text-sm wrap-anywhere">
        <span className="flex justify-between font-semibold">
          {color.key.slice(8)}
          <Icon icon={message ? Check : Copy} className={message ? "text-success" : "text-fg-muted"} />
        </span>
        <span aria-live="polite">{message}</span>
        <span className="text-fg-muted">浅 {color.light}</span>
        <span className="text-fg-muted">深 {color.dark}</span>
      </span>
    </button>
  );
}
const groups = byGroup(
  colors.map((c) => ({
    ...c,
    group: /overlay|shadow|backdrop/.test(c.key)
      ? "浮层与阴影"
      : /accent/.test(c.key)
        ? "强调色"
        : /border|color-line/.test(c.key)
          ? "边框与分割线"
          : /color-fg/.test(c.key)
            ? "文本层级"
            : /surface|canvas|field|hover|selected/.test(c.key)
              ? "画布与表面"
              : "状态语义色",
  })),
);
export function Tokens() {
  const { state } = useTheme();
  return (
    <>
      <PageTitle>设计 Token 与主题定制</PageTitle>
      <p className="my-4 text-fg-muted">
        在本站实时预览。应用接入时仅覆盖强调色与必要字体，密度通过 data-density 切换。
      </p>
      <div className="grid gap-4 md:grid-cols-5">
        <Surface bordered className="min-w-0 p-5 md:col-span-2">
          <ThemeControls full />
        </Surface>
        <Surface bordered level="secondary" className="grid min-w-0 content-center gap-5 p-5 md:col-span-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary">创建</Button>
            <Button>保存</Button>
            <Button variant="ghost">取消</Button>
            <Button variant="danger">删除</Button>
            <IconButton label="添加">
              <Icon icon={Plus} />
            </IconButton>
            <Toggle />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Input aria-label="标题" placeholder="输入标题" className="w-32" />
            <Select aria-label="周期">
              <SelectOption>每周</SelectOption>
              <SelectOption>每月</SelectOption>
            </Select>
            <label className="inline-flex items-center gap-2">
              <Switch defaultChecked /> 同步
            </label>
            <label className="inline-flex items-center gap-2">
              <Checkbox defaultChecked /> 通知
            </label>
          </div>
          <Tabs variant="underline" defaultValue="badge">
            <ScrollableTabsList aria-label="标签预览">
              <TabsTrigger value="badge">徽标</TabsTrigger>
              <TabsTrigger value="chip">标签</TabsTrigger>
            </ScrollableTabsList>
            {(["badge", "chip"] as const).map((t) => {
              const Tag = t === "badge" ? Badge : Chip;
              return (
                <TabsContent value={t} key={t} className="flex flex-wrap gap-2">
                  {(["default", "muted", "accent", "info", "success", "warning", "danger"] as const).map(
                    (v, i) => (
                      <Tag key={v} variant={v}>
                        {["默认", "次要", "强调", "信息", "完成", "警告", "错误"][i]}
                      </Tag>
                    ),
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
          <Surface className="grid items-center gap-3 p-4">
            <div className="flex items-center gap-4">
              <ProgressCircle aria-label="构建" value={68} />
              <div className="grid flex-1 gap-3">
                <Progress value={68} aria-label="同步" />
                <Meter value={78} aria-label="存储" />
              </div>
            </div>
            <Snippet code="npm run build" copyLabel="复制" copiedLabel="已复制" />
          </Surface>
        </Surface>
      </div>
      <h2>导出主题</h2>
      <CodeBlock code={generateThemeCss(state)} language="css" filename="theme.css" />
      <h2>语义色 · {colors.length}</h2>
      {Object.entries(groups).map(([title, list]) => (
        <section className="mb-5" key={title}>
          <h3 className="mb-3">
            {title} <Badge variant="muted">{list.length}</Badge>
          </h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {list.map((color) => (
              <Swatch key={color.key} color={color} />
            ))}
          </div>
        </section>
      ))}
      <h2>字号</h2>
      <Card>
        {Array.from(theme.matchAll(/--text-(\w+): (\d+px);/g), ([, size, px]) => (
          <div key={size} className="flex items-center gap-3 border-b border-line py-2 last:border-0">
            <code className="w-36 shrink-0 text-md text-fg-muted">
              text-{size} · {px}
            </code>
            <span style={{ fontSize: "var(--text-" + size + ")" }}>工作台预览 Aa 0123</span>
          </div>
        ))}
      </Card>
      <h2>圆角</h2>
      <div className="flex flex-wrap gap-5">
        {Array.from(theme.matchAll(/--radius-(\w+): (\d+px);/g), ([, name, px]) => (
          <div key={name} className="text-center text-sm">
            <div
              className="mb-2 size-16 border border-accent bg-accent-soft"
              style={{ borderRadius: "var(--radius-" + name + ")" }}
            />
            {name} · {px}
          </div>
        ))}
      </div>
      <h2>间距</h2>
      {[1, 2, 3, 4, 6, 8, 12, 16, 24, 32].map((n) => (
        <div key={n} className="flex items-center py-1">
          <code className="w-32 text-sm">
            p-{n} · {(state.density === "compact" ? 3.5 : state.density === "comfortable" ? 4.5 : 4) * n}px
          </code>
          <div className="h-3 rounded-sm bg-accent" style={{ width: "calc(var(--spacing) * " + n + ")" }} />
        </div>
      ))}
      <h2>阴影</h2>
      <div className="flex flex-wrap gap-6">
        {["surface", "overlay", "dialog"].map((v) => (
          <Card key={v} className="p-6" style={{ boxShadow: "var(--shadow-" + v + ")" }}>
            shadow-{v}
          </Card>
        ))}
      </div>
      <h2>动效与层级</h2>
      <dl>
        {Object.entries(tokens)
          .filter(([k]) => /^--(duration|ease|z)-/.test(k))
          .map(([k, v]) => (
            <div className="flex flex-wrap justify-between gap-2 border-b border-line py-2 font-mono" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>
    </>
  );
}
