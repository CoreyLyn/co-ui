import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { ExternalLink } from "lucide-react";
import { Icon } from "../icon/icon";
import { Popover, PopoverTrigger, PopoverContent } from "../popover/popover";
import { focusRing } from "../../lib/focus";
import { useId } from "react";
export type CitationProps = Omit<ComponentProps<"button">, "title" | "children"> & {
  title: ReactNode;
  excerpt?: ReactNode;
  href: string;
  meta?: ReactNode;
  label: string;
};
export function Citation({ title, excerpt, href, meta, label, className, ...props }: CitationProps) {
  const id = useId();
  return (
    <Popover>
      <PopoverTrigger
        data-slot="citation"
        className={cn(
          "inline-flex min-h-5 items-center gap-1 rounded-full bg-accent-soft px-2 align-middle text-xs font-semibold text-accent-strong hover:underline",
          focusRing,
          className,
        )}
        {...props}
      >
        {label}
      </PopoverTrigger>
      <PopoverContent aria-labelledby={id} className="flex flex-col gap-2 text-md">
        <a
          id={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex items-center justify-between gap-2 rounded-sm font-semibold hover:underline",
            focusRing,
          )}
        >
          {title}
          <Icon icon={ExternalLink} />
        </a>
        {excerpt != null && <div className="text-fg-muted">{excerpt}</div>}
        <div className="truncate text-sm text-accent-strong">{meta ?? href}</div>
      </PopoverContent>
    </Popover>
  );
}
export type SourceStackItem = { label: string; icon?: ReactNode; href?: string };
export type SourceStackProps = Omit<ComponentProps<"button">, "children"> & {
  /** 按顺序提供来源名称、可选图标和链接。 */
  items: readonly SourceStackItem[];
  /** 最多叠放的来源数量，弹层仍展示全部来源。 */
  max?: number;
  label: string;
};
export function SourceStack({ items, max = 3, label, className, ...props }: SourceStackProps) {
  const trigger = (
    <button
      type="button"
      data-slot="source-stack"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pe-3 ps-1 text-sm font-medium text-fg hover:bg-hover",
        focusRing,
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="flex -space-x-1.5">
        {items.slice(0, Math.max(0, max)).map(({ label, icon }, i) => (
          <span
            key={i}
            className="flex size-6 items-center justify-center rounded-full border border-border bg-canvas text-xs font-semibold text-accent-strong"
          >
            {icon ?? Array.from(label)[0]}
          </span>
        ))}
      </span>
      {label}
    </button>
  );
  if (props.onClick) return trigger;
  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent aria-label={label} className="flex flex-col gap-2 text-md">
        {items.map(({ label, href, icon }, i) => {
          const Item = href ? "a" : "span";
          return (
            <Item
              key={i}
              href={href}
              className={cn("flex items-center gap-2 rounded-sm", href && "hover:underline", focusRing)}
            >
              {icon}
              {label}
              {href && <Icon icon={ExternalLink} className="ms-auto" />}
            </Item>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
