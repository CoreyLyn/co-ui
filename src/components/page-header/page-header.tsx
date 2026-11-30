import type { ComponentProps } from "react";
import { Slash } from "lucide-react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn";
import { Icon } from "../icon/icon";

export type PageHeaderProps = ComponentProps<"header">;

/** 页面顶部：放 Breadcrumb 和 PageTitle。 */
export function PageHeader({ className, ...props }: PageHeaderProps) {
  return <header data-slot="page-header" className={cn("mb-4 flex flex-col gap-1", className)} {...props} />;
}

export type PageTitleProps = ComponentProps<"h1"> & { asChild?: boolean };

export function PageTitle({ className, asChild = false, ...props }: PageTitleProps) {
  const Comp = asChild ? Slot.Root : "h1";
  return <Comp data-slot="page-title" className={cn("text-2xl font-semibold", className)} {...props} />;
}

export type BreadcrumbProps = ComponentProps<"nav"> & {
  /** 导航区域的读屏名称，必须由使用者提供。 */
  "aria-label": string;
};

export function Breadcrumb({ className, children, ...props }: BreadcrumbProps) {
  return (
    <nav data-slot="breadcrumb" className={className} {...props}>
      <ol className="flex flex-wrap items-center gap-2 text-fg-muted">{children}</ol>
    </nav>
  );
}

export type BreadcrumbItemProps = ComponentProps<"li">;

export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex min-w-0 items-center", className)} {...props} />;
}

export type BreadcrumbLinkProps = ComponentProps<"a"> & {
  /** 用唯一的子元素（例如路由库的链接或 `<button>`）代替 `<a>`。 */
  asChild?: boolean;
};

export function BreadcrumbLink({ className, asChild = false, ...props }: BreadcrumbLinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "cursor-pointer rounded-sm text-fg-muted transition-colors hover:text-fg",
        "focus-visible:outline-2 focus-visible:outline-accent",
        className,
      )}
      {...props}
    />
  );
}

export type BreadcrumbPageProps = ComponentProps<"span">;

/** 当前页，放在最后一个 BreadcrumbItem 里。 */
export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return <span data-slot="breadcrumb-page" aria-current="page" className={cn("truncate text-fg", className)} {...props} />;
}

export type BreadcrumbSeparatorProps = ComponentProps<"li">;

export function BreadcrumbSeparator({ className, children, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("text-fg-faint", className)}
      {...props}
    >
      {children ?? <Icon icon={Slash} />}
    </li>
  );
}
