import { t } from "../i18n";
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
import { samples } from "../i18n/samples";
import theme from "../../src/theme.css?raw";
const Toggle = samples["../examples/ToggleButton.tsx"]!.default;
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
        <span className="text-fg-muted">{t("浅")} {color.light}</span>
        <span className="text-fg-muted">{t("深")} {color.dark}</span>
      </span>
    </button>
  );
}
const groups = byGroup(
  colors.map((c) => ({
    ...c,
    group: /overlay|shadow|backdrop/.test(c.key)
      ? t("浮层与阴影")
      : /accent/.test(c.key)
        ? t("强调色")
        : /border|color-line/.test(c.key)
          ? t("边框与分割线")
          : /color-fg/.test(c.key)
            ? t("文本层级")
            : /surface|canvas|field|hover|selected/.test(c.key)
              ? t("画布与表面")
              : t("状态语义色"),
  })),
);
export function Tokens() {
  const { state } = useTheme();
  return (
    <>
      <PageTitle>{t("设计 Token 与主题定制")}</PageTitle>
      <p className="my-4 text-fg-muted">
        {t("在本站实时预览。应用接入时仅覆盖强调色与必要字体，密度通过 data-density 切换。")}
      </p>
      <div className="flex flex-wrap gap-4">
        <Surface bordered className="min-w-0 grow basis-64 p-5">
          <ThemeControls full />
        </Surface>
        <Surface bordered level="secondary" className="grid min-w-0 grow basis-96 content-center gap-5 p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary">{t("创建")}</Button>
            <Button>{t("保存")}</Button>
            <Button variant="ghost">{t("取消")}</Button>
            <Button variant="danger">{t("删除")}</Button>
            <IconButton label={t("添加")}>
              <Icon icon={Plus} />
            </IconButton>
            <Toggle />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Input aria-label={t("标题")} placeholder={t("输入标题")} className="w-32" />
            <Select aria-label={t("周期")}>
              <SelectOption>{t("每周")}</SelectOption>
              <SelectOption>{t("每月")}</SelectOption>
            </Select>
            <label className="inline-flex items-center gap-2">
              <Switch defaultChecked /> {t("同步")}
            </label>
            <label className="inline-flex items-center gap-2">
              <Checkbox defaultChecked /> {t("通知")}
            </label>
          </div>
          <Tabs variant="underline" defaultValue="badge">
            <ScrollableTabsList aria-label={t("标签预览")}>
              <TabsTrigger value="badge">{t("徽标")}</TabsTrigger>
              <TabsTrigger value="chip">{t("标签")}</TabsTrigger>
            </ScrollableTabsList>
            {(["badge", "chip"] as const).map((tab) => {
              const Tag = tab === "badge" ? Badge : Chip;
              return (
                <TabsContent value={tab} key={tab} className="flex flex-wrap gap-2">
                  {(["default", "muted", "accent", "info", "success", "warning", "danger"] as const).map(
                    (v, i) => (
                      <Tag key={v} variant={v}>
                        {[t("默认"), t("次要"), t("强调"), t("信息"), t("完成"), t("警告"), t("错误")][i]}
                      </Tag>
                    ),
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
          <Surface className="grid items-center gap-3 p-4">
            <div className="flex items-center gap-4">
              <ProgressCircle aria-label={t("构建")} value={68} />
              <div className="grid flex-1 gap-3">
                <Progress value={68} aria-label={t("同步")} />
                <Meter value={78} aria-label={t("存储")} />
              </div>
            </div>
            <Snippet code="npm run build" copyLabel={t("复制")} copiedLabel={t("已复制")} />
          </Surface>
        </Surface>
      </div>
      <h2>{t("导出主题")}</h2>
      <CodeBlock code={generateThemeCss(state)} language="css" filename="theme.css" />
      <h2>{t("语义色 ·")} {colors.length}</h2>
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
      <h2>{t("字号")}</h2>
      <Card>
        {Array.from(theme.matchAll(/--text-(\w+): (\d+px);/g), ([, size, px]) => (
          <div key={size} className="flex items-center gap-3 border-b border-line py-2 last:border-0">
            <code className="w-36 shrink-0 text-md text-fg-muted">
              text-{size} · {px}
            </code>
            <span style={{ fontSize: "var(--text-" + size + ")" }}>{t("工作台预览 Aa 0123")}</span>
          </div>
        ))}
      </Card>
      <h2>{t("圆角")}</h2>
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
      <h2>{t("间距")}</h2>
      {[1, 2, 3, 4, 6, 8, 12, 16, 24, 32].map((n) => (
        <div key={n} className="flex items-center py-1">
          <code className="w-32 text-sm">
            p-{n} · {(state.density === "compact" ? 3.5 : state.density === "comfortable" ? 4.5 : 4) * n}px
          </code>
          <div className="h-3 rounded-sm bg-accent" style={{ width: "calc(var(--spacing) * " + n + ")" }} />
        </div>
      ))}
      <h2>{t("阴影")}</h2>
      <div className="flex flex-wrap gap-6">
        {["surface", "overlay", "dialog"].map((v) => (
          <Card key={v} className="p-6" style={{ boxShadow: "var(--shadow-" + v + ")" }}>
            shadow-{v}
          </Card>
        ))}
      </div>
      <h2>{t("动效与层级")}</h2>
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
