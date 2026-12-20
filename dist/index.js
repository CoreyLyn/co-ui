import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Children, Fragment as Fragment$1, cloneElement, createContext, createElement, isValidElement, useContext, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cva } from "class-variance-authority";
import { Accordion as Accordion$1, AlertDialog as AlertDialog$1, Avatar as Avatar$1, ContextMenu as ContextMenu$1, Dialog as Dialog$1, DropdownMenu as DropdownMenu$1, HoverCard as HoverCard$1, Popover as Popover$1, RadioGroup as RadioGroup$1, ScrollArea as ScrollArea$1, Separator as Separator$1, Slider as Slider$1, Slot, Switch as Switch$1, Tabs as Tabs$1, Tooltip as Tooltip$1 } from "radix-ui";
import { ArrowDown, ArrowUp, ArrowUpDown, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Copy, ExternalLink, Minus, MoreHorizontal, Paperclip, Plus, Search, Slash, Upload, X } from "lucide-react";
import { Command as Command$1, useCommandState } from "cmdk";
import { Toaster as Toaster$1, toast } from "sonner";

// src/lib/cn.ts
const twMerge = extendTailwindMerge({
	extend: { classGroups: {
		duration: [{ duration: [
			"fast",
			"normal",
			"slow",
			"spring"
		] }],
		z: [{ z: [
			"dropdown",
			"overlay",
			"dialog",
			"toast"
		] }]
	} },
	override: { theme: {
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
		blur: ["xs"],
		shadow: [
			"surface",
			"overlay",
			"dialog"
		],
		ease: [
			"out",
			"in-out",
			"spring",
			"pop"
		],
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
		font: ["sans", "mono"],
		breakpoint: ["md"],
		color: [
			"warning",
			"surface-secondary",
			"overlay",
			"field",
			"field-hover",
			"field-border",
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
			"danger-soft",
			"danger-line",
			"highlight",
			"warning-soft",
			"warning-line",
			"success",
			"success-soft",
			"success-line",
			"info",
			"info-soft",
			"info-line",
			"backdrop",
			"shadow"
		]
	} }
});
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

// src/components/spinner/spinner.tsx
function Spinner({ size = "md", label, className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		...props,
		"data-slot": "spinner",
		role: label ? "status" : void 0,
		"aria-label": label,
		"aria-hidden": !label || void 0,
		className: cn("inline-block shrink-0 rounded-full border-2 border-current/25 border-t-current align-middle", {
			sm: "size-3",
			md: "size-4",
			lg: "size-6"
		}[size], className)
	});
}

// src/lib/focus.ts
/** 外侧留白由控件按背景和边框选择。 */
const focusRing = "focus-visible:outline-2 focus-visible:outline-accent";
const focusWithinRing = "focus-within:outline-2 focus-within:-outline-offset-1";

// src/components/button/button.tsx
const buttonVariants = cva([
	"inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border",
	"whitespace-nowrap select-none",
	focusRing
], {
	variants: {
		loading: {
			true: "cursor-progress gap-1",
			false: "gap-2 aria-busy:cursor-progress aria-busy:border-dashed disabled:cursor-default disabled:opacity-50"
		},
		size: {
			sm: "h-6.5 px-2 text-sm",
			md: "h-7.5 px-3",
			lg: "h-9 px-4 text-lg"
		},
		variant: {
			ghost: "border-transparent bg-transparent text-fg-muted enabled:hover:bg-hover enabled:hover:text-fg aria-pressed:bg-selected",
			default: [
				"border-border bg-canvas text-fg focus-visible:-outline-offset-1 enabled:hover:bg-surface",
				"aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent-strong",
				"aria-pressed:enabled:hover:bg-accent-soft aria-pressed:enabled:hover:text-accent-strong"
			],
			primary: "border-accent bg-accent text-accent-fg focus-visible:outline-offset-1 enabled:hover:bg-accent-strong aria-pressed:bg-accent-strong aria-pressed:border-accent-strong",
			danger: "border-danger bg-danger text-canvas focus-visible:outline-offset-1 focus-visible:outline-danger enabled:hover:bg-danger/90 aria-pressed:bg-danger-pressed aria-pressed:enabled:hover:bg-danger-pressed"
		}
	},
	compoundVariants: [
		{
			loading: false,
			variant: "default",
			class: "aria-busy:border-fg-muted"
		},
		{
			loading: false,
			variant: ["primary", "danger"],
			class: "aria-busy:border-current/75"
		},
		{
			loading: false,
			variant: "primary",
			class: "aria-pressed:aria-busy:border-current/75"
		}
	],
	defaultVariants: {
		loading: false,
		size: "md",
		variant: "default"
	}
});
function Button({ className, variant, size, loading, children, asChild = false, type, ...props }) {
	const Comp = asChild ? Slot.Root : "button";
	const visualSize = size ?? "md";
	const busyContent = (label) => /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Spinner, { size: visualSize }), label] });
	return /* @__PURE__ */ jsx(Comp, {
		"data-slot": "button",
		"data-variant": variant ?? "default",
		type: asChild ? type : type ?? "button",
		className: cn(buttonVariants({
			variant,
			size,
			loading
		}), loading === false && {
			sm: "px-3",
			md: "px-4.5",
			lg: "px-5.5"
		}[visualSize], loading && {
			sm: "px-1",
			md: "px-2",
			lg: "px-2"
		}[visualSize], className),
		...props,
		disabled: loading || props.disabled,
		"aria-busy": loading || props["aria-busy"],
		"aria-disabled": loading || props["aria-disabled"],
		onClickCapture: loading ? (event) => {
			event.preventDefault();
			event.stopPropagation();
		} : props.onClickCapture,
		children: !loading ? children : asChild && isValidElement(children) ? cloneElement(children, {}, busyContent(children.props.children)) : busyContent(children)
	});
}

// src/components/input/input.tsx
/** 和 Input、Select 共用的外观：高 30px、细边框、焦点时显示强调色描边。 */
const fieldClassName = [
	"h-7.5 min-w-0 max-w-full rounded-md border border-field-border bg-field px-2 text-fg",
	"enabled:hover:not-read-only:bg-field-hover",
	focusRing,
	"focus-visible:-outline-offset-1 aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
	"disabled:cursor-default disabled:opacity-50",
	"max-md:w-full"
];
const fieldSizes = {
	sm: "h-6.5 text-sm",
	md: "h-7.5",
	lg: "h-9 text-lg"
};
function Input({ size = "md", className, ...props }) {
	return /* @__PURE__ */ jsx("input", {
		"data-slot": "input",
		size: typeof size === "number" ? size : void 0,
		className: cn(fieldClassName, typeof size === "string" && fieldSizes[size], "w-50 placeholder:text-fg-faint", props.readOnly && "bg-surface text-fg-muted", className),
		...props
	});
}

// src/components/select/select.tsx
/**
* 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。
* 箭头不用系统自带的（位置和样式无法控制），改为叠一个 lucide 的 ChevronDown，离右边框 8px。
* `className` 作用在 `<select>` 上。
*/
function Select({ size = "md", className, wrapperClassName, readOnly, onPointerDown, onMouseDown, onClick, onKeyDown, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		"data-slot": "select-wrapper",
		className: cn("relative inline-flex min-w-0 max-w-full max-md:w-full", wrapperClassName),
		children: [/* @__PURE__ */ jsx("select", {
			"data-slot": "select",
			size: typeof size === "number" ? size : void 0,
			"aria-readonly": readOnly,
			onPointerDown: (event) => {
				if (readOnly) {
					event.preventDefault();
					event.currentTarget.focus();
				}
				onPointerDown?.(event);
			},
			onClick: (event) => {
				if (readOnly) event.preventDefault();
				onClick?.(event);
			},
			onMouseDown: (event) => {
				if (readOnly) {
					event.preventDefault();
					event.currentTarget.focus();
				}
				onMouseDown?.(event);
			},
			onKeyDown: (event) => {
				if (readOnly && event.key !== "Tab" && event.key !== "Escape") event.preventDefault();
				onKeyDown?.(event);
			},
			className: cn(fieldClassName, typeof size === "string" && fieldSizes[size], "peer w-50 appearance-none pr-7", readOnly ? "cursor-default bg-surface text-fg-muted" : "cursor-pointer enabled:hover:bg-field-hover", className),
			...props
		}), /* @__PURE__ */ jsx(Icon, {
			icon: ChevronDown,
			"data-slot": "select-icon",
			className: "pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-fg-muted peer-disabled:opacity-50"
		})]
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
function Switch({ size = "md", className, ...props }) {
	return /* @__PURE__ */ jsx(Switch$1.Root, {
		"data-slot": "switch",
		className: cn("inline-flex shrink-0 cursor-pointer items-center rounded-full bg-fg-faint p-0.5 align-middle", {
			sm: "h-3.5 w-6",
			md: "h-4 w-7",
			lg: "h-5 w-9"
		}[size], "state-checked:bg-accent", focusRing, "focus-visible:outline-offset-2", "disabled:cursor-default disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ jsx(Switch$1.Thumb, {
			"data-slot": "switch-thumb",
			className: cn("pointer-events-none block rounded-full bg-canvas transition-transform duration-spring ease-spring state-checked:bg-accent-fg", {
				sm: "size-2.5 state-checked:translate-x-2.5",
				md: "size-3 state-checked:translate-x-3",
				lg: "size-4 state-checked:translate-x-4"
			}[size])
		})
	});
}

// src/components/card/card.tsx
const cardVariants = cva("rounded-xl border px-3.5 py-2.5", {
	variants: { tone: {
		default: "bg-canvas",
		muted: "border-transparent bg-surface",
		success: "border-success-line bg-success-soft text-success",
		info: "border-info-line bg-info-soft text-info",
		danger: "border-danger-line bg-danger-soft",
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
function CardHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-header",
		className: cn("flex flex-col gap-1", className),
		...props
	});
}
function CardTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx("h3", {
		"data-slot": "card-title",
		className: cn("text-lg leading-snug font-semibold", className),
		...props
	});
}
function CardDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx("p", {
		"data-slot": "card-description",
		className: cn("text-md text-fg-muted", className),
		...props
	});
}
function CardContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-content",
		className: cn("py-3", className),
		...props
	});
}
function CardFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "card-footer",
		className: cn("flex flex-wrap items-center gap-2", className),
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
		className: cn("cursor-pointer rounded-sm text-fg-muted transition-colors hover:text-fg", focusRing, className),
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

// src/components/stack/stack.tsx
const gaps = {
	none: "gap-0",
	xs: "gap-1",
	sm: "gap-2",
	md: "gap-3",
	lg: "gap-4",
	xl: "gap-6"
};
const alignment = {
	start: "items-start",
	center: "items-center",
	end: "items-end",
	stretch: "items-stretch",
	baseline: "items-baseline"
};
const distribution = {
	start: "justify-start",
	center: "justify-center",
	end: "justify-end",
	between: "justify-between"
};
function Stack({ gap = "md", align = "stretch", justify = "start", asChild = false, className, ...props }) {
	const Root = asChild ? Slot.Root : "div";
	return /* @__PURE__ */ jsx(Root, {
		"data-slot": "stack",
		className: cn("flex flex-col", gaps[gap], alignment[align], distribution[justify], className),
		...props
	});
}
function Inline({ gap = "sm", align = "center", justify = "start", wrap = true, asChild = false, className, ...props }) {
	const Root = asChild ? Slot.Root : "div";
	return /* @__PURE__ */ jsx(Root, {
		"data-slot": "inline",
		className: cn("flex", wrap ? "flex-wrap" : "flex-nowrap", gaps[gap], alignment[align], distribution[justify], className),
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
/** 可换行的多键组合。 */
function KbdGroup({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "kbd-group",
		className: cn("inline-flex flex-wrap items-center gap-1", className),
		...props
	});
}

// src/components/badge/badge.tsx
const badgeVariants = cva("inline-block min-w-5 rounded-sm text-center whitespace-nowrap", {
	variants: {
		size: {
			sm: "px-1 text-xs leading-4",
			md: "px-1.5 text-sm leading-4.5",
			lg: "px-2 text-md leading-5.5"
		},
		variant: {
			warning: "bg-warning-soft text-warning",
			default: "bg-badge text-badge-fg",
			accent: "bg-accent-soft text-accent-strong",
			success: "bg-success-soft text-success",
			info: "bg-info-soft text-info",
			danger: "bg-danger-soft text-danger",
			muted: "bg-hover text-fg-muted"
		}
	},
	defaultVariants: {
		size: "md",
		variant: "default"
	}
});
/** 计数或简短标签。 */
function Badge({ className, variant, size, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "badge",
		"data-variant": variant ?? "default",
		className: cn(badgeVariants({
			variant,
			size
		}), className),
		...props
	});
}

// src/lib/panels.ts
const dialogPanel = "co-pop fixed inset-x-6 top-1/2 z-dialog mx-auto flex max-w-120 dialog-height overflow-y-auto -translate-y-1/2 flex-col gap-4 rounded-2xl border bg-overlay p-5 text-fg shadow-dialog outline-none";
const floatingPanel = "co-pop z-dropdown overflow-y-auto rounded-xl border bg-overlay text-fg shadow-overlay outline-none";
const menuItem = "flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 outline-none data-highlighted:bg-selected data-disabled:pointer-events-none data-disabled:opacity-50";
const backdrops = {
	opaque: "bg-backdrop",
	transparent: "bg-transparent",
	blur: "bg-backdrop backdrop-blur-xs"
};

// src/lib/return-focus.ts
/**
* 关闭浮层后把焦点还给打开前聚焦的元素。
*
* Radix Dialog 只会把焦点还给 DialogTrigger；用快捷键或别的按钮打开时没有 Trigger，焦点会掉到 body 上。
* 这里在打开时记下当时的焦点，关闭时还回去。返回值传给 Content 的 onOpenAutoFocus / onCloseAutoFocus。
*/
function useReturnFocus(onOpenAutoFocus, onCloseAutoFocus) {
	const previous = useRef(null);
	return {
		onOpenAutoFocus(event) {
			previous.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
			onOpenAutoFocus?.(event);
		},
		onCloseAutoFocus(event) {
			onCloseAutoFocus?.(event);
			if (event.defaultPrevented) return;
			const target = previous.current;
			previous.current = null;
			if (target?.isConnected && target !== document.body) {
				event.preventDefault();
				target.focus();
			}
		}
	};
}

// src/components/dialog/dialog.tsx
/** 对话框。焦点、Esc 关闭和焦点归还由 Radix Dialog 处理。 */
function Dialog(props) {
	return /* @__PURE__ */ jsx(Dialog$1.Root, {
		"data-slot": "dialog",
		...props
	});
}
function DialogTrigger(props) {
	return /* @__PURE__ */ jsx(Dialog$1.Trigger, {
		"data-slot": "dialog-trigger",
		...props
	});
}
/** 关闭对话框。常用 `asChild` 包一个 Button。 */
function DialogClose(props) {
	return /* @__PURE__ */ jsx(Dialog$1.Close, {
		"data-slot": "dialog-close",
		...props
	});
}
function DialogOverlay({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog$1.Overlay, {
		"data-slot": "dialog-overlay",
		className: cn("fixed inset-0 z-overlay bg-backdrop", className),
		...props
	});
}
/**
* 对话框本体，自带遮罩，渲染到 body 末尾。
* 关闭后焦点回到打开前聚焦的元素（不一定是 DialogTrigger）。
* 里面必须有 DialogTitle；没有 DialogDescription 时传 `aria-describedby={undefined}`。
*/
function DialogContent({ className, children, backdrop = "opaque", closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...props }) {
	const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
	return /* @__PURE__ */ jsxs(Dialog$1.Portal, { children: [/* @__PURE__ */ jsx(DialogOverlay, { className: backdrops[backdrop] }), /* @__PURE__ */ jsxs(Dialog$1.Content, {
		"data-slot": "dialog-content",
		className: cn(dialogPanel, className),
		...props,
		...returnFocus,
		children: [children, closeLabel !== void 0 && /* @__PURE__ */ jsx(Dialog$1.Close, {
			"data-slot": "dialog-close",
			"aria-label": closeLabel,
			className: cn("absolute top-3 right-3 inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-hover hover:text-fg", "focus-visible:outline-2 focus-visible:outline-accent"),
			children: /* @__PURE__ */ jsx(Icon, { icon: X })
		})]
	})] });
}
function DialogHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "dialog-header",
		className: cn("flex flex-col gap-1 pr-6", className),
		...props
	});
}
function DialogTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog$1.Title, {
		"data-slot": "dialog-title",
		className: cn("text-lg leading-snug font-semibold", className),
		...props
	});
}
function DialogDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog$1.Description, {
		"data-slot": "dialog-description",
		className: cn("text-md text-fg-muted", className),
		...props
	});
}
/** 对话框底部的按钮行，靠右排列。 */
function DialogFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "dialog-footer",
		className: cn("flex justify-end gap-2", className),
		...props
	});
}

// src/components/command/command.tsx
/**
* 可搜索的命令列表。输入过滤、方向键移动、回车选中、输入法选字由 cmdk 处理。
* 结果由外部搜索得到时，传 `shouldFilter={false}`，只渲染外部给出的条目。
*/
function Command({ className, label, inputLabel, listLabel, ...props }) {
	return /* @__PURE__ */ jsx(CommandLabel, {
		value: listLabel ?? label,
		children: /* @__PURE__ */ jsx(Command$1, {
			label: inputLabel ?? label,
			"data-slot": "command",
			className: cn("flex flex-col overflow-hidden bg-canvas text-fg", className),
			...props
		})
	});
}
const CommandLabelContext = createContext("");
const CommandLabel = CommandLabelContext.Provider;
/** 浮在页面上方的命令面板：点遮罩或按 Esc 关闭，关闭后焦点回到打开前聚焦的元素。 */
function CommandDialog({ open, defaultOpen, onOpenChange, modal, label, contentRef, onOpenAutoFocus, onCloseAutoFocus, contentClassName, children, ...props }) {
	const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
	return /* @__PURE__ */ jsx(Dialog$1.Root, {
		open,
		defaultOpen,
		onOpenChange,
		modal,
		children: /* @__PURE__ */ jsxs(Dialog$1.Portal, { children: [/* @__PURE__ */ jsx(Dialog$1.Overlay, {
			"data-slot": "command-overlay",
			className: "fixed inset-0 z-50 bg-backdrop"
		}), /* @__PURE__ */ jsxs(Dialog$1.Content, {
			ref: contentRef,
			"data-slot": "command-dialog",
			"aria-describedby": void 0,
			...returnFocus,
			className: cn("fixed inset-x-6 top-28 z-50 mx-auto max-w-150 overflow-hidden rounded-2xl border border-line bg-canvas shadow-overlay outline-none", contentClassName),
			children: [/* @__PURE__ */ jsx(Dialog$1.Title, {
				className: "sr-only",
				children: label
			}), /* @__PURE__ */ jsx(Command, {
				label,
				...props,
				children
			})]
		})] })
	});
}
/** 搜索框。占位文字用 `placeholder` 传入。 */
function CommandInput({ className, ref, ...props }) {
	const input = useRef(null);
	useActiveDescendant(input);
	return /* @__PURE__ */ jsx(Command$1.Input, {
		ref: mergeRefs(input, ref),
		"data-slot": "command-input",
		className: cn("h-11.5 w-full border-b border-line bg-transparent px-4 text-lg text-fg outline-none placeholder:text-fg-faint", className),
		...props
	});
}
/**
* cmdk 1.1.1 在输入过滤后不更新 aria-activedescendant，读屏会停在已被过滤掉的旧条目上。
* 每次渲染后按当前选中的值，把元素的 aria-activedescendant 重新指向对应的条目。
*/
function useActiveDescendant(target) {
	const value = useCommandState((state) => state.value);
	useLayoutEffect(() => {
		const element = target.current;
		if (!element) return;
		const root = element.closest("[cmdk-root]");
		const selected = value ? root?.querySelector(`[cmdk-item][data-value="${CSS.escape(value)}"]`) : null;
		if (selected?.id) element.setAttribute("aria-activedescendant", selected.id);
		else element.removeAttribute("aria-activedescendant");
	});
}
function mergeRefs(own, ref) {
	return (element) => {
		own.current = element;
		if (typeof ref === "function") ref(element);
		else if (ref) ref.current = element;
	};
}
/** 结果列表。没有条目时整个隐藏，CommandEmpty 要放在它外面。 */
function CommandList({ className, ref, ...props }) {
	const list = useRef(null);
	useActiveDescendant(list);
	const label = useContext(CommandLabelContext);
	const count = useCommandState((state) => state.filtered.count);
	return /* @__PURE__ */ jsx(Command$1.List, {
		ref: mergeRefs(list, ref),
		"data-slot": "command-list",
		label,
		hidden: count === 0,
		className: cn("max-h-90 scroll-py-1.5 overflow-y-auto p-1.5", className),
		...props
	});
}
/** 没有任何条目时显示，文字由 children 传入。放在 CommandList 后面，不要放进列表里。 */
function CommandEmpty({ className, ...props }) {
	return /* @__PURE__ */ jsx(Command$1.Empty, {
		"data-slot": "command-empty",
		className: cn("px-2.5 py-3.5 text-fg-muted", className),
		...props
	});
}
/** 一条结果。回车或点击时触发 `onSelect`；按 `value`（默认是文字内容）过滤。 */
function CommandItem({ className, ...props }) {
	return /* @__PURE__ */ jsx(Command$1.Item, {
		"data-slot": "command-item",
		className: cn("flex min-h-8.5 cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-1 select-none aria-disabled:cursor-default aria-disabled:opacity-50 aria-selected:bg-selected", className),
		...props
	});
}
/** 条目标题，过长时截断。 */
function CommandItemTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "command-item-title",
		className: cn("max-w-3/5 flex-none truncate", className),
		...props
	});
}
/** 标题后面的补充说明，占满剩余宽度，过长时截断。 */
function CommandItemDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "command-item-description",
		className: cn("min-w-0 flex-1 truncate text-md text-fg-muted", className),
		...props
	});
}
/** 条目末尾的快捷键。 */
function CommandShortcut({ className, ...props }) {
	return /* @__PURE__ */ jsx(Kbd, {
		"data-slot": "command-shortcut",
		className: cn("ml-auto inline-flex flex-wrap items-center gap-1", className),
		...props
	});
}

// src/components/toast/toast.tsx
/**
* 提示的显示位置，整个应用放一个。用 `toast(message)` 显示提示，默认 5 秒后消失；
* 鼠标停在提示上时暂停计时。提示放在 aria-live 区域里，读屏会读出。
*/
function Toaster({ label, toastOptions, className, offset = 20, duration = 5e3, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "toaster",
		className: "contents",
		children: /* @__PURE__ */ jsx(Toaster$1, {
			customAriaLabel: label,
			offset,
			duration,
			className: cn("z-toast font-sans", className),
			toastOptions: {
				unstyled: true,
				...toastOptions,
				classNames: {
					toast: "flex w-fit max-w-full items-center gap-3 rounded-lg border border-border bg-surface px-3.5 py-2 text-md text-fg shadow-overlay",
					content: "min-w-0 flex-1",
					title: "min-w-0 break-words font-medium",
					description: "text-sm text-fg-muted",
					actionButton: cn("ml-auto inline-flex h-6 shrink-0 cursor-pointer items-center rounded-sm px-2 text-sm font-medium text-accent transition-colors hover:bg-accent-soft hover:text-accent-strong", focusRing),
					cancelButton: cn("inline-flex h-6 shrink-0 cursor-pointer items-center rounded-sm px-2 text-sm text-fg-muted transition-colors hover:bg-hover hover:text-fg", focusRing),
					...toastOptions?.classNames
				}
			},
			...props
		})
	});
}

// src/components/icon-button/icon-button.tsx
function IconButton({ label, nativeTitle = true, size = "md", variant = "ghost", className, ...props }) {
	return /* @__PURE__ */ jsx(Button, {
		variant,
		size: size === "default" ? "md" : size,
		"data-slot": "icon-button",
		...props,
		children: props.loading ? null : props.children,
		"data-size": size,
		"data-variant": variant,
		"aria-label": label,
		title: nativeTitle ? label : void 0,
		className: cn("rounded-sm p-0", size === "sm" ? "size-6" : size === "lg" ? "size-9" : "size-7", className)
	});
}

// src/components/choice/checkbox-context.ts
const CheckboxContext = createContext(null);

// src/components/choice/choice.tsx
function Choice({ size = "md", className, type, ...props }) {
	return /* @__PURE__ */ jsx("input", {
		...props,
		type,
		"aria-readonly": type === "checkbox" ? props.readOnly : void 0,
		"aria-disabled": type === "radio" && props.readOnly ? true : props["aria-disabled"],
		onChange: props.readOnly ? void 0 : props.onChange,
		onClick: (event) => {
			if (props.readOnly) event.preventDefault();
			props.onClick?.(event);
		},
		onKeyDown: (event) => {
			if (props.readOnly && (event.key === " " || event.key.startsWith("Arrow"))) event.preventDefault();
			props.onKeyDown?.(event);
		},
		"data-slot": type,
		className: cn({
			sm: "size-3.5",
			md: "size-4",
			lg: "size-5"
		}[size], "m-0 shrink-0 cursor-pointer align-middle accent-accent disabled:cursor-default disabled:opacity-50", focusRing, "focus-visible:outline-offset-2 aria-invalid:ring-1 aria-invalid:ring-danger", type === "radio" ? "rounded-full" : "rounded-xs", className)
	});
}
function Checkbox(props) {
	const group = useContext(CheckboxContext);
	if (!group) return /* @__PURE__ */ jsx(Choice, {
		...props,
		type: "checkbox"
	});
	const item = String(props.value ?? "on");
	return /* @__PURE__ */ jsx(Choice, {
		...props,
		type: "checkbox",
		defaultChecked: void 0,
		disabled: group.disabled || props.disabled,
		"aria-invalid": props["aria-invalid"] ?? group.invalid,
		checked: group.selected.includes(item),
		onChange: (event) => {
			props.onChange?.(event);
			if (!event.defaultPrevented) group.toggle(item, event.currentTarget.checked);
		}
	});
}
function Radio(props) {
	return /* @__PURE__ */ jsx(Choice, {
		...props,
		type: "radio"
	});
}

// src/components/disclosure/disclosure.tsx
function Disclosure({ className, ...props }) {
	return /* @__PURE__ */ jsx("details", {
		"data-slot": "disclosure",
		className: cn("min-w-0", className),
		...props
	});
}
function DisclosureTrigger({ className, children, ...props }) {
	return /* @__PURE__ */ jsxs("summary", {
		"data-slot": "disclosure-trigger",
		className: cn("inline-flex cursor-pointer list-none items-center gap-1.5 rounded-sm text-md font-semibold text-fg-muted select-none hover:text-fg", focusRing, "focus-visible:outline-offset-1", className),
		...props,
		children: [/* @__PURE__ */ jsx(Icon, {
			icon: ChevronRight,
			"data-slot": "disclosure-icon",
			className: "transition-transform"
		}), children]
	});
}
function DisclosureContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "disclosure-content",
		className: cn("pt-3", className),
		...props
	});
}

// src/components/feedback/feedback.tsx
function Feedback({ title, description, actions, className, ...props }) {
	return /* @__PURE__ */ jsxs(Card, {
		className: cn("flex flex-col items-start gap-2 wrap-anywhere", className),
		...props,
		children: [
			title != null && /* @__PURE__ */ jsx("div", {
				"data-slot": "feedback-title",
				className: "font-semibold",
				children: title
			}),
			description != null && /* @__PURE__ */ jsx("div", {
				"data-slot": "feedback-description",
				children: description
			}),
			actions != null && /* @__PURE__ */ jsx("div", {
				"data-slot": "feedback-actions",
				className: "flex flex-wrap gap-2",
				children: actions
			})
		]
	});
}
function EmptyState({ className, ...props }) {
	return /* @__PURE__ */ jsx(Feedback, {
		"data-slot": "empty-state",
		tone: "muted",
		className: cn("gap-3 p-5", className),
		...props
	});
}
function Banner({ className, ...props }) {
	return /* @__PURE__ */ jsx(Feedback, {
		"data-slot": "banner",
		tone: "warning",
		className: cn("py-3.5", className),
		...props
	});
}

// src/components/form/form.tsx
/** 供自定义表单控件在 Form 子树内读取当前字段错误消息 */
function useFormFieldError(name) {
	const errors = useContext(FormContext);
	return name && Object.hasOwn(errors, name) ? errors[name] : void 0;
}
const FormContext = createContext({});
function controlName(el) {
	return el.getAttribute("name") || el.getAttribute("data-field-name");
}
function Form({ validationErrors, validationBehavior = "native", onClearError, onInput, onChange, onSubmit, onReset, noValidate, className, children, ...props }) {
	const [errors, setErrors] = useState({});
	const last = useRef(null);
	function clear(event) {
		if (last.current === event.nativeEvent || !(event.target instanceof Element)) return;
		last.current = event.nativeEvent;
		const name = controlName(event.target);
		if (!name) return;
		if (Object.hasOwn(errors, name)) setErrors((old) => {
			const next = { ...old };
			delete next[name];
			return next;
		});
		if (validationErrors && Object.hasOwn(validationErrors, name)) onClearError?.(name);
	}
	const aria = validationBehavior === "aria";
	return /* @__PURE__ */ jsx(FormContext, {
		value: {
			...aria ? errors : {},
			...validationErrors
		},
		children: /* @__PURE__ */ jsx("form", {
			...props,
			"data-slot": "form",
			className: cn("grid gap-3", className),
			"data-validation-behavior": validationBehavior,
			noValidate: aria || noValidate,
			onInput: (e) => {
				clear(e);
				onInput?.(e);
			},
			onChange: (e) => {
				clear(e);
				onChange?.(e);
			},
			onReset: (e) => {
				onReset?.(e);
				if (!e.defaultPrevented) setErrors({});
			},
			onSubmit: (e) => {
				if (aria) {
					const next = Object.create(null);
					let first;
					for (const el of e.currentTarget.elements) {
						const name = controlName(el);
						if (name && el instanceof HTMLElement && "checkValidity" in el && typeof el.checkValidity === "function" && !el.checkValidity() && "validationMessage" in el) {
							first ??= el;
							next[name] ??= String(el.validationMessage);
						}
					}
					setErrors(next);
					if (first) {
						e.preventDefault();
						first.focus();
						return;
					}
				}
				onSubmit?.(e);
			},
			children
		})
	});
}

// src/components/field/field.tsx
function FieldLabel({ className, ...props }) {
	return /* @__PURE__ */ jsx("label", {
		"data-slot": "field-label",
		className: cn("font-medium", className),
		...props
	});
}
function FieldDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "field-description",
		className: cn("text-md text-fg-muted", className),
		...props
	});
}
function FieldError({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "field-error",
		className: cn("text-md text-danger", className),
		...props
	});
}
function hasContent(value) {
	return value != null && typeof value !== "boolean" && value !== "";
}
function Field({ controlId, name, label, description, error: explicit, describedBy, children, className, ...props }) {
	const inherited = useFormFieldError(name);
	const error = explicit === void 0 ? inherited : explicit;
	const generated = useId();
	const id = controlId ?? generated;
	const hintId = hasContent(description) ? generated + "-description" : void 0;
	const errorId = hasContent(error) ? generated + "-error" : void 0;
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "field",
		className: cn("flex min-w-0 flex-col items-start gap-1.5", className),
		...props,
		children: [
			/* @__PURE__ */ jsx(FieldLabel, {
				htmlFor: id,
				children: label
			}),
			children({
				id,
				"aria-describedby": [
					describedBy,
					hintId,
					errorId
				].filter(Boolean).join(" ") || void 0,
				"aria-invalid": errorId ? true : void 0
			}),
			hintId && /* @__PURE__ */ jsx(FieldDescription, {
				id: hintId,
				children: description
			}),
			errorId && /* @__PURE__ */ jsx(FieldError, {
				id: errorId,
				children: error
			})
		]
	});
}

// src/components/textarea/textarea.tsx
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ jsx("textarea", {
		"data-slot": "textarea",
		className: cn(fieldClassName, "h-auto w-full resize-y py-1.5 placeholder:text-fg-faint", props.readOnly && "bg-surface text-fg-muted", className),
		...props
	});
}

// src/components/skeleton/skeleton.tsx
function Skeleton({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "skeleton",
		"aria-hidden": "true",
		className: cn("h-4 rounded-md bg-selected", className),
		...props
	});
}

// src/components/separator/separator.tsx
function Separator({ className, orientation = "horizontal", decorative = true, ...props }) {
	return /* @__PURE__ */ jsx(Separator$1.Root, {
		"data-slot": "separator",
		orientation,
		decorative,
		className: cn(orientation === "vertical" ? "w-px self-stretch" : "h-px w-full", "shrink-0 bg-line", className),
		...props
	});
}

// src/components/tabs/tabs.tsx
function Tabs({ size = "md", variant = "segmented", className, ...props }) {
	return /* @__PURE__ */ jsx(Tabs$1.Root, {
		"data-slot": "tabs",
		"data-size": size,
		"data-variant": variant,
		className: cn("min-w-0", className),
		...props
	});
}
function TabsList({ className, ...props }) {
	return /* @__PURE__ */ jsx(Tabs$1.List, {
		"data-slot": "tabs-list",
		className: cn("inline-flex gap-1", className),
		...props
	});
}
function TabsTrigger({ className, ...props }) {
	return /* @__PURE__ */ jsx(Tabs$1.Trigger, {
		"data-slot": "tabs-trigger",
		className: cn(focusRing, "cursor-pointer font-medium text-fg-muted enabled:hover:text-fg aria-selected:text-accent-strong aria-selected:enabled:hover:text-accent-strong disabled:cursor-default disabled:opacity-50", className),
		...props
	});
}
function TabsContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(Tabs$1.Content, {
		"data-slot": "tabs-content",
		className: cn(focusRing, "mt-3 rounded-md", className),
		...props
	});
}

// src/components/tooltip/tooltip.tsx
function TooltipProvider(props) {
	return /* @__PURE__ */ jsx(Tooltip$1.Provider, {
		"data-slot": "tooltip-provider",
		...props
	});
}
function Tooltip(props) {
	return /* @__PURE__ */ jsx(Tooltip$1.Root, {
		"data-slot": "tooltip",
		...props
	});
}
function TooltipTrigger(props) {
	return /* @__PURE__ */ jsx(Tooltip$1.Trigger, {
		"data-slot": "tooltip-trigger",
		...props
	});
}
function TooltipContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(Tooltip$1.Portal, { children: /* @__PURE__ */ jsx(Tooltip$1.Content, {
		"data-slot": "tooltip-content",
		sideOffset: 6,
		collisionPadding: 8,
		className: cn("co-pop z-dropdown flex items-center gap-2 rounded-md bg-fg px-2 py-1 text-sm text-canvas", className),
		...props
	}) });
}

// src/components/popover/popover.tsx
function Popover(props) {
	return /* @__PURE__ */ jsx(Popover$1.Root, {
		"data-slot": "popover",
		...props
	});
}
function PopoverTrigger(props) {
	return /* @__PURE__ */ jsx(Popover$1.Trigger, {
		"data-slot": "popover-trigger",
		...props
	});
}
function PopoverClose(props) {
	return /* @__PURE__ */ jsx(Popover$1.Close, {
		"data-slot": "popover-close",
		...props
	});
}
function PopoverContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(Popover$1.Portal, { children: /* @__PURE__ */ jsx(Popover$1.Content, {
		"data-slot": "popover-content",
		sideOffset: 6,
		collisionPadding: 8,
		className: cn(floatingPanel, "w-72 p-4", className),
		...props
	}) });
}

// src/components/dropdown-menu/dropdown-menu.tsx
function DropdownMenu(props) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Root, {
		"data-slot": "dropdown-menu",
		...props
	});
}
function DropdownMenuTrigger(props) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Trigger, {
		"data-slot": "dropdown-menu-trigger",
		...props
	});
}
function DropdownMenuContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Portal, { children: /* @__PURE__ */ jsx(DropdownMenu$1.Content, {
		"data-slot": "dropdown-menu-content",
		sideOffset: 5,
		collisionPadding: 8,
		className: cn(floatingPanel, "min-w-48 p-1", className),
		...props
	}) });
}
function DropdownMenuGroup(props) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Group, {
		"data-slot": "dropdown-menu-group",
		...props
	});
}
function DropdownMenuLabel({ className, ...props }) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Label, {
		"data-slot": "dropdown-menu-label",
		className: cn("px-2 py-1 text-sm font-medium text-fg-muted", className),
		...props
	});
}
function DropdownMenuItem({ className, variant, tone = variant ?? "default", ...props }) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Item, {
		"data-slot": "dropdown-menu-item",
		"data-tone": tone,
		"data-variant": tone,
		className: cn(menuItem, tone === "danger" && "text-danger data-highlighted:bg-danger-soft", className),
		...props
	});
}
function DropdownMenuCheckboxItem({ className, children, ...props }) {
	return /* @__PURE__ */ jsxs(DropdownMenu$1.CheckboxItem, {
		"data-slot": "dropdown-menu-checkbox-item",
		className: cn(menuItem, "relative pl-8", className),
		...props,
		children: [/* @__PURE__ */ jsx(DropdownMenu$1.ItemIndicator, {
			className: "absolute left-2 inline-flex",
			children: /* @__PURE__ */ jsx(Icon, { icon: props.checked === "indeterminate" ? Minus : Check })
		}), children]
	});
}
function DropdownMenuSeparator({ className, ...props }) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Separator, {
		"data-slot": "dropdown-menu-separator",
		className: cn("my-1 h-px bg-line", className),
		...props
	});
}
function DropdownMenuShortcut({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "dropdown-menu-shortcut",
		className: cn("ml-auto pl-4 text-sm text-fg-muted", className),
		...props
	});
}
function DropdownMenuSub(props) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Sub, {
		"data-slot": "dropdown-menu-sub",
		...props
	});
}
function DropdownMenuSubTrigger({ children, className, ...props }) {
	return /* @__PURE__ */ jsxs(DropdownMenu$1.SubTrigger, {
		"data-slot": "dropdown-menu-sub-trigger",
		className: cn(menuItem, "aria-expanded:bg-selected", className),
		...props,
		children: [children, /* @__PURE__ */ jsx(Icon, {
			icon: ChevronRight,
			className: "ml-auto text-fg-muted"
		})]
	});
}
function DropdownMenuSubContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Portal, { children: /* @__PURE__ */ jsx(DropdownMenu$1.SubContent, {
		"data-slot": "dropdown-menu-sub-content",
		collisionPadding: 8,
		sideOffset: 4,
		className: cn(floatingPanel, "min-w-48 p-1", className),
		...props
	}) });
}

// src/components/alert-dialog/alert-dialog.tsx
function AlertDialog(props) {
	return /* @__PURE__ */ jsx(AlertDialog$1.Root, {
		"data-slot": "alert-dialog",
		...props
	});
}
function AlertDialogTrigger(props) {
	return /* @__PURE__ */ jsx(AlertDialog$1.Trigger, {
		"data-slot": "alert-dialog-trigger",
		...props
	});
}
function AlertDialogContent({ backdrop = "opaque", className, ...props }) {
	return /* @__PURE__ */ jsxs(AlertDialog$1.Portal, { children: [/* @__PURE__ */ jsx(AlertDialog$1.Overlay, {
		className: cn("fixed inset-0 z-overlay", backdrops[backdrop]),
		"data-slot": "alert-dialog-overlay"
	}), /* @__PURE__ */ jsx(AlertDialog$1.Content, {
		"data-slot": "alert-dialog-content",
		className: cn(dialogPanel, className),
		...props
	})] });
}
function AlertDialogHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "alert-dialog-header",
		className: cn("flex flex-col gap-1", className),
		...props
	});
}
function AlertDialogTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx(AlertDialog$1.Title, {
		"data-slot": "alert-dialog-title",
		className: cn("text-lg leading-snug font-semibold", className),
		...props
	});
}
function AlertDialogDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx(AlertDialog$1.Description, {
		"data-slot": "alert-dialog-description",
		className: cn("text-md text-fg-muted", className),
		...props
	});
}
function AlertDialogFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "alert-dialog-footer",
		className: cn("flex justify-end gap-2", className),
		...props
	});
}
function AlertDialogCancel(props) {
	return /* @__PURE__ */ jsx(AlertDialog$1.Cancel, {
		"data-slot": "alert-dialog-cancel",
		...props
	});
}
function AlertDialogAction(props) {
	return /* @__PURE__ */ jsx(AlertDialog$1.Action, {
		"data-slot": "alert-dialog-action",
		...props
	});
}

// src/components/button-group/button-group.tsx
function ButtonGroup({ orientation = "horizontal", className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		...props,
		role: "group",
		"data-slot": "button-group",
		"data-orientation": orientation,
		className: cn("inline-flex items-stretch *:relative *:hover:z-10 *:focus-visible:z-20", orientation === "vertical" ? "flex-col *:not-first:-mt-px *:not-first:rounded-t-none *:not-last:rounded-b-none" : "*:not-first:-ms-px *:not-first:rounded-s-none *:not-last:rounded-e-none", className)
	});
}

// src/components/link/link.tsx
function block(event) {
	event.preventDefault();
	event.stopPropagation();
}
function Link({ variant = "default", underline = "hover", disabled = false, asChild = false, children, className, ...props }) {
	const Comp = asChild ? Slot.Root : "a";
	const inactive = disabled ? {
		href: void 0,
		role: "link",
		"aria-disabled": true,
		tabIndex: -1,
		onClick: block,
		onClickCapture: block,
		onAuxClick: block
	} : void 0;
	const child = disabled && asChild ? Children.only(children) : children;
	return /* @__PURE__ */ jsx(Comp, {
		...props,
		...inactive,
		"data-slot": "link",
		className: cn("rounded-xs underline-offset-2 outline-offset-2", focusRing, {
			default: "text-fg",
			accent: "text-accent-strong",
			muted: "text-fg-muted"
		}[variant], underline === "always" && "underline", !disabled && underline === "hover" && "hover:underline focus-visible:underline", disabled && "cursor-default opacity-50", className),
		children: disabled && asChild && isValidElement(child) ? cloneElement(child, inactive) : child
	});
}

// src/components/avatar/avatar.tsx
function Avatar({ src, alt, fallback, size = "md", className, ...props }) {
	return /* @__PURE__ */ jsxs(Avatar$1.Root, {
		...props,
		"data-slot": "avatar",
		className: cn("inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-selected font-medium text-fg", {
			sm: "size-6 text-xs",
			md: "size-8 text-md",
			lg: "size-10 text-lg"
		}[size], className),
		children: [/* @__PURE__ */ jsx(Avatar$1.Image, {
			"data-slot": "avatar-image",
			src,
			alt,
			className: "size-full object-cover"
		}), /* @__PURE__ */ jsx(Avatar$1.Fallback, {
			"data-slot": "avatar-fallback",
			role: alt ? "img" : void 0,
			"aria-label": alt || void 0,
			"aria-hidden": !alt || void 0,
			className: "inline-flex",
			children: fallback
		})]
	});
}
function AvatarGroup({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		...props,
		"data-slot": "avatar-group",
		className: cn("inline-flex items-center *:ring-2 *:ring-canvas *:not-first:-ms-2", className)
	});
}

// src/components/chip/chip.tsx
function Chip({ children, size = "md", variant = "default", disabled, onRemove, removeLabel, className, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		...props,
		"data-slot": "chip",
		"aria-disabled": disabled,
		className: cn("inline-flex items-center gap-1 rounded-md border font-medium", {
			sm: "h-5 px-1 text-xs",
			md: "h-6 px-2 text-sm",
			lg: "h-7 px-3 text-md"
		}[size], {
			warning: "border-warning-line bg-warning-soft text-warning",
			default: "border-border bg-canvas text-fg",
			accent: "border-transparent bg-accent-soft text-accent-strong",
			muted: "border-transparent bg-surface text-fg-muted",
			success: "border-success-line bg-success-soft text-success",
			info: "border-info-line bg-info-soft text-info",
			danger: "border-danger-line bg-danger-soft text-danger"
		}[variant], onRemove && "pe-0", disabled && "opacity-50", className),
		children: [children, onRemove && /* @__PURE__ */ jsx("button", {
			type: "button",
			"data-slot": "chip-remove",
			disabled,
			"aria-label": removeLabel,
			onClick: (event) => {
				const button = event.currentTarget;
				const group = button.closest("[data-slot=\"tag-group\"]");
				const buttons = Array.from(group?.querySelectorAll("[data-slot=\"chip-remove\"]:enabled") ?? []);
				const index = buttons.indexOf(button);
				onRemove();
				requestAnimationFrame(() => {
					if (!button.isConnected && button.ownerDocument.activeElement === button.ownerDocument.body) (buttons[index + 1] ?? buttons[index - 1])?.focus();
				});
			},
			className: cn("inline-flex aspect-square h-full items-center justify-center rounded-md enabled:cursor-pointer enabled:hover:bg-current/10 focus-visible:-outline-offset-2", "focus-visible:outline-2 focus-visible:outline-accent"),
			children: /* @__PURE__ */ jsx(Icon, { icon: X })
		})]
	});
}
function TagGroup({ children, className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		...props,
		role: "list",
		"data-slot": "tag-group",
		className: cn("flex flex-wrap items-center gap-2", className),
		children: Children.map(children, (child) => child != null && typeof child !== "boolean" ? /* @__PURE__ */ jsx("div", {
			role: "listitem",
			className: "flex",
			children: child
		}) : null)
	});
}

// src/components/progress/progress.tsx
function Progress({ size = "md", value, max = 100, tone = "accent", className, ...props }) {
	const limit = Number.isFinite(max) && max > 0 ? max : 100;
	const current = value === void 0 || Number.isNaN(value) ? void 0 : Math.min(limit, Math.max(0, value));
	return /* @__PURE__ */ jsx("div", {
		...props,
		"data-slot": "progress",
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": limit,
		"aria-valuenow": current,
		className: cn({
			sm: "h-1",
			md: "h-1.5",
			lg: "h-2"
		}[size], "w-full overflow-hidden rounded-full bg-selected", className),
		children: /* @__PURE__ */ jsx("div", {
			"data-slot": "progress-indicator",
			className: cn("h-full rounded-full", {
				warning: "bg-warning",
				neutral: "bg-fg-muted",
				accent: "bg-accent",
				danger: "bg-danger",
				success: "bg-success",
				info: "bg-info"
			}[tone], current === void 0 && "mx-auto w-1/3"),
			style: current === void 0 ? void 0 : { width: `${current / limit * 100}%` }
		})
	});
}

// src/components/accordion/accordion.tsx
function Accordion({ className, ...props }) {
	return /* @__PURE__ */ jsx(Accordion$1.Root, {
		...props,
		"data-slot": "accordion",
		className: cn("w-full text-md", className)
	});
}
function AccordionItem({ className, ...props }) {
	return /* @__PURE__ */ jsx(Accordion$1.Item, {
		...props,
		"data-slot": "accordion-item",
		className: cn("border-b border-line last:border-b-0", className)
	});
}
function AccordionTrigger({ children, className, ...props }) {
	return /* @__PURE__ */ jsx(Accordion$1.Header, { children: /* @__PURE__ */ jsxs(Accordion$1.Trigger, {
		...props,
		"data-slot": "accordion-trigger",
		className: cn("group flex w-full items-center justify-between gap-3 rounded-sm px-2 py-2 text-start font-medium text-fg enabled:cursor-pointer enabled:hover:bg-surface disabled:opacity-50 focus-visible:-outline-offset-2", focusRing, className),
		children: [children, /* @__PURE__ */ jsx(Icon, {
			icon: ChevronDown,
			"data-slot": "accordion-icon",
			className: "text-fg-muted motion-safe:transition-transform group-aria-expanded:rotate-180"
		})]
	}) });
}
function AccordionContent({ children, className, ...props }) {
	return /* @__PURE__ */ jsx(Accordion$1.Content, {
		...props,
		"data-slot": "accordion-content",
		className: cn("grid px-2 text-fg-muted", className),
		children: /* @__PURE__ */ jsx("div", {
			className: "co-fold",
			children: /* @__PURE__ */ jsx("div", {
				className: "pb-3",
				children
			})
		})
	});
}

// src/components/input-group/input-group.tsx
function InputGroup({ size = "md", className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "input-group",
		className: cn("flex w-50 min-w-0 max-w-full items-center gap-1 rounded-md border px-0.5 max-md:w-full", fieldSizes[size], focusWithinRing, className),
		...props
	});
}
function InputGroupAddon({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "input-group-addon",
		className: cn("flex shrink-0 items-center px-1 text-fg-muted", className),
		...props
	});
}
function InputGroupInput({ className, ...props }) {
	return /* @__PURE__ */ jsx("input", {
		"data-slot": "input-group-input",
		className: cn("h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-faint first:pl-1.5 last:pr-1.5", className),
		...props
	});
}

// src/components/search-field/search-field.tsx
function SearchField({ size, className, clearLabel, value, defaultValue = "", onValueChange, onChange, onKeyDown, disabled, readOnly, ...props }) {
	const [local, setLocal] = useState(defaultValue);
	const current = value ?? local;
	const canClear = !!current && !disabled && !readOnly;
	function update(next) {
		if (value === void 0) setLocal(next);
		onValueChange?.(next);
	}
	return /* @__PURE__ */ jsxs(InputGroup, {
		size: typeof size === "string" ? size : void 0,
		className,
		children: [
			/* @__PURE__ */ jsx(InputGroupAddon, { children: /* @__PURE__ */ jsx(Icon, { icon: Search }) }),
			/* @__PURE__ */ jsx(InputGroupInput, {
				...props,
				size: typeof size === "number" ? size : void 0,
				"data-slot": "search-field",
				role: "searchbox",
				disabled,
				readOnly,
				value: current,
				onChange: (event) => {
					onChange?.(event);
					update(event.currentTarget.value);
				},
				onKeyDown: (event) => {
					onKeyDown?.(event);
					if (canClear && event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing) {
						event.preventDefault();
						event.stopPropagation();
						update("");
					}
				}
			}),
			canClear && /* @__PURE__ */ jsx(IconButton, {
				label: clearLabel,
				size: "sm",
				onClick: (event) => {
					event.currentTarget.parentElement?.querySelector("input")?.focus();
					update("");
				},
				children: /* @__PURE__ */ jsx(Icon, { icon: X })
			})
		]
	});
}

// src/components/number-field/number-field.tsx
function NumberField({ size, className, incrementLabel, decrementLabel, value, defaultValue = 0, min, max, step = 1, onValueChange, onKeyDown, onBlur, onChange, disabled, readOnly, ...props }) {
	const lower = min ?? -1e400;
	const upper = max ?? 1e400;
	const clamp = (n) => Math.max(lower, Math.min(upper, n));
	const [local, setLocal] = useState(() => clamp(defaultValue));
	const current = value ?? local;
	const [draft, setDraft] = useState();
	const parsed = draft ? Number(draft) : current;
	const locked = disabled || readOnly;
	function commit(n) {
		if (locked) return;
		const next = clamp(n);
		setDraft(void 0);
		if (value === void 0) setLocal(next);
		if (next !== current) onValueChange?.(next);
	}
	function move(direction) {
		commit(Number((parsed + direction * step).toPrecision(15)));
	}
	return /* @__PURE__ */ jsxs(InputGroup, {
		size: typeof size === "string" ? size : void 0,
		className,
		children: [
			/* @__PURE__ */ jsx(IconButton, {
				label: decrementLabel,
				size: "sm",
				disabled: locked || parsed <= lower,
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => move(-1),
				children: /* @__PURE__ */ jsx(Icon, { icon: Minus })
			}),
			/* @__PURE__ */ jsx(InputGroupInput, {
				...props,
				size: typeof size === "number" ? size : void 0,
				"data-slot": "number-field",
				className: "text-center tabular-nums",
				type: "number",
				min,
				max,
				step,
				disabled,
				readOnly,
				value: draft ?? current,
				onChange: (e) => {
					setDraft(e.currentTarget.value);
					onChange?.(e);
				},
				onBlur: (e) => {
					commit(parsed);
					onBlur?.(e);
				},
				onKeyDown: (e) => {
					onKeyDown?.(e);
					if (locked || e.defaultPrevented || e.nativeEvent.isComposing) return;
					if (e.key === "ArrowUp") move(1);
					else if (e.key === "ArrowDown") move(-1);
					else if (e.key === "Home" && min !== void 0) commit(min);
					else if (e.key === "End" && max !== void 0) commit(max);
					else if (e.key === "Enter") commit(parsed);
					else return;
					e.preventDefault();
				}
			}),
			/* @__PURE__ */ jsx(IconButton, {
				label: incrementLabel,
				size: "sm",
				disabled: locked || parsed >= upper,
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => move(1),
				children: /* @__PURE__ */ jsx(Icon, { icon: Plus })
			})
		]
	});
}

// src/components/choice-group/choice-group.tsx
function layout$1(orientation) {
	return orientation === "horizontal" ? "flex flex-wrap items-center gap-4" : "flex flex-col items-start gap-2";
}
function CheckboxGroup({ orientation = "vertical", value, defaultValue = [], onValueChange, disabled, className, ...props }) {
	const [local, setLocal] = useState(defaultValue);
	const selected = value ?? local;
	function toggle(item, checked) {
		const next = checked ? [...selected, item] : selected.filter((v) => v !== item);
		if (value === void 0) setLocal(next);
		onValueChange?.(next);
	}
	return /* @__PURE__ */ jsx(CheckboxContext, {
		value: {
			selected,
			toggle,
			disabled,
			invalid: props["aria-invalid"]
		},
		children: /* @__PURE__ */ jsx("div", {
			...props,
			role: "group",
			"aria-disabled": disabled,
			"data-slot": "checkbox-group",
			className: cn(layout$1(orientation), className)
		})
	});
}
function RadioGroup({ orientation = "vertical", className, ...props }) {
	return /* @__PURE__ */ jsx(RadioGroup$1.Root, {
		"data-slot": "radio-group",
		loop: true,
		orientation,
		className: cn("group/radio", layout$1(orientation), className),
		...props
	});
}
function RadioGroupItem({ size = "md", className, ...props }) {
	return /* @__PURE__ */ jsx(RadioGroup$1.Item, {
		"data-slot": "radio-group-item",
		className: cn({
			sm: "size-3.5",
			md: "size-4",
			lg: "size-5"
		}[size], "inline-flex shrink-0 align-middle cursor-pointer items-center justify-center rounded-full border border-fg-muted bg-canvas state-checked:border-accent disabled:cursor-default disabled:opacity-50", "group-aria-invalid/radio:ring-1 group-aria-invalid/radio:ring-danger", focusRing, "focus-visible:outline-offset-2", className),
		...props,
		children: /* @__PURE__ */ jsx(RadioGroup$1.Indicator, {
			"data-slot": "radio-group-indicator",
			className: cn("rounded-full bg-accent", {
				sm: "size-2",
				md: "size-2.5",
				lg: "size-3"
			}[size])
		})
	});
}

// src/components/fieldset/fieldset.tsx
function Fieldset({ className, ...props }) {
	return /* @__PURE__ */ jsx("fieldset", {
		"data-slot": "fieldset",
		className: cn("min-w-0 rounded-lg border border-border p-4", className),
		...props
	});
}
function FieldsetLegend({ className, ...props }) {
	return /* @__PURE__ */ jsx("legend", {
		"data-slot": "fieldset-legend",
		className: cn("px-1 font-semibold", className),
		...props
	});
}
function FieldsetDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "fieldset-description",
		className: cn("mb-3 text-md text-fg-muted", className),
		...props
	});
}
function FieldsetContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "fieldset-content",
		className: cn("flex flex-col gap-4", className),
		...props
	});
}

// src/components/slider/slider.tsx
function Slider({ className, thumbLabels, "aria-label": label, orientation = "horizontal", min = 0, max = 100, defaultValue, value, disabled, ...props }) {
	const vertical = orientation === "vertical";
	const values = defaultValue ?? (thumbLabels ? [min, max] : [min]);
	return /* @__PURE__ */ jsxs(Slider$1.Root, {
		...props,
		"data-slot": "slider",
		min,
		max,
		defaultValue: values,
		value,
		disabled,
		orientation,
		className: cn("relative flex touch-none items-center select-none", vertical ? "h-40 w-6 flex-col" : "h-6 w-50 min-w-0 max-w-full", disabled && "opacity-50", className),
		children: [/* @__PURE__ */ jsx(Slider$1.Track, {
			"data-slot": "slider-track",
			className: cn("relative grow overflow-hidden rounded-full bg-line", vertical ? "w-1" : "h-1"),
			children: /* @__PURE__ */ jsx(Slider$1.Range, {
				"data-slot": "slider-range",
				className: cn("absolute bg-accent", vertical ? "w-full" : "h-full")
			})
		}), (value ?? values).map((_, index) => /* @__PURE__ */ jsx(Slider$1.Thumb, {
			"data-slot": "slider-thumb",
			"aria-label": thumbLabels?.[index] ?? label,
			"aria-invalid": props["aria-invalid"],
			"aria-disabled": disabled,
			"aria-describedby": props["aria-describedby"],
			className: cn("block size-4 rounded-full border-2 border-accent bg-canvas aria-invalid:border-danger", !disabled && "cursor-pointer hover:bg-accent-soft", focusRing, "focus-visible:outline-offset-2")
		}, index))]
	});
}

// src/components/drawer/drawer.tsx
/** 抽屉。焦点、Esc 关闭和焦点归还由 Radix Dialog 处理。 */
function Drawer(props) {
	return /* @__PURE__ */ jsx(Dialog$1.Root, {
		"data-slot": "drawer",
		...props
	});
}
function DrawerTrigger(props) {
	return /* @__PURE__ */ jsx(Dialog$1.Trigger, {
		"data-slot": "drawer-trigger",
		...props
	});
}
/** 关闭抽屉。常用 `asChild` 包一个 Button。 */
function DrawerClose(props) {
	return /* @__PURE__ */ jsx(Dialog$1.Close, {
		"data-slot": "drawer-close",
		...props
	});
}
function DrawerOverlay({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog$1.Overlay, {
		"data-slot": "drawer-overlay",
		className: cn("fixed inset-0 z-overlay bg-backdrop", className),
		...props
	});
}
/**
* 抽屉本体，自带遮罩，渲染到 body 末尾。
* 关闭后焦点回到打开前聚焦的元素（不一定是 DrawerTrigger）。
* 里面必须有 DrawerTitle；没有 DrawerDescription 时传 `aria-describedby={undefined}`。
*/
function DrawerContent({ className, children, side = "right", backdrop = "opaque", closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...props }) {
	const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
	return /* @__PURE__ */ jsxs(Dialog$1.Portal, { children: [/* @__PURE__ */ jsx(DrawerOverlay, { className: backdrops[backdrop] }), /* @__PURE__ */ jsxs(Dialog$1.Content, {
		"data-slot": "drawer-content",
		"data-side": side,
		className: cn("fixed z-dialog flex max-h-dvh flex-col overflow-y-auto border-line bg-overlay text-fg shadow-dialog outline-none", side === "bottom" ? "inset-x-0 bottom-0 rounded-t-2xl border-t" : "inset-y-0 w-full max-w-104", side === "right" && "right-0 border-l", side === "left" && "left-0 border-r", className),
		...props,
		...returnFocus,
		children: [children, closeLabel !== void 0 && /* @__PURE__ */ jsx(Dialog$1.Close, {
			"data-slot": "drawer-close",
			"aria-label": closeLabel,
			className: cn("absolute top-4 right-4 inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-hover hover:text-fg", "focus-visible:outline-2 focus-visible:outline-accent"),
			children: /* @__PURE__ */ jsx(Icon, { icon: X })
		})]
	})] });
}
function DrawerHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "drawer-header",
		className: cn("flex shrink-0 flex-col gap-1 border-b border-line p-5 pr-12", className),
		...props
	});
}
function DrawerTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog$1.Title, {
		"data-slot": "drawer-title",
		className: cn("text-lg leading-snug font-semibold", className),
		...props
	});
}
function DrawerDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog$1.Description, {
		"data-slot": "drawer-description",
		className: cn("text-md text-fg-muted", className),
		...props
	});
}
/** 抽屉底部的按钮行，靠右排列。 */
function DrawerFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "drawer-footer",
		className: cn("flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-4", className),
		...props
	});
}
function DrawerBody({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "drawer-body",
		className: cn("min-h-16 flex-auto overflow-y-auto p-5 focus-visible:-outline-offset-2", focusRing, className),
		...props
	});
}

// src/components/context-menu/context-menu.tsx
function ContextMenu(props) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Root, {
		"data-slot": "context-menu",
		...props
	});
}
function ContextMenuTrigger(props) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Trigger, {
		"data-slot": "context-menu-trigger",
		...props
	});
}
function ContextMenuContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Portal, { children: /* @__PURE__ */ jsx(ContextMenu$1.Content, {
		"data-slot": "context-menu-content",
		collisionPadding: 8,
		className: cn(floatingPanel, "min-w-48 p-1", className),
		...props
	}) });
}
function ContextMenuGroup(props) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Group, {
		"data-slot": "context-menu-group",
		...props
	});
}
function ContextMenuLabel({ className, ...props }) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Label, {
		"data-slot": "context-menu-label",
		className: cn("px-2 py-1 text-sm font-medium text-fg-muted", className),
		...props
	});
}
function ContextMenuItem({ className, tone = "default", ...props }) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Item, {
		"data-slot": "context-menu-item",
		"data-tone": tone,
		className: cn(menuItem, tone === "danger" && "text-danger data-highlighted:bg-danger-soft", className),
		...props
	});
}
function ContextMenuCheckboxItem({ className, children, ...props }) {
	return /* @__PURE__ */ jsxs(ContextMenu$1.CheckboxItem, {
		"data-slot": "context-menu-checkbox-item",
		className: cn(menuItem, "relative pl-8", className),
		...props,
		children: [/* @__PURE__ */ jsx(ContextMenu$1.ItemIndicator, {
			className: "absolute left-2 inline-flex",
			children: /* @__PURE__ */ jsx(Icon, { icon: props.checked === "indeterminate" ? Minus : Check })
		}), children]
	});
}
function ContextMenuSeparator({ className, ...props }) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Separator, {
		"data-slot": "context-menu-separator",
		className: cn("my-1 h-px bg-line", className),
		...props
	});
}
function ContextMenuShortcut({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "context-menu-shortcut",
		className: cn("ml-auto pl-4 text-sm text-fg-muted", className),
		...props
	});
}
function ContextMenuSub(props) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Sub, {
		"data-slot": "context-menu-sub",
		...props
	});
}
function ContextMenuSubTrigger({ children, className, ...props }) {
	return /* @__PURE__ */ jsxs(ContextMenu$1.SubTrigger, {
		"data-slot": "context-menu-sub-trigger",
		className: cn(menuItem, "aria-expanded:bg-selected", className),
		...props,
		children: [children, /* @__PURE__ */ jsx(Icon, {
			icon: ChevronRight,
			className: "ml-auto text-fg-muted"
		})]
	});
}
function ContextMenuSubContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(ContextMenu$1.Portal, { children: /* @__PURE__ */ jsx(ContextMenu$1.SubContent, {
		"data-slot": "context-menu-sub-content",
		collisionPadding: 8,
		sideOffset: 4,
		className: cn(floatingPanel, "min-w-48 p-1", className),
		...props
	}) });
}

// src/components/pagination/pagination.tsx
function Pagination({ className, ...props }) {
	return /* @__PURE__ */ jsx("nav", {
		"data-slot": "pagination",
		className: cn("flex justify-center", className),
		...props
	});
}
function PaginationContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("ul", {
		"data-slot": "pagination-content",
		className: cn("flex flex-wrap items-center gap-1", className),
		...props
	});
}
function PaginationItem({ className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "pagination-item",
		className: cn("inline-flex", className),
		...props
	});
}
function PaginationButton({ active, className, ...props }) {
	return /* @__PURE__ */ jsx(Button, {
		"data-slot": "pagination-button",
		"aria-current": active ? "page" : void 0,
		className: cn("min-w-7.5 px-2 tabular-nums", active ? "border-accent bg-accent-soft text-accent-strong enabled:hover:bg-accent-soft" : "border-transparent bg-transparent enabled:hover:bg-hover", className),
		...props
	});
}
function PaginationEllipsis({ label, className, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		"data-slot": "pagination-ellipsis",
		"aria-hidden": label ? void 0 : true,
		className: cn("inline-flex size-7.5 items-center justify-center text-fg-muted", className),
		...props,
		children: [/* @__PURE__ */ jsx(Icon, { icon: MoreHorizontal }), label && /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			children: label
		})]
	});
}

// src/components/scroll-area/scroll-area.tsx
function ScrollArea({ children, className, viewportProps, scrollbars = /* @__PURE__ */ jsx(ScrollBar, {}), ...props }) {
	return /* @__PURE__ */ jsxs(ScrollArea$1.Root, {
		"data-slot": "scroll-area",
		className: cn("relative overflow-hidden", className),
		...props,
		children: [
			/* @__PURE__ */ jsx(ScrollArea$1.Viewport, {
				"data-slot": "scroll-area-viewport",
				tabIndex: 0,
				...viewportProps,
				className: cn("size-full p-2 focus-visible:-outline-offset-2", focusRing, viewportProps?.className),
				children
			}),
			scrollbars,
			/* @__PURE__ */ jsx(ScrollArea$1.Corner, {})
		]
	});
}
function ScrollBar({ orientation = "vertical", className, ...props }) {
	return /* @__PURE__ */ jsx(ScrollArea$1.Scrollbar, {
		"data-slot": "scroll-bar",
		orientation,
		className: cn("flex touch-none p-0.5 select-none", orientation === "vertical" ? "h-full w-2" : "h-2 flex-col", className),
		...props,
		children: /* @__PURE__ */ jsx(ScrollArea$1.Thumb, {
			"data-slot": "scroll-bar-thumb",
			className: "relative flex-1 rounded-full bg-fg-faint hover:bg-fg-muted"
		})
	});
}

// src/lib/form-values.tsx
function dateValues(value) {
	if (!value) return [];
	return [typeof value === "string" ? value : value.start + ".." + value.end];
}
function FormValues({ name, required, values, disabled, target }) {
	if (disabled) return null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [name && values.map((value, i) => /* @__PURE__ */ jsx("input", {
		type: "hidden",
		name,
		value
	}, i)), required && !values.length && /* @__PURE__ */ jsx("input", {
		hidden: true,
		type: "checkbox",
		required: true,
		onInvalid: (event) => {
			event.preventDefault();
			const proxy = event.currentTarget;
			(proxy.nextElementSibling?.matches(target) ? proxy.nextElementSibling : proxy.parentElement?.querySelector(target))?.focus();
		}
	})] });
}

// src/lib/selection.ts
function useSelection(props) {
	const { selectionMode, value: controlled, defaultValue, onValueChange, ...rest } = props;
	const multiple = selectionMode === "multiple";
	const [local, set] = useState(defaultValue);
	const value = controlled === void 0 ? local : controlled;
	const selected = Array.isArray(value) ? value : value == null ? [] : [value];
	function choose(key) {
		if (selectionMode === "multiple") {
			const next = key === null ? [] : selected.includes(key) ? selected.filter((v) => v !== key) : [...selected, key];
			if (props.value === void 0) set(next);
			onValueChange?.(next);
		} else {
			if (props.value === void 0) set(key);
			onValueChange?.(key);
		}
	}
	return {
		multiple,
		selected,
		choose,
		rest
	};
}

// src/components/list-box/list-box.tsx
const Context = createContext(null);
function ListBox(props) {
	const state = useSelection(props);
	const [inside, focus] = useState(false);
	const search = useRef({
		prefix: "",
		time: 0
	});
	const { name, required, className, onKeyDown, onFocus, onBlur, ...rest } = state.rest;
	return /* @__PURE__ */ jsxs(Context, {
		value: state,
		children: [/* @__PURE__ */ jsx(FormValues, {
			name,
			required,
			values: state.selected,
			target: "[role=listbox]"
		}), /* @__PURE__ */ jsx("div", {
			...rest,
			role: "listbox",
			"data-slot": "list-box",
			"aria-required": required,
			"aria-multiselectable": state.multiple,
			tabIndex: inside ? -1 : 0,
			onBlur: (e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) {
					search.current = {
						prefix: "",
						time: 0
					};
					focus(false);
				}
				onBlur?.(e);
			},
			className: cn("w-56 max-w-full rounded-xl border border-line bg-canvas p-1 text-fg", className),
			onFocus: (e) => {
				onFocus?.(e);
				focus(true);
				if (e.target === e.currentTarget) {
					const items = options(e.currentTarget);
					(items.find((el) => el.ariaSelected === "true") ?? items[0])?.focus();
				}
			},
			onKeyDown: (e) => {
				onKeyDown?.(e);
				if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return;
				const items = options(e.currentTarget);
				const i = items.indexOf(e.target);
				if (i < 0) return;
				const keys = {
					ArrowDown: Math.min(i + 1, items.length - 1),
					ArrowUp: Math.max(i - 1, 0),
					Home: 0,
					End: items.length - 1
				};
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					items[i]?.click();
				} else if (Object.hasOwn(keys, e.key)) {
					e.preventDefault();
					items[keys[e.key]]?.focus();
				} else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
					const key = e.key.toLocaleLowerCase();
					const previous = e.timeStamp - search.current.time < 600 ? search.current.prefix : "";
					const prefix = previous === key ? key : previous + key;
					search.current = {
						prefix,
						time: e.timeStamp
					};
					const start = prefix.length === 1 ? i + 1 : i;
					[...items.slice(start), ...items.slice(0, start)].find((item) => (item.ariaLabel ?? item.textContent)?.trim().toLocaleLowerCase().startsWith(prefix))?.focus();
				}
			}
		})]
	});
}
function options(root) {
	return Array.from(root.querySelectorAll("[role=\"option\"]:not([aria-disabled=\"true\"])"));
}
function ListBoxOption({ value, disabled, children, className, onClick, ...rest }) {
	const state = useContext(Context);
	const selected = state.selected.includes(value);
	return /* @__PURE__ */ jsxs("div", {
		...rest,
		"data-slot": "list-box-option",
		role: "option",
		"aria-selected": selected,
		"aria-disabled": disabled,
		tabIndex: disabled ? void 0 : -1,
		className: cn("flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 focus-visible:-outline-offset-1 hover:bg-surface aria-selected:bg-selected aria-disabled:cursor-default aria-disabled:opacity-50", focusRing, className),
		onClick: (e) => {
			if (disabled) return;
			onClick?.(e);
			if (!e.defaultPrevented) state.choose(value);
		},
		children: [children, selected && /* @__PURE__ */ jsx(Icon, {
			icon: Check,
			className: "ml-auto text-accent-strong"
		})]
	});
}
function ListBoxGroup(props) {
	return /* @__PURE__ */ jsx("div", {
		...props,
		role: "group",
		"data-slot": "list-box-group"
	});
}
function ListBoxLabel({ className, ...rest }) {
	return /* @__PURE__ */ jsx("div", {
		...rest,
		"data-slot": "list-box-label",
		className: cn("px-2 py-1 text-sm font-medium text-fg-muted", className)
	});
}
function ListBoxEmpty({ className, ...rest }) {
	return /* @__PURE__ */ jsx("div", {
		...rest,
		role: "option",
		"aria-disabled": "true",
		"aria-selected": "false",
		"data-slot": "list-box-empty",
		className: cn("p-2 text-fg-muted", className)
	});
}

// src/components/combobox/combobox.tsx
function Combobox(props) {
	const { multiple, selected, choose, rest } = useSelection(props);
	const { name, required, items, empty, clearLabel, filter = (item, q) => item.label.toLocaleLowerCase().includes(q.toLocaleLowerCase()), onQueryChange, className, disabled, readOnly, ...input } = rest;
	const id = useId();
	const ref = useRef(null);
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [active, setActive] = useState();
	const visible = open && !disabled && !readOnly;
	const panel = useRef(null);
	const [exiting, setExiting] = useState(false);
	useLayoutEffect(() => {
		if (visible || !exiting) return;
		const animations = panel.current?.getAnimations() ?? [];
		if (!animations.length) {
			setExiting(false);
			return;
		}
		let cancelled = false;
		Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
			if (!cancelled) setExiting(false);
		});
		return () => {
			cancelled = true;
		};
	}, [visible, exiting]);
	const matches = items.filter((item) => filter(item, query));
	const enabled = matches.filter((i) => !i.disabled);
	const current = enabled.find((i) => i.value === active) ?? enabled[0];
	const label = (v) => items.find((i) => i.value === v)?.label ?? v;
	function search(q) {
		setQuery(q);
		onQueryChange?.(q);
		setActive(void 0);
	}
	function close() {
		setExiting(visible);
		setOpen(false);
		search("");
	}
	function pick(key) {
		choose(key);
		if (multiple) search("");
		else close();
	}
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "combobox",
		className: cn("relative w-56 max-w-full", className),
		onBlur: (e) => {
			if (open && !e.currentTarget.contains(e.relatedTarget)) close();
		},
		children: [
			/* @__PURE__ */ jsx(FormValues, {
				name,
				required: required && !readOnly,
				disabled,
				values: selected,
				target: "input[role=combobox]"
			}),
			multiple && selected.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "mb-1 flex flex-wrap gap-1",
				children: selected.map((v) => /* @__PURE__ */ jsx(Chip, {
					variant: "accent",
					disabled,
					children: label(v)
				}, v))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [/* @__PURE__ */ jsx(Input, {
					...input,
					ref,
					className: "w-full pr-8",
					disabled,
					readOnly,
					autoComplete: "off",
					role: "combobox",
					"aria-required": required,
					"aria-autocomplete": "list",
					"aria-expanded": visible,
					"aria-controls": visible ? id : void 0,
					"aria-activedescendant": visible && current ? id + "-" + matches.indexOf(current) : void 0,
					value: visible ? query : multiple ? "" : selected.map(label).join(""),
					onClick: () => {
						if (!readOnly) setOpen(true);
					},
					onFocus: (e) => e.currentTarget.select(),
					onChange: (e) => {
						setOpen(true);
						search(e.target.value);
					},
					onKeyDown: (e) => {
						if (readOnly) return;
						if (e.nativeEvent.isComposing || e.keyCode === 229) {
							if (e.key === "Enter" && !e.nativeEvent.isComposing) e.preventDefault();
							return;
						}
						if (e.key === "Escape" && visible) {
							e.preventDefault();
							e.stopPropagation();
							close();
						}
						if (e.key === "Enter" && visible) {
							e.preventDefault();
							if (current) pick(current.value);
						}
						if (e.key === "ArrowDown" || e.key === "ArrowUp") {
							e.preventDefault();
							setOpen(true);
							const step = e.key === "ArrowDown" ? 1 : -1;
							const index = visible && current ? enabled.indexOf(current) + step : step === 1 ? 0 : -1;
							setActive(enabled.at((index + enabled.length) % enabled.length)?.value);
						}
					}
				}), clearLabel && !disabled && !readOnly && (selected.length > 0 || query) ? /* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-label": clearLabel,
					className: cn("absolute top-1/2 right-2 -translate-y-1/2 rounded-sm text-fg-muted", focusRing),
					onClick: () => {
						choose(null);
						close();
						ref.current?.focus();
					},
					children: /* @__PURE__ */ jsx(Icon, { icon: X })
				}) : /* @__PURE__ */ jsx(Icon, {
					icon: ChevronDown,
					className: "pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-fg-muted"
				})]
			}),
			(visible || exiting) && /* @__PURE__ */ jsxs("div", {
				ref: panel,
				"aria-hidden": !visible,
				"data-state": visible ? "open" : "closed",
				inert: !visible,
				id,
				role: "listbox",
				"aria-label": input["aria-label"],
				"aria-labelledby": input["aria-labelledby"],
				"aria-multiselectable": multiple,
				"data-slot": "combobox-list",
				className: cn("co-pop z-dropdown overflow-y-auto rounded-xl border bg-overlay text-fg shadow-overlay outline-none", "absolute top-full mt-1 max-h-60 w-full p-1"),
				onMouseDown: (e) => e.preventDefault(),
				children: [matches.map((item, i) => /* @__PURE__ */ jsxs("div", {
					role: "option",
					id: id + "-" + i,
					"aria-disabled": item.disabled,
					"aria-selected": selected.includes(item.value),
					ref: (node) => {
						if (visible && node && item === current) node.scrollIntoView({ block: "nearest" });
					},
					onMouseMove: () => {
						if (!item.disabled) setActive(item.value);
					},
					onClick: () => {
						if (!item.disabled) pick(item.value);
					},
					className: cn("flex cursor-pointer items-center rounded-md px-2 py-1.5 aria-disabled:cursor-default aria-disabled:opacity-50", item === current && "bg-selected"),
					children: [item.label, selected.includes(item.value) && /* @__PURE__ */ jsx(Icon, {
						icon: Check,
						className: "ml-auto"
					})]
				}, item.value)), !matches.length && /* @__PURE__ */ jsx("div", {
					role: "option",
					"aria-selected": "false",
					"aria-disabled": "true",
					className: "p-2 text-fg-muted",
					children: empty
				})]
			})
		]
	});
}

// src/components/input-otp/input-otp.tsx
function InputOTP({ length = 6, value, defaultValue = "", onValueChange, className, ...props }) {
	const [local, set] = useState(defaultValue);
	const [position, move] = useState(0);
	const ref = useRef(null);
	const digits = (s) => s.replace(/\D/g, "").slice(0, length);
	const code = digits(value ?? local);
	function update(next, caret) {
		if (props.disabled || props.readOnly) return;
		if (value === void 0) set(next);
		onValueChange?.(next);
		move(caret);
		queueMicrotask(() => ref.current?.setSelectionRange(caret, caret));
	}
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "input-otp",
		className: cn("group relative inline-flex max-w-full gap-1.5 tabular-nums", props.disabled && "opacity-50", className),
		children: [/* @__PURE__ */ jsx("input", {
			...props,
			ref,
			pattern: props.required ? "[0-9]{" + length + "}" : void 0,
			autoComplete: "one-time-code",
			type: "text",
			inputMode: "numeric",
			className: "pointer-events-none absolute inset-0 size-full opacity-0",
			value: code,
			onSelect: (e) => move(e.currentTarget.selectionStart ?? 0),
			onChange: (e) => {
				const el = e.currentTarget;
				const caret = digits(el.value.slice(0, el.selectionStart ?? 0)).length;
				const raw = el.value.replace(/\D/g, "");
				const inserted = Math.max(0, raw.length - code.length);
				update(digits(raw.slice(0, caret) + raw.slice(caret + inserted)), caret);
			},
			onPaste: (e) => {
				e.preventDefault();
				const part = digits(e.clipboardData.getData("text"));
				if (!part) return;
				const start = part.length === length ? 0 : e.currentTarget.selectionStart ?? 0;
				const end = Math.max(start + part.length, e.currentTarget.selectionEnd ?? start);
				update(digits(code.slice(0, start) + part + code.slice(end)), Math.min(start + part.length, length));
			}
		}), Array.from({ length }, (_, i) => /* @__PURE__ */ jsx("span", {
			"data-slot": "input-otp-slot",
			"aria-hidden": "true",
			onMouseDown: (e) => {
				e.preventDefault();
				const el = ref.current;
				el?.focus();
				el?.setSelectionRange(i, i + 1);
				move(Math.min(i, code.length));
			},
			className: cn("flex h-10 w-8 cursor-text items-center justify-center rounded-md border bg-canvas text-lg font-medium", props["aria-invalid"] && props["aria-invalid"] !== "false" ? "border-danger outline-danger" : "border-border outline-accent", i === Math.min(position, length - 1) && "group-focus-within:outline-2 group-focus-within:-outline-offset-1"),
			children: code[i]
		}, i))]
	});
}

// src/components/calendar/calendar.tsx
function localToday() {
	const now = /* @__PURE__ */ new Date();
	return (/* @__PURE__ */ new Date(now.getTime() - now.getTimezoneOffset() * 6e4)).toISOString().slice(0, 10);
}
const date = (day) => /* @__PURE__ */ new Date(day + "T00:00:00Z");
const iso = (d) => d.toISOString().slice(0, 10);
function add(day, n) {
	const d = date(day);
	d.setUTCDate(d.getUTCDate() + n);
	return iso(d);
}
function month(day, n) {
	const d = date(day);
	const number = d.getUTCDate();
	d.setUTCMonth(d.getUTCMonth() + n + 1, 0);
	d.setUTCDate(Math.min(number, d.getUTCDate()));
	return iso(d);
}
function Calendar(props) {
	return /* @__PURE__ */ jsx(MonthGrid, {
		...props,
		range: false
	});
}
function RangeCalendar(props) {
	return /* @__PURE__ */ jsx(MonthGrid, {
		...props,
		range: true
	});
}
function MonthGrid(props) {
	const { locale = "en", weekStartsOn = 0, today = localToday(), minValue, maxValue, isDateDisabled, previousMonthLabel, nextMonthLabel, className } = props;
	const [local, set] = useState(props.defaultValue);
	const selected = props.value === void 0 ? local : props.value;
	const [anchor, start] = useState();
	const first = anchor ?? (typeof selected === "string" ? selected : selected?.start);
	const last = anchor ?? (typeof selected === "string" ? selected : selected?.end);
	function clamp(day) {
		return minValue && day < minValue ? minValue : maxValue && day > maxValue ? maxValue : day;
	}
	const [cursor, move] = useState(() => clamp(first ?? today));
	const current = clamp(cursor);
	const table = useRef(null);
	const beginning = current.slice(0, 8) + "01";
	const offset = (date(beginning).getUTCDay() - weekStartsOn + 7) % 7;
	const initial = add(beginning, -offset);
	const count = Math.ceil((offset + date(add(month(beginning, 1), -1)).getUTCDate()) / 7);
	const format = (options) => new Intl.DateTimeFormat(locale, {
		...options,
		calendar: "gregory",
		timeZone: "UTC"
	});
	const title = format({
		year: "numeric",
		month: "long"
	}).format(date(current));
	const weekday = format({ weekday: "short" });
	const full = format({ dateStyle: "full" });
	const dayNumber = new Intl.NumberFormat(locale);
	function select(day) {
		move(day);
		if (props.range) {
			if (!anchor) {
				start(day);
				return;
			}
			const result = day < anchor ? {
				start: day,
				end: anchor
			} : {
				start: anchor,
				end: day
			};
			start(void 0);
			if (props.value === void 0) set(result);
			props.onValueChange?.(result);
		} else {
			if (props.value === void 0) set(day);
			props.onValueChange?.(day);
		}
	}
	const navigate = (e) => {
		const index = (date(current).getUTCDay() - weekStartsOn + 7) % 7;
		const targets = {
			ArrowLeft: () => add(current, -1),
			ArrowRight: () => add(current, 1),
			ArrowUp: () => add(current, -7),
			ArrowDown: () => add(current, 7),
			PageUp: () => month(current, -1),
			PageDown: () => month(current, 1),
			Home: () => add(current, -index),
			End: () => add(current, 6 - index)
		};
		if (!Object.hasOwn(targets, e.key)) return;
		e.preventDefault();
		move(clamp(targets[e.key]()));
		queueMicrotask(() => table.current?.querySelector("button[tabindex='0']")?.focus());
	};
	function arrow(step, label) {
		const target = clamp(month(current, step));
		return /* @__PURE__ */ jsx("button", {
			type: "button",
			"aria-label": label,
			disabled: current.slice(0, 7) === target.slice(0, 7),
			className: cn("flex size-7 items-center justify-center rounded-md hover:bg-selected disabled:opacity-50", focusRing),
			onClick: () => move(target),
			children: /* @__PURE__ */ jsx(Icon, { icon: step < 0 ? ChevronLeft : ChevronRight })
		});
	}
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": props.range ? "range-calendar" : "calendar",
		className: cn("w-fit rounded-xl border border-line bg-canvas p-2 text-fg", className),
		children: [
			/* @__PURE__ */ jsx(FormValues, {
				name: props.name,
				required: props.required,
				values: dateValues(selected),
				target: "table button[tabindex='0']"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mb-1 flex items-center justify-between",
				children: [
					arrow(-1, previousMonthLabel),
					/* @__PURE__ */ jsx("span", {
						"aria-live": "polite",
						className: "font-medium",
						children: title
					}),
					arrow(1, nextMonthLabel)
				]
			}),
			/* @__PURE__ */ jsxs("table", {
				ref: table,
				role: "grid",
				"aria-label": title,
				"aria-multiselectable": props.range,
				onKeyDown: navigate,
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: Array.from({ length: 7 }, (_, i) => /* @__PURE__ */ jsx("th", {
					className: "h-7 text-sm font-normal text-fg-muted",
					children: weekday.format(date(add(initial, i)))
				}, i)) }) }), /* @__PURE__ */ jsx("tbody", { children: Array.from({ length: count }, (_, row) => /* @__PURE__ */ jsx("tr", { children: Array.from({ length: 7 }, (_, col) => {
					const day = add(initial, row * 7 + col);
					if (day.slice(0, 7) !== current.slice(0, 7)) return /* @__PURE__ */ jsx("td", {}, col);
					const disabled = day !== clamp(day) || isDateDisabled?.(day);
					const edge = day === first || day === last;
					const inside = !!first && !!last && day > first && day < last;
					return /* @__PURE__ */ jsx("td", {
						"aria-selected": edge || inside,
						className: "py-0.5",
						children: /* @__PURE__ */ jsxs("button", {
							type: "button",
							"aria-label": full.format(date(day)),
							"aria-current": day === today ? "date" : void 0,
							"aria-disabled": disabled,
							tabIndex: day === current ? 0 : -1,
							onFocus: () => move(day),
							onClick: () => {
								if (!disabled) select(day);
							},
							className: cn("relative flex size-9 items-center justify-center tabular-nums focus-visible:-outline-offset-1 aria-disabled:cursor-default aria-disabled:opacity-40", focusRing, edge ? "rounded-md bg-accent text-accent-fg" : inside ? "bg-accent-soft text-accent-strong" : "rounded-md hover:bg-selected", edge && "focus-visible:outline-accent-fg"),
							children: [dayNumber.format(date(day).getUTCDate()), day === today && /* @__PURE__ */ jsx("span", { className: "absolute bottom-1 size-1 rounded-full bg-current" })]
						})
					}, col);
				}) }, row)) })]
			})
		]
	});
}

// src/components/date-picker/date-picker.tsx
function DatePicker(props) {
	return /* @__PURE__ */ jsx(Picker, {
		...props,
		range: false
	});
}
function DateRangePicker(props) {
	return /* @__PURE__ */ jsx(Picker, {
		...props,
		range: true
	});
}
function Picker(props) {
	const { placeholder, clearLabel, disabled, readOnly, className, locale = "en", previousMonthLabel, nextMonthLabel, minValue, maxValue, weekStartsOn, today, isDateDisabled } = props;
	const options = {
		locale,
		previousMonthLabel,
		nextMonthLabel,
		minValue,
		maxValue,
		weekStartsOn,
		today,
		isDateDisabled,
		className: "border-0"
	};
	const [local, set] = useState(props.defaultValue);
	const value = props.value === void 0 ? local : props.value;
	const [open, show] = useState(false);
	const button = useRef(null);
	const locked = disabled || readOnly;
	const formatter = new Intl.DateTimeFormat(locale, {
		dateStyle: "medium",
		timeZone: "UTC",
		calendar: "gregory"
	});
	const date = (s) => /* @__PURE__ */ new Date(s + "T00:00:00Z");
	const text = !value ? placeholder : typeof value === "string" ? formatter.format(date(value)) : formatter.formatRange(date(value.start), date(value.end));
	function commit(next) {
		if (props.value === void 0) set(next);
		if (props.range) props.onValueChange?.(typeof next === "object" ? next : null);
		else props.onValueChange?.(typeof next === "string" ? next : null);
		show(false);
		button.current?.focus();
	}
	return /* @__PURE__ */ jsxs(Popover, {
		open: open && !locked,
		onOpenChange: (next) => show(!locked && next),
		children: [/* @__PURE__ */ jsxs("div", {
			"data-slot": props.range ? "date-range-picker" : "date-picker",
			className: cn("relative max-w-full", props.range ? "w-72" : "w-50", className),
			children: [
				/* @__PURE__ */ jsx(FormValues, {
					name: props.name,
					required: props.required && !readOnly,
					disabled,
					values: dateValues(value),
					target: "button"
				}),
				/* @__PURE__ */ jsx(PopoverTrigger, {
					asChild: true,
					children: /* @__PURE__ */ jsxs("button", {
						type: "button",
						ref: button,
						id: props.id,
						disabled,
						"aria-disabled": readOnly,
						"aria-invalid": props["aria-invalid"],
						"aria-describedby": props["aria-describedby"],
						"aria-label": [props["aria-label"], text].join(" "),
						className: cn(fieldClassName, "flex w-full items-center gap-2", readOnly && "bg-surface text-fg-muted", clearLabel && value && !locked && "pr-8"),
						onKeyDown: (e) => {
							if (!locked && e.key === "ArrowDown") {
								e.preventDefault();
								show(true);
							}
						},
						children: [/* @__PURE__ */ jsx(Icon, {
							icon: CalendarDays,
							className: "text-fg-muted"
						}), /* @__PURE__ */ jsx("span", {
							className: cn("truncate", !value && "text-fg-muted"),
							children: text
						})]
					})
				}),
				clearLabel && value && !locked && /* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-label": clearLabel,
					className: cn("absolute top-1/2 right-2 -translate-y-1/2 rounded-sm text-fg-muted", "focus-visible:outline-2 focus-visible:outline-accent"),
					onClick: () => commit(null),
					children: /* @__PURE__ */ jsx(Icon, { icon: X })
				})
			]
		}), /* @__PURE__ */ jsxs(PopoverContent, {
			align: "start",
			"aria-label": props["aria-label"],
			className: "w-fit p-0",
			onOpenAutoFocus: (e) => {
				e.preventDefault();
				e.target.querySelector("table button[tabindex='0']")?.focus();
			},
			children: [!!props.presets?.length && /* @__PURE__ */ jsx("div", {
				"data-slot": "date-picker-presets",
				className: "flex flex-wrap gap-1 border-b border-line p-2",
				children: props.presets.map(({ label, value }) => {
					const unavailable = (typeof value === "string" ? [value] : [value.start, value.end]).some((day) => minValue && day < minValue || maxValue && day > maxValue || isDateDisabled?.(day) || !Number.isFinite(date(day).getTime()) || date(day).toISOString().slice(0, 10) !== day);
					return /* @__PURE__ */ jsx(Button, {
						size: "sm",
						variant: "ghost",
						disabled: unavailable || typeof value !== "string" && value.end < value.start,
						onClick: () => commit(value),
						children: label
					}, label);
				})
			}), props.range ? /* @__PURE__ */ jsx(RangeCalendar, {
				...options,
				value: typeof value === "object" ? value : null,
				onValueChange: commit
			}) : /* @__PURE__ */ jsx(Calendar, {
				...options,
				value: typeof value === "string" ? value : null,
				onValueChange: commit
			})]
		})]
	});
}

// src/components/time-field/time-field.tsx
const separator = ":";
function TimeField({ hourLabel, minuteLabel, value, defaultValue = "", onValueChange, className, id, name, ...props }) {
	const [local, set] = useState(defaultValue);
	const time = value ?? local;
	const [draft, edit] = useState();
	const [partial, setPartial] = useState();
	if (partial && partial.base !== time) setPartial(void 0);
	const incomplete = partial?.base === time;
	const parts = incomplete ? partial.parts : time.split(separator);
	function commit(index, n) {
		const filled = String(n).padStart(2, "0");
		const other = parts[1 - index] ?? "00";
		const pair = index === 0 ? [filled, other] : [other, filled];
		if (incomplete && !other) {
			setPartial({
				base: time,
				parts: pair
			});
			return;
		}
		setPartial(void 0);
		const next = pair.map((part) => part || "00").join(separator);
		if (value === void 0) set(next);
		onValueChange?.(next);
	}
	function segment(index, label, max) {
		const part = parts[index] ?? "";
		const shown = draft?.index === index ? draft.text : part;
		return /* @__PURE__ */ jsx("input", {
			...props,
			id: index === 0 ? id : void 0,
			role: "spinbutton",
			"aria-label": label,
			"aria-valuemin": 0,
			"aria-valuemax": max,
			"aria-valuenow": shown ? Number(shown) : void 0,
			value: shown,
			inputMode: "numeric",
			className: "w-5 rounded-sm bg-transparent text-center outline-none focus:bg-selected",
			onFocus: (e) => e.currentTarget.select(),
			onClick: (e) => e.currentTarget.select(),
			onBlur: () => {
				if (draft?.index === index && shown) commit(index, Number(shown));
				edit(void 0);
			},
			onChange: (e) => {
				if (props.readOnly || props.disabled) return;
				const text = e.target.value;
				if (!text) {
					edit(void 0);
					if (parts[1 - index]) {
						const remaining = [...parts];
						remaining[index] = "";
						setPartial({
							base: time,
							parts: remaining
						});
						return;
					}
					setPartial(void 0);
					if (value === void 0) set("");
					onValueChange?.("");
					return;
				}
				if (!/^\d{1,2}$/.test(text) || Number(text) > max) return;
				if (text.length === 1 && Number(text) <= Math.floor(max / 10)) {
					edit({
						index,
						text
					});
					return;
				}
				edit(void 0);
				commit(index, Number(text));
				if (index === 0) queueMicrotask(() => e.target.parentElement?.querySelectorAll("input")[1]?.focus());
				else queueMicrotask(() => e.target.select());
			},
			onKeyDown: (e) => {
				if (props.readOnly || props.disabled) return;
				if (e.key === "ArrowUp" || e.key === "ArrowDown") {
					e.preventDefault();
					edit(void 0);
					commit(index, (Number(shown) + (e.key === "ArrowUp" ? 1 : -1) + max + 1) % (max + 1));
					const el = e.currentTarget;
					queueMicrotask(() => el.select());
				}
			}
		});
	}
	return /* @__PURE__ */ jsxs(InputGroup, {
		"data-slot": "time-field",
		"aria-invalid": props["aria-invalid"],
		className: cn("border-border bg-canvas px-2 text-fg tabular-nums outline-accent aria-invalid:border-danger aria-invalid:outline-danger", props.readOnly && "bg-surface text-fg-muted", props.disabled && "opacity-50", className),
		children: [
			segment(0, hourLabel, 23),
			/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				children: separator
			}),
			segment(1, minuteLabel, 59),
			name && /* @__PURE__ */ jsx("input", {
				type: "hidden",
				name,
				value: incomplete ? "" : time,
				disabled: props.disabled
			})
		]
	});
}

// src/components/table/table.tsx
const State = createContext({
	mode: "none",
	keys: /* @__PURE__ */ new Set(),
	all: [],
	name: "",
	order: () => {},
	select: () => {}
});
const Disabled = createContext(false);
function Table({ density = "default", stickyHeader, containerClassName, sortDescriptor, defaultSortDescriptor, onSortChange, selectionMode: mode = "none", selectedKeys, defaultSelectedKeys = [], onSelectionChange, allRowKeys: all = [], className, ...props }) {
	const [localSort, setSort] = useState(defaultSortDescriptor);
	const [localKeys, setKeys] = useState(defaultSelectedKeys);
	const sort = sortDescriptor === void 0 ? localSort : sortDescriptor;
	const keys = new Set(selectedKeys ?? localKeys);
	const name = useId();
	function order(column) {
		const next = {
			column,
			direction: sort?.column === column && sort.direction === "ascending" ? "descending" : "ascending"
		};
		if (sortDescriptor === void 0) setSort(next);
		onSortChange?.(next);
	}
	function select(next) {
		if (selectedKeys === void 0) setKeys(next);
		onSelectionChange?.(next);
	}
	return /* @__PURE__ */ jsx(State, {
		value: {
			sort,
			order,
			mode,
			keys,
			select,
			all,
			name
		},
		children: /* @__PURE__ */ jsx("div", {
			"data-slot": "table-container",
			"data-density": density,
			"data-sticky-header": stickyHeader || void 0,
			className: cn("w-full", !stickyHeader && "overflow-x-auto", containerClassName),
			children: /* @__PURE__ */ jsx("table", {
				"data-slot": "table",
				"data-selection-mode": mode,
				className: cn("w-full caption-bottom text-left text-md", className),
				...props
			})
		})
	});
}
function TableRow({ rowKey, selected, disabled, className, ...props }) {
	const { mode, keys } = useContext(State);
	const selectable = mode !== "none" && rowKey !== void 0;
	const active = selected ?? (selectable && keys.has(rowKey));
	return /* @__PURE__ */ jsx(Disabled, {
		value: !!disabled,
		children: /* @__PURE__ */ jsx("tr", {
			"data-slot": "table-row",
			"data-selected": active || void 0,
			"data-disabled": disabled || void 0,
			"aria-disabled": disabled || void 0,
			"aria-selected": selectable ? active : void 0,
			className: cn("border-b border-line", active ? "bg-selected hover:bg-selected" : "hover:bg-hover", disabled && "opacity-50", className),
			...props
		})
	});
}
function TableHead({ columnKey, sortable, sortLabel, children, className, ...props }) {
	const { sort, order } = useContext(State);
	const enabled = sortable && columnKey !== void 0;
	const direction = enabled && sort?.column === columnKey ? sort.direction : void 0;
	return /* @__PURE__ */ jsx("th", {
		"data-slot": "table-head",
		"data-sortable": enabled || void 0,
		"data-sort": direction,
		"aria-sort": enabled ? direction ?? "none" : void 0,
		className: cn("align-middle whitespace-nowrap font-medium", className),
		...props,
		children: enabled ? /* @__PURE__ */ jsxs("button", {
			"data-slot": "table-sort-button",
			type: "button",
			"aria-label": sortLabel,
			onClick: () => order(columnKey),
			className: cn("flex w-full items-center gap-1.5 font-medium hover:text-fg", direction ? "text-fg" : "text-fg-muted", focusRing),
			children: [children, /* @__PURE__ */ jsx(Icon, {
				icon: direction === "ascending" ? ArrowUp : direction ? ArrowDown : ArrowUpDown,
				className: cn("size-3.5", direction ? "text-accent" : "text-fg-faint")
			})]
		}) : children
	});
}
function TableSelectAllCell({ label, disabled, className, ...props }) {
	const { mode, keys, select, all } = useContext(State);
	const ref = useRef(null);
	const full = all.length > 0 && all.every((key) => keys.has(key));
	const mixed = !full && all.some((key) => keys.has(key));
	useEffect(() => {
		if (ref.current) ref.current.indeterminate = mixed;
	});
	return /* @__PURE__ */ jsxs("th", {
		"data-slot": "table-select-all-cell",
		className: cn("w-10 text-center align-middle", className),
		...props,
		children: [mode !== "multiple" && /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			children: label
		}), mode === "multiple" && /* @__PURE__ */ jsx(Checkbox, {
			ref,
			className: "mx-auto block",
			disabled: disabled || !all.length,
			checked: full,
			"aria-label": label,
			onClick: (e) => e.stopPropagation(),
			onChange: () => select(full ? [] : [...all])
		})]
	});
}
function TableSelectionCell({ rowKey, label, disabled, className, ...props }) {
	const { mode, keys, select, name } = useContext(State);
	const blocked = useContext(Disabled);
	const single = mode === "single";
	const Control = single ? Radio : Checkbox;
	const checked = keys.has(rowKey);
	return /* @__PURE__ */ jsx("td", {
		"data-slot": "table-selection-cell",
		className: cn("w-10 text-center align-middle", className),
		...props,
		children: mode !== "none" && /* @__PURE__ */ jsx(Control, {
			className: "mx-auto block",
			"aria-label": label,
			name: single ? name : void 0,
			value: rowKey,
			disabled: blocked || disabled,
			checked,
			onClick: (e) => e.stopPropagation(),
			onChange: () => select(single ? [rowKey] : checked ? [...keys].filter((key) => key !== rowKey) : [...keys, rowKey])
		})
	});
}
function TableEmpty({ colSpan, children, ...props }) {
	return /* @__PURE__ */ jsx("tr", {
		...props,
		children: /* @__PURE__ */ jsx("td", {
			"data-slot": "table-empty",
			colSpan,
			className: "py-6 text-center text-fg-muted",
			children
		})
	});
}
function TableLoadingRows({ rows = 5, columns, label }) {
	return Array.from({ length: rows }, (_, i) => /* @__PURE__ */ jsx("tr", {
		"data-slot": "table-loading-row",
		children: Array.from({ length: columns }, (_, j) => /* @__PURE__ */ jsxs("td", { children: [!i && !j && /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			role: "status",
			children: label
		}), /* @__PURE__ */ jsx(Skeleton, { className: cn("h-4", [
			"w-full",
			"w-3/4",
			"w-1/2"
		][(i + j) % 3]) })] }, j))
	}, i));
}
function TableHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("thead", {
		"data-slot": "table-header",
		className: cn("bg-surface text-fg-muted", className),
		...props
	});
}
function TableBody(props) {
	return /* @__PURE__ */ jsx("tbody", {
		"data-slot": "table-body",
		...props
	});
}
function TableFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("tfoot", {
		"data-slot": "table-footer",
		className: cn("bg-surface font-medium", className),
		...props
	});
}
function TableCell({ className, ...props }) {
	return /* @__PURE__ */ jsx("td", {
		"data-slot": "table-cell",
		className: cn("align-middle whitespace-nowrap", className),
		...props
	});
}
function TableCaption({ className, ...props }) {
	return /* @__PURE__ */ jsx("caption", {
		"data-slot": "table-caption",
		className: cn("pt-2 text-sm text-fg-muted", className),
		...props
	});
}

// src/components/toggle-button/toggle-button.tsx
const Group = createContext(null);
const toggleButtonVariants = cva(["inline-flex items-center justify-center rounded-md border font-medium disabled:opacity-50 focus-visible:z-20", focusRing], {
	variants: {
		size: {
			sm: "h-6.5 px-2 text-sm gap-1.5",
			md: "h-7.5 px-3 text-base gap-2",
			lg: "h-9 px-4 text-lg gap-2"
		},
		variant: {
			default: "",
			ghost: "border-transparent"
		},
		pressed: { true: "z-10" }
	},
	compoundVariants: [
		{
			variant: "default",
			pressed: false,
			class: "border-border bg-canvas text-fg enabled:hover:bg-surface"
		},
		{
			variant: "default",
			pressed: true,
			class: "border-accent bg-accent-soft text-accent-strong"
		},
		{
			variant: "ghost",
			pressed: false,
			class: "bg-transparent text-fg-muted enabled:hover:bg-hover enabled:hover:text-fg"
		},
		{
			variant: "ghost",
			pressed: true,
			class: "bg-selected text-fg"
		}
	],
	defaultVariants: {
		size: "md",
		variant: "default",
		pressed: false
	}
});
function ToggleButton({ value, pressed, defaultPressed = false, onPressedChange, onClick, disabled, className, ...props }) {
	const group = useContext(Group);
	const [local, set] = useState(defaultPressed);
	const { size = group?.size ?? "md", variant = group?.variant ?? "default", ...rest } = props;
	const active = group && value !== void 0 ? group.selected.includes(value) : pressed ?? local;
	return /* @__PURE__ */ jsx("button", {
		type: "button",
		...rest,
		value,
		disabled: disabled || group?.disabled,
		"data-slot": "toggle-button",
		"data-size": size,
		"data-variant": variant,
		"data-state": active ? "on" : "off",
		"aria-pressed": active,
		className: cn(toggleButtonVariants({
			size,
			variant,
			pressed: active
		}), className),
		onClick: (e) => {
			onClick?.(e);
			if (e.defaultPrevented) return;
			if (group && value !== void 0) return group.toggle(value);
			if (pressed === void 0) set(!active);
			onPressedChange?.(!active);
		}
	});
}
function ToggleButtonGroup(props) {
	const { selected, choose, multiple, rest } = useSelection(props);
	const { size = "md", variant = "default", disabled, orientation = "horizontal", allowEmpty = true, className, onKeyDown, ...attrs } = rest;
	const vertical = orientation === "vertical";
	function toggle(key) {
		if (!multiple && selected.includes(key)) {
			if (allowEmpty) choose(null);
		} else choose(key);
	}
	return /* @__PURE__ */ jsx(Group, {
		value: {
			selected,
			toggle,
			size,
			variant,
			disabled
		},
		children: /* @__PURE__ */ jsx("div", {
			...attrs,
			role: "group",
			"data-slot": "toggle-button-group",
			"data-orientation": orientation,
			"data-size": size,
			"data-variant": variant,
			className: cn("inline-flex items-stretch", vertical && "flex-col", variant === "ghost" ? "rounded-lg border border-line bg-surface p-0.5 gap-0.5" : vertical ? "*:not-first:-mt-px *:not-first:rounded-t-none *:not-last:rounded-b-none" : "*:not-first:-ms-px *:not-first:rounded-s-none *:not-last:rounded-e-none", className),
			onKeyDown: (e) => {
				onKeyDown?.(e);
				if (e.defaultPrevented) return;
				const buttons = Array.from(e.currentTarget.querySelectorAll("button[data-slot=\"toggle-button\"]:enabled"));
				const i = buttons.indexOf(e.target);
				if (i < 0) return;
				const keys = {
					Home: 0,
					End: buttons.length - 1,
					[vertical ? "ArrowUp" : "ArrowLeft"]: i - 1,
					[vertical ? "ArrowDown" : "ArrowRight"]: i + 1
				};
				if (!Object.hasOwn(keys, e.key)) return;
				e.preventDefault();
				buttons[(keys[e.key] + buttons.length) % buttons.length]?.focus();
			}
		})
	});
}

// src/components/surface/surface.tsx
const surfaceVariants = cva("rounded-lg text-fg", {
	variants: {
		level: {
			canvas: "bg-canvas",
			default: "bg-surface",
			secondary: "bg-surface-secondary",
			overlay: "bg-overlay",
			transparent: "bg-transparent"
		},
		bordered: { true: "border border-line" },
		elevated: { true: "shadow-surface" }
	},
	compoundVariants: [
		{
			level: ["secondary", "overlay"],
			bordered: true,
			class: "border-border"
		},
		{
			level: "overlay",
			elevated: true,
			class: "shadow-overlay"
		},
		{
			level: "transparent",
			elevated: true,
			class: "shadow-none"
		}
	],
	defaultVariants: { level: "default" }
});
function Surface({ asChild, level = "default", bordered, elevated, className, ...props }) {
	const Root = asChild ? Slot.Root : "div";
	return /* @__PURE__ */ jsx(Root, {
		"data-slot": "surface",
		"data-level": level,
		"data-bordered": bordered || void 0,
		"data-elevated": elevated || void 0,
		className: cn(surfaceVariants({
			level,
			bordered,
			elevated
		}), className),
		...props
	});
}

// src/lib/use-copy.ts
function useCopy(code, copiedDuration = 1600, onCopy, onCopyError) {
	const [copied, setCopied] = useState(false);
	const timer = useRef(void 0);
	const request = useRef(0);
	useEffect(() => {
		setCopied(false);
		return () => {
			request.current++;
			window.clearTimeout(timer.current);
		};
	}, [code]);
	async function copy() {
		const id = ++request.current;
		window.clearTimeout(timer.current);
		try {
			await navigator.clipboard.writeText(code);
		} catch (error) {
			if (id === request.current) {
				setCopied(false);
				onCopyError?.(error);
			}
			return;
		}
		if (id !== request.current) return;
		setCopied(true);
		timer.current = window.setTimeout(() => setCopied(false), copiedDuration);
		onCopy?.(code);
	}
	return {
		copied,
		copy
	};
}

// src/components/code/code.tsx
const codeVariants = cva("inline-block rounded-sm font-mono align-baseline", {
	variants: {
		size: {
			sm: "px-1 py-0 text-xs",
			md: "px-1.5 py-0.5 text-sm",
			lg: "px-2 py-0.5 text-md"
		},
		variant: {
			default: "border border-line bg-surface text-fg",
			accent: "bg-accent-soft text-accent-strong",
			success: "bg-success-soft text-success",
			info: "bg-info-soft text-info",
			warning: "bg-warning-soft text-warning",
			danger: "bg-danger-soft text-danger"
		}
	},
	defaultVariants: {
		size: "md",
		variant: "default"
	}
});
function Code({ size = "md", variant = "default", className, ...props }) {
	return /* @__PURE__ */ jsx("code", {
		"data-slot": "code",
		"data-size": size,
		"data-variant": variant,
		className: cn(codeVariants({
			size,
			variant
		}), className),
		...props
	});
}
const snippetVariants = cva("inline-flex max-w-full items-center gap-2 rounded-lg border font-mono text-fg", {
	variants: {
		size: {
			sm: "px-2.5 py-1 text-xs",
			md: "px-3 py-1.5 text-sm",
			lg: "px-3.5 py-2 text-md"
		},
		variant: {
			surface: "border-line bg-surface",
			default: "border-border bg-canvas",
			bordered: "border-border bg-transparent"
		}
	},
	defaultVariants: {
		size: "md",
		variant: "surface"
	}
});
function Snippet({ size = "md", variant = "surface", code, children, symbol, copyLabel, copiedLabel, copiedDuration = 1600, hideCopyButton, onCopy, onCopyError, className, ...props }) {
	const { copied, copy } = useCopy(code, copiedDuration, onCopy, onCopyError);
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "snippet",
		"data-size": size,
		"data-variant": variant,
		"data-copied": copied || void 0,
		className: cn(snippetVariants({
			size,
			variant
		}), className),
		...props,
		children: [
			symbol && /* @__PURE__ */ jsx("span", {
				"data-slot": "snippet-symbol",
				"aria-hidden": "true",
				children: symbol
			}),
			/* @__PURE__ */ jsx("pre", {
				"data-slot": "snippet-pre",
				className: "min-w-0 flex-1 overflow-x-auto whitespace-pre",
				children: /* @__PURE__ */ jsx("code", {
					"data-slot": "snippet-code",
					children: children ?? code
				})
			}),
			!hideCopyButton && /* @__PURE__ */ jsx(IconButton, {
				"data-slot": "snippet-copy",
				variant: "ghost",
				size: "sm",
				label: copied ? copiedLabel : copyLabel,
				onClick: copy,
				children: /* @__PURE__ */ jsx(Icon, {
					icon: copied ? Check : Copy,
					className: copied ? "text-success" : void 0
				})
			}),
			/* @__PURE__ */ jsx("span", {
				className: "sr-only",
				role: "status",
				"aria-live": "polite",
				children: copied ? copiedLabel : null
			})
		]
	});
}

// src/components/close-button/close-button.tsx
function CloseButton({ size = "md", variant = "ghost", ...props }) {
	return /* @__PURE__ */ jsx(IconButton, {
		...props,
		"data-slot": "close-button",
		size,
		variant,
		children: /* @__PURE__ */ jsx(Icon, {
			icon: X,
			className: {
				sm: "size-3.5",
				md: "size-4",
				lg: "size-4.5"
			}[size]
		})
	});
}

// src/components/scroll-shadow/scroll-shadow.tsx
const empty = {
	top: false,
	bottom: false,
	left: false,
	right: false
};
function ScrollShadow({ orientation = "vertical", size = "md", hideScrollBar, isEnabled = true, offset = 1, onVisibilityChange, ref, className, children, ...props }) {
	const root = useRef(null);
	useImperativeHandle(ref, () => root.current, []);
	const [visible, set] = useState(empty);
	const previous = useRef(empty);
	const callback = useRef(onVisibilityChange);
	useEffect(() => {
		callback.current = onVisibilityChange;
	}, [onVisibilityChange]);
	useEffect(() => {
		const el = root.current;
		let frame = 0;
		function measure() {
			const v = isEnabled && orientation !== "horizontal", h = isEnabled && orientation !== "vertical";
			const next = {
				top: v && el.scrollTop > offset,
				bottom: v && el.scrollTop + el.clientHeight < el.scrollHeight - offset,
				left: h && el.scrollLeft > offset,
				right: h && el.scrollLeft + el.clientWidth < el.scrollWidth - offset
			};
			if (Object.keys(next).every((key) => previous.current[key] === next[key])) return;
			previous.current = next;
			set(next);
			callback.current?.(next);
		}
		function schedule() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(measure);
		}
		const observer = new ResizeObserver(schedule);
		observer.observe(el);
		if (el.firstElementChild) observer.observe(el.firstElementChild);
		el.addEventListener("scroll", schedule, { passive: true });
		schedule();
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			el.removeEventListener("scroll", schedule);
		};
	}, [
		orientation,
		isEnabled,
		offset,
		children
	]);
	return /* @__PURE__ */ jsx("div", {
		ref: root,
		tabIndex: 0,
		...props,
		"data-slot": "scroll-shadow",
		"data-orientation": orientation,
		"data-shadow-size": size,
		"data-hide-scrollbar": hideScrollBar || void 0,
		"data-top-scroll": visible.top || void 0,
		"data-bottom-scroll": visible.bottom || void 0,
		"data-left-scroll": visible.left || void 0,
		"data-right-scroll": visible.right || void 0,
		className: cn({
			vertical: "overflow-y-auto",
			horizontal: "overflow-x-auto",
			both: "overflow-auto"
		}[orientation], className),
		children
	});
}

// src/components/date-field/date-field.tsx
function split(iso) {
	const [year = "", month = "", day = ""] = iso.split("-");
	return {
		year,
		month,
		day
	};
}
function days({ year, month }) {
	if (!month) return 31;
	const date = /* @__PURE__ */ new Date(0);
	date.setUTCFullYear(Number(year || 2e3), Number(month), 0);
	return date.getUTCDate();
}
function layout(locale) {
	return new Intl.DateTimeFormat(locale, {
		calendar: "gregory",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		timeZone: "UTC"
	}).formatToParts(new Date(Date.UTC(2024, 10, 22)));
}
function DateField({ yearLabel, monthLabel, dayLabel, value, defaultValue = "", onValueChange, locale = "en", min, max, id, name, className, ...props }) {
	const labels = {
		year: yearLabel,
		month: monthLabel,
		day: dayLabel
	};
	const format = useMemo(() => layout(locale), [locale]);
	const [local, setLocal] = useState(defaultValue);
	const iso = value ?? local;
	const [draft, edit] = useState();
	if (draft && draft.base !== iso) edit(void 0);
	const current = draft?.base === iso ? draft : void 0;
	const parts = current?.parts ?? split(iso);
	const root = useRef(null);
	const composing = useRef(false);
	useEffect(() => {
		const form = root.current?.querySelector("input")?.form;
		function reset() {
			if (value === void 0) setLocal(defaultValue);
			edit(void 0);
		}
		form?.addEventListener("reset", reset);
		return () => form?.removeEventListener("reset", reset);
	}, [value, defaultValue]);
	function commit(key, text) {
		const next = {
			...parts,
			[key]: text
		};
		for (const part of [
			"year",
			"month",
			"day"
		]) {
			if (!next[part]) continue;
			const limit = part === "year" ? 9999 : part === "month" ? 12 : days(next);
			next[part] = String(Math.min(limit, Math.max(1, Number(next[part])))).padStart(part === "year" ? 4 : 2, "0");
		}
		const filled = Object.values(next).filter(Boolean).length;
		if (filled && filled < 3) {
			edit({
				base: iso,
				parts: next
			});
			return;
		}
		let result = filled ? [
			next.year,
			next.month,
			next.day
		].join("-") : "";
		if (result && min && result < min) result = min;
		if (result && max && result > max) result = max;
		edit(void 0);
		if (value === void 0) setLocal(result);
		onValueChange?.(result);
	}
	function focus(index) {
		const input = root.current?.querySelectorAll("input[role=\"spinbutton\"]")[index];
		input?.focus();
		input?.select();
	}
	function segment(key, index) {
		const limit = key === "year" ? 9999 : key === "month" ? 12 : days(parts);
		const width = key === "year" ? 4 : 2;
		const shown = parts[key];
		function input(raw) {
			const text = raw.replace(/\D/g, "").slice(0, width);
			if (!text && raw) return;
			if (text.length === width || Number(text) > Math.floor(limit / 10)) {
				commit(key, text);
				queueMicrotask(() => focus(Math.min(index + 1, 2)));
			} else if (!text) commit(key, "");
			else edit({
				base: iso,
				parts: {
					...parts,
					[key]: text
				},
				typing: key
			});
		}
		return /* @__PURE__ */ createElement("input", {
			...props,
			key,
			"data-field-name": name,
			"data-slot": "date-field-segment",
			"data-segment": key,
			id: index === 0 ? id : void 0,
			role: "spinbutton",
			inputMode: "numeric",
			"aria-label": labels[key],
			"aria-valuemin": 1,
			"aria-valuemax": limit,
			"aria-valuenow": Number(shown) || void 0,
			value: shown,
			className: cn(key === "year" ? "w-10" : "w-6", "rounded-sm bg-transparent text-center outline-none focus:bg-selected"),
			onFocus: (e) => e.currentTarget.select(),
			onClick: (e) => e.currentTarget.select(),
			onCompositionStart: () => {
				composing.current = true;
			},
			onCompositionEnd: (e) => {
				composing.current = false;
				input(e.currentTarget.value);
			},
			onChange: (e) => {
				if (!composing.current) input(e.target.value);
			},
			onBlur: () => {
				if (current?.typing === key) commit(key, shown);
			},
			onKeyDown: (e) => {
				if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229) return;
				if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
					e.preventDefault();
					focus(index + (e.key === "ArrowLeft" ? -1 : 1));
					return;
				}
				if (props.readOnly || props.disabled) return;
				if (e.key === "Backspace" || e.key === "Delete") {
					e.preventDefault();
					if (shown) commit(key, "");
					else if (e.key === "Backspace") focus(index - 1);
				}
				if (e.key === "ArrowUp" || e.key === "ArrowDown") {
					e.preventDefault();
					const n = Number(shown) + (e.key === "ArrowUp" ? 1 : -1);
					commit(key, String(key === "year" ? Math.max(1, Math.min(n, limit)) : n < 1 ? limit : n > limit ? 1 : n));
					queueMicrotask(() => focus(index));
				}
			}
		});
	}
	let index = 0;
	return /* @__PURE__ */ jsxs(InputGroup, {
		ref: root,
		"data-slot": "date-field",
		"aria-invalid": props["aria-invalid"],
		className: cn("border-field-border bg-field px-2 text-fg tabular-nums outline-accent aria-invalid:border-danger aria-invalid:outline-danger", props.readOnly && "bg-surface text-fg-muted", props.disabled && "opacity-50", className),
		children: [format.map(({ type, value }, i) => type === "literal" ? /* @__PURE__ */ jsx("span", {
			"data-slot": "date-field-separator",
			"aria-hidden": "true",
			className: "text-fg-faint select-none",
			children: value.trim()
		}, i) : type === "year" || type === "month" || type === "day" ? segment(type, index++) : null), name && /* @__PURE__ */ jsx("input", {
			type: "hidden",
			name,
			disabled: props.disabled,
			value: current ? "" : iso
		})]
	});
}

// src/components/meter/meter.tsx
const colors$1 = {
	success: "bg-success",
	warning: "bg-warning",
	danger: "bg-danger",
	info: "bg-info",
	accent: "bg-accent",
	neutral: "bg-fg-muted"
};
function Meter({ min = 0, max = 100, value, segments, showLegend = true, low, high, optimum = min, tone = "auto", size = "md", className, ...props }) {
	const start = Number.isFinite(min) ? min : 0;
	const end = Number.isFinite(max) && max > start ? max : start + 1;
	const clamp = (n) => Number.isNaN(n) ? start : Math.min(end, Math.max(start, n));
	const amount = (n) => Number.isFinite(n) ? Math.max(0, n) : 0;
	const current = clamp(value ?? start + segments.reduce((sum, s) => sum + amount(s.value), 0)), ratio = (current - start) / (end - start);
	const lower = clamp(low ?? start), upper = Math.max(lower, clamp(high ?? end));
	const zone = (n) => n < lower ? 0 : n > upper ? 2 : 1;
	const distance = Math.abs(zone(current) - zone(clamp(optimum)));
	const auto = low === void 0 && high === void 0 ? ratio < .7 ? "success" : ratio < .9 ? "warning" : "danger" : [
		"success",
		"warning",
		"danger"
	][distance];
	const color = tone === "auto" ? auto : tone;
	const bar = /* @__PURE__ */ jsx("div", {
		...props,
		"data-slot": "meter",
		"data-tone": color,
		"data-size": size,
		role: "meter",
		"aria-valuemin": start,
		"aria-valuemax": end,
		"aria-valuenow": current,
		className: cn("w-full overflow-hidden rounded-full bg-selected", {
			sm: "h-1",
			md: "h-1.5",
			lg: "h-2"
		}[size], segments && "flex", className),
		children: segments ? segments.map((s) => /* @__PURE__ */ jsx("div", {
			"data-slot": "meter-segment",
			className: cn("h-full shrink-0", colors$1[s.tone ?? color]),
			style: { width: amount(s.value) / (end - start) * 100 + "%" }
		}, s.id)) : /* @__PURE__ */ jsx("div", {
			"data-slot": "meter-indicator",
			className: cn("h-full rounded-full", colors$1[color]),
			style: { width: ratio * 100 + "%" }
		})
	});
	if (!showLegend || !segments?.some((s) => s.label)) return bar;
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-2",
		children: [bar, /* @__PURE__ */ jsx("div", {
			"data-slot": "meter-legend",
			className: "flex flex-wrap gap-3 text-sm text-fg-muted",
			children: segments.map((s) => s.label && /* @__PURE__ */ jsxs("span", {
				className: "inline-flex items-center gap-1",
				children: [/* @__PURE__ */ jsx("span", { className: cn("size-2 rounded-full", colors$1[s.tone ?? color]) }), s.label]
			}, s.id))
		})]
	});
}

// src/components/progress-circle/progress-circle.tsx
const circumference = 2 * Math.PI * 15;
function ProgressCircle({ size = "md", tone = "accent", value, max = 100, children, className, ...props }) {
	const limit = Number.isFinite(max) && max > 0 ? max : 100;
	const current = value === void 0 || Number.isNaN(value) ? void 0 : Math.min(limit, Math.max(0, value));
	const shape = {
		cx: 18,
		cy: 18,
		r: 15,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: size === "sm" ? 3.5 : 3
	};
	return /* @__PURE__ */ jsxs("div", {
		...props,
		role: "progressbar",
		"data-slot": "progress-circle",
		"data-tone": tone,
		"data-size": size,
		"data-indeterminate": current === void 0 || void 0,
		"aria-valuemin": 0,
		"aria-valuemax": limit,
		"aria-valuenow": current,
		className: cn("relative inline-flex shrink-0", {
			sm: "size-5",
			md: "size-8",
			lg: "size-11"
		}[size], className),
		children: [/* @__PURE__ */ jsxs("svg", {
			viewBox: "0 0 36 36",
			"aria-hidden": "true",
			className: "size-full -rotate-90",
			children: [/* @__PURE__ */ jsx("circle", {
				...shape,
				"data-slot": "progress-circle-track",
				className: "text-selected"
			}), /* @__PURE__ */ jsx("circle", {
				...shape,
				"data-slot": "progress-circle-indicator",
				className: {
					accent: "text-accent",
					neutral: "text-fg-muted",
					success: "text-success",
					danger: "text-danger",
					warning: "text-warning",
					info: "text-info"
				}[tone],
				strokeLinecap: "round",
				strokeDasharray: current === void 0 ? circumference * .28 + " " + circumference : circumference,
				strokeDashoffset: current === void 0 ? 0 : circumference * (1 - current / limit)
			})]
		}), children != null && /* @__PURE__ */ jsx("span", {
			"data-slot": "progress-circle-label",
			className: cn("absolute inset-0 flex items-center justify-center font-medium tabular-nums text-fg", size === "lg" ? "text-sm" : "text-xs"),
			children
		})]
	});
}

// src/components/badge-anchor/badge-anchor.tsx
const positions = {
	"top-right": "translate-x-1/3 -translate-y-1/3",
	"top-left": "-translate-x-1/3 -translate-y-1/3",
	"bottom-left": "-translate-x-1/3 translate-y-1/3",
	"bottom-right": "translate-x-1/3 translate-y-1/3"
};
const colors = {
	danger: "bg-danger text-canvas",
	accent: "bg-accent text-accent-fg",
	success: "bg-success text-canvas",
	warning: "bg-warning text-canvas",
	info: "bg-info text-canvas",
	default: "bg-badge text-badge-fg",
	muted: "bg-selected text-fg"
};
function BadgeAnchor({ children, content, dot, placement = "top-right", shape = "rectangle", variant = "danger", invisible, badgeLabel, badgeClassName, className, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		...props,
		"data-slot": "badge-anchor",
		"data-placement": placement,
		"data-shape": shape,
		className: cn("relative inline-flex shrink-0", className),
		children: [children, !invisible && (dot || content != null) && /* @__PURE__ */ jsx("span", {
			"data-slot": "badge-anchor-badge",
			"data-variant": variant,
			"data-dot": dot || void 0,
			role: badgeLabel ? "img" : void 0,
			"aria-label": badgeLabel,
			"aria-hidden": dot && !badgeLabel || void 0,
			className: cn("pointer-events-none absolute rounded-full ring-2 ring-canvas", dot ? "size-2.5" : "inline-flex h-4 min-w-4 items-center justify-center px-1 text-xs leading-none font-medium tabular-nums", positions[placement], shape === "rectangle" && (placement.startsWith("top") ? "top-0" : "bottom-0"), shape === "rectangle" && (placement.endsWith("right") ? "end-0" : "start-0"), colors[variant], badgeClassName),
			children: dot ? null : content
		})]
	});
}

// src/components/status-pill/status-pill.tsx
const statusPillVariants = cva("inline-flex items-center gap-1.5 rounded-full border whitespace-nowrap font-medium", {
	variants: {
		size: {
			sm: "px-2 py-0.5 text-xs",
			md: "px-2.5 py-1 text-sm"
		},
		tone: {
			default: "bg-surface border-border text-fg-muted",
			accent: "bg-accent-soft border-accent/25 text-accent-strong",
			success: "bg-success-soft border-success-line text-success",
			warning: "bg-warning-soft border-warning-line text-warning",
			danger: "bg-danger-soft border-danger-line text-danger",
			info: "bg-info-soft border-info-line text-info"
		}
	},
	defaultVariants: {
		size: "md",
		tone: "default"
	}
});
function StatusPill({ tone = "default", size = "md", pulse, icon, meta, className, children, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		"data-slot": "status-pill",
		"data-tone": tone,
		className: cn(statusPillVariants({
			tone,
			size
		}), className),
		...props,
		children: [
			icon ?? /* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				"data-pulse": pulse || void 0,
				className: "size-1.5 shrink-0 rounded-full bg-current"
			}),
			children,
			meta != null && /* @__PURE__ */ jsx("span", {
				className: "border-s border-current/25 ps-1.5 font-mono text-xs font-normal",
				children: meta
			})
		]
	});
}

// src/components/stat-card/stat-card.tsx
function StatCard({ className, ...props }) {
	return /* @__PURE__ */ jsx(Surface, {
		bordered: true,
		"data-slot": "stat-card",
		className: cn("flex min-w-0 flex-col gap-1.5 rounded-2xl p-4", className),
		...props
	});
}
function StatCardValue({ size = "md", className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "stat-card-value",
		className: cn("flex flex-wrap items-baseline gap-2 font-semibold tabular-nums", {
			sm: "text-lg",
			md: "text-xl",
			lg: "text-2xl"
		}[size], className),
		...props
	});
}
function StatCardTrend({ tone = "neutral", className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "stat-card-trend",
		className: cn("inline-flex items-center gap-1 text-sm font-medium tabular-nums", {
			neutral: "text-fg-muted",
			success: "text-success",
			warning: "text-warning",
			danger: "text-danger"
		}[tone], className),
		...props
	});
}
function StatCardLabel({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "stat-card-label",
		className: cn("flex items-center gap-2 text-md font-medium text-fg-muted", className),
		...props
	});
}
function StatCardDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "stat-card-description",
		className: cn("text-sm text-fg-muted", className),
		...props
	});
}

// src/components/timeline/timeline.tsx
function TimelineItem({ status = "pending", icon, collapsible, defaultOpen, className, children, ...props }) {
	const [header, ...body] = Children.toArray(children);
	return /* @__PURE__ */ jsxs("li", {
		"data-slot": "timeline-item",
		"data-status": status,
		className: cn("relative flex min-w-0 gap-3 pb-4 last:pb-0 before:absolute before:start-2 before:top-5 before:bottom-0 before:w-px before:bg-border last:before:hidden", className),
		...props,
		children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			className: cn("flex h-5 w-4 shrink-0 items-center justify-center", {
				pending: "text-fg-faint",
				active: "text-accent",
				done: "text-success",
				warning: "text-warning",
				error: "text-danger"
			}[status]),
			children: icon ?? /* @__PURE__ */ jsx("span", {
				"data-pulse": status === "active" || void 0,
				className: cn("size-2 rounded-full border border-current", status !== "pending" && "bg-current", status === "active" && "ring-4 ring-accent-soft")
			})
		}), collapsible ? /* @__PURE__ */ jsxs("details", {
			open: defaultOpen,
			className: "group flex min-w-0 flex-1 flex-col gap-1",
			children: [/* @__PURE__ */ jsxs("summary", {
				className: cn("flex cursor-pointer list-none items-center gap-2 rounded-sm", focusRing),
				children: [header, /* @__PURE__ */ jsx(Icon, {
					icon: ChevronRight,
					className: "text-fg-muted motion-safe:transition-transform group-open:rotate-90"
				})]
			}), body]
		}) : /* @__PURE__ */ jsx("div", {
			className: "flex min-w-0 flex-1 flex-col gap-1",
			children
		})]
	});
}
function Timeline({ className, ...props }) {
	return /* @__PURE__ */ jsx("ol", {
		"data-slot": "timeline",
		className: cn("flex list-none flex-col gap-0.5 text-md text-fg", className),
		...props
	});
}
function TimelineHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "timeline-header",
		className: cn("flex min-w-0 flex-1 items-center justify-between gap-2 leading-5", className),
		...props
	});
}
function TimelineTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "timeline-title",
		className: cn("font-medium", className),
		...props
	});
}
function TimelineMeta({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "timeline-meta",
		className: cn("font-mono text-xs text-fg-muted", className),
		...props
	});
}
function TimelineBody({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "timeline-body",
		className: cn("flex flex-col gap-2 text-md text-fg-muted", className),
		...props
	});
}

// src/components/reasoning/reasoning.tsx
function Reasoning({ open, defaultOpen = false, onOpenChange, streaming, meta, className, children, onClick, ...props }) {
	const [local, set] = useState(defaultOpen);
	const expanded = open ?? local;
	const [trigger, ...body] = Children.toArray(children);
	return /* @__PURE__ */ jsxs("details", {
		"data-slot": "reasoning",
		open: expanded,
		className: cn("group/reason rounded-xl border border-line bg-surface text-md text-fg", className),
		...props,
		onClick: (event) => {
			onClick?.(event);
			if (event.defaultPrevented || !(event.target instanceof Element) || event.target.closest("summary") !== event.currentTarget.firstElementChild) return;
			event.preventDefault();
			if (open === void 0) set(!expanded);
			onOpenChange?.(!expanded);
		},
		children: [/* @__PURE__ */ jsxs("summary", {
			className: cn("flex cursor-pointer list-none items-center gap-2 rounded-xl px-3 py-2", focusRing),
			children: [
				streaming && /* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					"data-pulse": "true",
					className: "size-2 rounded-full bg-accent"
				}),
				trigger,
				meta != null && /* @__PURE__ */ jsx("span", {
					className: "font-mono text-xs text-fg-muted",
					children: meta
				}),
				/* @__PURE__ */ jsx(Icon, {
					icon: ChevronRight,
					className: "text-fg-muted motion-safe:transition-transform group-open/reason:rotate-90"
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "co-fold",
			inert: !expanded,
			children: body
		})]
	});
}
function ReasoningTrigger({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "reasoning-trigger",
		className: cn("flex flex-1 items-center gap-2 font-medium", className),
		...props
	});
}
function ReasoningContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "reasoning-content",
		className: cn("mx-3 flex flex-col gap-2 border-t border-line py-3 text-fg-muted", className),
		...props
	});
}

// src/components/tree/tree.tsx
function TreeItem({ value, label, icon, meta, disabled, children, className, ...props }) {
	const id = useId();
	return /* @__PURE__ */ jsxs("li", {
		role: "none",
		className: "flex flex-col gap-0.5",
		children: [/* @__PURE__ */ jsx("div", {
			role: "treeitem",
			"data-slot": "tree-item",
			"data-value": value,
			"aria-disabled": disabled || void 0,
			"aria-owns": children ? id : void 0,
			"aria-labelledby": id + "-row",
			className: cn("flex min-w-0 flex-col gap-0.5 outline-none", className),
			...props,
			children: /* @__PURE__ */ jsxs("span", {
				id: id + "-row",
				className: cn("flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1", disabled ? "cursor-default text-fg-muted" : props["aria-selected"] ? "bg-selected font-medium" : "hover:bg-hover"),
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "size-4 shrink-0 text-fg-muted",
						children: props["aria-expanded"] !== void 0 && /* @__PURE__ */ jsx(Icon, {
							icon: ChevronRight,
							className: cn("motion-safe:transition-transform", props["aria-expanded"] && "rotate-90")
						})
					}),
					icon,
					/* @__PURE__ */ jsx("span", {
						className: "truncate",
						children: label
					}),
					meta != null && /* @__PURE__ */ jsx("span", {
						className: "ms-auto text-xs text-fg-muted",
						children: meta
					})
				]
			})
		}), children && /* @__PURE__ */ jsx("ul", {
			id,
			role: "group",
			className: "ms-4 flex flex-col gap-0.5 border-s border-line ps-1",
			children
		})]
	});
}
function Tree({ expandedKeys, defaultExpandedKeys = [], onExpandedChange, selectedKey, defaultSelectedKey = null, onSelect, className, children, ...props }) {
	const [expanded, setExpanded] = useState(defaultExpandedKeys);
	const [selected, setSelected] = useState(defaultSelectedKey);
	const [focus, setFocus] = useState();
	const keys = new Set(expandedKeys ?? expanded);
	const current = selectedKey === void 0 ? selected : selectedKey;
	const visible = [];
	const parents = /* @__PURE__ */ new Map();
	function collect(nodes) {
		return Children.map(nodes, (node) => {
			if (isValidElement(node) && node.type === Fragment$1) return collect(node.props.children);
			if (!isValidElement(node) || node.type !== TreeItem) return null;
			const { value, disabled, children: sub, onClick, onKeyDown, onFocus, ...rest } = node.props;
			const branch = Children.toArray(sub).length > 0;
			const open = !disabled && branch && keys.has(value);
			function toggle() {
				const next = new Set(keys);
				if (open) next.delete(value);
				else next.add(value);
				if (!expandedKeys) setExpanded([...next]);
				onExpandedChange?.([...next]);
			}
			function select() {
				if (selectedKey === void 0) setSelected(value);
				onSelect?.(value);
			}
			function navigate(e) {
				const index = visible.indexOf(value);
				let target;
				switch (e.key) {
					case "ArrowDown":
						target = visible[index + 1];
						break;
					case "ArrowUp":
						target = visible[index - 1];
						break;
					case "Home":
						target = visible[0];
						break;
					case "End":
						target = visible.at(-1);
						break;
					case "ArrowRight":
						if (branch && !open) toggle();
						else if (open && parents.get(visible[index + 1]) === value) target = visible[index + 1];
						break;
					case "ArrowLeft":
						if (open) toggle();
						else target = parents.get(value);
						break;
					case "Enter":
					case " ":
						select();
						break;
					default: return;
				}
				e.preventDefault();
				e.stopPropagation();
				if (target !== void 0) Array.from(e.currentTarget.closest("[role=\"tree\"]").querySelectorAll("[role=\"treeitem\"]")).find((el) => el.dataset.value === target)?.focus();
			}
			return /* @__PURE__ */ jsx(TreeItem, {
				...rest,
				value,
				disabled,
				"aria-selected": current === value,
				"aria-expanded": branch ? open : void 0,
				tabIndex: !disabled && value === entry ? 0 : -1,
				onFocus: (e) => {
					if (e.target === e.currentTarget) {
						setFocus(value);
						onFocus?.(e);
					}
				},
				onClick: (e) => {
					if (disabled) return;
					onClick?.(e);
					if (e.defaultPrevented) return;
					e.currentTarget.focus();
					select();
					if (branch) toggle();
				},
				onKeyDown: (e) => {
					if (disabled || e.target !== e.currentTarget) return;
					onKeyDown?.(e);
					if (!e.defaultPrevented) navigate(e);
				},
				children: open && collect(sub)
			});
		});
	}
	function scan(nodes, parent) {
		Children.forEach(nodes, (node) => {
			if (!isValidElement(node)) return;
			if (node.type === Fragment$1) return scan(node.props.children, parent);
			if (node.type !== TreeItem) return;
			const { value, disabled, children } = node.props;
			if (!disabled) visible.push(value);
			if (parent !== void 0) parents.set(value, parent);
			if (!disabled && keys.has(value)) scan(children, value);
		});
	}
	scan(children);
	const entry = [focus, current].find((key) => key != null && visible.includes(key)) ?? visible[0];
	return /* @__PURE__ */ jsx("ul", {
		role: "tree",
		"data-slot": "tree",
		className: cn("flex min-w-0 flex-col gap-0.5 text-md text-fg", className),
		...props,
		children: collect(children)
	});
}

// src/components/action-bar/action-bar.tsx
function controls(root, includeDisabled = false) {
	return Array.from(root.querySelectorAll("button,a[href],input,select,[role=\"button\"],[tabindex]")).filter((el) => (includeDisabled || !el.matches(":disabled,[aria-disabled=\"true\"]")) && el.closest("[role=\"toolbar\"]") === root && el.getClientRects().length);
}
function useToolbar({ ref, onKeyDown, onFocus, ...props }, vertical) {
	const root = useRef(null);
	useImperativeHandle(ref, () => root.current, []);
	useLayoutEffect(() => {
		const node = root.current;
		function sync() {
			const items = controls(node);
			const active = items.find((el) => el === document.activeElement) ?? items.find((el) => el.getAttribute("tabindex") === "0") ?? items[0];
			controls(node, true).forEach((el) => el.tabIndex = el === active ? 0 : -1);
		}
		sync();
		const observer = new MutationObserver(sync);
		observer.observe(node, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: [
				"disabled",
				"aria-disabled",
				"hidden"
			]
		});
		return () => observer.disconnect();
	}, []);
	return {
		...props,
		ref: root,
		role: "toolbar",
		"aria-orientation": vertical ? "vertical" : "horizontal",
		onFocus: (e) => {
			onFocus?.(e);
			const items = controls(e.currentTarget);
			if (items.includes(e.target)) items.forEach((el) => el.tabIndex = el === e.target ? 0 : -1);
		},
		onKeyDown: (e) => {
			onKeyDown?.(e);
			if (e.defaultPrevented) return;
			const items = controls(e.currentTarget);
			const index = items.indexOf(e.target);
			if (index < 0) return;
			const next = vertical ? "ArrowDown" : "ArrowRight";
			if (![
				next,
				vertical ? "ArrowUp" : "ArrowLeft",
				"Home",
				"End"
			].includes(e.key)) return;
			e.preventDefault();
			items[e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (index + items.length + (e.key === next ? 1 : -1)) % items.length]?.focus();
		}
	};
}
function ActionBar({ variant = "plain", size = "md", className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "action-bar",
		className: cn("inline-flex items-center gap-1 rounded-xl", size === "sm" ? "p-0.5 text-sm" : "p-1 text-md", variant === "floating" && "border border-line bg-overlay shadow-surface", className),
		...useToolbar(props, false)
	});
}
function ToolRail({ orientation = "vertical", className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "tool-rail",
		className: cn("inline-flex flex-col items-center gap-1 self-start rounded-xl border border-line bg-surface p-1", className),
		...useToolbar(props, orientation === "vertical")
	});
}

// src/components/composer/composer.tsx
function resize(el, maxRows) {
	const style = getComputedStyle(el);
	const limit = parseFloat(style.lineHeight) * Math.max(1, maxRows) + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
	el.style.height = "auto";
	el.style.height = Math.min(el.scrollHeight + el.offsetHeight - el.clientHeight, Math.ceil(limit)) + "px";
}
function ComposerInput({ ref, maxRows = 8, submitOnEnter = false, onSubmit, onKeyDown, onInput, className, value, ...props }) {
	const input = useRef(null);
	useImperativeHandle(ref, () => input.current, []);
	useLayoutEffect(() => {
		const el = input.current;
		let width = el.clientWidth;
		resize(el, maxRows);
		const observer = new ResizeObserver(() => {
			if (width !== el.clientWidth) {
				width = el.clientWidth;
				resize(el, maxRows);
			}
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, [value, maxRows]);
	return /* @__PURE__ */ jsx("textarea", {
		"data-slot": "composer-input",
		ref: input,
		rows: 1,
		value,
		className: cn("block w-full resize-none bg-transparent text-base leading-6 text-fg outline-none placeholder:text-fg-muted", className),
		...props,
		onInput: (e) => {
			resize(e.currentTarget, maxRows);
			onInput?.(e);
		},
		onKeyDown: (e) => {
			onKeyDown?.(e);
			if (!onSubmit || e.defaultPrevented || e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229 || e.key !== "Enter" || e.shiftKey || e.altKey || e.currentTarget.readOnly) return;
			if (submitOnEnter || e.metaKey || e.ctrlKey) {
				e.preventDefault();
				onSubmit(e.currentTarget.value);
			}
		}
	});
}
function Composer({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "composer",
		className: cn("flex min-w-0 flex-col gap-3 rounded-2xl border border-field-border bg-field p-3 shadow-surface focus-within:border-accent focus-within:outline-2 focus-within:outline-accent-soft", className),
		...props
	});
}
function ComposerAttachments({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "composer-attachments",
		className: cn("flex flex-wrap items-center gap-1.5", className),
		...props
	});
}
function ComposerFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "composer-footer",
		className: cn("flex items-center justify-between gap-2", className),
		...props
	});
}
function ComposerActions({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "composer-actions",
		className: cn("flex items-center gap-1", className),
		...props
	});
}

// src/components/terminal-stream/terminal-stream.tsx
const heights = {
	"max-h-40": "max-h-40",
	"max-h-64": "max-h-64",
	"max-h-80": "max-h-80",
	"max-h-96": "max-h-96",
	"max-h-none": "max-h-none"
};
function TerminalStream({ header, maxHeight = "max-h-64", className, children, ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "terminal-stream",
		className: cn("flex min-w-0 flex-col gap-1 overflow-hidden rounded-xl border border-line bg-surface text-fg", className),
		...props,
		children: [header != null && /* @__PURE__ */ jsx("div", {
			className: "flex items-center justify-between gap-2 border-b border-line px-3 py-2 text-sm font-medium",
			children: header
		}), /* @__PURE__ */ jsx(ScrollShadow, {
			role: "log",
			tabIndex: 0,
			orientation: "both",
			className: cn("flex flex-col gap-1 overflow-auto px-3 py-2 font-mono text-sm motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent", heights[maxHeight]),
			children
		})]
	});
}
function TerminalStreamLine({ lineNumber, level = "default", className, children, ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "terminal-stream-line",
		className: cn("flex w-max min-w-full gap-3 whitespace-pre", {
			default: "text-fg",
			muted: "text-fg-muted",
			success: "text-success",
			info: "text-info",
			warning: "text-warning",
			danger: "text-danger"
		}[level], className),
		...props,
		children: [lineNumber != null && /* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			className: "min-w-5 text-right text-fg-muted select-none",
			children: lineNumber
		}), children]
	});
}

// src/components/text-diff/text-diff.tsx
function Review({ hunk, mode, actions }) {
	const [local, set] = useState("pending");
	const status = hunk.status ?? local;
	function decide(accept) {
		if (hunk.status === void 0) set(accept ? "accepted" : "rejected");
		(accept ? actions.onAccept : actions.onReject)?.(hunk.id);
	}
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "text-diff-hunk",
		"data-state": status,
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ jsx(TextDiff, {
			mode,
			...hunk.segments ? { segments: hunk.segments } : {
				before: hunk.before,
				after: hunk.after
			}
		}), /* @__PURE__ */ jsx("div", {
			className: "flex items-center justify-end gap-2 text-sm",
			"aria-live": "polite",
			children: status === "pending" ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Button, {
				type: "button",
				size: "sm",
				onClick: () => decide(false),
				children: actions.rejectLabel
			}), /* @__PURE__ */ jsx(Button, {
				type: "button",
				size: "sm",
				variant: "primary",
				onClick: () => decide(true),
				children: actions.acceptLabel
			})] }) : /* @__PURE__ */ jsx("span", {
				className: status === "accepted" ? "text-success" : "text-danger",
				children: status === "accepted" ? actions.acceptedLabel : actions.rejectedLabel
			})
		})]
	});
}
function lines(text) {
	return text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
}
function diff(before, after, mode) {
	const tokenize = (text) => mode === "lines" ? lines(text) : text.match(/\p{Script=Han}|(?:(?!\p{Script=Han})[\p{L}\p{N}])+|\s+|./gu) ?? [];
	const a = tokenize(before), b = tokenize(after);
	const out = [];
	function push(kind, text) {
		if (!text) return;
		const last = out.at(-1);
		if (last?.kind === kind) last.text += text;
		else out.push({
			kind,
			text
		});
	}
	let i = 0, m = a.length, n = b.length;
	while (i < m && i < n && a[i] === b[i]) i++;
	push("equal", a.slice(0, i).join(""));
	while (m > i && n > i && a[m - 1] === b[n - 1]) {
		m--;
		n--;
	}
	const width = n - i + 1, start = i;
	if ((m - i + 1) * width > 25e4 || m === i || n === i) {
		push("remove", a.slice(i, m).join(""));
		push("add", b.slice(i, n).join(""));
	} else {
		const table = new Uint32Array((m - i + 1) * width);
		const at = (x, y) => (x - start) * width + y - start;
		for (let x = m - 1; x >= i; x--) for (let y = n - 1; y >= i; y--) table[at(x, y)] = a[x] === b[y] ? 1 + table[at(x + 1, y + 1)] : Math.max(table[at(x + 1, y)], table[at(x, y + 1)]);
		let j = i;
		while (i < m || j < n) if (i < m && j < n && a[i] === b[j]) {
			push("equal", a[i++]);
			j++;
		} else if (j === n || i < m && table[at(i + 1, j)] >= table[at(i, j + 1)]) push("remove", a[i++]);
		else push("add", b[j++]);
	}
	push("equal", a.slice(m).join(""));
	return out;
}
function TextDiff(input) {
	if (input.interactive) {
		const { interactive, hunks, mode, className, onAccept, onReject, acceptLabel, rejectLabel, acceptedLabel, rejectedLabel, ...rest } = input;
		const actions = {
			interactive,
			hunks,
			onAccept,
			onReject,
			acceptLabel,
			rejectLabel,
			acceptedLabel,
			rejectedLabel
		};
		return /* @__PURE__ */ jsx("div", {
			...rest,
			"data-slot": "text-diff",
			className: cn("flex flex-col gap-4", className),
			children: hunks.map((hunk) => /* @__PURE__ */ jsx(Review, {
				hunk,
				mode,
				actions
			}, JSON.stringify([
				hunk.id,
				hunk.before,
				hunk.after,
				hunk.segments
			])))
		});
	}
	const { mode = "inline", segments, before, after, className, interactive, ...props } = input;
	const rows = mode === "lines";
	const parts = segments ?? diff(before, after, mode);
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "text-diff",
		"data-interactive": interactive,
		className: cn("wrap-anywhere whitespace-pre-wrap text-fg", rows ? "overflow-hidden rounded-lg border border-line font-mono text-sm" : "text-md leading-6", className),
		...props,
		children: parts.flatMap(({ kind, text }, i) => {
			const Tag = kind === "add" ? "ins" : kind === "remove" ? "del" : "span";
			const mark = kind === "add" ? "+" : kind === "remove" ? "-" : " ";
			return (rows ? lines(text) : [text]).map((line, j) => /* @__PURE__ */ jsxs(Tag, {
				className: cn(rows ? "flex min-h-6 gap-3 px-3 leading-6" : "rounded-xs", kind === "add" && "bg-success-soft text-success no-underline", kind === "remove" && "bg-danger-soft text-danger line-through"),
				children: [rows && /* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "shrink-0 select-none",
					children: mark
				}), line]
			}, i + "-" + j));
		})
	});
}

// src/components/citation/citation.tsx
function Citation({ title, excerpt, href, meta, label, className, ...props }) {
	const id = useId();
	return /* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
		"data-slot": "citation",
		className: cn("inline-flex min-h-5 items-center gap-1 rounded-full bg-accent-soft px-2 align-middle text-xs font-semibold text-accent-strong hover:underline", focusRing, className),
		...props,
		children: label
	}), /* @__PURE__ */ jsxs(PopoverContent, {
		"aria-labelledby": id,
		className: "flex flex-col gap-2 text-md",
		children: [
			/* @__PURE__ */ jsxs("a", {
				id,
				href,
				target: "_blank",
				rel: "noopener noreferrer",
				className: cn("flex items-center justify-between gap-2 rounded-sm font-semibold hover:underline", focusRing),
				children: [title, /* @__PURE__ */ jsx(Icon, { icon: ExternalLink })]
			}),
			excerpt != null && /* @__PURE__ */ jsx("div", {
				className: "text-fg-muted",
				children: excerpt
			}),
			/* @__PURE__ */ jsx("div", {
				className: "truncate text-sm text-accent-strong",
				children: meta ?? href
			})
		]
	})] });
}
function SourceStack({ items, max = 3, label, className, ...props }) {
	const trigger = /* @__PURE__ */ jsxs("button", {
		type: "button",
		"data-slot": "source-stack",
		className: cn("inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pe-3 ps-1 text-sm font-medium text-fg hover:bg-hover", focusRing, className),
		...props,
		children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			className: "flex -space-x-1.5",
			children: items.slice(0, Math.max(0, max)).map(({ label, icon }, i) => /* @__PURE__ */ jsx("span", {
				className: "flex size-6 items-center justify-center rounded-full border border-border bg-canvas text-xs font-semibold text-accent-strong",
				children: icon ?? Array.from(label)[0]
			}, i))
		}), label]
	});
	if (props.onClick) return trigger;
	return /* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
		asChild: true,
		children: trigger
	}), /* @__PURE__ */ jsx(PopoverContent, {
		"aria-label": label,
		className: "flex flex-col gap-2 text-md",
		children: items.map(({ label, href, icon }, i) => {
			return /* @__PURE__ */ jsxs(href ? "a" : "span", {
				href,
				className: cn("flex items-center gap-2 rounded-sm", href && "hover:underline", focusRing),
				children: [
					icon,
					label,
					href && /* @__PURE__ */ jsx(Icon, {
						icon: ExternalLink,
						className: "ms-auto"
					})
				]
			}, i);
		})
	})] });
}

// src/components/hover-card/hover-card.tsx
function HoverCard(props) {
	return /* @__PURE__ */ jsx(HoverCard$1.Root, {
		openDelay: 220,
		closeDelay: 120,
		"data-slot": "hover-card",
		...props
	});
}
function HoverCardTrigger(props) {
	return /* @__PURE__ */ jsx(HoverCard$1.Trigger, {
		"data-slot": "hover-card-trigger",
		...props
	});
}
function HoverCardContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(HoverCard$1.Portal, { children: /* @__PURE__ */ jsx(HoverCard$1.Content, {
		"data-slot": "hover-card-content",
		sideOffset: 5,
		collisionPadding: 8,
		className: cn(floatingPanel, "w-72 flex flex-col gap-2 p-3", className),
		...props
	}) });
}

// src/components/segmented-control/segmented-control.tsx
function SegmentedControl({ children, size = "md", fullWidth, className, onKeyDownCapture, ...props }) {
	const indicator = useRef(null);
	useLayoutEffect(() => {
		const block = indicator.current;
		const group = block.parentElement;
		function measure() {
			const selected = group.querySelector(":scope > [aria-checked=\"true\"]");
			block.hidden = !selected;
			if (!selected) return;
			block.style.width = selected.offsetWidth + "px";
			block.style.transform = "translateX(" + selected.offsetLeft + "px)";
		}
		const resize = new ResizeObserver(measure);
		function observe() {
			resize.disconnect();
			resize.observe(group);
			group.querySelectorAll(":scope > [role=\"radio\"]").forEach((item) => resize.observe(item));
			measure();
		}
		observe();
		const changes = new MutationObserver(observe);
		changes.observe(group, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ["aria-checked", "dir"]
		});
		return () => {
			changes.disconnect();
			resize.disconnect();
		};
	}, []);
	return /* @__PURE__ */ jsxs(RadioGroup$1.Root, {
		...props,
		orientation: "horizontal",
		"data-slot": "segmented-control",
		"data-size": size,
		"data-sm": size === "sm" || void 0,
		"data-lg": size === "lg" || void 0,
		className: cn("group/segment relative inline-flex items-stretch gap-0.5 rounded-xl bg-surface-secondary p-1", fullWidth && "w-full", className),
		onKeyDownCapture: (event) => {
			onKeyDownCapture?.(event);
			if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || ![
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			].includes(event.key)) return;
			event.preventDefault();
			const items = event.currentTarget.querySelectorAll(":scope > [role=\"radio\"]:enabled");
			const current = Array.from(items).findIndex((item) => item === event.target);
			if (current < 0) return;
			const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
			let index = current + (event.key === "ArrowRight" !== rtl ? 1 : -1);
			if (event.key === "Home") index = 0;
			else if (event.key === "End") index = items.length - 1;
			else if (props.loop !== false) index = (index + items.length) % items.length;
			const item = items[index];
			item?.click();
			item?.focus();
		},
		children: [/* @__PURE__ */ jsx("span", {
			ref: indicator,
			"aria-hidden": "true",
			"data-slot": "segmented-indicator",
			className: "pointer-events-none absolute inset-y-1 left-0 rounded-lg bg-overlay shadow-surface"
		}), children]
	});
}
function SegmentedControlItem({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadioGroup$1.Item, {
		"data-slot": "segmented-control-item",
		className: cn("relative inline-flex grow cursor-pointer items-center justify-center gap-2 rounded-lg px-3 h-7.5 whitespace-nowrap text-md font-medium text-fg-muted aria-checked:text-fg enabled:hover:text-fg disabled:cursor-default disabled:opacity-50 group-data-sm/segment:h-6 group-data-sm/segment:px-2 group-data-sm/segment:text-sm group-data-lg/segment:h-9 group-data-lg/segment:px-4 group-data-lg/segment:text-lg", focusRing, className),
		...props
	});
}

// src/components/code-block/code-block.tsx
function CodeBlock({ code, filename, language, showLineNumbers, highlightLines, copyLabel, copiedLabel, onCopyError, className, ...props }) {
	const { copy, copied } = useCopy(code, void 0, void 0, onCopyError);
	const highlight = new Set(highlightLines);
	const lines = code.split(/\r?\n/);
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "code-block",
		className: cn("flex min-w-0 flex-col overflow-hidden rounded-xl border bg-surface text-sm text-fg", className),
		...props,
		children: [(filename || language || copyLabel) && /* @__PURE__ */ jsxs("div", {
			"data-slot": "code-block-header",
			className: "flex items-center gap-3 border-b border-line px-3 py-2",
			children: [
				filename && /* @__PURE__ */ jsx("span", {
					className: "truncate font-medium",
					children: filename
				}),
				language && /* @__PURE__ */ jsx("span", {
					className: "font-mono text-fg-muted",
					children: language
				}),
				copyLabel && /* @__PURE__ */ jsx(IconButton, {
					className: "ml-auto",
					variant: "ghost",
					size: "sm",
					label: copied && copiedLabel ? copiedLabel : copyLabel,
					onClick: copy,
					children: /* @__PURE__ */ jsx(Icon, {
						icon: copied ? Check : Copy,
						className: copied ? "text-success" : void 0
					})
				}),
				/* @__PURE__ */ jsx("span", {
					role: "status",
					"aria-live": "polite",
					className: "sr-only",
					children: copied ? copiedLabel : null
				})
			]
		}), /* @__PURE__ */ jsx("pre", {
			"data-slot": "code-block-pre",
			tabIndex: 0,
			className: "overflow-x-auto py-2 font-mono leading-6",
			children: /* @__PURE__ */ jsx("code", {
				className: "block w-max min-w-full",
				children: lines.map((line, i) => /* @__PURE__ */ jsxs("span", {
					"data-slot": "code-block-line",
					className: cn("flex min-h-6 gap-4 px-3", highlight.has(i + 1) && "bg-accent-soft"),
					children: [showLineNumbers && /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						className: "select-none text-fg-muted",
						children: String(i + 1).padStart(String(lines.length).length)
					}), line]
				}, i))
			})
		})]
	});
}

// src/components/thinking-indicator/thinking-indicator.tsx
function ThinkingIndicator({ variant = "shimmer", size = "md", className, children, ...props }) {
	const small = size === "sm";
	const mark = variant === "shimmer" && !children ? "dots" : variant;
	return /* @__PURE__ */ jsxs("span", {
		"data-slot": "thinking-indicator",
		"data-variant": variant,
		"data-size": size,
		className: cn("inline-flex items-center gap-2 text-fg-muted", small ? "text-sm" : "text-md", className),
		...props,
		children: [mark === "pulse" ? /* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			"data-slot": "thinking-pulse",
			className: cn("relative rounded-full bg-current", small ? "size-1.5" : "size-2")
		}) : mark !== "shimmer" && /* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			"data-slot": mark === "bars" ? "thinking-bars" : "thinking-dots",
			className: "inline-flex items-center gap-0.5",
			children: [
				0,
				1,
				2
			].map((i) => /* @__PURE__ */ jsx("span", { className: cn("rounded-full bg-current", mark === "bars" ? small ? "h-3 w-0.5" : "h-4 w-1" : small ? "size-1" : "size-1.5") }, i))
		}), children != null && /* @__PURE__ */ jsx("span", {
			"data-slot": "thinking-text",
			children
		})]
	});
}

// src/components/sparkline/sparkline.tsx
function Sparkline({ data, label, tone = "accent", fill = false, smooth = false, className, ...props }) {
	const id = useId();
	const points = data.filter(Number.isFinite);
	const min = Math.min(...points), max = Math.max(...points);
	const step = 98 / Math.max(1, points.length - 1);
	const y = (n) => max === min ? 16 : 29 - 26 * ((n - min) / (max - min));
	const line = points.map((v, i) => {
		const x = 1 + i * step;
		if (!i) return "M1 " + y(v);
		const mid = x - step / 2;
		return smooth ? "C" + [
			mid,
			y(points[i - 1]),
			mid,
			y(v),
			x,
			y(v)
		].join(" ") : "L" + x + " " + y(v);
	}).join(" ");
	return /* @__PURE__ */ jsx("svg", {
		...props,
		"data-slot": "sparkline",
		role: "img",
		"aria-label": label,
		viewBox: "0 0 100 32",
		preserveAspectRatio: "none",
		className: cn("block h-8 w-24 max-w-full", {
			accent: "text-accent",
			success: "text-success",
			warning: "text-warning",
			danger: "text-danger",
			info: "text-info",
			neutral: "text-fg-muted"
		}[tone], className),
		children: points.length === 1 ? /* @__PURE__ */ jsx("circle", {
			cx: "50",
			cy: "16",
			r: "2",
			fill: "currentColor"
		}) : points.length > 1 && /* @__PURE__ */ jsxs(Fragment, { children: [fill && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", {
			id,
			x2: "0",
			y2: "1",
			children: [/* @__PURE__ */ jsx("stop", {
				stopColor: "currentColor",
				stopOpacity: ".25"
			}), /* @__PURE__ */ jsx("stop", {
				offset: "1",
				stopColor: "currentColor",
				stopOpacity: "0"
			})]
		}) }), /* @__PURE__ */ jsx("path", {
			"data-slot": "sparkline-area",
			fill: "url(#" + id + ")",
			d: line + " L99 32 H1 Z"
		})] }), /* @__PURE__ */ jsx("path", {
			"data-slot": "sparkline-line",
			d: line,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinejoin: "round",
			vectorEffect: "non-scaling-stroke"
		})] })
	});
}

// src/components/span-waterfall/span-waterfall.tsx
function SpanWaterfall({ totalDuration, items, selectedIndex, onSelectRow, className, children, ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		...props,
		"data-slot": "span-waterfall",
		className: cn("grid gap-1", className),
		children: [items?.map((item, i) => /* @__PURE__ */ jsx(SpanWaterfallRow, {
			...item,
			totalDuration,
			selected: selectedIndex === i,
			onSelect: onSelectRow ? () => onSelectRow(i) : void 0
		}, i)), children]
	});
}
function SpanWaterfallRow({ totalDuration, start, duration, label, meta, depth = 0, tone = "accent", selected = false, onSelect, className }) {
	const percent = (n) => totalDuration > 0 && Number.isFinite(n) ? Math.max(0, Math.min(100, n / totalDuration * 100)) : 0;
	const left = percent(start);
	return /* @__PURE__ */ jsxs(onSelect ? "button" : "div", {
		"data-slot": "span-waterfall-row",
		type: onSelect ? "button" : void 0,
		"aria-pressed": onSelect ? selected : void 0,
		onClick: onSelect,
		className: cn("flex w-full min-w-0 items-center gap-2 rounded-md p-2 text-left text-sm", onSelect && ["focus-visible:outline-2 focus-visible:outline-accent", "hover:bg-selected"], selected && "bg-accent-soft", className),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "w-1/3 truncate",
				title: label,
				style: { paddingInlineStart: "calc(var(--spacing) * " + Math.min(5, Math.max(0, depth)) * 3 + ")" },
				children: label
			}),
			/* @__PURE__ */ jsx("span", {
				className: "relative h-2 flex-1 overflow-hidden rounded-full bg-selected",
				children: /* @__PURE__ */ jsx("span", {
					"data-slot": "span-waterfall-bar",
					className: cn("absolute inset-y-0 rounded-full", {
						accent: "bg-accent",
						success: "bg-success",
						warning: "bg-warning",
						info: "bg-info",
						danger: "bg-danger",
						neutral: "bg-fg-muted"
					}[tone]),
					style: {
						left: left + "%",
						width: Math.max(0, percent(start + duration) - left) + "%"
					}
				})
			}),
			meta != null && /* @__PURE__ */ jsx("span", {
				className: "w-16 truncate text-right tabular-nums text-fg-muted",
				children: meta
			})
		]
	});
}

// src/components/file-dropzone/file-dropzone.tsx
function FileDropzone({ label, accept, multiple = false, disabled = false, onFiles, className }) {
	const input = useRef(null);
	const [drag, setDrag] = useState(false);
	function receive(list) {
		if (disabled || !list) return;
		const rules = accept?.toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
		const files = Array.from(list).filter((f) => !rules?.length || rules.some((r) => r.startsWith(".") ? f.name.toLowerCase().endsWith(r) : r.endsWith("/*") ? f.type.startsWith(r.slice(0, -1)) : f.type === r));
		if (files.length) onFiles(multiple ? files : files.slice(0, 1));
	}
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("input", {
		hidden: true,
		ref: input,
		type: "file",
		"aria-label": label,
		disabled,
		multiple,
		accept,
		onChange: (e) => {
			receive(e.currentTarget.files);
			e.currentTarget.value = "";
		}
	}), /* @__PURE__ */ jsxs("button", {
		type: "button",
		"data-slot": "file-dropzone",
		disabled,
		onClick: () => input.current?.click(),
		onDragOver: (e) => {
			e.preventDefault();
			setDrag(!disabled);
		},
		onDragLeave: (e) => {
			if (!e.currentTarget.contains(e.relatedTarget)) setDrag(false);
		},
		onDrop: (e) => {
			e.preventDefault();
			setDrag(false);
			receive(e.dataTransfer.files);
		},
		className: cn("flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line p-5 text-md disabled:opacity-50 enabled:hover:bg-selected", focusRing, drag && !disabled && "border-accent bg-accent-soft enabled:hover:bg-accent-soft", className),
		children: [/* @__PURE__ */ jsx(Icon, { icon: Upload }), label]
	})] });
}
function AttachmentList({ className, ...props }) {
	return /* @__PURE__ */ jsx("ul", {
		...props,
		"data-slot": "attachment-list",
		className: cn("grid w-full min-w-0 gap-2", className)
	});
}
function AttachmentItem({ name, meta, status, onRemove, removeLabel, className }) {
	return /* @__PURE__ */ jsxs("li", {
		"data-slot": "attachment-item",
		className: cn("flex min-w-0 items-center gap-2 rounded-lg bg-surface p-2 text-sm", className),
		children: [
			/* @__PURE__ */ jsx(Icon, { icon: Paperclip }),
			/* @__PURE__ */ jsxs("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ jsx("span", {
					className: "block truncate",
					title: name,
					children: name
				}), /* @__PURE__ */ jsx("span", {
					className: "text-fg-muted",
					children: meta
				})]
			}),
			status,
			onRemove && /* @__PURE__ */ jsx(IconButton, {
				size: "sm",
				label: removeLabel,
				onClick: onRemove,
				children: /* @__PURE__ */ jsx(Icon, { icon: X })
			})
		]
	});
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger, ActionBar, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AttachmentItem, AttachmentList, Avatar, AvatarGroup, Badge, BadgeAnchor, Banner, Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, Button, ButtonGroup, Calendar, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox, CheckboxGroup, Chip, Citation, CloseButton, Code, CodeBlock, Combobox, Command, CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandItemDescription, CommandItemTitle, CommandList, CommandShortcut, Composer, ComposerActions, ComposerAttachments, ComposerFooter, ComposerInput, ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger, DateField, DatePicker, DateRangePicker, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Disclosure, DisclosureContent, DisclosureTrigger, Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, EmptyState, Field, FieldDescription, FieldError, FieldLabel, Fieldset, FieldsetContent, FieldsetDescription, FieldsetLegend, FileDropzone, Form, HoverCard, HoverCardContent, HoverCardTrigger, Icon, IconButton, Inline, Input, InputGroup, InputGroupAddon, InputGroupInput, InputOTP, Kbd, KbdGroup, Link, List, ListBox, ListBoxEmpty, ListBoxGroup, ListBoxLabel, ListBoxOption, ListRow, ListRowActions, ListRowDescription, ListRowMain, ListRowTitle, Meter, NumberField, PageHeader, PageTitle, Pagination, PaginationButton, PaginationContent, PaginationEllipsis, PaginationItem, Popover, PopoverClose, PopoverContent, PopoverTrigger, Progress, ProgressCircle, Radio, RadioGroup, RadioGroupItem, RangeCalendar, Reasoning, ReasoningContent, ReasoningTrigger, ScrollArea, ScrollBar, ScrollShadow, SearchField, SectionTitle, SegmentedControl, SegmentedControlItem, Select, SelectOptGroup, SelectOption, Separator, Skeleton, Slider, Snippet, SourceStack, SpanWaterfall, SpanWaterfallRow, Sparkline, Spinner, Stack, StatCard, StatCardDescription, StatCardLabel, StatCardTrend, StatCardValue, StatusPill, Surface, Switch, Table, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader, TableLoadingRows, TableRow, TableSelectAllCell, TableSelectionCell, Tabs, TabsContent, TabsList, TabsTrigger, TagGroup, TerminalStream, TerminalStreamLine, TextDiff, Textarea, ThinkingIndicator, TimeField, Timeline, TimelineBody, TimelineHeader, TimelineItem, TimelineMeta, TimelineTitle, Toaster, ToggleButton, ToggleButtonGroup, ToolRail, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Tree, TreeItem, badgeVariants, buttonVariants, cardVariants, cn, codeVariants, iconSpec, snippetVariants, statusPillVariants, surfaceVariants, toast, toggleButtonVariants, useFormFieldError };