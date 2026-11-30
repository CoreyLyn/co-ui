# co-ui

React 组件库：Tailwind v4 设计值和一组基础组件，供多个应用共用同一套外观。

- 设计值：颜色（浅色和深色两套）、字号、字重、圆角、间距、阴影，在 `theme.css` 里统一定义。
- 组件：Button、Input、Select、Switch、Card、List / ListRow、PageHeader（标题和面包屑）、SectionTitle、Kbd、Badge、Icon。
- 组件里没有任何内置文字，按钮文字、读屏文字、占位文字都由使用者通过 props 传入。

## 接入

### 1. 安装

用 git tag 固定版本：

```sh
npm install "github:CoreyLyn/co-ui#v0.1.0"
```

同时需要安装 peer 依赖：`react`、`react-dom`（19 及以上）和 `lucide-react`（1 及以上）。

升级就是改 tag 再重新安装。本地联调时，在 co-ui 里运行 `npm run build`，再在应用里运行 `npm link co-ui`。

### 2. Tailwind 入口

应用自己负责生成 Tailwind CSS。在应用的 CSS 入口里按下面的顺序写：

```css
@import "tailwindcss";
@import "co-ui/theme.css";

/* 扫描 co-ui 的产物，组件用到的类才会生成样式。路径相对于这个 CSS 文件。 */
@source "../node_modules/co-ui/dist";
```

两点说明：

- `theme.css` 必须放在 `tailwindcss` 之后导入。它会关掉 Tailwind 自带的调色板和尺寸，之后只能使用这里定义的设计值。比如 `bg-red-500`、`text-3xl` 都不再存在。
- 不要使用任意值，比如 `bg-[#fff]`、`p-[13px]`、`p-(--x)`。设计值不够用时，应该在 co-ui 里补充。

### 3. 深浅色

默认跟随系统设置（`prefers-color-scheme`）。在 `<html>` 上设置 `data-theme` 可以强制指定：

```html
<html data-theme="dark">
```

每个颜色变量都同时包含浅色和深色两个值（用 `light-dark()` 写成），浏览器按页面的 `color-scheme` 取值。所以复选框、滚动条这类系统控件也会跟着切换。

### 4. 替换强调色和字体

能覆盖的只有强调色系列，必要时再加字体。其余设计值是锁定的。覆盖时，浅色和深色两个值都要给：

```css
:root {
  --color-accent: light-dark(#2f5fa7, #8fb3e8);
  --color-accent-soft: light-dark(#e3ebf7, #1f2d44);
  --color-accent-strong: light-dark(#274f8b, #aac6ef);
  --color-accent-fg: light-dark(#ffffff, #1c1c1b);
  /* 可选 */
  --font-sans: "Inter", sans-serif;
}
```

## 设计值

| 类型 | 工具类示例 | 取值 |
|---|---|---|
| 颜色 | `bg-canvas` `text-fg-muted` `border-line` | `canvas` `surface` `selected` `hover` `line` `border` `border-strong` `fg` `fg-muted` `fg-faint` `accent` `accent-soft` `accent-strong` `accent-fg` `badge` `badge-fg` `danger` `highlight` `warning-soft` `warning-line` `backdrop` `shadow` |
| 字号 | `text-md` | xs 11 · sm 12 · md 13 · base 14 · lg 15 · xl 17 · 2xl 24（px） |
| 字重 | `font-semibold` | normal 400 · medium 500 · semibold 600 · bold 700 |
| 圆角 | `rounded-md` | xs 2 · sm 4 · md 5 · lg 6 · xl 8 · 2xl 10 · full |
| 间距 | `p-2` `h-7.5` | 每格 4px |
| 阴影 | `shadow-overlay` | 浮层阴影 |
| 断点 | `max-md:` | 760px |

所有设计值同时输出为 CSS 变量，比如 `var(--color-accent)`、`var(--text-md)`，应用自己的 CSS 也可以直接引用。

## 图标

统一使用 [lucide](https://lucide.dev)，通过 `Icon` 渲染，尺寸固定 16px、线宽 2：

```tsx
import { Search } from "lucide-react";
import { Icon } from "co-ui";

<Icon icon={Search} />                    // 装饰性图标，对读屏隐藏
<Icon icon={Search} aria-label={label} /> // 有含义的图标，读屏会读出 label
```

lucide 里没有的图标，按 `iconSpec` 的规范自己绘制：24 格画布、线宽 2、圆头圆角。

## 组件

完整的状态和用法见 Storybook（`npm run storybook`）。几个约定：

- 所有组件都接受 `className`。它和组件自带的类合并，冲突时以传入的为准。
- `Button` 的 `variant` 可选 `default`、`primary`、`danger`。默认 `type="button"`，表单提交按钮要显式写 `type="submit"`。
- `Breadcrumb` 必须传 `aria-label`。`Switch` 需要用 `<label htmlFor>` 关联标签，或者传 `aria-label`。
- `Select` 是原生 `<select>`，保留系统自带的下拉菜单和键盘操作。

## 开发

```sh
npm run storybook   # 组件开发和预览，工具栏里可以切换深浅色和强调色
npm test            # Storybook 组件测试：交互、键盘、焦点、无障碍检查
npm run check       # 类型检查和 lint（包括禁止任意值、禁止组件里写死文字）
npm run release -- 0.2.0   # 测试、构建，并打带 dist/ 的发布 tag
```
