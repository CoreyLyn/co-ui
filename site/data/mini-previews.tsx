import { t } from "../i18n";
import { samples } from "../i18n/samples";
import {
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
  Snippet,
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
  Citation,
  SourceStack,
  Tree,
  Stack,
  Inline,
  Button,
  Input,
  Textarea,
  Command,
  CommandInput,
  Card,
  Table,
  TableBody,
  TableRow,
  TableCell,
  TableHeader,
  TableHead,
  Badge,
  Chip,
  Switch,
  IconButton,
  Icon,
  Field,
  Progress,
  Avatar,
  Banner,
} from "../../src";
import { Plus, Star } from "lucide-react";
const DropdownMenuDemo = samples["../examples/DropdownMenuSub.tsx"]!.default;
const ContextMenuDemo = samples["../examples/ContextMenuSub.tsx"]!.default;
// 复杂示例只保留能在卡片中读清的部分，避免命令列表挂载时滚动页面。
export const mini: Record<string, () => React.ReactNode> = {
  Stack: () => (
    <Stack>
      <div className="h-3 w-32 rounded-sm bg-accent" />
      <div className="h-3 w-24 rounded-sm bg-accent" />
      <div className="h-3 w-28 rounded-sm bg-accent" />
    </Stack>
  ),
  Inline: () => (
    <Inline>
      <Badge>{t("设计")}</Badge>
      <Badge>{t("开发")}</Badge>
      <Badge>{t("测试")}</Badge>
    </Inline>
  ),
  Command: () => (
    <Command label={t("快捷操作")}>
      <CommandInput placeholder={t("搜索操作…")} />
    </Command>
  ),
  StatusPill: () => (
    <StatusPill tone="accent" pulse meta="2.4s">
      {t("生成中")}
    </StatusPill>
  ),
  Timeline: () => (
    <Timeline>
      <TimelineItem status="done">
        <TimelineHeader>
          <TimelineTitle>{t("读取资料")}</TimelineTitle>
        </TimelineHeader>
      </TimelineItem>
      <TimelineItem status="active">
        <TimelineHeader>
          <TimelineTitle>{t("整理摘要")}</TimelineTitle>
        </TimelineHeader>
      </TimelineItem>
    </Timeline>
  ),
  Reasoning: () => (
    <Reasoning streaming defaultOpen>
      <ReasoningTrigger>{t("整理依据")}</ReasoningTrigger>
      <ReasoningContent>{t("正在核对来源")}</ReasoningContent>
    </Reasoning>
  ),
  StatCard: () => (
    <StatCard>
      <StatCardLabel>{t("请求次数")}</StatCardLabel>
      <StatCardValue>
        128<StatCardTrend tone="success">+12%</StatCardTrend>
      </StatCardValue>
    </StatCard>
  ),
  DropdownMenuSub: () => <DropdownMenuDemo />,
  ContextMenuSub: () => <ContextMenuDemo />,
  Sparkline: () => <Sparkline fill smooth label={t("趋势")} data={[2, 4, 3, 6, 4, 8]} />,
  SpanWaterfall: () => (
    <SpanWaterfall
      className="w-48"
      totalDuration={10}
      items={[
        { label: t("读取"), start: 0, duration: 7 },
        { label: t("写入"), start: 4, duration: 6, tone: "success" },
      ]}
    />
  ),
  FileDropzone: () => <FileDropzone label={t("拖入文件")} onFiles={() => {}} />,
  ThinkingIndicator: () => <ThinkingIndicator>{t("正在思考")}</ThinkingIndicator>,
  CodeBlock: () => <CodeBlock code="const limit = 32" showLineNumbers />,
  HoverCard: () => (
    <HoverCard>
      <HoverCardTrigger href="#overview">{t("悬停预览")}</HoverCardTrigger>
      <HoverCardContent>{t("摘要")}</HoverCardContent>
    </HoverCard>
  ),
  SegmentedControl: () => (
    <SegmentedControl aria-label={t("范围")} defaultValue="1">
      <SegmentedControlItem value="1">{t("日")}</SegmentedControlItem>
      <SegmentedControlItem value="2">{t("周")}</SegmentedControlItem>
    </SegmentedControl>
  ),
  Snippet: () => <Snippet code="npm test" copyLabel={t("复制")} copiedLabel={t("已复制")} />,
  TextDiff: () => <TextDiff before={t("保留 7 天")} after={t("保留 30 天")} />,
  TerminalStream: () => (
    <TerminalStream>
      <TerminalStreamLine>$ build</TerminalStreamLine>
      <TerminalStreamLine level="success">✓ 12 files</TerminalStreamLine>
    </TerminalStream>
  ),
  Tree: () => (
    <Tree aria-label={t("目录")} defaultExpandedKeys={["docs"]}>
      <TreeItem label={t("文档")} value="docs">
        <TreeItem label="notes.md" value="notes" />
      </TreeItem>
    </Tree>
  ),
  Citation: () => (
    <p>
      {t("参考文档")} <Citation label="[1]" title="HTML" href="https://developer.mozilla.org/" />
    </p>
  ),
  SourceStack: () => (
    <SourceStack label={t("3 个来源")} items={[{ label: t("文档") }, { label: t("手册") }, { label: t("指南") }]} />
  ),
  Composer: () => (
    <Composer className="w-44">
      <ComposerInput aria-label={t("消息")} placeholder={t("输入消息…")} />
    </Composer>
  ),
  ActionBar: () => (
    <ActionBar aria-label={t("操作")} variant="floating">
      <IconButton label={t("收藏")}>
        <Icon icon={Star} />
      </IconButton>
      <IconButton label={t("新增")}>
        <Icon icon={Plus} />
      </IconButton>
    </ActionBar>
  ),
  ToolRail: () => (
    <ToolRail aria-label={t("工具")}>
      <IconButton label={t("收藏")}>
        <Icon icon={Star} />
      </IconButton>
      <IconButton label={t("新增")}>
        <Icon icon={Plus} />
      </IconButton>
    </ToolRail>
  ),
  Button: () => (
    <div className="flex gap-2">
      <Button>{t("取消")}</Button>
      <Button variant="primary">{t("保存修改")}</Button>
    </div>
  ),
  IconButton: () => (
    <div className="flex gap-2">
      <IconButton label={t("收藏")} variant="default">
        <Icon icon={Star} />
      </IconButton>
      <IconButton label={t("新建")} variant="primary">
        <Icon icon={Plus} />
      </IconButton>
    </div>
  ),
  Input: () => <Input aria-label={t("项目名称")} placeholder={t("输入项目名称")} />,
  Textarea: () => <Textarea rows={2} aria-label={t("备注")} placeholder={t("填写备注")} />,
  Field: () => <Field label={t("昵称")}>{(control) => <Input {...control} placeholder={t("输入昵称")} />}</Field>,
  Table: () => (
    <Table density="compact" className="bg-canvas">
      <TableHeader>
        <TableRow>
          <TableHead>{t("任务")}</TableHead>
          <TableHead>{t("状态")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>{t("类型检查")}</TableCell>
          <TableCell>
            <Badge variant="success">{t("通过")}</Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>{t("发布预览")}</TableCell>
          <TableCell>
            <Badge variant="info">{t("构建中")}</Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  Badge: () => (
    <div className="flex gap-2">
      <Badge variant="accent">{t("设计")}</Badge>
      <Badge variant="success">{t("完成")}</Badge>
      <Badge variant="warning">{t("待确认")}</Badge>
    </div>
  ),
  Chip: () => (
    <div className="flex gap-2">
      <Chip variant="accent">{t("设计")}</Chip>
      <Chip variant="info">{t("开发")}</Chip>
    </div>
  ),
  Card: () => (
    <Card className="flex items-center gap-4">
      {t("同步任务")} <Switch aria-label={t("同步")} defaultChecked />
    </Card>
  ),
  Avatar: () => <Avatar alt={t("林")} fallback={t("林")} size="lg" />,
  Banner: () => <Banner tone="success" title={t("更改已保存")} />,
  Progress: () => <Progress className="w-44" aria-label={t("同步")} value={60} />,
};
