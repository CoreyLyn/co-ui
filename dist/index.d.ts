import { ClassValue } from "clsx";
import { LucideIcon, LucideProps } from "lucide-react";
import { ComponentProps, ReactNode, Ref } from "react";
import { VariantProps } from "class-variance-authority";
import { AlertDialog as AlertDialog$1, Dialog as Dialog$1, DropdownMenu as DropdownMenu$1, Popover as Popover$1, Separator as Separator$1, Switch as Switch$1, Tabs as Tabs$1, Tooltip as Tooltip$1 } from "radix-ui";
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
  variant?: "default" | "danger" | "primary" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  /** 把样式交给唯一的子元素（例如链接）渲染，而不是渲染 `<button>`。 */
  asChild?: boolean;
};
export declare function Button({ className, variant, asChild, type, ...props }: ButtonProps): import("react").JSX.Element;
type InputProps = ComponentProps<"input">;
export declare function Input({ className, ...props }: InputProps): import("react").JSX.Element;
type SelectProps = ComponentProps<"select"> & {
  readOnly?: boolean;
  wrapperClassName?: string;
};
/**
 * 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。
 * 箭头不用系统自带的（位置和样式无法控制），改为叠一个 lucide 的 ChevronDown，离右边框 8px。
 * `className` 作用在 `<select>` 上。
 */
export declare function Select({ className, wrapperClassName, readOnly, onPointerDown, onMouseDown, onClick, onKeyDown, ...props }: SelectProps): import("react").JSX.Element;
type SelectOptionProps = ComponentProps<"option">;
export declare function SelectOption(props: SelectOptionProps): import("react").JSX.Element;
type SelectOptGroupProps = ComponentProps<"optgroup">;
export declare function SelectOptGroup(props: SelectOptGroupProps): import("react").JSX.Element;
type SwitchProps = ComponentProps<typeof Switch$1.Root>;
/**
 * 开关。需要可读的名称：用 `<label htmlFor>` 关联，或传入 `aria-label`。
 */
export declare function Switch({ className, ...props }: SwitchProps): import("react").JSX.Element;
export declare const cardVariants: (props?: ({
  tone?: "default" | "muted" | "danger" | "warning" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;
/** 带圆角和内边距的容器。内部排版交给使用者。 */
export declare function Card({ className, tone, ...props }: CardProps): import("react").JSX.Element;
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
type KbdProps = ComponentProps<"kbd">;
/** 键盘按键或快捷键。 */
export declare function Kbd({ className, ...props }: KbdProps): import("react").JSX.Element;
export declare const badgeVariants: (props?: ({
  variant?: "default" | "muted" | "accent" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;
/** 计数或简短标签。 */
export declare function Badge({ className, variant, ...props }: BadgeProps): import("react").JSX.Element;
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
type DialogContentProps = ComponentProps<typeof Dialog$1.Content> & {
  /** 右上角关闭按钮的读屏文字。不传就不显示这个按钮。 */
  closeLabel?: string;
};
/**
 * 对话框本体，自带遮罩，渲染到 body 末尾。
 * 关闭后焦点回到打开前聚焦的元素（不一定是 DialogTrigger）。
 * 里面必须有 DialogTitle；没有 DialogDescription 时传 `aria-describedby={undefined}`。
 */
export declare function DialogContent({ className, children, closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...props }: DialogContentProps): import("react").JSX.Element;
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
type IconButtonProps = Omit<ButtonProps, "asChild" | "variant" | "aria-label" | "title"> & {
  label: string;
  nativeTitle?: boolean;
  size?: "default" | "sm";
  variant?: "default" | "ghost" | "danger" | "primary";
};
export declare function IconButton({ label, nativeTitle, size, variant, className, ...props }: IconButtonProps): import("react").JSX.Element;
type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size">;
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
export declare function Field({ controlId, label, description, error, describedBy, children, className, ...props }: FieldProps): import("react").JSX.Element;
type TextareaProps = ComponentProps<"textarea">;
export declare function Textarea({ className, ...props }: TextareaProps): import("react").JSX.Element;
type SkeletonProps = ComponentProps<"div">;
export declare function Skeleton({ className, ...props }: SkeletonProps): import("react").JSX.Element;
type SeparatorProps = ComponentProps<typeof Separator$1.Root>;
export declare function Separator({ className, orientation, decorative, ...props }: SeparatorProps): import("react").JSX.Element;
type TabsProps = ComponentProps<typeof Tabs$1.Root>;
export declare function Tabs({ className, ...props }: TabsProps): import("react").JSX.Element;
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
  variant?: "default" | "danger";
};
export declare function DropdownMenuItem({ className, variant, ...props }: DropdownMenuItemProps): import("react").JSX.Element;
type DropdownMenuCheckboxItemProps = ComponentProps<typeof DropdownMenu$1.CheckboxItem>;
export declare function DropdownMenuCheckboxItem({ className, children, ...props }: DropdownMenuCheckboxItemProps): import("react").JSX.Element;
type DropdownMenuSeparatorProps = ComponentProps<typeof DropdownMenu$1.Separator>;
export declare function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps): import("react").JSX.Element;
type DropdownMenuShortcutProps = ComponentProps<"span">;
export declare function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps): import("react").JSX.Element;
type AlertDialogProps = ComponentProps<typeof AlertDialog$1.Root>;
export declare function AlertDialog(props: AlertDialogProps): import("react").JSX.Element;
type AlertDialogTriggerProps = ComponentProps<typeof AlertDialog$1.Trigger>;
export declare function AlertDialogTrigger(props: AlertDialogTriggerProps): import("react").JSX.Element;
type AlertDialogContentProps = ComponentProps<typeof AlertDialog$1.Content>;
export declare function AlertDialogContent({ className, ...props }: AlertDialogContentProps): import("react").JSX.Element;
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
export { type AlertDialogActionProps, type AlertDialogCancelProps, type AlertDialogContentProps, type AlertDialogDescriptionProps, type AlertDialogFooterProps, type AlertDialogHeaderProps, type AlertDialogProps, type AlertDialogTitleProps, type AlertDialogTriggerProps, type BadgeProps, type BannerProps, type BreadcrumbItemProps, type BreadcrumbLinkProps, type BreadcrumbPageProps, type BreadcrumbProps, type BreadcrumbSeparatorProps, type ButtonProps, type CardProps, type CheckboxProps, type CommandDialogProps, type CommandEmptyProps, type CommandInputProps, type CommandItemDescriptionProps, type CommandItemProps, type CommandItemTitleProps, type CommandListProps, type CommandProps, type CommandShortcutProps, type DialogCloseProps, type DialogContentProps, type DialogDescriptionProps, type DialogFooterProps, type DialogHeaderProps, type DialogOverlayProps, type DialogProps, type DialogTitleProps, type DialogTriggerProps, type DisclosureContentProps, type DisclosureProps, type DisclosureTriggerProps, type DropdownMenuCheckboxItemProps, type DropdownMenuContentProps, type DropdownMenuGroupProps, type DropdownMenuItemProps, type DropdownMenuLabelProps, type DropdownMenuProps, type DropdownMenuSeparatorProps, type DropdownMenuShortcutProps, type DropdownMenuTriggerProps, type EmptyStateProps, type FieldControlProps, type FieldDescriptionProps, type FieldErrorProps, type FieldLabelProps, type FieldProps, type IconButtonProps, type IconProps, type InputProps, type KbdProps, type ListProps, type ListRowActionsProps, type ListRowDescriptionProps, type ListRowMainProps, type ListRowProps, type ListRowTitleProps, type PageHeaderProps, type PageTitleProps, type PopoverCloseProps, type PopoverContentProps, type PopoverProps, type PopoverTriggerProps, type RadioProps, type SectionTitleProps, type SelectOptGroupProps, type SelectOptionProps, type SelectProps, type SeparatorProps, type SkeletonProps, type SwitchProps, type TabsContentProps, type TabsListProps, type TabsProps, type TabsTriggerProps, type TextareaProps, type ToasterProps, type TooltipContentProps, type TooltipProps, type TooltipProviderProps, type TooltipTriggerProps, toast };