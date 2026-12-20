import { ScrollableTabsList } from "../components/ScrollableTabsList";
import { useState } from "react";
import { Bell, PanelsTopLeft, Layers, SlidersHorizontal, Keyboard, Bot, ArrowRight } from "lucide-react";
import {
  PageTitle,
  Surface,
  Snippet,
  Button,
  Icon,
  IconButton,
  BadgeAnchor,
  Popover,
  PopoverTrigger,
  PopoverContent,
  ToggleButtonGroup,
  ToggleButton,
  Tabs,
  TabsTrigger,
  TabsContent,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogClose,
  DialogFooter,
  toast,
  Switch,
  Slider,
  Meter,
  ProgressCircle,
} from "../../src";
import { catalog } from "../data/catalog";
import { patterns } from "../data/patterns";
import { devDependencies, version } from "../../package.json";
import { ThemeControls } from "../components/ThemeControls";
import { Grid } from "./ComponentsIndexPage";
import Tasks from "../examples/Table";
export const install = `npm install "github:CoreyLyn/co-ui#v${version}"`;
function Desk() {
  const [compact, set] = useState(false),
    [progress, report] = useState(33),
    [auto, toggle] = useState(true),
    [limit, adjust] = useState(4);
  return (
    <Surface level="canvas" bordered elevated className="overflow-hidden rounded-2xl">
      <Tabs defaultValue="tasks" variant="underline">
        <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-4 py-2">
          <Icon icon={PanelsTopLeft} />
          <strong>发布工作台 · Release Desk</strong>
          <Popover>
            <BadgeAnchor content={2}>
              <PopoverTrigger asChild>
                <IconButton label="构建通知">
                  <Icon icon={Bell} />
                </IconButton>
              </PopoverTrigger>
            </BadgeAnchor>
            <PopoverContent aria-label="最近通知">
              <p>类型声明已生成</p>
              <p>文档索引已更新</p>
            </PopoverContent>
          </Popover>
          <ScrollableTabsList aria-label="工作台视图">
            <TabsTrigger value="tasks">任务看板</TabsTrigger>
            <TabsTrigger value="quota">环境配额</TabsTrigger>
          </ScrollableTabsList>
          <ToggleButtonGroup
            className="md:ml-auto"
            size="sm"
            aria-label="表格密度"
            allowEmpty={false}
            value={compact ? "compact" : "default"}
            onValueChange={(v) => set(v === "compact")}
          >
            <ToggleButton value="compact">紧凑</ToggleButton>
            <ToggleButton value="default">标准</ToggleButton>
          </ToggleButtonGroup>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">快速配置</Button>
            </DialogTrigger>
            <DialogContent closeLabel="关闭" backdrop="blur">
              <DialogHeader>
                <DialogTitle>快速配置</DialogTitle>
                <DialogDescription>设置构建完成后的发布行为。</DialogDescription>
              </DialogHeader>
              <label className="inline-flex items-center gap-2">
                自动发布 <Switch checked={auto} onCheckedChange={toggle} />
              </label>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="primary" onClick={() => toast("配置已更新")}>
                    完成
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid md:grid-cols-3">
          <div className="min-w-0 p-4 md:col-span-2">
            <TabsContent value="tasks" forceMount>
              <Tasks density={compact ? "compact" : "default"} onProgress={report} />
            </TabsContent>
            <TabsContent value="quota">
              <h3>构建资源</h3>
              <p className="my-4">并行任务上限 · {limit}</p>
              <Slider
                aria-label="并行任务上限"
                max={12}
                min={1}
                value={[limit]}
                onValueChange={(v) => adjust(v[0]!)}
              />
            </TabsContent>
          </div>
          <div className="grid content-start gap-5 border-line bg-surface p-5 text-md md:border-l">
            <div className="flex items-center gap-3">
              <ProgressCircle size="lg" aria-label="完成比例" value={progress} />
              <div>
                <strong className="text-xl">{progress}%</strong>
                <p className="text-sm text-fg-muted">完成或已选任务</p>
              </div>
            </div>
            {(
              [
                ["存储配额", "78 / 100 GB", 78],
                ["AI Token", "42%", 42],
              ] as const
            ).map(([label, value, n]) => (
              <div key={label} className="grid gap-2">
                <div className="flex justify-between">
                  {label}
                  <span>{value}</span>
                </div>
                <Meter aria-label={label} value={n} />
              </div>
            ))}
            <Snippet
              code="npx co-ui-check --strict"
              size="sm"
              variant="bordered"
              copyLabel="复制命令"
              copiedLabel="已复制"
            />
            <label className="flex items-center justify-between">
              自动发布
              <Switch checked={auto} onCheckedChange={toggle} />
            </label>
          </div>
        </div>
      </Tabs>
    </Surface>
  );
}
export function Home() {
  return (
    <>
      <header data-home-hero className="mb-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-fg-muted">
          <span className="size-1.5 shrink-0 rounded-full bg-accent opacity-75" />
          <span className="font-medium text-fg">v{version}</span>
          <span className="border-l border-border pl-2 text-balance">
            {catalog.length} 组件 · {patterns.length} AI 范式 · React {devDependencies.react.split(".")[0]} · Tailwind v{devDependencies.tailwindcss.split(".")[0]}
          </span>
        </div>
        <PageTitle className="mt-4 text-balance">
          为高密度桌面工作台而生的 <span className="whitespace-nowrap">React 组件库</span>
        </PageTitle>
        <p className="mt-3 text-fg-muted">
          无需全局 Provider，原生双主题与纯 CSS 微交互。每个组件都附带可运行示例和 AI 可读的 API 参考。
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button asChild variant="primary" size="lg">
            <a href="#/components">
              浏览全部组件 <Icon icon={ArrowRight} />
            </a>
          </Button>
          <Button asChild variant="default" size="lg">
            <a href="#/patterns">AI Agent 范式</a>
          </Button>
          <Snippet
            className="h-9 w-full gap-1 rounded-md px-2 py-0 text-xs md:w-auto md:gap-2 md:px-3 md:text-sm"
            symbol="$"
            code={install}
            copyLabel="复制安装命令"
            copiedLabel="已复制"
          />
        </div>
      </header>
      <Surface bordered className="p-4">
        <ThemeControls />
      </Surface>
      <div className="my-5 grid gap-3 md:grid-cols-2">
        {(
          [
            [Layers, "零 Provider", "引入主题即可使用，设计值由 @theme static 输出。"],
            [SlidersHorizontal, "桌面密度", "三档间距即时切换，适配工具栏与多列表格。"],
            [Keyboard, "键盘与表单", "键盘导航、焦点恢复与原生 FormData 提交。"],
            [Bot, "AI 协作", "从源码同步生成 llms.txt 与 llms-full.txt。"],
          ] as const
        ).map(([icon, title, body]) => (
          <Surface key={title} level="canvas" bordered className="flex gap-3 p-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
              <Icon icon={icon} />
            </span>
            <div>
              <strong>{title}</strong>
              <p className="mt-1 text-md text-fg-muted">{body}</p>
            </div>
          </Surface>
        ))}
      </div>
      <Desk />
      <h2>精选组件</h2>
      <Grid
        items={catalog.filter((c) =>
          ["Table", "ToggleButton", "Snippet", "Meter", "Dialog", "DateField"].includes(c.name),
        )}
      />
      <Button asChild className="mt-4">
        <a href="#/components">探索全部 {catalog.length} 个组件 <Icon icon={ArrowRight} /></a>
      </Button>
    </>
  );
}
