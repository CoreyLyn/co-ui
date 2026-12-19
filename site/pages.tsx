import { useState, type ComponentType } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Copy as CopyIcon,
  Layers,
  SlidersHorizontal,
  CalendarDays,
  CodeXml,
  Eye,
} from "lucide-react";
import {
  Icon,
  IconButton,
  Button,
  Card,
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
  toast,
  PageTitle,
  Link,
  Badge,
  Avatar,
  AvatarGroup,
  Progress,
  SearchField,
  Input,
  Select,
  SelectOption,
  Switch,
  Slider,
  Calendar,
  Chip,
  Checkbox,
  Field,
} from "../src";
import { catalog, byGroup } from "./catalog";
import llms from "../llms.txt?raw";
import theme from "../src/theme.css?raw";

const install = 'npm install "github:CoreyLyn/co-ui#v0.4.0"';
const heading = "mb-4 mt-8 text-xl font-semibold";
const examples = import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" });
const sources = import.meta.glob<string>("./examples/*.tsx", {
  query: "?raw",
  eager: true,
  import: "default",
});
async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast("已复制");
  } catch {
    toast("无法访问剪贴板，请手动复制");
  }
}
function Copy({ value, label = "复制代码" }: { value: string; label?: string }) {
  return (
    <IconButton label={label} onClick={() => copy(value)}>
      <Icon icon={CopyIcon} />
    </IconButton>
  );
}
function Code({ value }: { value: string }) {
  return (
    <div className="flex min-w-0 items-start justify-between gap-3 rounded-xl border border-line bg-surface p-2 pl-4">
      <pre tabIndex={0} className="min-w-0 whitespace-pre-wrap wrap-anywhere py-1 text-md">
        <code>{value}</code>
      </pre>
      <Copy value={value} />
    </div>
  );
}
export function Index({ embedded = false }: { embedded?: boolean }) {
  const Title = embedded ? "h2" : "h1";
  const GroupTitle = embedded ? "h3" : "h2";
  return (
    <section>
      <Title className={embedded ? heading : "mb-5 text-2xl font-semibold"}>
        全部组件 <Badge variant="muted">{catalog.length}</Badge>
      </Title>
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(byGroup(catalog)).map(([group, items]) => (
          <Card key={group} className="p-5">
            <GroupTitle className="mb-3 font-semibold">{group}</GroupTitle>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-md">
              {items?.map((p) => (
                <Link key={p.slug} href={"#/components/" + p.slug} variant="muted">
                  {p.name}
                </Link>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
function Workspace() {
  const [query, filter] = useState("");
  const tasks = ["整理用户反馈", "确认页面结构", "校对交互文案", "检查深色模式"];
  const [done, mark] = useState(() => tasks.map((_, i) => i < 2));
  const [reminder, setReminder] = useState("设计评审");
  const [frequency, setFrequency] = useState("weekly");
  const [notifications, setNotifications] = useState(true);
  const [amount, setVolume] = useState(75);
  function applySettings() {
    const repeat = frequency === "weekly" ? "每周" : "每天";
    const status = notifications ? "开启" : "关闭";
    toast(`已应用 ${reminder.trim() || "未命名提醒"} · ${repeat} · 桌面通知${status} · 音量 ${amount}%`);
  }
  const percent = Math.round((done.filter(Boolean).length * 100) / tasks.length);
  return (
    <div className="flex flex-wrap gap-3 rounded-2xl border border-line bg-surface p-3">
      <Card className="flex min-w-0 grow basis-76 flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold">
            <Icon icon={Layers} />
            迭代计划
          </h3>
          <AvatarGroup>
            {["林", "周", "何"].map((name, i) => (
              <Avatar
                key={name}
                size="sm"
                alt={name}
                fallback={name}
                className={
                  [
                    "bg-info-soft text-info",
                    "bg-success-soft text-success",
                    "bg-accent-soft text-accent-strong",
                  ][i]
                }
              />
            ))}
          </AvatarGroup>
        </div>
        <div>
          <p className="mb-2 flex justify-between text-md text-fg-muted">
            完成进度<span>{percent}%</span>
          </p>
          <Progress aria-label="完成进度" value={percent} />
        </div>
        <Tabs defaultValue="all">
          <TabsList aria-label="任务筛选" className="mb-3 text-md">
            <TabsTrigger value="all">全部任务</TabsTrigger>
            <TabsTrigger value="todo">待处理</TabsTrigger>
          </TabsList>
          <SearchField
            className="w-full"
            aria-label="搜索任务"
            clearLabel="清空搜索"
            placeholder="搜索任务…"
            value={query}
            onValueChange={filter}
          />
          {["all", "todo"].map((key) => {
            const rows = tasks.map((task, i) =>
              task.includes(query) && (key === "all" || !done[i]) ? (
                <label
                  key={task}
                  className="flex h-10 items-center gap-2 border-b border-line text-md last:border-0"
                >
                  <Checkbox checked={done[i]} onChange={() => mark(done.map((v, j) => (i === j ? !v : v)))} />
                  <span className={done[i] ? "text-fg-muted line-through" : ""}>{task}</span>
                  <Chip className="ml-auto" variant={done[i] ? "success" : "accent"}>
                    {done[i] ? "完成" : "待办"}
                  </Chip>
                </label>
              ) : null,
            );
            return (
              <TabsContent key={key} value={key}>
                {rows.some(Boolean) ? rows : "没有匹配的任务"}
              </TabsContent>
            );
          })}
        </Tabs>
      </Card>
      <Card className="flex min-w-0 grow basis-54 flex-col gap-4 p-4">
        <h3 className="flex items-center gap-2 font-semibold">
          <Icon icon={SlidersHorizontal} />
          提醒设置
        </h3>
        <Field label="提醒名称">
          {(control) => (
            <Input className="w-full" {...control} value={reminder} onChange={(e) => setReminder(e.target.value)} />
          )}
        </Field>
        <Field label="重复频率">
          {(control) => (
            <Select
              className="w-full"
              wrapperClassName="w-full"
              {...control}
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <SelectOption value="weekly">每周</SelectOption>
              <SelectOption value="daily">每天</SelectOption>
            </Select>
          )}
        </Field>
        <label className="flex justify-between">
          桌面通知
          <Switch checked={notifications} onCheckedChange={setNotifications} />
        </label>
        <div>
          <div className="mb-2 flex justify-between">
            音量<span className="text-fg-muted">{amount}%</span>
          </div>
          <Slider
            className="w-full"
            aria-label="音量"
            value={[amount]}
            onValueChange={(v) => setVolume(v[0]!)}
          />
        </div>
        <Button className="mt-auto" variant="primary" onClick={applySettings}>
          应用设置
        </Button>
      </Card>
      <Card className="flex min-w-0 grow flex-col gap-3 overflow-auto p-4">
        <h3 className="flex items-center gap-2 font-semibold">
          <Icon icon={CalendarDays} />
          排期日历
        </h3>
        <Calendar
          locale="zh-CN"
          className="mx-auto border-0 p-0"
          previousMonthLabel="上个月"
          nextMonthLabel="下个月"
          defaultValue="2026-12-16"
        />
      </Card>
    </div>
  );
}
export function Home() {
  return (
    <>
      <PageTitle>co-ui 组件库</PageTitle>
      <p className="mt-2 mb-5 text-lg text-fg-muted">
        为高密度桌面工作台打造的 React 19 组件，内置双主题与键盘交互。
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Code value={install} />
        <Button asChild variant="primary">
          <a href="#/components">
            浏览组件
            <Icon icon={ArrowRight} />
          </a>
        </Button>
        <Button asChild>
          <a href="#/tokens">设计 Token</a>
        </Button>
      </div>
      <h2 className={heading}>实时工作台</h2>
      <Workspace />
      <Index embedded />
    </>
  );
}
export function Detail({ item }: { item: (typeof catalog)[number] }) {
  const path = "./examples/" + item.name + ".tsx";
  const Preview = examples[path]!;
  const code = sources[path]!.replace('"../../src"', '"co-ui"').trim();
  const statement =
    item.name === "Toast"
      ? 'import { Toaster, toast } from "co-ui";'
      : code.slice(0, code.indexOf(";") + 1);
  const index = catalog.indexOf(item);
  return (
    <>
      <Breadcrumb aria-label="文档路径">
        <BreadcrumbItem>
          <BreadcrumbLink href="#/components">全部组件</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{item.group}</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>
      <div className="mt-4 flex items-center gap-3">
        <PageTitle>{item.name}</PageTitle>
        <Badge variant="muted">{item.title}</Badge>
      </div>
      <p className="mb-5 mt-2 text-fg-muted">{item.description}</p>
      <Code value={statement} />
      {code.includes("toast(") && (
        <div className="mt-4 grid gap-2">
          <p className="text-md text-fg-muted">要显示提示，请从 co-ui 导入 Toaster，在应用根部挂载一次。</p>
          <Code value={'<Toaster label="通知" />'} />
        </div>
      )}
      {(item.name === "Chip" || item.name === "Badge") && (
        <p className="mt-3 text-md text-fg-muted">示例中的警告色由 className 设置，使用现有的警告色工具类。</p>
      )}
      <Card className="mt-5 overflow-hidden p-0">
        <h2 className="sr-only">{item.name} 交互示例</h2>
        <Tabs defaultValue="preview">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <TabsList aria-label="示例视图">
              {[
                ["preview", "预览"],
                ["code", "代码"],
              ].map(([key, title]) => (
                <TabsTrigger key={key} value={key!} className="flex items-center gap-2 text-md">
                  <Icon icon={key === "preview" ? Eye : CodeXml} />
                  {title}
                </TabsTrigger>
              ))}
            </TabsList>
            <Copy value={code} label="复制示例代码" />
          </div>
          <TabsContent
            value="preview"
            className="m-0 flex min-h-42 items-center justify-center overflow-auto p-2 md:p-6"
          >
            <div className={item.name === "Combobox" ? "max-w-full pb-32" : "max-w-full"}>
              <Preview />
            </div>
          </TabsContent>
          <TabsContent value="code" className="m-0">
            <pre tabIndex={0} className="whitespace-pre-wrap wrap-anywhere bg-surface p-5 text-md">
              <code>{code}</code>
            </pre>
          </TabsContent>
        </Tabs>
      </Card>
      <h2 className={heading}>
        Props <span className="ml-1 text-md font-normal text-fg-muted">API 速查</span>
      </h2>
      <dl className="grid gap-3 md:hidden">
        {item.props.map(([name, type, value, desc]) => (
          <div key={name} className="grid gap-1 rounded-lg border border-line p-3 text-md wrap-anywhere">
            <dt className="font-medium text-accent-strong">{name}</dt>
            <dd className="text-fg-muted">{type}</dd>
            <dd>{desc}</dd>
            {value && value !== "—" && (
              <dd className="text-sm text-fg-muted">{value.includes("必填") ? value : "默认值 " + value}</dd>
            )}
          </div>
        ))}
      </dl>
      <div className="hidden overflow-hidden rounded-xl border border-line md:block">
        <Table>
          <TableHeader>
            <TableRow>
              {["属性", "类型", "默认值", "说明"].map((h) => (
                <TableHead key={h} scope="col">
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {item.props.map(([name, type, value, desc]) => (
              <TableRow key={name}>
                <TableCell className="whitespace-normal wrap-anywhere text-accent-strong">{name}</TableCell>
                <TableCell className="whitespace-normal wrap-anywhere text-sm">{type}</TableCell>
                <TableCell>{value}</TableCell>
                <TableCell className="whitespace-normal">{desc}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <nav
        aria-label="组件翻页"
        className="mt-8 flex justify-between gap-3 border-t border-line pt-5 text-md"
      >
        {[-1, 1].map((n) => {
          const p = catalog.at((index + n) % catalog.length)!;
          return (
            <Link key={n} href={"#/components/" + p.slug} className="flex items-center gap-2">
              {n < 0 ? (
                <>
                  <Icon icon={ArrowLeft} />
                  上一项 · {p.name}
                </>
              ) : (
                <>
                  下一项 · {p.name}
                  <Icon icon={ArrowRight} />
                </>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
const colors = Object.fromEntries(
  Array.from(theme.matchAll(/(--color-[\w-]+): (light-dark\(.+\));/g), (m) => [m[1]!, m[2]!]),
);
const palette = (base: string, soft: string, strong: string) => ({
  "--color-accent": base,
  "--color-accent-soft": soft,
  "--color-accent-strong": strong,
  "--color-accent-fg": colors["--color-accent-fg"]!,
});
export const accents = {
  "梅红 Plum": palette(
    colors["--color-accent"]!,
    colors["--color-accent-soft"]!,
    colors["--color-accent-strong"]!,
  ),
  "海洋蓝 Blue": palette("light-dark(#285f99, #89bff5)", "var(--color-info-soft)", "var(--color-info)"),
  "森林绿 Green": palette(
    "light-dark(#266542, #82c99c)",
    "var(--color-success-soft)",
    "var(--color-success)",
  ),
  "琥珀金 Amber": palette(
    "light-dark(#855609, #edbd67)",
    "var(--color-warning-soft)",
    "var(--color-badge-fg)",
  ),
};
export function Tokens() {
  return (
    <>
      <PageTitle>设计 Token</PageTitle>
      <p className="mt-2 text-fg-muted">切换主题查看颜色变化，点击色卡复制 CSS 变量名。</p>
      <h2 className={heading}>
        语义色 <Badge variant="muted">{Object.keys(colors).length}</Badge>
      </h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {Object.keys(colors).map((key) => (
          <button
            key={key}
            onClick={() => copy(key)}
            className="cursor-pointer overflow-hidden rounded-xl border border-line text-left hover:border-accent"
          >
            <span
              className="block h-12 border-b border-line"
              style={{ backgroundColor: "var(" + key + ")" }}
            />
            <span className="flex flex-wrap items-center justify-between px-2 py-2 text-sm wrap-anywhere">
              {key.slice(8)}
              <Icon className="text-fg-muted" icon={CopyIcon} />
            </span>
          </button>
        ))}
      </div>
      <h2 className={heading}>字号</h2>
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
      <h2 className={heading}>圆角</h2>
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
      <h2 className={heading}>间距</h2>
      {[1, 2, 3, 4, 6, 8, 12, 16, 24, 32].map((n) => (
        <div key={n} className="flex items-center py-1">
          <code className="w-32 text-sm">
            p-{n} · {4 * n}px
          </code>
          <div className="h-3 rounded-sm bg-accent" style={{ width: "calc(var(--spacing) * " + n + ")" }} />
        </div>
      ))}
      <h2 className={heading}>阴影</h2>
      <Card className="mb-8 w-fit p-6 shadow-overlay">shadow-overlay</Card>
    </>
  );
}
export function Guide({ ai }: { ai: boolean }) {
  if (ai)
    return (
      <>
        <PageTitle>AI 协作</PageTitle>
        <p className="my-4 text-fg-muted">
          将包根目录的 llms.txt 提供给编码助手，配合 dist/index.d.ts 查询组件签名。
        </p>
        <Code value={llms} />
      </>
    );
  return (
    <>
      <PageTitle>安装与接入</PageTitle>
      <h2 className={heading}>1 · 安装依赖</h2>
      <p className="mb-3">准备 Node.js 24 或更高版本、React 19、React DOM 19、lucide-react 1 及以上版本，并启用 Tailwind CSS v4。</p>
      <Code value={install} />
      <h2 className={heading}>2 · 引入主题</h2>
      <p className="mb-3">
        在应用入口导入以下 CSS。按样式文件位置调整 @source 路径。主题会清空默认调色板和尺寸。
      </p>
      <Code
        value={'@import "tailwindcss";\n@import "co-ui/theme.css";\n@source "../node_modules/co-ui/dist";'}
      />
      <h2 className={heading}>3 · 使用组件</h2>
      <Code
        value={
          'import { Button } from "co-ui";\n\nexport function Save() {\n  return <Button variant="primary">保存</Button>;\n}'
        }
      />
      <h2 className={heading}>4 · 切换主题</h2>
      <p className="mb-3">
        默认跟随系统。设置 data-theme 为 light 或 dark 可指定主题，删除属性恢复跟随系统。
      </p>
      <Code value={'document.documentElement.dataset.theme = "dark";'} />
      <h2 className={heading}>5 · 自定义强调色</h2>
      <p className="mb-3">在样式入口末尾添加覆盖。除强调色系列和必要的字体外，保留其余设计值。</p>
      <Code
        value={
          ":root {\n" +
          Object.entries(accents["海洋蓝 Blue"])
            .map(([key, value]) => "  " + key + ": " + value + ";")
            .join("\n") +
          "\n}"
        }
      />
    </>
  );
}
