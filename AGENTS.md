# co-ui

React 组件库：Tailwind v4 设计值 + 以 shadcn 源码为起点改造的基础组件，供多个个人应用共用。

## 需求

- 本仓库不使用 issue。需求、验收标准和相关决定由用户在开工时提供。

## 边界

- co-ui 是通用组件库，对任何使用它的应用一无所知。代码、注释、story 和文档只用通用概念（应用、页面、列表），不出现任何具体应用的名称，也不出现插件等应用侧的名词。
- 组件里的所有界面文字（按钮文字、`aria-label`、占位符、读屏文字、空状态）都由 props 传入；组件源码只写结构和样式。
- 组件支持外部追加 `className`，合并时外部类名生效。

## 设计值

- 设计值只在 Tailwind `@theme` 中定义一处，同时生成 CSS 变量和工具类；Tailwind 默认调色板和尺寸全部关闭。
- 浅色、深色两套数值以 `src/theme.css` 中现有的值为准，改动数值前先征得用户同意。
- 应用可以覆盖的只有强调色系列（必要时加字体），其余设计值锁定。
- 深浅色默认跟随 `prefers-color-scheme`，`<html data-theme="light|dark">` 优先。
- 样式只用设计值生成的工具类，Tailwind 任意值（`[...]`）由 lint 拦截。
- 图标统一用 lucide，经 co-ui 规定的尺寸和线宽渲染。
- 改动设计值（增删改名或数值）时，三处一起改：`src/theme.css`；`src/lib/cn.ts` 里给 tailwind-merge 的名单（漏了会把 `text-md` 当成颜色类合并掉）；`src/theme.stories.tsx` 里的期望值。
- `theme.css` 用 `@theme static`：没有工具类用到的设计值也要输出成 CSS 变量，供应用自己的 CSS 引用。

## 测试

- 组件测试写成 story 的 play 函数，用 `npm test` 在 chromium 里运行；每个 story 都会跑 axe 检查，有违规就算失败。
- 每个组件有一个 `AllStates` story 和一个设置了 `globals: { theme: "dark" }` 的深色版本，这样对比度检查在两套颜色下都会跑。
- 断言只针对用户能看到、能操作的东西：按角色或名称定位元素，检查计算后的样式；不对类名做断言。读带过渡效果的样式前，先用 `.storybook/test-helpers.ts` 里的 `settled()` 等过渡结束。

## 发布

以 git tag（`vX.Y.Z`）发布，应用通过 git 依赖引用固定 tag；不发布到任何包仓库。用 `npm run release -- <x.y.z>` 发布：它在 main 之外另做一个带 `dist/` 的提交并打 tag。`main` 上始终不提交 `dist/`。推送 main 和 tag 前先征得用户同意。
