import DropdownMenuDemo from "../examples/DropdownMenuSub";
import ContextMenuDemo from "../examples/ContextMenuSub";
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
      <Badge>设计</Badge>
      <Badge>开发</Badge>
      <Badge>测试</Badge>
    </Inline>
  ),
  Command: () => (
    <Command label="快捷操作">
      <CommandInput placeholder="搜索操作…" />
    </Command>
  ),
  StatusPill: () => (
    <StatusPill tone="accent" pulse meta="2.4s">
      生成中
    </StatusPill>
  ),
  Timeline: () => (
    <Timeline>
      <TimelineItem status="done">
        <TimelineHeader>
          <TimelineTitle>读取资料</TimelineTitle>
        </TimelineHeader>
      </TimelineItem>
      <TimelineItem status="active">
        <TimelineHeader>
          <TimelineTitle>整理摘要</TimelineTitle>
        </TimelineHeader>
      </TimelineItem>
    </Timeline>
  ),
  Reasoning: () => (
    <Reasoning streaming defaultOpen>
      <ReasoningTrigger>整理依据</ReasoningTrigger>
      <ReasoningContent>正在核对来源</ReasoningContent>
    </Reasoning>
  ),
  StatCard: () => (
    <StatCard>
      <StatCardLabel>请求次数</StatCardLabel>
      <StatCardValue>
        128<StatCardTrend tone="success">+12%</StatCardTrend>
      </StatCardValue>
    </StatCard>
  ),
  DropdownMenuSub: () => <DropdownMenuDemo />,
  ContextMenuSub: () => <ContextMenuDemo />,
  Sparkline: () => <Sparkline fill smooth label="趋势" data={[2, 4, 3, 6, 4, 8]} />,
  SpanWaterfall: () => (
    <SpanWaterfall
      className="w-48"
      totalDuration={10}
      items={[
        { label: "读取", start: 0, duration: 7 },
        { label: "写入", start: 4, duration: 6, tone: "success" },
      ]}
    />
  ),
  FileDropzone: () => <FileDropzone label="拖入文件" onFiles={() => {}} />,
  ThinkingIndicator: () => <ThinkingIndicator>正在思考</ThinkingIndicator>,
  CodeBlock: () => <CodeBlock code="const limit = 32" showLineNumbers />,
  HoverCard: () => (
    <HoverCard>
      <HoverCardTrigger href="#overview">悬停预览</HoverCardTrigger>
      <HoverCardContent>摘要</HoverCardContent>
    </HoverCard>
  ),
  SegmentedControl: () => (
    <SegmentedControl aria-label="范围" defaultValue="1">
      <SegmentedControlItem value="1">日</SegmentedControlItem>
      <SegmentedControlItem value="2">周</SegmentedControlItem>
    </SegmentedControl>
  ),
  Snippet: () => <Snippet code="npm test" copyLabel="复制" copiedLabel="已复制" />,
  TextDiff: () => <TextDiff before="保留 7 天" after="保留 30 天" />,
  TerminalStream: () => (
    <TerminalStream>
      <TerminalStreamLine>$ build</TerminalStreamLine>
      <TerminalStreamLine level="success">✓ 12 files</TerminalStreamLine>
    </TerminalStream>
  ),
  Tree: () => (
    <Tree aria-label="目录" defaultExpandedKeys={["docs"]}>
      <TreeItem label="文档" value="docs">
        <TreeItem label="notes.md" value="notes" />
      </TreeItem>
    </Tree>
  ),
  Citation: () => (
    <p>
      参考文档 <Citation label="[1]" title="HTML" href="https://developer.mozilla.org/" />
    </p>
  ),
  SourceStack: () => (
    <SourceStack label="3 个来源" items={[{ label: "文档" }, { label: "手册" }, { label: "指南" }]} />
  ),
  Composer: () => (
    <Composer className="w-44">
      <ComposerInput aria-label="消息" placeholder="输入消息…" />
    </Composer>
  ),
  ActionBar: () => (
    <ActionBar aria-label="操作" variant="floating">
      <IconButton label="收藏">
        <Icon icon={Star} />
      </IconButton>
      <IconButton label="新增">
        <Icon icon={Plus} />
      </IconButton>
    </ActionBar>
  ),
  ToolRail: () => (
    <ToolRail aria-label="工具">
      <IconButton label="收藏">
        <Icon icon={Star} />
      </IconButton>
      <IconButton label="新增">
        <Icon icon={Plus} />
      </IconButton>
    </ToolRail>
  ),
  Button: () => (
    <div className="flex gap-2">
      <Button>取消</Button>
      <Button variant="primary">保存修改</Button>
    </div>
  ),
  IconButton: () => (
    <div className="flex gap-2">
      <IconButton label="收藏" variant="default">
        <Icon icon={Star} />
      </IconButton>
      <IconButton label="新建" variant="primary">
        <Icon icon={Plus} />
      </IconButton>
    </div>
  ),
  Input: () => <Input aria-label="项目名称" placeholder="输入项目名称" />,
  Textarea: () => <Textarea rows={2} aria-label="备注" placeholder="填写备注" />,
  Field: () => <Field label="昵称">{(control) => <Input {...control} placeholder="输入昵称" />}</Field>,
  Table: () => (
    <Table density="compact" className="bg-canvas">
      <TableHeader>
        <TableRow>
          <TableHead>任务</TableHead>
          <TableHead>状态</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>类型检查</TableCell>
          <TableCell>
            <Badge variant="success">通过</Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>发布预览</TableCell>
          <TableCell>
            <Badge variant="info">构建中</Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  Badge: () => (
    <div className="flex gap-2">
      <Badge variant="accent">设计</Badge>
      <Badge variant="success">完成</Badge>
      <Badge variant="warning">待确认</Badge>
    </div>
  ),
  Chip: () => (
    <div className="flex gap-2">
      <Chip variant="accent">设计</Chip>
      <Chip variant="info">开发</Chip>
    </div>
  ),
  Card: () => (
    <Card className="flex items-center gap-4">
      同步任务 <Switch aria-label="同步" defaultChecked />
    </Card>
  ),
  Avatar: () => <Avatar alt="林" fallback="林" size="lg" />,
  Banner: () => <Banner tone="success" title="更改已保存" />,
  Progress: () => <Progress className="w-44" aria-label="同步" value={60} />,
};
