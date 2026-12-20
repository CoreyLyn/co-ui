import {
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
