import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { jsx } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { Slot, Switch as Switch$1 } from "radix-ui";
import { Slash } from "lucide-react";

// src/lib/cn.ts
const twMerge = extendTailwindMerge({ override: { theme: {
	text: [
		"xs",
		"sm",
		"md",
		"base",
		"lg",
		"xl",
		"2xl"
	],
	radius: [
		"xs",
		"sm",
		"md",
		"lg",
		"xl",
		"2xl",
		"full"
	],
	shadow: ["overlay"],
	leading: [
		"none",
		"snug",
		"normal"
	],
	"font-weight": [
		"normal",
		"medium",
		"semibold",
		"bold"
	],
	font: ["sans"],
	breakpoint: ["md"],
	color: [
		"canvas",
		"surface",
		"selected",
		"hover",
		"line",
		"border",
		"border-strong",
		"fg",
		"fg-muted",
		"fg-faint",
		"accent",
		"accent-soft",
		"accent-strong",
		"accent-fg",
		"badge",
		"badge-fg",
		"danger",
		"highlight",
		"warning-soft",
		"warning-line",
		"backdrop",
		"shadow"
	]
} } });
/** 合并类名；冲突时后面的（通常是外部传入的 className）生效。 */
function cn(...inputs) {
	return twMerge(clsx(inputs));
}

// src/components/icon/icon.tsx
/**
* 图标规范：lucide 的 24 格画布，线宽 2，圆头圆角，显示为 16px（实际线宽约 1.33px）。
* lucide 没有的图标按同一规范绘制，再交给 Icon 渲染。
*/
const iconSpec = {
	size: 16,
	strokeWidth: 2,
	viewBox: "0 0 24 24",
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
/**
* 按统一尺寸和线宽渲染 lucide 图标。默认是装饰性的（对读屏隐藏）；
* 传入 `aria-label` 时作为有意义的图片暴露给读屏。
*/
function Icon({ icon: Glyph, className, ...props }) {
	const labelled = props["aria-label"] !== void 0;
	return /* @__PURE__ */ jsx(Glyph, {
		size: iconSpec.size,
		strokeWidth: iconSpec.strokeWidth,
		"aria-hidden": labelled ? void 0 : true,
		role: labelled ? "img" : void 0,
		"data-slot": "icon",
		className: cn("shrink-0", className),
		...props
	});
}

// src/components/button/button.tsx
const buttonVariants = cva([
	"inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border px-3",
	"whitespace-nowrap select-none",
	"focus-visible:outline-2 focus-visible:outline-accent",
	"disabled:cursor-default disabled:opacity-50"
], {
	variants: { variant: {
		default: "border-border bg-canvas text-fg focus-visible:-outline-offset-1 enabled:hover:bg-surface",
		primary: "border-accent bg-accent text-accent-fg focus-visible:outline-offset-1 enabled:hover:bg-accent-strong",
		danger: "border-danger bg-danger text-canvas focus-visible:outline-offset-1 focus-visible:outline-danger enabled:hover:bg-danger/90"
	} },
	defaultVariants: { variant: "default" }
});
function Button({ className, variant, asChild = false, type, ...props }) {
	const Comp = asChild ? Slot.Root : "button";
	return /* @__PURE__ */ jsx(Comp, {
		"data-slot": "button",
		"data-variant": variant ?? "default",
		type: asChild ? type : type ?? "button",
		className: cn(buttonVariants({ variant }), className),
		...props
	});
}

// src/components/input/input.tsx
/** 和 Input、Select 共用的外观：高 30px、细边框、焦点时显示强调色描边。 */
const fieldClassName = [
	"h-7.5 min-w-50 rounded-md border border-border bg-canvas px-2 text-fg",
	"focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-accent",
	"disabled:cursor-default disabled:opacity-50",
	"max-md:w-full max-md:min-w-0"
];
function Input({ className, ...props }) {
	return /* @__PURE__ */ jsx("input", {
		"data-slot": "input",
		className: cn(fieldClassName, "placeholder:text-fg-faint", className),
		...props
	});
}

// src/components/select/select.tsx
/** 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。 */
function Select({ className, ...props }) {
	return /* @__PURE__ */ jsx("select", {
		"data-slot": "select",
		className: cn(fieldClassName, "cursor-pointer", className),
		...props
	});
}
function SelectOption(props) {
	return /* @__PURE__ */ jsx("option", {
		"data-slot": "select-option",
		...props
	});
}
function SelectOptGroup(props) {
	return /* @__PURE__ */ jsx("optgroup", {
		"data-slot": "select-optgroup",
		...props
	});
}

// src/components/switch/switch.tsx
/**
* 开关。需要可读的名称：用 `<label htmlFor>` 关联，或传入 `aria-label`。
*/
function Switch({ className, ...props }) {
	return /* @__PURE__ */ jsx(Switch$1.Root, {
		"data-slot": "switch",
		className: cn("inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full bg-fg-faint p-0.5 transition-colors", "state-checked:bg-accent", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent", "disabled:cursor-default disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ jsx(Switch$1.Thumb, {
			"data-slot": "switch-thumb",
			className: "pointer-events-none block size-3 rounded-full bg-canvas transition-transform state-checked:translate-x-3 state-checked:bg-accent-fg"
		})
	});
}

// src/components/card/card.tsx
const cardVariants = cva("rounded-xl border px-3.5 py-2.5", {
	variants: { tone: {
		default: "border-line bg-canvas",
		muted: "border-transparent bg-surface",
		warning: "border-warning-line bg-warning-soft"
	} },
	defaultVariants: { tone: "default" }
});
/** 带圆角和内边距的容器。内部排版交给使用者。 */
function Card({ className, tone, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card",
		"data-tone": tone ?? "default",
		className: cn(cardVariants({ tone }), className),
		...props
	});
}

// src/components/list/list.tsx
/** 一组以分隔线隔开的行。 */
function List({ className, ...props }) {
	return /* @__PURE__ */ jsx("ul", {
		"data-slot": "list",
		className: cn("flex flex-col", className),
		...props
	});
}
/** 一行：左边是 ListRowMain，右边是 ListRowActions。 */
function ListRow({ className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "list-row",
		className: cn("flex min-h-13 items-center gap-4 border-b border-line py-2", className),
		...props
	});
}
function ListRowMain({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "list-row-main",
		className: cn("flex min-w-0 flex-1 flex-col", className),
		...props
	});
}
function ListRowTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "list-row-title",
		className: cn("font-medium", className),
		...props
	});
}
function ListRowDescription({ className, tone = "default", ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "list-row-description",
		"data-tone": tone,
		className: cn("text-md", tone === "danger" ? "text-danger" : "text-fg-muted", className),
		...props
	});
}
function ListRowActions({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "list-row-actions",
		className: cn("flex shrink-0 items-center gap-2", className),
		...props
	});
}

// src/components/page-header/page-header.tsx
/** 页面顶部：放 Breadcrumb 和 PageTitle。 */
function PageHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("header", {
		"data-slot": "page-header",
		className: cn("mb-4 flex flex-col gap-1", className),
		...props
	});
}
function PageTitle({ className, asChild = false, ...props }) {
	const Comp = asChild ? Slot.Root : "h1";
	return /* @__PURE__ */ jsx(Comp, {
		"data-slot": "page-title",
		className: cn("text-2xl font-semibold", className),
		...props
	});
}
function Breadcrumb({ className, children, ...props }) {
	return /* @__PURE__ */ jsx("nav", {
		"data-slot": "breadcrumb",
		className,
		...props,
		children: /* @__PURE__ */ jsx("ol", {
			className: "flex flex-wrap items-center gap-2 text-fg-muted",
			children
		})
	});
}
function BreadcrumbItem({ className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "breadcrumb-item",
		className: cn("inline-flex min-w-0 items-center", className),
		...props
	});
}
function BreadcrumbLink({ className, asChild = false, ...props }) {
	const Comp = asChild ? Slot.Root : "a";
	return /* @__PURE__ */ jsx(Comp, {
		"data-slot": "breadcrumb-link",
		className: cn("cursor-pointer rounded-sm text-fg-muted transition-colors hover:text-fg", "focus-visible:outline-2 focus-visible:outline-accent", className),
		...props
	});
}
/** 当前页，放在最后一个 BreadcrumbItem 里。 */
function BreadcrumbPage({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "breadcrumb-page",
		"aria-current": "page",
		className: cn("truncate text-fg", className),
		...props
	});
}
function BreadcrumbSeparator({ className, children, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "breadcrumb-separator",
		role: "presentation",
		"aria-hidden": "true",
		className: cn("text-fg-faint", className),
		...props,
		children: children ?? /* @__PURE__ */ jsx(Icon, { icon: Slash })
	});
}

// src/components/section-title/section-title.tsx
/** 页面内一组内容的小标题。 */
function SectionTitle({ className, asChild = false, ...props }) {
	const Comp = asChild ? Slot.Root : "h2";
	return /* @__PURE__ */ jsx(Comp, {
		"data-slot": "section-title",
		className: cn("mt-7 mb-1 text-md font-semibold text-fg-muted", className),
		...props
	});
}

// src/components/kbd/kbd.tsx
/** 键盘按键或快捷键。 */
function Kbd({ className, ...props }) {
	return /* @__PURE__ */ jsx("kbd", {
		"data-slot": "kbd",
		className: cn("rounded-sm border border-line bg-surface px-1.5 py-px font-sans text-sm whitespace-nowrap text-fg-muted", className),
		...props
	});
}

// src/components/badge/badge.tsx
const badgeVariants = cva("inline-block min-w-5 rounded-sm px-1.5 text-center text-sm leading-4.5 whitespace-nowrap", {
	variants: { variant: {
		default: "bg-badge text-badge-fg",
		accent: "bg-accent-soft text-accent-strong"
	} },
	defaultVariants: { variant: "default" }
});
/** 计数或简短标签。 */
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "badge",
		"data-variant": variant ?? "default",
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}

export { Badge, Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, Button, Card, Icon, Input, Kbd, List, ListRow, ListRowActions, ListRowDescription, ListRowMain, ListRowTitle, PageHeader, PageTitle, SectionTitle, Select, SelectOptGroup, SelectOption, Switch, badgeVariants, buttonVariants, cardVariants, cn, iconSpec };