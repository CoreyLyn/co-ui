import { ClassValue } from "clsx";
import { LucideIcon, LucideProps } from "lucide-react";
import { ComponentProps, ReactNode, Ref } from "react";
import { VariantProps } from "class-variance-authority";
import { Accordion as Accordion$1, AlertDialog as AlertDialog$1, ContextMenu as ContextMenu$1, Dialog as Dialog$1, DropdownMenu as DropdownMenu$1, HoverCard as HoverCard$1, Popover as Popover$1, RadioGroup as RadioGroup$1, ScrollArea as ScrollArea$1, Separator as Separator$1, Slider as Slider$1, Switch as Switch$1, Tabs as Tabs$1, Tooltip as Tooltip$1 } from "radix-ui";
import { Command as Command$1 } from "cmdk";
import { ToasterProps as ToasterProps$1, toast } from "sonner";
/** 合并类名；冲突时后面的（通常是外部传入的 className）生效。 */
export declare function cn(...inputs: ClassValue[]): string;
/**
 * 图标规范：lucide 的 24 格画布，线宽 2，圆头圆角，显示为 16px（实际线宽约 1.33px）。
 * lucide 没有的图标按同一规范绘制，再交给 Icon 渲染。
 */
export declare const iconSpec: {
  readonly size: 16;
  readonly strokeWidth: 2;
  readonly viewBox: "0 0 24 24";
  readonly strokeLinecap: "round";
  readonly strokeLinejoin: "round";
};
type IconProps = Omit<LucideProps, "size" | "strokeWidth" | "absoluteStrokeWidth" | "ref"> & {
  /** lucide-react 导出的图标组件，例如 `Search`。 */
  icon: LucideIcon;
};
/**
 * 按统一尺寸和线宽渲染 lucide 图标。默认是装饰性的（对读屏隐藏）；
 * 传入 `aria-label` 时作为有意义的图片暴露给读屏。
 */
export declare function Icon({ icon: Glyph, className, ...props }: IconProps): import("react").JSX.Element;
export declare const buttonVariants: (props?: ({
  loading?: boolean | null | undefined;
  size?: "sm" | "md" | "lg" | null | undefined;
  variant?: "ghost" | "default" | "primary" | "danger" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  /** 把样式交给唯一的子元素（例如链接）渲染，而不是渲染 `<button>`。 */
  asChild?: boolean;
  /** 显式传入布尔值时，预留加载图标的宽度。 */
  loading?: boolean;
};
export declare function Button({ className, variant, size, loading, children, asChild, type, ...props }: ButtonProps): import("react").JSX.Element;
type FieldSize = "sm" | "md" | "lg";
type InputProps = Omit<ComponentProps<"input">, "size"> & {
  size?: FieldSize | number;
};
export declare function Input({ size, className, ...props }: InputProps): import("react").JSX.Element;
type SelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: FieldSize | number;
  readOnly?: boolean;
  wrapperClassName?: string;
};
/**
 * 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。
 * 箭头不用系统自带的（位置和样式无法控制），改为叠一个 lucide 的 ChevronDown，离右边框 8px。
 * `className` 作用在 `<select>` 上。
 */
export declare function Select({ size, className, wrapperClassName, readOnly, onPointerDown, onMouseDown, onClick, onKeyDown, ...props }: SelectProps): import("react").JSX.Element;
type SelectOptionProps = ComponentProps<"option">;
export declare function SelectOption(props: SelectOptionProps): import("react").JSX.Element;
type SelectOptGroupProps = ComponentProps<"optgroup">;
export declare function SelectOptGroup(props: SelectOptGroupProps): import("react").JSX.Element;
type SwitchProps = ComponentProps<typeof Switch$1.Root> & {
  size?: "sm" | "md" | "lg";
};
/**
 * 开关。需要可读的名称：用 `<label htmlFor>` 关联，或传入 `aria-label`。
 */
export declare function Switch({ size, className, ...props }: SwitchProps): import("react").JSX.Element;
export declare const cardVariants: (props?: ({
  tone?: "default" | "danger" | "warning" | "success" | "info" | "muted" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;
/** 带圆角和内边距的容器。内部排版交给使用者。 */
export declare function Card({ className, tone, ...props }: CardProps): import("react").JSX.Element;
type CardHeaderProps = ComponentProps<"div">;
export declare function CardHeader({ className, ...props }: CardHeaderProps): import("react").JSX.Element;
type CardTitleProps = ComponentProps<"h3">;
export declare function CardTitle({ className, ...props }: CardTitleProps): import("react").JSX.Element;
type CardDescriptionProps = ComponentProps<"p">;
export declare function CardDescription({ className, ...props }: CardDescriptionProps): import("react").JSX.Element;
type CardContentProps = ComponentProps<"div">;
export declare function CardContent({ className, ...props }: CardContentProps): import("react").JSX.Element;
type CardFooterProps = ComponentProps<"div">;
export declare function CardFooter({ className, ...props }: CardFooterProps): import("react").JSX.Element;
type ListProps = ComponentProps<"ul">;
/** 一组以分隔线隔开的行。 */
export declare function List({ className, ...props }: ListProps): import("react").JSX.Element;
type ListRowProps = ComponentProps<"li">;
/** 一行：左边是 ListRowMain，右边是 ListRowActions。 */
export declare function ListRow({ className, ...props }: ListRowProps): import("react").JSX.Element;
type ListRowMainProps = ComponentProps<"div">;
export declare function ListRowMain({ className, ...props }: ListRowMainProps): import("react").JSX.Element;
type ListRowTitleProps = ComponentProps<"span">;
export declare function ListRowTitle({ className, ...props }: ListRowTitleProps): import("react").JSX.Element;
type ListRowDescriptionProps = ComponentProps<"span"> & {
  /** `danger` 用于错误信息。 */
  tone?: "default" | "danger";
};
export declare function ListRowDescription({ className, tone, ...props }: ListRowDescriptionProps): import("react").JSX.Element;
type ListRowActionsProps = ComponentProps<"div">;
export declare function ListRowActions({ className, ...props }: ListRowActionsProps): import("react").JSX.Element;
type PageHeaderProps = ComponentProps<"header">;
/** 页面顶部：放 Breadcrumb 和 PageTitle。 */
export declare function PageHeader({ className, ...props }: PageHeaderProps): import("react").JSX.Element;
type PageTitleProps = ComponentProps<"h1"> & {
  asChild?: boolean;
};
export declare function PageTitle({ className, asChild, ...props }: PageTitleProps): import("react").JSX.Element;
type BreadcrumbProps = ComponentProps<"nav"> & {
  /** 导航区域的读屏名称，必须由使用者提供。 */
  "aria-label": string;
};
export declare function Breadcrumb({ className, children, ...props }: BreadcrumbProps): import("react").JSX.Element;
type BreadcrumbItemProps = ComponentProps<"li">;
export declare function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps): import("react").JSX.Element;
type BreadcrumbLinkProps = ComponentProps<"a"> & {
  /** 用唯一的子元素（例如路由库的链接或 `<button>`）代替 `<a>`。 */
  asChild?: boolean;
};
export declare function BreadcrumbLink({ className, asChild, ...props }: BreadcrumbLinkProps): import("react").JSX.Element;
type BreadcrumbPageProps = ComponentProps<"span">;
/** 当前页，放在最后一个 BreadcrumbItem 里。 */
export declare function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps): import("react").JSX.Element;
type BreadcrumbSeparatorProps = ComponentProps<"li">;
export declare function BreadcrumbSeparator({ className, children, ...props }: BreadcrumbSeparatorProps): import("react").JSX.Element;
type SectionTitleProps = ComponentProps<"h2"> & {
  /** 换成其他级别的标题时用，例如 `<SectionTitle asChild><h3>…</h3></SectionTitle>`。 */
  asChild?: boolean;
};
/** 页面内一组内容的小标题。 */
export declare function SectionTitle({ className, asChild, ...props }: SectionTitleProps): import("react").JSX.Element;
declare const gaps: {
  none: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
};
declare const alignment: {
  start: string;
  center: string;
  end: string;
  stretch: string;
  baseline: string;
};
declare const distribution: {
  start: string;
  center: string;
  end: string;
  between: string;
};
type StackProps = ComponentProps<"div"> & {
  /** 相邻子项间距 */
  gap?: keyof typeof gaps;
  /** 交叉轴对齐 */
  align?: keyof typeof alignment;
  /** 主轴分布 */
  justify?: keyof typeof distribution;
  asChild?: boolean;
};
export declare function Stack({ gap, align, justify, asChild, className, ...props }: StackProps): import("react").JSX.Element;
type InlineProps = StackProps & {
  /** 空间不足时允许换行 */
  wrap?: boolean;
};
export declare function Inline({ gap, align, justify, wrap, asChild, className, ...props }: InlineProps): import("react").JSX.Element;
type KbdProps = ComponentProps<"kbd">;
/** 键盘按键或快捷键。 */
export declare function Kbd({ className, ...props }: KbdProps): import("react").JSX.Element;
type KbdGroupProps = ComponentProps<"span">;
/** 可换行的多键组合。 */
export declare function KbdGroup({ className, ...props }: KbdGroupProps): import("react").JSX.Element;
export declare const badgeVariants: (props?: ({
  size?: "sm" | "md" | "lg" | null | undefined;
  variant?: "default" | "danger" | "accent" | "warning" | "success" | "info" | "muted" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;
/** 计数或简短标签。 */
export declare function Badge({ className, variant, size, ...props }: BadgeProps): import("react").JSX.Element;
declare const backdrops: {
  opaque: string;
  transparent: string;
  blur: string;
};
type BackdropProps = {
  backdrop?: keyof typeof backdrops;
};
type DialogProps = ComponentProps<typeof Dialog$1.Root>;
type DialogTriggerProps = ComponentProps<typeof Dialog$1.Trigger>;
type DialogCloseProps = ComponentProps<typeof Dialog$1.Close>;
type DialogOverlayProps = ComponentProps<typeof Dialog$1.Overlay>;
/** 对话框。焦点、Esc 关闭和焦点归还由 Radix Dialog 处理。 */
export declare function Dialog(props: DialogProps): import("react").JSX.Element;
export declare function DialogTrigger(props: DialogTriggerProps): import("react").JSX.Element;
/** 关闭对话框。常用 `asChild` 包一个 Button。 */
export declare function DialogClose(props: DialogCloseProps): import("react").JSX.Element;
export declare function DialogOverlay({ className, ...props }: DialogOverlayProps): import("react").JSX.Element;
type DialogContentProps = ComponentProps<typeof Dialog$1.Content> & BackdropProps & {
  /** 右上角关闭按钮的读屏文字。不传就不显示这个按钮。 */
  closeLabel?: string;
};
/**
 * 对话框本体，自带遮罩，渲染到 body 末尾。
 * 关闭后焦点回到打开前聚焦的元素（不一定是 DialogTrigger）。
 * 里面必须有 DialogTitle；没有 DialogDescription 时传 `aria-describedby={undefined}`。
 */
export declare function DialogContent({ className, children, backdrop, closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...props }: DialogContentProps): import("react").JSX.Element;
type DialogHeaderProps = ComponentProps<"div">;
export declare function DialogHeader({ className, ...props }: DialogHeaderProps): import("react").JSX.Element;
type DialogTitleProps = ComponentProps<typeof Dialog$1.Title>;
export declare function DialogTitle({ className, ...props }: DialogTitleProps): import("react").JSX.Element;
type DialogDescriptionProps = ComponentProps<typeof Dialog$1.Description>;
export declare function DialogDescription({ className, ...props }: DialogDescriptionProps): import("react").JSX.Element;
type DialogFooterProps = ComponentProps<"div">;
/** 对话框底部的按钮行，靠右排列。 */
export declare function DialogFooter({ className, ...props }: DialogFooterProps): import("react").JSX.Element;
type CommandProps = ComponentProps<typeof Command$1> & {
  /** 输入框和结果列表的读屏名称。 */
  label: string;
  inputLabel?: string;
  listLabel?: string;
};
/**
 * 可搜索的命令列表。输入过滤、方向键移动、回车选中、输入法选字由 cmdk 处理。
 * 结果由外部搜索得到时，传 `shouldFilter={false}`，只渲染外部给出的条目。
 */
export declare function Command({ className, label, inputLabel, listLabel, ...props }: CommandProps): import("react").JSX.Element;
type CommandDialogProps = ComponentProps<typeof Dialog$1.Root> & Pick<ComponentProps<typeof Dialog$1.Content>, "onOpenAutoFocus" | "onCloseAutoFocus"> & CommandProps & {
  contentRef?: Ref<HTMLDivElement>;
  /** 加在浮层外框上的类名；`className` 加在 Command 上。 */
  contentClassName?: string;
};
/** 浮在页面上方的命令面板：点遮罩或按 Esc 关闭，关闭后焦点回到打开前聚焦的元素。 */
export declare function CommandDialog({ open, defaultOpen, onOpenChange, modal, label, contentRef, onOpenAutoFocus, onCloseAutoFocus, contentClassName, children, ...props }: CommandDialogProps): import("react").JSX.Element;
type CommandInputProps = ComponentProps<typeof Command$1.Input>;
/** 搜索框。占位文字用 `placeholder` 传入。 */
export declare function CommandInput({ className, ref, ...props }: CommandInputProps): import("react").JSX.Element;
type CommandListProps = ComponentProps<typeof Command$1.List>;
/** 结果列表。没有条目时整个隐藏，CommandEmpty 要放在它外面。 */
export declare function CommandList({ className, ref, ...props }: CommandListProps): import("react").JSX.Element;
type CommandEmptyProps = ComponentProps<typeof Command$1.Empty>;
/** 没有任何条目时显示，文字由 children 传入。放在 CommandList 后面，不要放进列表里。 */
export declare function CommandEmpty({ className, ...props }: CommandEmptyProps): import("react").JSX.Element;
type CommandItemProps = ComponentProps<typeof Command$1.Item>;
/** 一条结果。回车或点击时触发 `onSelect`；按 `value`（默认是文字内容）过滤。 */
export declare function CommandItem({ className, ...props }: CommandItemProps): import("react").JSX.Element;
type CommandItemTitleProps = ComponentProps<"span">;
/** 条目标题，过长时截断。 */
export declare function CommandItemTitle({ className, ...props }: CommandItemTitleProps): import("react").JSX.Element;
type CommandItemDescriptionProps = ComponentProps<"span">;
/** 标题后面的补充说明，占满剩余宽度，过长时截断。 */
export declare function CommandItemDescription({ className, ...props }: CommandItemDescriptionProps): import("react").JSX.Element;
type CommandShortcutProps = KbdProps;
/** 条目末尾的快捷键。 */
export declare function CommandShortcut({ className, ...props }: CommandShortcutProps): import("react").JSX.Element;
type ToasterProps = Omit<ToasterProps$1, "customAriaLabel" | "containerAriaLabel" | "closeButton"> & {
  /** 提示区域的读屏名称。 */
  label: string;
};
/**
 * 提示的显示位置，整个应用放一个。用 `toast(message)` 显示提示，默认 5 秒后消失；
 * 鼠标停在提示上时暂停计时。提示放在 aria-live 区域里，读屏会读出。
 */
export declare function Toaster({ label, toastOptions, className, offset, duration, ...props }: ToasterProps): import("react").JSX.Element;
type IconButtonProps = Omit<ButtonProps, "size" | "asChild" | "variant" | "aria-label" | "title"> & {
  label: string;
  nativeTitle?: boolean;
  size?: "default" | "sm" | "md" | "lg";
  variant?: "default" | "ghost" | "danger" | "primary";
};
export declare function IconButton({ label, nativeTitle, size, variant, className, ...props }: IconButtonProps): import("react").JSX.Element;
type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  size?: "sm" | "md" | "lg";
};
type RadioProps = CheckboxProps;
export declare function Checkbox(props: CheckboxProps): import("react").JSX.Element;
export declare function Radio(props: RadioProps): import("react").JSX.Element;
type DisclosureProps = ComponentProps<"details">;
type DisclosureTriggerProps = ComponentProps<"summary">;
type DisclosureContentProps = ComponentProps<"div">;
export declare function Disclosure({ className, ...props }: DisclosureProps): import("react").JSX.Element;
export declare function DisclosureTrigger({ className, children, ...props }: DisclosureTriggerProps): import("react").JSX.Element;
export declare function DisclosureContent({ className, ...props }: DisclosureContentProps): import("react").JSX.Element;
type BannerProps = Omit<CardProps, "title" | "children"> & {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};
type EmptyStateProps = BannerProps;
export declare function EmptyState({ className, ...props }: EmptyStateProps): import("react").JSX.Element;
export declare function Banner({ className, ...props }: BannerProps): import("react").JSX.Element;
type FieldControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};
type FieldProps = Omit<ComponentProps<"div">, "children"> & {
  controlId?: string;
  name?: string;
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  describedBy?: string;
  children: (control: FieldControlProps) => ReactNode;
};
type FieldLabelProps = ComponentProps<"label">;
type FieldDescriptionProps = ComponentProps<"div">;
type FieldErrorProps = ComponentProps<"div">;
export declare function FieldLabel({ className, ...props }: FieldLabelProps): import("react").JSX.Element;
export declare function FieldDescription({ className, ...props }: FieldDescriptionProps): import("react").JSX.Element;
export declare function FieldError({ className, ...props }: FieldErrorProps): import("react").JSX.Element;
export declare function Field({ controlId, name, label, description, error: explicit, describedBy, children, className, ...props }: FieldProps): import("react").JSX.Element;
type TextareaProps = ComponentProps<"textarea">;
export declare function Textarea({ className, ...props }: TextareaProps): import("react").JSX.Element;
type SkeletonProps = ComponentProps<"div">;
export declare function Skeleton({ className, ...props }: SkeletonProps): import("react").JSX.Element;
type SeparatorProps = ComponentProps<typeof Separator$1.Root>;
export declare function Separator({ className, orientation, decorative, ...props }: SeparatorProps): import("react").JSX.Element;
type TabsProps = ComponentProps<typeof Tabs$1.Root> & {
  size?: "sm" | "md" | "lg";
  variant?: "segmented" | "underline";
};
export declare function Tabs({ size, variant, className, ...props }: TabsProps): import("react").JSX.Element;
type TabsListProps = ComponentProps<typeof Tabs$1.List>;
export declare function TabsList({ className, ...props }: TabsListProps): import("react").JSX.Element;
type TabsTriggerProps = ComponentProps<typeof Tabs$1.Trigger>;
export declare function TabsTrigger({ className, ...props }: TabsTriggerProps): import("react").JSX.Element;
type TabsContentProps = ComponentProps<typeof Tabs$1.Content>;
export declare function TabsContent({ className, ...props }: TabsContentProps): import("react").JSX.Element;
type TooltipProviderProps = ComponentProps<typeof Tooltip$1.Provider>;
export declare function TooltipProvider(props: TooltipProviderProps): import("react").JSX.Element;
type TooltipProps = ComponentProps<typeof Tooltip$1.Root>;
export declare function Tooltip(props: TooltipProps): import("react").JSX.Element;
type TooltipTriggerProps = ComponentProps<typeof Tooltip$1.Trigger>;
export declare function TooltipTrigger(props: TooltipTriggerProps): import("react").JSX.Element;
type TooltipContentProps = ComponentProps<typeof Tooltip$1.Content>;
export declare function TooltipContent({ className, ...props }: TooltipContentProps): import("react").JSX.Element;
type PopoverProps = ComponentProps<typeof Popover$1.Root>;
export declare function Popover(props: PopoverProps): import("react").JSX.Element;
type PopoverTriggerProps = ComponentProps<typeof Popover$1.Trigger>;
export declare function PopoverTrigger(props: PopoverTriggerProps): import("react").JSX.Element;
type PopoverCloseProps = ComponentProps<typeof Popover$1.Close>;
export declare function PopoverClose(props: PopoverCloseProps): import("react").JSX.Element;
type PopoverContentProps = ComponentProps<typeof Popover$1.Content>;
export declare function PopoverContent({ className, ...props }: PopoverContentProps): import("react").JSX.Element;
type DropdownMenuProps = ComponentProps<typeof DropdownMenu$1.Root>;
export declare function DropdownMenu(props: DropdownMenuProps): import("react").JSX.Element;
type DropdownMenuTriggerProps = ComponentProps<typeof DropdownMenu$1.Trigger>;
export declare function DropdownMenuTrigger(props: DropdownMenuTriggerProps): import("react").JSX.Element;
type DropdownMenuContentProps = ComponentProps<typeof DropdownMenu$1.Content>;
export declare function DropdownMenuContent({ className, ...props }: DropdownMenuContentProps): import("react").JSX.Element;
type DropdownMenuGroupProps = ComponentProps<typeof DropdownMenu$1.Group>;
export declare function DropdownMenuGroup(props: DropdownMenuGroupProps): import("react").JSX.Element;
type DropdownMenuLabelProps = ComponentProps<typeof DropdownMenu$1.Label>;
export declare function DropdownMenuLabel({ className, ...props }: DropdownMenuLabelProps): import("react").JSX.Element;
type DropdownMenuItemProps = ComponentProps<typeof DropdownMenu$1.Item> & {
  tone?: "default" | "danger";
  variant?: "default" | "danger";
};
export declare function DropdownMenuItem({ className, variant, tone, ...props }: DropdownMenuItemProps): import("react").JSX.Element;
type DropdownMenuCheckboxItemProps = ComponentProps<typeof DropdownMenu$1.CheckboxItem>;
export declare function DropdownMenuCheckboxItem({ className, children, ...props }: DropdownMenuCheckboxItemProps): import("react").JSX.Element;
type DropdownMenuSeparatorProps = ComponentProps<typeof DropdownMenu$1.Separator>;
export declare function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps): import("react").JSX.Element;
type DropdownMenuShortcutProps = ComponentProps<"span">;
export declare function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps): import("react").JSX.Element;
type DropdownMenuSubProps = ComponentProps<typeof DropdownMenu$1.Sub>;
export declare function DropdownMenuSub(props: DropdownMenuSubProps): import("react").JSX.Element;
type DropdownMenuSubTriggerProps = ComponentProps<typeof DropdownMenu$1.SubTrigger>;
export declare function DropdownMenuSubTrigger({ children, className, ...props }: DropdownMenuSubTriggerProps): import("react").JSX.Element;
type DropdownMenuSubContentProps = ComponentProps<typeof DropdownMenu$1.SubContent>;
export declare function DropdownMenuSubContent({ className, ...props }: DropdownMenuSubContentProps): import("react").JSX.Element;
type AlertDialogProps = ComponentProps<typeof AlertDialog$1.Root>;
export declare function AlertDialog(props: AlertDialogProps): import("react").JSX.Element;
type AlertDialogTriggerProps = ComponentProps<typeof AlertDialog$1.Trigger>;
export declare function AlertDialogTrigger(props: AlertDialogTriggerProps): import("react").JSX.Element;
type AlertDialogContentProps = ComponentProps<typeof AlertDialog$1.Content> & BackdropProps;
export declare function AlertDialogContent({ backdrop, className, ...props }: AlertDialogContentProps): import("react").JSX.Element;
type AlertDialogHeaderProps = ComponentProps<"div">;
export declare function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps): import("react").JSX.Element;
type AlertDialogTitleProps = ComponentProps<typeof AlertDialog$1.Title>;
export declare function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps): import("react").JSX.Element;
type AlertDialogDescriptionProps = ComponentProps<typeof AlertDialog$1.Description>;
export declare function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps): import("react").JSX.Element;
type AlertDialogFooterProps = ComponentProps<"div">;
export declare function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps): import("react").JSX.Element;
type AlertDialogCancelProps = ComponentProps<typeof AlertDialog$1.Cancel>;
export declare function AlertDialogCancel(props: AlertDialogCancelProps): import("react").JSX.Element;
type AlertDialogActionProps = ComponentProps<typeof AlertDialog$1.Action>;
export declare function AlertDialogAction(props: AlertDialogActionProps): import("react").JSX.Element;
type ButtonGroupProps = ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
};
export declare function ButtonGroup({ orientation, className, ...props }: ButtonGroupProps): import("react").JSX.Element;
type LinkProps = ComponentProps<"a"> & {
  variant?: "default" | "accent" | "muted";
  underline?: "hover" | "always" | "none";
  asChild?: boolean;
  disabled?: boolean;
};
export declare function Link({ variant, underline, disabled, asChild, children, className, ...props }: LinkProps): import("react").JSX.Element;
type AvatarProps = Omit<ComponentProps<"span">, "children"> & {
  src?: string;
  alt: string;
  fallback: ReactNode;
  size?: "sm" | "md" | "lg";
};
export declare function Avatar({ src, alt, fallback, size, className, ...props }: AvatarProps): import("react").JSX.Element;
type AvatarGroupProps = ComponentProps<"div">;
export declare function AvatarGroup({ className, ...props }: AvatarGroupProps): import("react").JSX.Element;
type AccessibleName = {
  "aria-label": string;
} | {
  "aria-labelledby": string;
};
type ChipProps = ComponentProps<"span"> & {
  size?: "sm" | "md" | "lg";
  variant?: "warning" | "default" | "accent" | "muted" | "danger" | "success" | "info";
  disabled?: boolean;
} & ({
  onRemove: () => void;
  removeLabel: string;
} | {
  onRemove?: never;
  removeLabel?: never;
});
export declare function Chip({ children, size, variant, disabled, onRemove, removeLabel, className, ...props }: ChipProps): import("react").JSX.Element;
type TagGroupProps = ComponentProps<"div"> & AccessibleName;
export declare function TagGroup({ children, className, ...props }: TagGroupProps): import("react").JSX.Element;
type SpinnerProps = ComponentProps<"span"> & {
  size?: "sm" | "md" | "lg";
  label?: string;
};
export declare function Spinner({ size, label, className, ...props }: SpinnerProps): import("react").JSX.Element;
type ProgressProps = Omit<ComponentProps<"div">, "children"> & AccessibleName & {
  size?: "sm" | "md" | "lg";
  value?: number;
  max?: number;
  tone?: "neutral" | "warning" | "accent" | "danger" | "success" | "info";
};
export declare function Progress({ size, value, max, tone, className, ...props }: ProgressProps): import("react").JSX.Element;
type AccordionProps = ComponentProps<typeof Accordion$1.Root>;
export declare function Accordion({ className, ...props }: AccordionProps): import("react").JSX.Element;
type AccordionItemProps = ComponentProps<typeof Accordion$1.Item>;
export declare function AccordionItem({ className, ...props }: AccordionItemProps): import("react").JSX.Element;
type AccordionTriggerProps = ComponentProps<typeof Accordion$1.Trigger>;
export declare function AccordionTrigger({ children, className, ...props }: AccordionTriggerProps): import("react").JSX.Element;
type AccordionContentProps = ComponentProps<typeof Accordion$1.Content>;
export declare function AccordionContent({ children, className, ...props }: AccordionContentProps): import("react").JSX.Element;
type InputGroupProps = ComponentProps<"div"> & {
  size?: FieldSize;
};
type InputGroupAddonProps = ComponentProps<"span">;
type InputGroupInputProps = ComponentProps<"input">;
export declare function InputGroup({ size, className, ...props }: InputGroupProps): import("react").JSX.Element;
export declare function InputGroupAddon({ className, ...props }: InputGroupAddonProps): import("react").JSX.Element;
export declare function InputGroupInput({ className, ...props }: InputGroupInputProps): import("react").JSX.Element;
type SearchFieldProps = Omit<InputGroupInputProps, "size" | "type" | "value" | "defaultValue"> & {
  size?: FieldSize | number;
  clearLabel: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
export declare function SearchField({ size, className, clearLabel, value, defaultValue, onValueChange, onChange, onKeyDown, disabled, readOnly, ...props }: SearchFieldProps): import("react").JSX.Element;
type NumberFieldProps = Omit<InputGroupInputProps, "size" | "type" | "value" | "defaultValue" | "min" | "max" | "step"> & {
  size?: FieldSize | number;
  incrementLabel: string;
  decrementLabel: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
};
export declare function NumberField({ size, className, incrementLabel, decrementLabel, value, defaultValue, min, max, step, onValueChange, onKeyDown, onBlur, onChange, disabled, readOnly, ...props }: NumberFieldProps): import("react").JSX.Element;
type Orientation = "horizontal" | "vertical";
type CheckboxGroupProps = Omit<ComponentProps<"div">, "defaultValue"> & {
  orientation?: Orientation;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  disabled?: boolean;
};
export declare function CheckboxGroup({ orientation, value, defaultValue, onValueChange, disabled, className, ...props }: CheckboxGroupProps): import("react").JSX.Element;
type RadioGroupProps = ComponentProps<typeof RadioGroup$1.Root>;
type RadioGroupItemProps = ComponentProps<typeof RadioGroup$1.Item> & {
  size?: "sm" | "md" | "lg";
};
export declare function RadioGroup({ orientation, className, ...props }: RadioGroupProps): import("react").JSX.Element;
export declare function RadioGroupItem({ size, className, ...props }: RadioGroupItemProps): import("react").JSX.Element;
type FieldsetProps = ComponentProps<"fieldset">;
export declare function Fieldset({ className, ...props }: FieldsetProps): import("react").JSX.Element;
type FieldsetLegendProps = ComponentProps<"legend">;
export declare function FieldsetLegend({ className, ...props }: FieldsetLegendProps): import("react").JSX.Element;
type FieldsetDescriptionProps = ComponentProps<"div">;
export declare function FieldsetDescription({ className, ...props }: FieldsetDescriptionProps): import("react").JSX.Element;
type FieldsetContentProps = ComponentProps<"div">;
export declare function FieldsetContent({ className, ...props }: FieldsetContentProps): import("react").JSX.Element;
type SliderProps = Omit<ComponentProps<typeof Slider$1.Root>, "children"> & ({
  thumbLabels: readonly [string, string];
} | {
  thumbLabels?: never;
  "aria-label": string;
});
export declare function Slider({ className, thumbLabels, "aria-label": label, orientation, min, max, defaultValue, value, disabled, ...props }: SliderProps): import("react").JSX.Element;
type DrawerProps = ComponentProps<typeof Dialog$1.Root>;
type DrawerTriggerProps = ComponentProps<typeof Dialog$1.Trigger>;
type DrawerCloseProps = ComponentProps<typeof Dialog$1.Close>;
/** 抽屉。焦点、Esc 关闭和焦点归还由 Radix Dialog 处理。 */
export declare function Drawer(props: DrawerProps): import("react").JSX.Element;
export declare function DrawerTrigger(props: DrawerTriggerProps): import("react").JSX.Element;
/** 关闭抽屉。常用 `asChild` 包一个 Button。 */
export declare function DrawerClose(props: DrawerCloseProps): import("react").JSX.Element;
type DrawerContentProps = ComponentProps<typeof Dialog$1.Content> & BackdropProps & {
  side?: "left" | "right" | "bottom";
  /** 右上角关闭按钮的读屏文字。不传就不显示这个按钮。 */
  closeLabel?: string;
};
/**
 * 抽屉本体，自带遮罩，渲染到 body 末尾。
 * 关闭后焦点回到打开前聚焦的元素（不一定是 DrawerTrigger）。
 * 里面必须有 DrawerTitle；没有 DrawerDescription 时传 `aria-describedby={undefined}`。
 */
export declare function DrawerContent({ className, children, side, backdrop, closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...props }: DrawerContentProps): import("react").JSX.Element;
type DrawerHeaderProps = ComponentProps<"div">;
export declare function DrawerHeader({ className, ...props }: DrawerHeaderProps): import("react").JSX.Element;
type DrawerTitleProps = ComponentProps<typeof Dialog$1.Title>;
export declare function DrawerTitle({ className, ...props }: DrawerTitleProps): import("react").JSX.Element;
type DrawerDescriptionProps = ComponentProps<typeof Dialog$1.Description>;
export declare function DrawerDescription({ className, ...props }: DrawerDescriptionProps): import("react").JSX.Element;
type DrawerFooterProps = ComponentProps<"div">;
/** 抽屉底部的按钮行，靠右排列。 */
export declare function DrawerFooter({ className, ...props }: DrawerFooterProps): import("react").JSX.Element;
type DrawerBodyProps = ComponentProps<"div">;
export declare function DrawerBody({ className, ...props }: DrawerBodyProps): import("react").JSX.Element;
type ContextMenuProps = ComponentProps<typeof ContextMenu$1.Root>;
export declare function ContextMenu(props: ContextMenuProps): import("react").JSX.Element;
type ContextMenuTriggerProps = ComponentProps<typeof ContextMenu$1.Trigger>;
export declare function ContextMenuTrigger(props: ContextMenuTriggerProps): import("react").JSX.Element;
type ContextMenuContentProps = ComponentProps<typeof ContextMenu$1.Content>;
export declare function ContextMenuContent({ className, ...props }: ContextMenuContentProps): import("react").JSX.Element;
type ContextMenuGroupProps = ComponentProps<typeof ContextMenu$1.Group>;
export declare function ContextMenuGroup(props: ContextMenuGroupProps): import("react").JSX.Element;
type ContextMenuLabelProps = ComponentProps<typeof ContextMenu$1.Label>;
export declare function ContextMenuLabel({ className, ...props }: ContextMenuLabelProps): import("react").JSX.Element;
type ContextMenuItemProps = ComponentProps<typeof ContextMenu$1.Item> & {
  tone?: "default" | "danger";
};
export declare function ContextMenuItem({ className, tone, ...props }: ContextMenuItemProps): import("react").JSX.Element;
type ContextMenuCheckboxItemProps = ComponentProps<typeof ContextMenu$1.CheckboxItem>;
export declare function ContextMenuCheckboxItem({ className, children, ...props }: ContextMenuCheckboxItemProps): import("react").JSX.Element;
type ContextMenuSeparatorProps = ComponentProps<typeof ContextMenu$1.Separator>;
export declare function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps): import("react").JSX.Element;
type ContextMenuShortcutProps = ComponentProps<"span">;
export declare function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps): import("react").JSX.Element;
type ContextMenuSubProps = ComponentProps<typeof ContextMenu$1.Sub>;
export declare function ContextMenuSub(props: ContextMenuSubProps): import("react").JSX.Element;
type ContextMenuSubTriggerProps = ComponentProps<typeof ContextMenu$1.SubTrigger>;
export declare function ContextMenuSubTrigger({ children, className, ...props }: ContextMenuSubTriggerProps): import("react").JSX.Element;
type ContextMenuSubContentProps = ComponentProps<typeof ContextMenu$1.SubContent>;
export declare function ContextMenuSubContent({ className, ...props }: ContextMenuSubContentProps): import("react").JSX.Element;
type PaginationProps = ComponentProps<"nav"> & {
  "aria-label": string;
};
export declare function Pagination({ className, ...props }: PaginationProps): import("react").JSX.Element;
type PaginationContentProps = ComponentProps<"ul">;
export declare function PaginationContent({ className, ...props }: PaginationContentProps): import("react").JSX.Element;
type PaginationItemProps = ComponentProps<"li">;
export declare function PaginationItem({ className, ...props }: PaginationItemProps): import("react").JSX.Element;
type PaginationButtonProps = ComponentProps<"button"> & {
  active?: boolean;
};
export declare function PaginationButton({ active, className, ...props }: PaginationButtonProps): import("react").JSX.Element;
type PaginationEllipsisProps = Omit<ComponentProps<"span">, "children"> & {
  label?: string;
};
export declare function PaginationEllipsis({ label, className, ...props }: PaginationEllipsisProps): import("react").JSX.Element;
type ScrollAreaProps = ComponentProps<typeof ScrollArea$1.Root> & {
  viewportProps?: Omit<ComponentProps<typeof ScrollArea$1.Viewport>, "children">;
  scrollbars?: ReactNode;
};
export declare function ScrollArea({ children, className, viewportProps, scrollbars, ...props }: ScrollAreaProps): import("react").JSX.Element;
type ScrollBarProps = ComponentProps<typeof ScrollArea$1.Scrollbar>;
export declare function ScrollBar({ orientation, className, ...props }: ScrollBarProps): import("react").JSX.Element;
type FormField = {
  name?: string;
  required?: boolean;
};
type Values<T> = {
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
};
type Selection = ({
  selectionMode?: "single";
} & Values<string | null>) | ({
  selectionMode: "multiple";
} & Values<string[]>);
type Div = ComponentProps<"div">;
export type ListBoxProps = Omit<Div, "defaultValue"> & FormField & Selection & AccessibleName;
export declare function ListBox(props: ListBoxProps): import("react").JSX.Element;
export type ListBoxOptionProps = Div & {
  value: string;
  disabled?: boolean;
};
export declare function ListBoxOption({ value, disabled, children, className, onClick, ...rest }: ListBoxOptionProps): import("react").JSX.Element;
export type ListBoxGroupProps = Div & AccessibleName;
export declare function ListBoxGroup(props: ListBoxGroupProps): import("react").JSX.Element;
export type ListBoxLabelProps = Div;
export declare function ListBoxLabel({ className, ...rest }: Div): import("react").JSX.Element;
export type ListBoxEmptyProps = Div;
export declare function ListBoxEmpty({ className, ...rest }: Div): import("react").JSX.Element;
export type ComboboxItem = {
  value: string;
  label: string;
  disabled?: boolean;
};
export type ComboboxProps = FormField & Selection & AccessibleName & Pick<ComponentProps<"input">, "id" | "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid" | "placeholder" | "disabled" | "readOnly" | "className"> & {
  items: readonly ComboboxItem[];
  empty: ReactNode;
  clearLabel?: string;
  filter?: (item: ComboboxItem, query: string) => boolean;
  onQueryChange?: (query: string) => void;
};
export declare function Combobox(props: ComboboxProps): import("react").JSX.Element;
export type InputOTPProps = AccessibleName & Pick<ComponentProps<"input">, "aria-invalid" | "aria-describedby" | "id" | "name" | "disabled" | "readOnly" | "className" | "required"> & {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
export declare function InputOTP({ length, value, defaultValue, onValueChange, className, ...props }: InputOTPProps): import("react").JSX.Element;
export type DateRange = {
  start: string;
  end: string;
};
export type CalendarOptions = {
  previousMonthLabel: string;
  nextMonthLabel: string;
  locale?: string;
  weekStartsOn?: 0 | 1;
  today?: string;
  minValue?: string;
  maxValue?: string;
  isDateDisabled?: (date: string) => boolean;
  className?: string;
};
type Props<T> = CalendarOptions & {
  /** 单日提交 YYYY-MM-DD，范围提交 start..end。 */
  name?: string;
  required?: boolean;
  value?: T | null;
  defaultValue?: T | null;
  onValueChange?: (value: T | null) => void;
};
export type CalendarProps = Props<string>;
export type RangeCalendarProps = Props<DateRange>;
export declare function Calendar(props: CalendarProps): import("react").JSX.Element;
export declare function RangeCalendar(props: RangeCalendarProps): import("react").JSX.Element;
type Trigger = Pick<ComponentProps<"button">, "disabled" | "aria-invalid" | "aria-describedby" | "id"> & {
  placeholder: string;
  clearLabel?: string;
  readOnly?: boolean;
  "aria-label": string;
};
export type DatePickerProps = Trigger & CalendarProps & {
  presets?: readonly {
    label: string;
    value: string;
  }[];
};
export type DateRangePickerProps = Trigger & RangeCalendarProps & {
  presets?: readonly {
    label: string;
    value: DateRange;
  }[];
};
export declare function DatePicker(props: DatePickerProps): import("react").JSX.Element;
export declare function DateRangePicker(props: DateRangePickerProps): import("react").JSX.Element;
export type TimeFieldProps = Pick<ComponentProps<"input">, "aria-invalid" | "aria-describedby" | "disabled" | "readOnly" | "className" | "name" | "required" | "id"> & {
  hourLabel: string;
  minuteLabel: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
export declare function TimeField({ hourLabel, minuteLabel, value, defaultValue, onValueChange, className, id, name, ...props }: TimeFieldProps): import("react").JSX.Element;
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
export declare function Table({ density, stickyHeader, containerClassName, sortDescriptor, defaultSortDescriptor, onSortChange, selectionMode: mode, selectedKeys, defaultSelectedKeys, onSelectionChange, allRowKeys: all, className, ...props }: TableProps): import("react").JSX.Element;
export declare function TableRow({ rowKey, selected, disabled, className, ...props }: TableRowProps): import("react").JSX.Element;
export declare function TableHead({ columnKey, sortable, sortLabel, children, className, ...props }: TableHeadProps): import("react").JSX.Element;
export declare function TableSelectAllCell({ label, disabled, className, ...props }: TableSelectAllCellProps): import("react").JSX.Element;
export declare function TableSelectionCell({ rowKey, label, disabled, className, ...props }: TableSelectionCellProps): import("react").JSX.Element;
export declare function TableEmpty({ colSpan, children, ...props }: TableEmptyProps): import("react").JSX.Element;
export declare function TableLoadingRows({ rows, columns, label }: TableLoadingRowsProps): import("react").JSX.Element[];
export declare function TableHeader({ className, ...props }: TableHeaderProps): import("react").JSX.Element;
export declare function TableBody(props: TableBodyProps): import("react").JSX.Element;
export declare function TableFooter({ className, ...props }: TableFooterProps): import("react").JSX.Element;
export declare function TableCell({ className, ...props }: TableCellProps): import("react").JSX.Element;
export declare function TableCaption({ className, ...props }: TableCaptionProps): import("react").JSX.Element;
export type ToggleButtonProps = Omit<ComponentProps<"button">, "value"> & {
  /** 受控按下状态（独立使用时生效） */
  pressed?: boolean;
  /** 非受控初始按下状态 */
  defaultPressed?: boolean;
  /** 状态变更回调（独立使用时触发） */
  onPressedChange?: (pressed: boolean) => void;
  /** 在 ToggleButtonGroup 中使用的唯一值 */
  value?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "ghost";
};
export type ToggleButtonGroupProps = Omit<ComponentProps<"div">, "defaultValue"> & AccessibleName & Selection & {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "ghost";
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  /** 单选模式下是否允许取消全部选中，默认 true */
  allowEmpty?: boolean;
};
export declare const toggleButtonVariants: (props?: ({
  size?: "sm" | "md" | "lg" | null | undefined;
  variant?: "ghost" | "default" | null | undefined;
  pressed?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare function ToggleButton({ value, pressed, defaultPressed, onPressedChange, onClick, disabled, className, ...props }: ToggleButtonProps): import("react").JSX.Element;
export declare function ToggleButtonGroup(props: ToggleButtonGroupProps): import("react").JSX.Element;
export type SurfaceLevel = "canvas" | "default" | "secondary" | "overlay" | "transparent";
export type SurfaceProps = ComponentProps<"div"> & {
  /** 表面层级，默认 "default" */
  level?: SurfaceLevel;
  /** 是否显示边框，默认 false */
  bordered?: boolean;
  /** 是否启用层级阴影，默认 false */
  elevated?: boolean;
  /** 将样式委托给唯一子元素（如 section / aside / main） */
  asChild?: boolean;
};
export declare const surfaceVariants: (props?: ({
  level?: "default" | "overlay" | "canvas" | "secondary" | "transparent" | null | undefined;
  bordered?: boolean | null | undefined;
  elevated?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare function Surface({ asChild, level, bordered, elevated, className, ...props }: SurfaceProps): import("react").JSX.Element;
export type CodeProps = ComponentProps<"code"> & {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "accent" | "success" | "info" | "warning" | "danger";
};
export type SnippetProps = Omit<ComponentProps<"div">, "children" | "onCopy"> & {
  /** 要复制的纯文本；未传 children 时同时作为展示文本 */
  code: string;
  /** 可选自定义展示内容（如带高亮的节点），复制仍使用 code */
  children?: ReactNode;
  /** 可选命令行提示符（如 "$"），纯装饰不参与复制 */
  symbol?: string;
  /** 复制按钮的可访问名称（必填，零硬编码文案） */
  copyLabel: string;
  /** 复制成功后的按钮标签与读屏播报文案（必填，零硬编码文案） */
  copiedLabel: string;
  /** 复制成功态保持毫秒数，默认 1600 */
  copiedDuration?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "surface" | "bordered";
  /** 隐藏复制按钮，默认 false */
  hideCopyButton?: boolean;
  /** 复制成功回调 */
  onCopy?: (code: string) => void;
  /** 复制失败回调（如浏览器禁用 Clipboard API） */
  onCopyError?: (error: unknown) => void;
};
export declare const codeVariants: (props?: ({
  size?: "sm" | "md" | "lg" | null | undefined;
  variant?: "default" | "danger" | "accent" | "warning" | "success" | "info" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare function Code({ size, variant, className, ...props }: CodeProps): import("react").JSX.Element;
export declare const snippetVariants: (props?: ({
  size?: "sm" | "md" | "lg" | null | undefined;
  variant?: "default" | "surface" | "bordered" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare function Snippet({ size, variant, code, children, symbol, copyLabel, copiedLabel, copiedDuration, hideCopyButton, onCopy, onCopyError, className, ...props }: SnippetProps): import("react").JSX.Element;
export type CloseButtonProps = Omit<IconButtonProps, "children" | "variant" | "size"> & {
  /** 关闭按钮可访问名称（必填，零硬编码文案） */
  label: string;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "default";
};
export declare function CloseButton({ size, variant, ...props }: CloseButtonProps): import("react").JSX.Element;
export type ScrollShadowVisibility = {
  top: boolean;
  bottom: boolean;
  left: boolean;
  right: boolean;
};
export type ScrollShadowProps = ComponentProps<"div"> & {
  /** 监测方向，默认 "vertical" */
  orientation?: "vertical" | "horizontal" | "both";
  /** 边缘渐变尺寸，默认 "md"（sm=20px / md=32px / lg=48px） */
  size?: "sm" | "md" | "lg";
  /** 是否隐藏原生滚动条，默认 false */
  hideScrollBar?: boolean;
  /** 是否启用遮罩效果，默认 true */
  isEnabled?: boolean;
  /** 边缘判定容差（px），默认 1 */
  offset?: number;
  /** 溢出状态变化回调 */
  onVisibilityChange?: (visibility: ScrollShadowVisibility) => void;
};
export declare function ScrollShadow({ orientation, size, hideScrollBar, isEnabled, offset, onVisibilityChange, ref, className, children, ...props }: ScrollShadowProps): import("react").JSX.Element;
export type DateFieldProps = Pick<ComponentProps<"input">, "id" | "name" | "required" | "disabled" | "readOnly" | "aria-invalid" | "aria-describedby" | "className"> & {
  /** 年份段读屏名称（必填） */
  yearLabel: string;
  /** 月份段读屏名称（必填） */
  monthLabel: string;
  /** 日期段读屏名称（必填） */
  dayLabel: string;
  /** ISO 8601 日期字符串 "YYYY-MM-DD" 或 "" */
  value?: string;
  /** 非受控初始值 */
  defaultValue?: string;
  /** 完整日期变更或清空时回调 */
  onValueChange?: (value: string) => void;
  /** 决定年/月/日顺序与分隔符的区域设置，默认 "en" */
  locale?: string;
  /** 最小日期 "YYYY-MM-DD" */
  min?: string;
  /** 最大日期 "YYYY-MM-DD" */
  max?: string;
};
export declare function DateField({ yearLabel, monthLabel, dayLabel, value, defaultValue, onValueChange, locale, min, max, id, name, className, ...props }: DateFieldProps): import("react").JSX.Element;
export type FormValidationErrors = Record<string, ReactNode | ReactNode[]>;
export type FormValidationBehavior = "native" | "aria";
export type FormProps = ComponentProps<"form"> & {
  /** 外部/服务端按字段 name 映射的校验错误 */
  validationErrors?: FormValidationErrors;
  /**
   * 校验展示模式：
   * - "native"（默认）：保留浏览器原生校验气泡，同时透传 validationErrors 至 Field
   * - "aria"：自动加 noValidate，捕获原生 Constraint Validation 的 validationMessage 并渲染至对应 FieldError
   */
  validationBehavior?: FormValidationBehavior;
  /** 当用户修改已有 validationErrors 的字段时触发，方便外部清除该字段服务端错误 */
  onClearError?: (name: string) => void;
};
/** 供自定义表单控件在 Form 子树内读取当前字段错误消息 */
export declare function useFormFieldError(name?: string): ReactNode;
export declare function Form({ validationErrors, validationBehavior, onClearError, onInput, onChange, onSubmit, onReset, noValidate, className, children, ...props }: FormProps): import("react").JSX.Element;
export type MeterTone = "auto" | "accent" | "success" | "warning" | "danger" | "info" | "neutral";
export type MeterSegment = {
  id: string;
  value: number;
  tone?: Exclude<MeterTone, "auto">;
  label?: string;
};
export type MeterProps = Omit<ComponentProps<"div">, "children"> & AccessibleName & ({
  value: number;
  segments?: never;
} | {
  value?: number;
  /** 各段按量程绘制，未指定 value 时以各段合计作为读屏值。 */
  segments: readonly MeterSegment[];
}) & {
  showLegend?: boolean;
  min?: number;
  max?: number;
  /** 低区间阈值（参考 HTML <meter>） */
  low?: number;
  /** 高区间阈值（参考 HTML <meter>） */
  high?: number;
  /** 最优参考值（参考 HTML <meter>） */
  optimum?: number;
  /** 语义色；默认 "auto" 按区间自动计算 */
  tone?: MeterTone;
  size?: "sm" | "md" | "lg";
  "aria-valuetext"?: string;
};
export declare function Meter({ min, max, value, segments, showLegend, low, high, optimum, tone, size, className, ...props }: MeterProps): import("react").JSX.Element;
export type ProgressCircleTone = "accent" | "neutral" | "info" | "success" | "warning" | "danger";
export type ProgressCircleProps = Omit<ComponentProps<"div">, "children"> & AccessibleName & {
  /** 省略或 NaN 时进入不确定态 */
  value?: number;
  /** 最大值，默认 100 */
  max?: number;
  /** 尺寸档：sm=20px / md=32px / lg=44px，默认 "md" */
  size?: "sm" | "md" | "lg";
  tone?: ProgressCircleTone;
  /** 可选中心插槽内容（如百分比数字或图标，由调用方传入，零硬编码文案） */
  children?: ReactNode;
};
export declare function ProgressCircle({ size, tone, value, max, children, className, ...props }: ProgressCircleProps): import("react").JSX.Element;
export type BadgeAnchorPlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";
export type BadgeAnchorVariant = "danger" | "accent" | "success" | "warning" | "info" | "default" | "muted";
export type BadgeAnchorProps = Omit<ComponentProps<"span">, "content"> & {
  /** 被附着的目标元素（如 Avatar / IconButton） */
  children: ReactNode;
  /** 角标显示内容（数字或短文本）；dot 为 true 时忽略 */
  content?: ReactNode;
  /** 红点/状态点模式，默认 false */
  dot?: boolean;
  /** 四角定位，默认 "top-right" */
  placement?: BadgeAnchorPlacement;
  /** 目标形状；"circle" 适配圆形 Avatar，自动向圆周内收，默认 "rectangle" */
  shape?: "rectangle" | "circle";
  /** 角标语义色，默认 "danger" */
  variant?: BadgeAnchorVariant;
  /** 隐藏角标，默认 false */
  invisible?: boolean;
  /** 角标可选可访问名称；未提供且为 dot 模式时自动设 aria-hidden="true" */
  badgeLabel?: string;
  /** 角标元素的额外类名 */
  badgeClassName?: string;
};
export declare function BadgeAnchor({ children, content, dot, placement, shape, variant, invisible, badgeLabel, badgeClassName, className, ...props }: BadgeAnchorProps): import("react").JSX.Element;
export declare const statusPillVariants: (props?: ({
  size?: "sm" | "md" | null | undefined;
  tone?: "default" | "danger" | "accent" | "warning" | "success" | "info" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type StatusPillProps = ComponentProps<"span"> & VariantProps<typeof statusPillVariants> & {
  pulse?: boolean;
  meta?: ReactNode;
  icon?: ReactNode;
};
export declare function StatusPill({ tone, size, pulse, icon, meta, className, children, ...props }: StatusPillProps): import("react").JSX.Element;
export type StatCardProps = ComponentProps<"div">;
export declare function StatCard({ className, ...props }: StatCardProps): import("react").JSX.Element;
export type StatCardValueProps = ComponentProps<"div"> & {
  size?: "sm" | "md" | "lg";
};
export declare function StatCardValue({ size, className, ...props }: StatCardValueProps): import("react").JSX.Element;
export type StatCardTrendProps = ComponentProps<"span"> & {
  tone?: "neutral" | "success" | "warning" | "danger";
};
export declare function StatCardTrend({ tone, className, ...props }: StatCardTrendProps): import("react").JSX.Element;
export type StatCardLabelProps = ComponentProps<"div">;
export declare function StatCardLabel({ className, ...props }: StatCardLabelProps): import("react").JSX.Element;
export type StatCardDescriptionProps = ComponentProps<"div">;
export declare function StatCardDescription({ className, ...props }: StatCardDescriptionProps): import("react").JSX.Element;
export type TimelineItemProps = ComponentProps<"li"> & {
  status?: "pending" | "active" | "done" | "warning" | "error";
  icon?: ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
};
export declare function TimelineItem({ status, icon, collapsible, defaultOpen, className, children, ...props }: TimelineItemProps): import("react").JSX.Element;
export type TimelineProps = ComponentProps<"ol">;
export declare function Timeline({ className, ...props }: TimelineProps): import("react").JSX.Element;
export type TimelineHeaderProps = ComponentProps<"span">;
export declare function TimelineHeader({ className, ...props }: TimelineHeaderProps): import("react").JSX.Element;
export type TimelineTitleProps = ComponentProps<"span">;
export declare function TimelineTitle({ className, ...props }: TimelineTitleProps): import("react").JSX.Element;
export type TimelineMetaProps = ComponentProps<"span">;
export declare function TimelineMeta({ className, ...props }: TimelineMetaProps): import("react").JSX.Element;
export type TimelineBodyProps = ComponentProps<"div">;
export declare function TimelineBody({ className, ...props }: TimelineBodyProps): import("react").JSX.Element;
export type ReasoningProps = ComponentProps<"details"> & {
  /** 展示处理中的脉动指示。 */
  streaming?: boolean;
  /** 显示在触发文字和箭头之间的补充信息。 */
  meta?: ReactNode;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};
export declare function Reasoning({ open, defaultOpen, onOpenChange, streaming, meta, className, children, onClick, ...props }: ReasoningProps): import("react").JSX.Element;
export type ReasoningTriggerProps = ComponentProps<"span">;
export declare function ReasoningTrigger({ className, ...props }: ReasoningTriggerProps): import("react").JSX.Element;
export type ReasoningContentProps = ComponentProps<"div">;
export declare function ReasoningContent({ className, ...props }: ReasoningContentProps): import("react").JSX.Element;
export type TreeItemProps = ComponentProps<"div"> & {
  /** 整棵树内唯一且稳定的节点标识。 */
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
};
export declare function TreeItem({ value, label, icon, meta, disabled, children, className, ...props }: TreeItemProps): import("react").JSX.Element;
export type TreeProps = Omit<ComponentProps<"ul">, "onSelect"> & {
  expandedKeys?: readonly string[];
  defaultExpandedKeys?: readonly string[];
  onExpandedChange?: (keys: string[]) => void;
  selectedKey?: string | null;
  defaultSelectedKey?: string | null;
  onSelect?: (key: string) => void;
};
export declare function Tree({ expandedKeys, defaultExpandedKeys, onExpandedChange, selectedKey, defaultSelectedKey, onSelect, className, children, ...props }: TreeProps): import("react").JSX.Element;
type Bar = ComponentProps<"div">;
export type ActionBarProps = Bar & {
  variant?: "plain" | "floating";
  size?: "sm" | "md";
};
export declare function ActionBar({ variant, size, className, ...props }: ActionBarProps): import("react").JSX.Element;
export type ToolRailProps = Bar & {
  orientation?: "vertical";
};
export declare function ToolRail({ orientation, className, ...props }: ToolRailProps): import("react").JSX.Element;
export type ComposerInputProps = Omit<ComponentProps<"textarea">, "onSubmit"> & {
  /** 达到行数上限后改为内部滚动。 */
  maxRows?: number;
  /** 允许单独按 Enter 提交，Shift + Enter 换行。 */
  submitOnEnter?: boolean;
  /** 收到输入文本，提交后由调用方决定是否清空。 */
  onSubmit?: (value: string) => void;
};
export declare function ComposerInput({ ref, maxRows, submitOnEnter, onSubmit, onKeyDown, onInput, className, value, ...props }: ComposerInputProps): import("react").JSX.Element;
export type ComposerProps = ComponentProps<"div">;
export declare function Composer({ className, ...props }: ComposerProps): import("react").JSX.Element;
export type ComposerAttachmentsProps = ComponentProps<"div">;
export declare function ComposerAttachments({ className, ...props }: ComposerAttachmentsProps): import("react").JSX.Element;
export type ComposerFooterProps = ComponentProps<"div">;
export declare function ComposerFooter({ className, ...props }: ComposerFooterProps): import("react").JSX.Element;
export type ComposerActionsProps = ComponentProps<"div">;
export declare function ComposerActions({ className, ...props }: ComposerActionsProps): import("react").JSX.Element;
export type TerminalStreamProps = ComponentProps<"div"> & {
  header?: ReactNode;
  maxHeight?: "max-h-40" | "max-h-64" | "max-h-80" | "max-h-96" | "max-h-none";
};
export declare function TerminalStream({ header, maxHeight, className, children, ...props }: TerminalStreamProps): import("react").JSX.Element;
export type TerminalStreamLineProps = ComponentProps<"div"> & {
  lineNumber?: number;
  level?: "default" | "info" | "success" | "warning" | "danger" | "muted";
};
export declare function TerminalStreamLine({ lineNumber, level, className, children, ...props }: TerminalStreamLineProps): import("react").JSX.Element;
export type TextDiffSegment = {
  kind: "equal" | "add" | "remove";
  text: string;
};
type Source = {
  segments: readonly TextDiffSegment[];
  before?: never;
  after?: never;
} | {
  before: string;
  after: string;
  segments?: never;
};
export type TextDiffHunk = Source & {
  id: string;
  /** 提供时由调用方控制审批状态。 */
  status?: "pending" | "accepted" | "rejected";
};
type Approval = {
  interactive: true;
  hunks: readonly TextDiffHunk[];
  segments?: never;
  before?: never;
  after?: never;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  acceptLabel: string;
  rejectLabel: string;
  acceptedLabel: string;
  rejectedLabel: string;
};
export type TextDiffProps = Omit<ComponentProps<"div">, "children"> & {
  mode?: "inline" | "lines";
} & ((Source & {
  interactive?: false;
}) | Approval);
export declare function TextDiff(input: TextDiffProps): import("react").JSX.Element;
export type CitationProps = Omit<ComponentProps<"button">, "title" | "children"> & {
  title: ReactNode;
  excerpt?: ReactNode;
  href: string;
  meta?: ReactNode;
  label: string;
};
export declare function Citation({ title, excerpt, href, meta, label, className, ...props }: CitationProps): import("react").JSX.Element;
export type SourceStackItem = {
  label: string;
  icon?: ReactNode;
  href?: string;
};
export type SourceStackProps = Omit<ComponentProps<"button">, "children"> & {
  /** 按顺序提供来源名称、可选图标和链接。 */
  items: readonly SourceStackItem[];
  /** 最多叠放的来源数量，弹层仍展示全部来源。 */
  max?: number;
  label: string;
};
export declare function SourceStack({ items, max, label, className, ...props }: SourceStackProps): import("react").JSX.Element;
export type HoverCardProps = ComponentProps<typeof HoverCard$1.Root>;
export declare function HoverCard(props: HoverCardProps): import("react").JSX.Element;
export type HoverCardTriggerProps = ComponentProps<typeof HoverCard$1.Trigger>;
export declare function HoverCardTrigger(props: HoverCardTriggerProps): import("react").JSX.Element;
export type HoverCardContentProps = ComponentProps<typeof HoverCard$1.Content>;
export declare function HoverCardContent({ className, ...props }: HoverCardContentProps): import("react").JSX.Element;
export type SegmentedControlProps = Omit<ComponentProps<typeof RadioGroup$1.Root>, "orientation" | "asChild"> & {
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
};
export declare function SegmentedControl({ children, size, fullWidth, className, onKeyDownCapture, ...props }: SegmentedControlProps): import("react").JSX.Element;
export type SegmentedControlItemProps = ComponentProps<typeof RadioGroup$1.Item>;
export declare function SegmentedControlItem({ className, ...props }: SegmentedControlItemProps): import("react").JSX.Element;
export type CodeBlockProps = Omit<ComponentProps<"div">, "children"> & {
  code: string;
  filename?: string;
  language?: string;
  showLineNumbers?: boolean;
  /** 从 1 开始的高亮行号。 */
  highlightLines?: readonly number[];
  /** 提供复制按钮名称后显示复制操作。 */
  copyLabel?: string;
  copiedLabel?: string;
  onCopyError?: (error: unknown) => void;
};
export declare function CodeBlock({ code, filename, language, showLineNumbers, highlightLines, copyLabel, copiedLabel, onCopyError, className, ...props }: CodeBlockProps): import("react").JSX.Element;
export type ThinkingIndicatorProps = ComponentProps<"span"> & {
  variant?: "shimmer" | "bars" | "pulse" | "dots";
  size?: "sm" | "md";
};
export declare function ThinkingIndicator({ variant, size, className, children, ...props }: ThinkingIndicatorProps): import("react").JSX.Element;
export type SparklineProps = Omit<ComponentProps<"svg">, "fill" | "children"> & {
  data: readonly number[];
  tone?: Exclude<MeterTone, "auto">;
  fill?: boolean;
  smooth?: boolean;
  label: string;
};
export declare function Sparkline({ data, label, tone, fill, smooth, className, ...props }: SparklineProps): import("react").JSX.Element;
export type SpanWaterfallItem = {
  start: number;
  duration: number;
  label: string;
  meta?: ReactNode;
  tone?: Exclude<MeterTone, "auto">;
  depth?: number;
};
export type SpanWaterfallRowProps = SpanWaterfallItem & {
  totalDuration: number;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
};
export type SpanWaterfallProps = ComponentProps<"div"> & {
  totalDuration: number;
  items?: readonly SpanWaterfallItem[];
  selectedIndex?: number;
  onSelectRow?: (index: number) => void;
};
export declare function SpanWaterfall({ totalDuration, items, selectedIndex, onSelectRow, className, children, ...props }: SpanWaterfallProps): import("react").JSX.Element;
export declare function SpanWaterfallRow({ totalDuration, start, duration, label, meta, depth, tone, selected, onSelect, className }: SpanWaterfallRowProps): import("react").JSX.Element;
export type FileDropzoneProps = {
  label: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
  className?: string;
};
export declare function FileDropzone({ label, accept, multiple, disabled, onFiles, className }: FileDropzoneProps): import("react").JSX.Element;
export type AttachmentListProps = ComponentProps<"ul">;
export declare function AttachmentList({ className, ...props }: AttachmentListProps): import("react").JSX.Element;
export type AttachmentItemProps = {
  name: string;
  meta?: ReactNode;
  status?: ReactNode;
  className?: string;
} & ({
  onRemove: () => void;
  removeLabel: string;
} | {
  onRemove?: never;
  removeLabel?: never;
});
export declare function AttachmentItem({ name, meta, status, onRemove, removeLabel, className }: AttachmentItemProps): import("react").JSX.Element;
export { type AccordionContentProps, type AccordionItemProps, type AccordionProps, type AccordionTriggerProps, type AlertDialogActionProps, type AlertDialogCancelProps, type AlertDialogContentProps, type AlertDialogDescriptionProps, type AlertDialogFooterProps, type AlertDialogHeaderProps, type AlertDialogProps, type AlertDialogTitleProps, type AlertDialogTriggerProps, type AvatarGroupProps, type AvatarProps, type BadgeProps, type BannerProps, type BreadcrumbItemProps, type BreadcrumbLinkProps, type BreadcrumbPageProps, type BreadcrumbProps, type BreadcrumbSeparatorProps, type ButtonGroupProps, type ButtonProps, type CardContentProps, type CardDescriptionProps, type CardFooterProps, type CardHeaderProps, type CardProps, type CardTitleProps, type CheckboxGroupProps, type CheckboxProps, type ChipProps, type CommandDialogProps, type CommandEmptyProps, type CommandInputProps, type CommandItemDescriptionProps, type CommandItemProps, type CommandItemTitleProps, type CommandListProps, type CommandProps, type CommandShortcutProps, type ContextMenuCheckboxItemProps, type ContextMenuContentProps, type ContextMenuGroupProps, type ContextMenuItemProps, type ContextMenuLabelProps, type ContextMenuProps, type ContextMenuSeparatorProps, type ContextMenuShortcutProps, type ContextMenuSubContentProps, type ContextMenuSubProps, type ContextMenuSubTriggerProps, type ContextMenuTriggerProps, type DialogCloseProps, type DialogContentProps, type DialogDescriptionProps, type DialogFooterProps, type DialogHeaderProps, type DialogOverlayProps, type DialogProps, type DialogTitleProps, type DialogTriggerProps, type DisclosureContentProps, type DisclosureProps, type DisclosureTriggerProps, type DrawerBodyProps, type DrawerCloseProps, type DrawerContentProps, type DrawerDescriptionProps, type DrawerFooterProps, type DrawerHeaderProps, type DrawerProps, type DrawerTitleProps, type DrawerTriggerProps, type DropdownMenuCheckboxItemProps, type DropdownMenuContentProps, type DropdownMenuGroupProps, type DropdownMenuItemProps, type DropdownMenuLabelProps, type DropdownMenuProps, type DropdownMenuSeparatorProps, type DropdownMenuShortcutProps, type DropdownMenuSubContentProps, type DropdownMenuSubProps, type DropdownMenuSubTriggerProps, type DropdownMenuTriggerProps, type EmptyStateProps, type FieldControlProps, type FieldDescriptionProps, type FieldErrorProps, type FieldLabelProps, type FieldProps, type FieldsetContentProps, type FieldsetDescriptionProps, type FieldsetLegendProps, type FieldsetProps, type IconButtonProps, type IconProps, type InlineProps, type InputGroupAddonProps, type InputGroupInputProps, type InputGroupProps, type InputProps, type KbdGroupProps, type KbdProps, type LinkProps, type ListProps, type ListRowActionsProps, type ListRowDescriptionProps, type ListRowMainProps, type ListRowProps, type ListRowTitleProps, type NumberFieldProps, type PageHeaderProps, type PageTitleProps, type PaginationButtonProps, type PaginationContentProps, type PaginationEllipsisProps, type PaginationItemProps, type PaginationProps, type PopoverCloseProps, type PopoverContentProps, type PopoverProps, type PopoverTriggerProps, type ProgressProps, type RadioGroupItemProps, type RadioGroupProps, type RadioProps, type ScrollAreaProps, type ScrollBarProps, type SearchFieldProps, type SectionTitleProps, type SelectOptGroupProps, type SelectOptionProps, type SelectProps, type SeparatorProps, type SkeletonProps, type SliderProps, type SpinnerProps, type StackProps, type SwitchProps, type TabsContentProps, type TabsListProps, type TabsProps, type TabsTriggerProps, type TagGroupProps, type TextareaProps, type ToasterProps, type TooltipContentProps, type TooltipProps, type TooltipProviderProps, type TooltipTriggerProps, toast };