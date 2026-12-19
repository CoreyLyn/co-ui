import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { jsx, jsxs } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { Accordion as Accordion$1, AlertDialog as AlertDialog$1, Avatar as Avatar$1, ContextMenu as ContextMenu$1, Dialog as Dialog$1, DropdownMenu as DropdownMenu$1, Popover as Popover$1, RadioGroup as RadioGroup$1, ScrollArea as ScrollArea$1, Separator as Separator$1, Slider as Slider$1, Slot, Switch as Switch$1, Tabs as Tabs$1, Tooltip as Tooltip$1 } from "radix-ui";
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Minus, MoreHorizontal, Plus, Search, Slash, X } from "lucide-react";
import { Children, cloneElement, createContext, isValidElement, useContext, useId, useLayoutEffect, useRef, useState } from "react";
import { Command as Command$1, useCommandState } from "cmdk";
import { Toaster as Toaster$1, toast } from "sonner";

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

// src/lib/focus.ts
/** 外侧留白由控件按背景和边框选择。 */
const focusRing = "focus-visible:outline-2 focus-visible:outline-accent";
const focusWithinRing = "focus-within:outline-2 focus-within:-outline-offset-1";

// src/components/button/button.tsx
const buttonVariants = cva([
	"inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border px-3",
	"whitespace-nowrap select-none",
	focusRing,
	"aria-busy:cursor-progress aria-busy:border-dashed",
	"disabled:cursor-default disabled:opacity-50"
], {
	variants: { variant: {
		default: [
			"border-border bg-canvas text-fg focus-visible:-outline-offset-1 enabled:hover:bg-surface",
			"aria-busy:border-fg-muted aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent-strong",
			"aria-pressed:enabled:hover:bg-accent-soft aria-pressed:enabled:hover:text-accent-strong"
		],
		primary: "border-accent bg-accent text-accent-fg focus-visible:outline-offset-1 enabled:hover:bg-accent-strong aria-busy:border-current/75 aria-pressed:bg-accent-strong aria-pressed:border-accent-strong aria-pressed:aria-busy:border-current/75",
		danger: "border-danger bg-danger text-canvas focus-visible:outline-offset-1 focus-visible:outline-danger enabled:hover:bg-danger/90 aria-busy:border-current/75 aria-pressed:bg-danger-pressed aria-pressed:enabled:hover:bg-danger-pressed"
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
	"h-7.5 min-w-0 max-w-full rounded-md border border-border bg-canvas px-2 text-fg",
	focusRing,
	"focus-visible:-outline-offset-1 aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
	"disabled:cursor-default disabled:opacity-50",
	"max-md:w-full"
];
function Input({ className, ...props }) {
	return /* @__PURE__ */ jsx("input", {
		"data-slot": "input",
		className: cn(fieldClassName, "w-50 placeholder:text-fg-faint", props.readOnly && "bg-surface text-fg-muted", className),
		...props
	});
}

// src/components/select/select.tsx
/**
* 原生 `<select>`：保留系统的下拉菜单和键盘行为，外观和 Input 一致。
* 箭头不用系统自带的（位置和样式无法控制），改为叠一个 lucide 的 ChevronDown，离右边框 8px。
* `className` 作用在 `<select>` 上。
*/
function Select({ className, wrapperClassName, readOnly, onPointerDown, onMouseDown, onClick, onKeyDown, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		"data-slot": "select-wrapper",
		className: cn("relative inline-flex min-w-0 max-w-full max-md:w-full", wrapperClassName),
		children: [/* @__PURE__ */ jsx("select", {
			"data-slot": "select",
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
			className: cn(fieldClassName, "peer w-50 appearance-none pr-7", readOnly ? "cursor-default bg-surface text-fg-muted" : "cursor-pointer", className),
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
function Switch({ className, ...props }) {
	return /* @__PURE__ */ jsx(Switch$1.Root, {
		"data-slot": "switch",
		className: cn("inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full bg-fg-faint p-0.5 transition-colors", "state-checked:bg-accent", focusRing, "focus-visible:outline-offset-2", "disabled:cursor-default disabled:opacity-50", className),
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
		accent: "bg-accent-soft text-accent-strong",
		success: "bg-success-soft text-success",
		info: "bg-info-soft text-info",
		danger: "bg-danger-soft text-danger",
		muted: "bg-hover text-fg-muted"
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

// src/lib/panels.ts
const dialogPanel = "fixed inset-x-6 top-1/2 z-50 mx-auto flex max-w-120 dialog-height overflow-y-auto -translate-y-1/2 flex-col gap-4 rounded-2xl border border-line bg-canvas p-5 text-fg shadow-overlay outline-none";
const floatingPanel = "z-50 overflow-y-auto rounded-xl border border-line bg-canvas text-fg shadow-overlay outline-none";
const menuItem = "flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 outline-none data-highlighted:bg-selected data-disabled:pointer-events-none data-disabled:opacity-50";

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
		className: cn("fixed inset-0 z-50 bg-backdrop", className),
		...props
	});
}
/**
* 对话框本体，自带遮罩，渲染到 body 末尾。
* 关闭后焦点回到打开前聚焦的元素（不一定是 DialogTrigger）。
* 里面必须有 DialogTitle；没有 DialogDescription 时传 `aria-describedby={undefined}`。
*/
function DialogContent({ className, children, closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...props }) {
	const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
	return /* @__PURE__ */ jsxs(Dialog$1.Portal, { children: [/* @__PURE__ */ jsx(DialogOverlay, {}), /* @__PURE__ */ jsxs(Dialog$1.Content, {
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
		className: cn("ml-auto", className),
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
			className: cn("font-sans", className),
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
function IconButton({ label, nativeTitle = true, size = "default", variant = "ghost", className, ...props }) {
	return /* @__PURE__ */ jsx(Button, {
		...props,
		variant: variant === "ghost" ? "default" : variant,
		"data-slot": "icon-button",
		"data-size": size,
		"data-variant": variant,
		"aria-label": label,
		title: nativeTitle ? label : void 0,
		className: cn("rounded-sm p-0", size === "sm" ? "size-6" : "size-7", variant === "ghost" && "border-transparent bg-transparent text-fg-muted enabled:hover:bg-hover enabled:hover:text-fg", className)
	});
}

// src/components/choice/checkbox-context.ts
const CheckboxContext = createContext(null);

// src/components/choice/choice.tsx
function Choice({ className, type, ...props }) {
	return /* @__PURE__ */ jsx("input", {
		...props,
		type,
		"data-slot": type,
		className: cn("size-4 shrink-0 cursor-pointer accent-accent disabled:cursor-default disabled:opacity-50", focusRing, "focus-visible:outline-offset-2 aria-invalid:ring-1 aria-invalid:ring-danger", type === "radio" ? "rounded-full" : "rounded-xs", className)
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
function Field({ controlId, label, description, error, describedBy, children, className, ...props }) {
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
function Tabs({ className, ...props }) {
	return /* @__PURE__ */ jsx(Tabs$1.Root, {
		"data-slot": "tabs",
		className: cn("min-w-0", className),
		...props
	});
}
function TabsList({ className, ...props }) {
	return /* @__PURE__ */ jsx(Tabs$1.List, {
		"data-slot": "tabs-list",
		className: cn("inline-flex gap-1 rounded-xl bg-surface p-1", className),
		...props
	});
}
function TabsTrigger({ className, ...props }) {
	return /* @__PURE__ */ jsx(Tabs$1.Trigger, {
		"data-slot": "tabs-trigger",
		className: cn(focusRing, "cursor-pointer rounded-md px-3 py-1 font-medium text-fg-muted enabled:hover:text-fg aria-selected:bg-selected aria-selected:text-accent-strong aria-selected:enabled:hover:text-accent-strong disabled:cursor-default disabled:opacity-50", className),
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
		className: cn("z-50 flex items-center gap-2 rounded-md bg-fg px-2 py-1 text-sm text-canvas", className),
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
function DropdownMenuItem({ className, variant = "default", ...props }) {
	return /* @__PURE__ */ jsx(DropdownMenu$1.Item, {
		"data-slot": "dropdown-menu-item",
		"data-variant": variant,
		className: cn(menuItem, variant === "danger" && "text-danger data-highlighted:bg-danger-soft", className),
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
function AlertDialogContent({ className, ...props }) {
	return /* @__PURE__ */ jsxs(AlertDialog$1.Portal, { children: [/* @__PURE__ */ jsx(AlertDialog$1.Overlay, {
		className: "fixed inset-0 z-50 bg-backdrop",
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
function Chip({ children, variant = "default", disabled, onRemove, removeLabel, className, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		...props,
		"data-slot": "chip",
		"aria-disabled": disabled,
		className: cn("inline-flex h-6 items-center gap-1 rounded-md border px-2 text-sm font-medium", {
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
			className: cn("inline-flex size-6 items-center justify-center rounded-md enabled:cursor-pointer enabled:hover:bg-current/10 focus-visible:-outline-offset-2", "focus-visible:outline-2 focus-visible:outline-accent"),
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

// src/components/progress/progress.tsx
function Progress({ value, max = 100, tone = "accent", className, ...props }) {
	const limit = Number.isFinite(max) && max > 0 ? max : 100;
	const current = value === void 0 || Number.isNaN(value) ? void 0 : Math.min(limit, Math.max(0, value));
	return /* @__PURE__ */ jsx("div", {
		...props,
		"data-slot": "progress",
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": limit,
		"aria-valuenow": current,
		className: cn("h-1.5 w-full overflow-hidden rounded-full bg-selected", className),
		children: /* @__PURE__ */ jsx("div", {
			"data-slot": "progress-indicator",
			className: cn("h-full rounded-full", {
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
		className: cn("overflow-hidden px-2 text-fg-muted", className),
		children: /* @__PURE__ */ jsx("div", {
			className: "pb-3",
			children
		})
	});
}

// src/components/input-group/input-group.tsx
function InputGroup({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "input-group",
		className: cn("flex h-7.5 w-50 min-w-0 max-w-full items-center gap-1 rounded-md border px-0.5 max-md:w-full", focusWithinRing, className),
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
function SearchField({ className, clearLabel, value, defaultValue = "", onValueChange, onChange, onKeyDown, disabled, readOnly, ...props }) {
	const [local, setLocal] = useState(defaultValue);
	const current = value ?? local;
	const canClear = !!current && !disabled && !readOnly;
	function update(next) {
		if (value === void 0) setLocal(next);
		onValueChange?.(next);
	}
	return /* @__PURE__ */ jsxs(InputGroup, {
		className,
		children: [
			/* @__PURE__ */ jsx(InputGroupAddon, { children: /* @__PURE__ */ jsx(Icon, { icon: Search }) }),
			/* @__PURE__ */ jsx(InputGroupInput, {
				...props,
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
function NumberField({ className, incrementLabel, decrementLabel, value, defaultValue = 0, min, max, step = 1, onValueChange, onKeyDown, onBlur, onChange, disabled, readOnly, ...props }) {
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
function layout(orientation) {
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
			className: cn(layout(orientation), className)
		})
	});
}
function RadioGroup({ orientation = "vertical", className, ...props }) {
	return /* @__PURE__ */ jsx(RadioGroup$1.Root, {
		"data-slot": "radio-group",
		loop: true,
		orientation,
		className: cn("group/radio", layout(orientation), className),
		...props
	});
}
function RadioGroupItem({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadioGroup$1.Item, {
		"data-slot": "radio-group-item",
		className: cn("flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-fg-muted bg-canvas state-checked:border-accent disabled:cursor-default disabled:opacity-50", "group-aria-invalid/radio:ring-1 group-aria-invalid/radio:ring-danger", focusRing, "focus-visible:outline-offset-2", className),
		...props,
		children: /* @__PURE__ */ jsx(RadioGroup$1.Indicator, {
			"data-slot": "radio-group-indicator",
			className: "size-2.5 rounded-full bg-accent"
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
		className: cn("fixed inset-0 z-50 bg-backdrop", className),
		...props
	});
}
/**
* 抽屉本体，自带遮罩，渲染到 body 末尾。
* 关闭后焦点回到打开前聚焦的元素（不一定是 DrawerTrigger）。
* 里面必须有 DrawerTitle；没有 DrawerDescription 时传 `aria-describedby={undefined}`。
*/
function DrawerContent({ className, children, side = "right", closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...props }) {
	const returnFocus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
	return /* @__PURE__ */ jsxs(Dialog$1.Portal, { children: [/* @__PURE__ */ jsx(DrawerOverlay, {}), /* @__PURE__ */ jsxs(Dialog$1.Content, {
		"data-slot": "drawer-content",
		"data-side": side,
		className: cn("fixed z-50 flex max-h-dvh flex-col overflow-y-auto border-line bg-canvas text-fg shadow-overlay outline-none", side === "bottom" ? "inset-x-0 bottom-0 rounded-t-2xl border-t" : "inset-y-0 w-full max-w-104", side === "right" && "right-0 border-l", side === "left" && "left-0 border-r", className),
		...props,
		...returnFocus,
		children: [children, closeLabel !== void 0 && /* @__PURE__ */ jsx(Dialog$1.Close, {
			"data-slot": "drawer-close",
			"aria-label": closeLabel,
			className: cn("absolute top-3 right-3 inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-hover hover:text-fg", "focus-visible:outline-2 focus-visible:outline-accent"),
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
		className: cn("flex shrink-0 flex-wrap justify-end gap-2 border-t border-line p-4", className),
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

// src/components/table/table.tsx
function Table({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "table-container",
		className: "w-full overflow-x-auto",
		children: /* @__PURE__ */ jsx("table", {
			"data-slot": "table",
			className: cn("w-full caption-bottom text-left text-md", className),
			...props
		})
	});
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
function TableRow({ className, ...props }) {
	return /* @__PURE__ */ jsx("tr", {
		"data-slot": "table-row",
		className: cn("border-b border-line hover:bg-hover", className),
		...props
	});
}
function TableHead({ className, ...props }) {
	return /* @__PURE__ */ jsx("th", {
		"data-slot": "table-head",
		className: cn("whitespace-nowrap px-3 py-2 font-medium", className),
		...props
	});
}
function TableCell({ className, ...props }) {
	return /* @__PURE__ */ jsx("td", {
		"data-slot": "table-cell",
		className: cn("whitespace-nowrap px-3 py-2", className),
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
	const { className, onKeyDown, onFocus, onBlur, ...rest } = state.rest;
	return /* @__PURE__ */ jsx(Context.Provider, {
		value: state,
		children: /* @__PURE__ */ jsx("div", {
			...rest,
			role: "listbox",
			"data-slot": "list-box",
			"aria-multiselectable": state.multiple,
			tabIndex: inside ? -1 : 0,
			onBlur: (e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) focus(false);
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
				if (e.defaultPrevented) return;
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
				}
			}
		})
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
	const { items, empty, clearLabel, filter = (item, q) => item.label.toLocaleLowerCase().includes(q.toLocaleLowerCase()), onQueryChange, className, disabled, readOnly, ...input } = rest;
	const id = useId();
	const ref = useRef(null);
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [active, setActive] = useState();
	const visible = open && !disabled && !readOnly;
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
			visible && /* @__PURE__ */ jsxs("div", {
				id,
				role: "listbox",
				"aria-label": input["aria-label"],
				"aria-labelledby": input["aria-labelledby"],
				"aria-multiselectable": multiple,
				"data-slot": "combobox-list",
				className: cn("z-50 overflow-y-auto rounded-xl border border-line bg-canvas text-fg shadow-overlay outline-none", "absolute top-full mt-1 max-h-60 w-full p-1"),
				onMouseDown: (e) => e.preventDefault(),
				children: [matches.map((item, i) => /* @__PURE__ */ jsxs("div", {
					role: "option",
					id: id + "-" + i,
					"aria-disabled": item.disabled,
					"aria-selected": selected.includes(item.value),
					ref: (node) => {
						if (node && item === current) node.scrollIntoView({ block: "nearest" });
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
			autoComplete: "one-time-code",
			type: "text",
			inputMode: "numeric",
			className: "pointer-events-none absolute inset-0 size-full opacity-0",
			value: code,
			onSelect: (e) => move(e.currentTarget.selectionStart ?? 0),
			onChange: (e) => {
				const el = e.currentTarget;
				update(digits(el.value), digits(el.value.slice(0, el.selectionStart ?? 0)).length);
			},
			onPaste: (e) => {
				e.preventDefault();
				const part = digits(e.clipboardData.getData("text"));
				if (!part) return;
				const start = part.length === length ? 0 : e.currentTarget.selectionStart ?? 0;
				update(digits(code.slice(0, start) + part + code.slice(e.currentTarget.selectionEnd ?? start)), Math.min(start + part.length, length));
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
		children: [/* @__PURE__ */ jsxs("div", {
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
		}), /* @__PURE__ */ jsxs("table", {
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
		})]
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
			children: [/* @__PURE__ */ jsx(PopoverTrigger, {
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
			}), clearLabel && value && !locked && /* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-label": clearLabel,
				className: cn("absolute top-1/2 right-2 -translate-y-1/2 rounded-sm text-fg-muted", "focus-visible:outline-2 focus-visible:outline-accent"),
				onClick: () => commit(null),
				children: /* @__PURE__ */ jsx(Icon, { icon: X })
			})]
		}), /* @__PURE__ */ jsx(PopoverContent, {
			align: "start",
			"aria-label": props["aria-label"],
			className: "w-fit p-0",
			onOpenAutoFocus: (e) => {
				e.preventDefault();
				e.target.querySelector("table button[tabindex='0']")?.focus();
			},
			children: props.range ? /* @__PURE__ */ jsx(RangeCalendar, {
				...options,
				value: typeof value === "object" ? value : null,
				onValueChange: commit
			}) : /* @__PURE__ */ jsx(Calendar, {
				...options,
				value: typeof value === "string" ? value : null,
				onValueChange: commit
			})
		})]
	});
}

// src/components/time-field/time-field.tsx
const separator = ":";
function TimeField({ hourLabel, minuteLabel, value, defaultValue = "", onValueChange, className, name, ...props }) {
	const [local, set] = useState(defaultValue);
	const time = value ?? local;
	const [draft, edit] = useState();
	const parts = time.split(separator);
	function commit(index, n) {
		const next = [0, 1].map((i) => i === index ? String(n).padStart(2, "0") : parts[i] || "00").join(separator);
		if (value === void 0) set(next);
		onValueChange?.(next);
	}
	function segment(index, label, max) {
		const part = parts[index] ?? "";
		const shown = draft?.index === index ? draft.text : part;
		return /* @__PURE__ */ jsx("input", {
			...props,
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
				value: time,
				disabled: props.disabled
			})
		]
	});
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Avatar, AvatarGroup, Badge, Banner, Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, Button, ButtonGroup, Calendar, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox, CheckboxGroup, Chip, Combobox, Command, CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandItemDescription, CommandItemTitle, CommandList, CommandShortcut, ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger, DatePicker, DateRangePicker, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Disclosure, DisclosureContent, DisclosureTrigger, Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger, EmptyState, Field, FieldDescription, FieldError, FieldLabel, Fieldset, FieldsetContent, FieldsetDescription, FieldsetLegend, Icon, IconButton, Input, InputGroup, InputGroupAddon, InputGroupInput, InputOTP, Kbd, Link, List, ListBox, ListBoxEmpty, ListBoxGroup, ListBoxLabel, ListBoxOption, ListRow, ListRowActions, ListRowDescription, ListRowMain, ListRowTitle, NumberField, PageHeader, PageTitle, Pagination, PaginationButton, PaginationContent, PaginationEllipsis, PaginationItem, Popover, PopoverClose, PopoverContent, PopoverTrigger, Progress, Radio, RadioGroup, RadioGroupItem, RangeCalendar, ScrollArea, ScrollBar, SearchField, SectionTitle, Select, SelectOptGroup, SelectOption, Separator, Skeleton, Slider, Spinner, Switch, Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, TagGroup, Textarea, TimeField, Toaster, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, badgeVariants, buttonVariants, cardVariants, cn, iconSpec, toast };