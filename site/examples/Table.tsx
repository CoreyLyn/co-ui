import { useState } from "react";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableSelectAllCell,
  TableSelectionCell,
  TableEmpty,
  TableLoadingRows,
  SearchField,
  Button,
  Progress,
  Badge,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  IconButton,
  Icon,
  EmptyState,
  type TableProps,
  type TableSortDescriptor,
} from "../../src";
import { Ellipsis } from "lucide-react";
export const tasks = [
  "生成类型声明",
  "构建组件库",
  "检查键盘导航",
  "同步文档索引",
  "回归测试",
  "发布预览",
].map((name, i) => ({ name, priority: [2, 1, 1, 3, 2, 3][i]!, progress: [100, 82, 60, 100, 42, 0][i]! }));
export default function Example({
  density = "default",
  selectionMode = "multiple",
  stickyHeader = true,
  loading,
  empty,
  onProgress,
}: {
  density?: TableProps["density"];
  selectionMode?: TableProps["selectionMode"];
  stickyHeader?: boolean;
  loading?: boolean;
  empty?: boolean;
  onProgress?: (value: number) => void;
}) {
  const [rows, setRows] = useState(tasks),
    [selected, select] = useState<string[]>([]),
    [query, set] = useState("");
  const [sort, order] = useState<TableSortDescriptor>({ column: "priority", direction: "ascending" });
  const visible = rows
    .filter((r) => !empty && r.name.includes(query))
    .sort((a, b) => {
      const key = sort.column as keyof typeof a;
      return (
        (sort.direction === "ascending" ? 1 : -1) *
        String(a[key]).localeCompare(String(b[key]), "zh", { numeric: true })
      );
    });
  function change(keys: string[], done = false) {
    const next = rows.map((r) => (done && keys.includes(r.name) ? { ...r, progress: 100 } : r));
    setRows(next);
    select(done ? [] : keys);
    onProgress?.(
      Math.round(
        (next.filter((r) => r.progress === 100 || keys.includes(r.name)).length / next.length) * 100,
      ),
    );
  }
  const selectable = selectionMode !== "none",
    columns = selectable ? 5 : 4;
  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SearchField
          aria-label="筛选任务"
          clearLabel="清除"
          placeholder="筛选任务…"
          value={query}
          onValueChange={set}
        />
        {selected.length > 0 ? (
          <>
            <Button size="sm" variant="primary" onClick={() => change(selected, true)}>
              批量完成 · {selected.length}
            </Button>
            <Button size="sm" onClick={() => change([])}>
              清除选择
            </Button>
          </>
        ) : (
          <span className="ml-auto text-sm text-fg-muted">{visible.length} 个任务</span>
        )}
      </div>
      <Table
        aria-label="发布任务"
        containerClassName="overflow-auto max-h-80 rounded-lg border border-line"
        density={density}
        stickyHeader={stickyHeader}
        selectionMode={selectionMode}
        selectedKeys={selected}
        allRowKeys={visible.map((r) => r.name)}
        onSelectionChange={(keys) => change(keys)}
        sortDescriptor={sort}
        onSortChange={order}
      >
        <TableHeader>
          <TableRow>
            {selectionMode === "multiple" ? (
              <TableSelectAllCell label="全选任务" />
            ) : selectable ? (
              <TableHead>选择</TableHead>
            ) : null}
            {Object.entries({ name: "任务名称", priority: "优先级", progress: "进度" }).map(
              ([key, label]) => (
                <TableHead key={key} sortable columnKey={key} sortLabel={"按" + label + "排序"}>
                  {label}
                </TableHead>
              ),
            )}
            <TableHead>
              <span className="sr-only">操作</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableLoadingRows columns={columns} rows={3} label="加载中" />
          ) : visible.length ? (
            visible.map((r) => (
              <TableRow key={r.name} rowKey={r.name}>
                {selectable && <TableSelectionCell rowKey={r.name} label={"选择" + r.name} />}
                <TableCell>
                  <span className="whitespace-nowrap">{r.name}</span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      r.progress === 100
                        ? "success"
                        : r.priority === 1
                          ? "warning"
                          : r.priority === 2
                            ? "info"
                            : "muted"
                    }
                  >
                    P{r.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm tabular-nums">
                    <Progress
                      className="w-14"
                      size="sm"
                      aria-label={r.name}
                      value={r.progress}
                      tone={r.progress === 100 ? "success" : "accent"}
                    />
                    {r.progress}%
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <IconButton size="sm" label={r.name + "操作"}>
                        <Icon icon={Ellipsis} />
                      </IconButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onSelect={() => change([r.name], true)}>标记完成</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableEmpty colSpan={columns}>
              <EmptyState title="暂无匹配任务" />
            </TableEmpty>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
