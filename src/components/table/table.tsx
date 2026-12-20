import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import { focusRing } from "../../lib/focus";
import { Checkbox, Radio } from "../choice/choice";
import { Skeleton } from "../skeleton/skeleton";
import { Icon } from "../icon/icon";

export type TableSortDirection = "ascending" | "descending";

export type TableSortDescriptor = {
  column: string;
  direction: TableSortDirection;
};
export type TableSelectionMode = "none" | "single" | "multiple";

export type TableDensity = "compact" | "default" | "comfortable";

export type TableProps = ComponentProps<"table"> & {
  /** 表格行高与单元格内边距密度，默认 "default" */
  density?: TableDensity;
  /** 粘性表头；开启时外层容器启用纵向滚动，外部通过 containerClassName 指定最大高度 */
  stickyHeader?: boolean;
  /** 外层滚动容器的额外类名（如 max-h-80） */
  containerClassName?: string;
  /** 受控排序状态 */
  sortDescriptor?: TableSortDescriptor | null;
  /** 非受控初始排序状态 */
  defaultSortDescriptor?: TableSortDescriptor | null;
  /** 排序变更回调 */
  onSortChange?: (descriptor: TableSortDescriptor) => void;
  /** 行选择模式，默认 "none" */
  selectionMode?: TableSelectionMode;
  /** 受控选中行 key 列表 */
  selectedKeys?: string[];
  /** 非受控初始选中行 key 列表 */
  defaultSelectedKeys?: string[];
  /** 选中行变更回调 */
  onSelectionChange?: (keys: string[]) => void;
  /** 当前可全选的行 key 列表（不含禁用行），供 TableSelectAllCell 计算全选/半选态 */
  allRowKeys?: string[];
};

export type TableHeaderProps = ComponentProps<"thead">;
export type TableBodyProps = ComponentProps<"tbody">;
export type TableFooterProps = ComponentProps<"tfoot">;

export type TableRowProps = ComponentProps<"tr"> & {
  /** 行唯一标识，用于选择态自动绑定 */
  rowKey?: string;
  /** 显式覆盖选中态 */
  selected?: boolean;
  /** 行禁用态（不可通过选择框选中） */
  disabled?: boolean;
};

export type TableHeadProps = ComponentProps<"th"> & {
  /** 列唯一标识，配合 sortable 与 sortDescriptor 使用 */
  columnKey?: string;
  /** 是否可排序，默认 false */
  sortable?: boolean;
  /** 可选自定义排序按钮的 aria-label；省略时由列标题 children 提供可访问名称 */
  sortLabel?: string;
};

export type TableCellProps = ComponentProps<"td">;
export type TableCaptionProps = ComponentProps<"caption">;

export type TableSelectAllCellProps = Omit<ComponentProps<"th">, "children"> & {
  /** 全选复选框的读屏名称（必填，零硬编码文案） */
  label: string;
  disabled?: boolean;
};

export type TableSelectionCellProps = Omit<ComponentProps<"td">, "children"> & {
  /** 对应行的 rowKey */
  rowKey: string;
  /** 该行选择框的读屏名称（必填，零硬编码文案） */
  label: string;
  disabled?: boolean;
};

export type TableEmptyProps = Omit<ComponentProps<"tr">, "children"> & {
  /** 跨越的列数 */
  colSpan: number;
  children: ReactNode;
};

export type TableLoadingRowsProps = {
  /** 骨架行数，默认 5 */
  rows?: number;
  /** 列数 */
  columns: number;
  /** 读屏加载提示文案（必填，挂在 sr-only status 或表体加载行上） */
  label: string;
};
const State = createContext<{
  sort?: TableSortDescriptor | null;
  order: (column: string) => void;
  mode: TableSelectionMode;
  keys: ReadonlySet<string>;
  all: string[];
  select: (keys: string[]) => void;
  name: string;
}>({ mode: "none", keys: new Set<string>(), all: [], name: "", order: () => {}, select: () => {} });
const Disabled = createContext(false);

export function Table({
  density = "default",
  stickyHeader,
  containerClassName,
  sortDescriptor,
  defaultSortDescriptor,
  onSortChange,
  selectionMode: mode = "none",
  selectedKeys,
  defaultSelectedKeys = [],
  onSelectionChange,
  allRowKeys: all = [],
  className,
  ...props
}: TableProps) {
  const [localSort, setSort] = useState(defaultSortDescriptor);
  const [localKeys, setKeys] = useState(defaultSelectedKeys);
  const sort = sortDescriptor === undefined ? localSort : sortDescriptor;
  const keys = new Set(selectedKeys ?? localKeys);
  const name = useId();
  function order(column: string) {
    const next: TableSortDescriptor = {
      column,
      direction: sort?.column === column && sort.direction === "ascending" ? "descending" : "ascending",
    };
    if (sortDescriptor === undefined) setSort(next);
    onSortChange?.(next);
  }
  function select(next: string[]) {
    if (selectedKeys === undefined) setKeys(next);
    onSelectionChange?.(next);
  }
  return (
    <State value={{ sort, order, mode, keys, select, all, name }}>
      <div
        data-slot="table-container"
        data-density={density}
        data-sticky-header={stickyHeader || undefined}
        className={cn("w-full", !stickyHeader && "overflow-x-auto", containerClassName)}
      >
        <table
          data-slot="table"
          data-selection-mode={mode}
          className={cn("w-full caption-bottom text-left text-md", className)}
          {...props}
        />
      </div>
    </State>
  );
}

export function TableRow({ rowKey, selected, disabled, className, ...props }: TableRowProps) {
  const { mode, keys } = useContext(State);
  const selectable = mode !== "none" && rowKey !== undefined;
  const active = selected ?? (selectable && keys.has(rowKey));
  return (
    <Disabled value={!!disabled}>
      <tr
        data-slot="table-row"
        data-selected={active || undefined}
        data-disabled={disabled || undefined}
        aria-disabled={disabled || undefined}
        aria-selected={selectable ? active : undefined}
        className={cn(
          "border-b border-line",
          active ? "bg-selected hover:bg-selected" : "hover:bg-hover",
          disabled && "opacity-50",
          className,
        )}
        {...props}
      />
    </Disabled>
  );
}

export function TableHead({ columnKey, sortable, sortLabel, children, className, ...props }: TableHeadProps) {
  const { sort, order } = useContext(State);
  const enabled = sortable && columnKey !== undefined;
  const direction = enabled && sort?.column === columnKey ? sort.direction : undefined;
  return (
    <th
      data-slot="table-head"
      data-sortable={enabled || undefined}
      data-sort={direction}
      aria-sort={enabled ? (direction ?? "none") : undefined}
      className={cn("align-middle whitespace-nowrap font-medium", className)}
      {...props}
    >
      {enabled ? (
        <button
          data-slot="table-sort-button"
          type="button"
          aria-label={sortLabel}
          onClick={() => order(columnKey)}
          className={cn(
            "flex w-full items-center gap-1.5 font-medium hover:text-fg",
            direction ? "text-fg" : "text-fg-muted",
            focusRing,
          )}
        >
          {children}
          <Icon
            icon={direction === "ascending" ? ArrowUp : direction ? ArrowDown : ArrowUpDown}
            className={cn("size-3.5", direction ? "text-accent" : "text-fg-faint")}
          />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export function TableSelectAllCell({ label, disabled, className, ...props }: TableSelectAllCellProps) {
  const { mode, keys, select, all } = useContext(State);
  const ref = useRef<HTMLInputElement>(null);

  const full = all.length > 0 && all.every((key) => keys.has(key));
  const mixed = !full && all.some((key) => keys.has(key));
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = mixed;
  });
  return (
    <th data-slot="table-select-all-cell" className={cn("w-10 text-center align-middle", className)} {...props}>
      {mode !== "multiple" && <span className="sr-only">{label}</span>}
      {mode === "multiple" && (
        <Checkbox
          ref={ref}
          className="mx-auto block"
          disabled={disabled || !all.length}
          checked={full}
          aria-label={label}
          onClick={(e) => e.stopPropagation()}
          onChange={() => select(full ? [] : [...all])}
        />
      )}
    </th>
  );
}

export function TableSelectionCell({ rowKey, label, disabled, className, ...props }: TableSelectionCellProps) {
  const { mode, keys, select, name } = useContext(State);
  const blocked = useContext(Disabled);
  const single = mode === "single";
  const Control = single ? Radio : Checkbox;
  const checked = keys.has(rowKey);
  return (
    <td data-slot="table-selection-cell" className={cn("w-10 text-center align-middle", className)} {...props}>
      {mode !== "none" && (
        <Control
          className="mx-auto block"
          aria-label={label}
          name={single ? name : undefined}
          value={rowKey}
          disabled={blocked || disabled}
          checked={checked}
          onClick={(e) => e.stopPropagation()}
          onChange={() =>
            select(single ? [rowKey] : checked ? [...keys].filter((key) => key !== rowKey) : [...keys, rowKey])
          }
        />
      )}
    </td>
  );
}

export function TableEmpty({ colSpan, children, ...props }: TableEmptyProps) {
  return (
    <tr {...props}>
      <td data-slot="table-empty" colSpan={colSpan} className="py-6 text-center text-fg-muted">
        {children}
      </td>
    </tr>
  );
}

export function TableLoadingRows({ rows = 5, columns, label }: TableLoadingRowsProps) {
  return Array.from({ length: rows }, (_, i) => (
    <tr key={i} data-slot="table-loading-row">
      {Array.from({ length: columns }, (_, j) => (
        <td key={j}>
          {!i && !j && (
            <span className="sr-only" role="status">
              {label}
            </span>
          )}
          <Skeleton className={cn("h-4", ["w-full", "w-3/4", "w-1/2"][(i + j) % 3])} />
        </td>
      ))}
    </tr>
  ));
}

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead data-slot="table-header" className={cn("bg-surface text-fg-muted", className)} {...props} />;
}

export function TableBody(props: TableBodyProps) {
  return <tbody data-slot="table-body" {...props} />;
}

export function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot data-slot="table-footer" className={cn("bg-surface font-medium", className)} {...props} />;
}

export function TableCell({ className, ...props }: TableCellProps) {
  return <td data-slot="table-cell" className={cn("align-middle whitespace-nowrap", className)} {...props} />;
}

export function TableCaption({ className, ...props }: TableCaptionProps) {
  return <caption data-slot="table-caption" className={cn("pt-2 text-sm text-fg-muted", className)} {...props} />;
}
