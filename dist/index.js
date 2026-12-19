import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { jsx, jsxs } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { AlertDialog as AlertDialog$1, Dialog as Dialog$1, DropdownMenu as DropdownMenu$1, Popover as Popover$1, Separator as Separator$1, Slot, Switch as Switch$1, Tabs as Tabs$1, Tooltip as Tooltip$1 } from "radix-ui";
import { Check, ChevronDown, ChevronRight, Minus, Slash, X } from "lucide-react";
import { createContext, useContext, useId, useLayoutEffect, useRef } from "react";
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
	return /* @__PURE__ */ jsx(Choice, {
		...props,
		type: "checkbox"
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
const item = "flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 outline-none data-highlighted:bg-selected data-disabled:pointer-events-none data-disabled:opacity-50";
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
		className: cn(item, variant === "danger" && "text-danger data-highlighted:bg-danger-soft", className),
		...props
	});
}
function DropdownMenuCheckboxItem({ className, children, ...props }) {
	return /* @__PURE__ */ jsxs(DropdownMenu$1.CheckboxItem, {
		"data-slot": "dropdown-menu-checkbox-item",
		className: cn(item, "relative pl-8", className),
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

export { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Badge, Banner, Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, Button, Card, Checkbox, Command, CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandItemDescription, CommandItemTitle, CommandList, CommandShortcut, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Disclosure, DisclosureContent, DisclosureTrigger, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger, EmptyState, Field, FieldDescription, FieldError, FieldLabel, Icon, IconButton, Input, Kbd, List, ListRow, ListRowActions, ListRowDescription, ListRowMain, ListRowTitle, PageHeader, PageTitle, Popover, PopoverClose, PopoverContent, PopoverTrigger, Radio, SectionTitle, Select, SelectOptGroup, SelectOption, Separator, Skeleton, Switch, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, Toaster, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, badgeVariants, buttonVariants, cardVariants, cn, iconSpec, toast };