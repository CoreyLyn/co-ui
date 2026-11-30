import { ClassValue } from "clsx";
import { LucideIcon, LucideProps } from "lucide-react";
import { ComponentProps } from "react";
import { VariantProps } from "class-variance-authority";
import { Switch as Switch$1 } from "radix-ui";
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
  variant?: "danger" | "default" | "primary" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  /** 把样式交给唯一的子元素（例如链接）渲染，而不是渲染 `<button>`。 */
  asChild?: boolean;
};
export declare function Button({ className, variant, asChild, type, ...props }: ButtonProps): import("react").JSX.Element;
type InputProps = ComponentProps<"input">;
export declare function Input({ className, ...props }: InputProps): import("react").JSX.Element;
type SelectProps = ComponentProps<"select">;
/** 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。 */
export declare function Select({ className, ...props }: SelectProps): import("react").JSX.Element;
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
  tone?: "default" | "muted" | "warning" | null | undefined;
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
  variant?: "accent" | "default" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;
/** 计数或简短标签。 */
export declare function Badge({ className, variant, ...props }: BadgeProps): import("react").JSX.Element;
export type { BadgeProps, BreadcrumbItemProps, BreadcrumbLinkProps, BreadcrumbPageProps, BreadcrumbProps, BreadcrumbSeparatorProps, ButtonProps, CardProps, IconProps, InputProps, KbdProps, ListProps, ListRowActionsProps, ListRowDescriptionProps, ListRowMainProps, ListRowProps, ListRowTitleProps, PageHeaderProps, PageTitleProps, SectionTitleProps, SelectOptGroupProps, SelectOptionProps, SelectProps, SwitchProps };