# coui

React 组件库：Tailwind v4 设计值和一组基础组件，供多个应用共用同一套外观。

- 设计值：颜色（浅色和深色两套）、字号、字重、圆角、间距、阴影，在 `theme.css` 里统一定义。
- 组件里没有任何内置文字，按钮文字、读屏文字、占位文字都由使用者通过 props 传入。
- [编码助手索引（llms.txt）](./llms.txt) 列出组件与子组件。[完整参考（llms-full.txt）](./llms-full.txt) 包含设计值、示例、属性和键盘操作。

| 分组 | 组件与入口 |
| --- | --- |
| 按钮 | Button、ButtonGroup、IconButton、Icon、ToggleButton、ToggleButtonGroup、CloseButton |
| 表单与输入 | Form、Field、Fieldset、Input、InputGroup、Textarea、SearchField、NumberField、InputOTP、Slider、Checkbox、CheckboxGroup、Radio、RadioGroup、Switch |
| 选择与日期时间 | Select、ListBox、Combobox、Calendar、RangeCalendar、DatePicker、DateRangePicker、TimeField、DateField |
| 导航 | Link、PageHeader、PageTitle、Breadcrumb、Tabs、Pagination |
| 浮层 | Tooltip、Popover、DropdownMenu、ContextMenu、Dialog、AlertDialog、Drawer、Command、CommandDialog |
| 布局与展示 | Card、SectionTitle、List、ListRow、Table、ScrollArea、Separator、Disclosure、Accordion、Avatar、AvatarGroup、Kbd、Surface、ScrollShadow、Code、Snippet |
| 反馈与状态 | Banner、EmptyState、Badge、Chip、TagGroup、Skeleton、Spinner、Progress、ProgressCircle、Meter、BadgeAnchor、Toaster、toast |

## 表格和工作台控件

- TableHead 设置 sortable 和 columnKey。Table 通过 onSortChange 返回列与方向，调用方负责排好行数据。sortDescriptor 受控，defaultSortDescriptor 设置初值。stickyHeader 搭配 containerClassName 限高，density 支持 compact、default、comfortable。
- Table 设置 selectionMode 为 single 或 multiple。表头放 TableSelectAllCell，行内放 TableSelectionCell，均传 label。TableRow 与选择单元格使用相同的 rowKey。allRowKeys 只包含可选行。用 selectedKeys 和 onSelectionChange 受控，或传 defaultSelectedKeys。TableBody 内可放 TableEmpty（传 colSpan 和内容）或 TableLoadingRows（传 columns、label，可选 rows）。
- ToggleButton 独立使用 pressed 或 defaultPressed。ToggleButtonGroup 传可访问名称，子按钮传 value。单选可用 allowEmpty={false} 保留当前项，多选设置 selectionMode="multiple"。CloseButton 传 label，可放入 DialogClose asChild。
- Surface 的 level 支持 canvas、default、secondary、overlay、transparent。bordered 和 elevated 控制描边与阴影，内边距由外部提供。长列表用 ScrollShadow 限高，横向溢出用 orientation="horizontal"，双向用 "both"。
- Code 展示行内代码。Snippet 传 code、copyLabel、copiedLabel，复制只取 code，忽略 symbol 和自定义显示内容。可用 onCopyError 处理剪贴板拒绝。
- DateField 传 yearLabel、monthLabel、dayLabel。locale 控制段顺序，value、defaultValue、min、max 使用 YYYY-MM-DD。name 对应隐藏提交域，未完成时值为空。
- Form 默认保留原生校验。validationBehavior="aria" 在提交时显示原生错误并聚焦首个无效字段。Field 与控件传相同 name，显式 error 优先于 validationErrors[name] 和原生错误。用 onClearError 清理外部错误，自定义控件可调用 useFormFieldError(name)。
- Meter 表示用量，默认在 70% 和 90% 变色，可指定 low、high、optimum。ProgressCircle 表示任务进度，省略 value 为不确定态。二者均需可访问名称。BadgeAnchor 包裹 Avatar 或 IconButton，传 content 或 dot，状态有意义时提供 badgeLabel。

## 接入

### 1. 安装

用 git tag 固定版本。下例用旧版本示范安装命令。使用本文的 `coui` 导入路径时，请将示例 tag 换成包名已改为 `coui` 的版本。

```sh
npm install "github:CoreyLyn/co-ui#v0.2.0"
```

同时需要安装 peer 依赖：`react`、`react-dom`（19 及以上）和 `lucide-react`（1 及以上）。

升级就是改 tag 再重新安装。本地联调时，在 coui 里运行 `npm run build`，再在应用里运行 `npm link coui`。

### 2. Tailwind 入口

应用自己负责生成 Tailwind CSS。在应用的 CSS 入口里按下面的顺序写：

```css
@import "tailwindcss";
@import "coui/theme.css";

/* 扫描 coui 的产物，组件用到的类才会生成样式。路径相对于这个 CSS 文件。 */
@source "../node_modules/coui/dist";
```

两点说明：

- `theme.css` 必须放在 `tailwindcss` 之后导入。它会关掉 Tailwind 自带的调色板和尺寸，之后只能使用这里定义的设计值。比如 `bg-red-500`、`text-3xl` 都不再存在。
- 不要使用任意值，比如 `bg-[#fff]`、`p-[13px]`、`p-(--x)`。设计值不够用时，应该在 coui 里补充。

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
| 颜色 | `bg-canvas` `text-fg-muted` `border-line` | `canvas` `surface` `selected` `hover` `line` `border` `border-strong` `fg` `fg-muted` `fg-faint` `accent` `accent-soft` `accent-strong` `accent-fg` `badge` `badge-fg` `success` `success-soft` `success-line` `info` `info-soft` `info-line` `danger` `danger-soft` `danger-line` `highlight` `warning` `surface-secondary` `overlay` `field` `field-hover` `field-border` `warning-soft` `warning-line` `backdrop` `shadow` |
| 字号 | `text-md` | xs 11 · sm 12 · md 13 · base 14 · lg 15 · xl 17 · 2xl 24（px） |
| 字重 | `font-semibold` | normal 400 · medium 500 · semibold 600 · bold 700 |
| 圆角 | `rounded-md` | xs 2 · sm 4 · md 5 · lg 6 · xl 8 · 2xl 10 · full |
| 间距 | `p-2` `h-7.5` | 每格 4px |
| 阴影 | `shadow-overlay` | shadow-surface、shadow-overlay、shadow-dialog |
| 断点 | `max-md:` | 760px |

所有设计值同时输出为 CSS 变量，比如 `var(--color-accent)`、`var(--text-md)`，应用自己的 CSS 也可以直接引用。

### 语义色

用 `info` 表示一般通知，`success` 表示操作成功，`danger` 表示错误。每组包含前景、软底和边线，例如 `text-success bg-success-soft border border-success-line`。状态还要配合文字说明。

| 组件 | 属性 | 支持值 |
| --- | --- | --- |
| Card、Banner、EmptyState | tone | default、muted、info、success、warning、danger |
| Badge、Chip | variant | default、accent、muted、info、success、warning、danger |
| Progress | tone | accent、info、success、warning、neutral、danger |

## 图标

统一使用 [lucide](https://lucide.dev)，通过 `Icon` 渲染，尺寸固定 16px、线宽 2：

```tsx
import { Search } from "lucide-react";
import { Icon } from "coui";

<Icon icon={Search} />                    // 装饰性图标，对读屏隐藏
<Icon icon={Search} aria-label={label} /> // 有含义的图标，读屏会读出 label
```

lucide 里没有的图标，按 `iconSpec` 的规范自己绘制：24 格画布、线宽 2、圆头圆角。

## 组件选用指南

无需给应用加 Provider。编码 Agent 应先核对安装版本的导出，再按场景选用组件。

| 场景 | 优先选用 | 注意事项 |
| --- | --- | --- |
| 文字操作、开关式筛选 | `Button` | `aria-pressed` 表示持续选中，`aria-busy` 显示进度光标和虚线边框。自动阻止重复提交用 `loading` |
| 纯图标操作 | `IconButton` 包 `Icon` | 必传 `label`，同时用于读屏名称和 title。默认 ghost，另有 default、primary、danger。常规 28px，sm 24px |
| 多行文本 | `Field` 配 `Textarea` | 用 rows 设置初始行数。只读仍可复制，校验错误交给 Field 关联 |
| 删除等高风险确认 | `AlertDialog` | 避免手写行内确认或用普通 Dialog。提供标题和后果说明，Cancel 和 Action 用 asChild 包 Button，确认可用 danger。默认聚焦取消，Esc 关闭，点遮罩保留 |
| 页内分组 | `Tabs` | 为 TabsList 提供名称，Trigger 与 Content 的 value 对应。左右键切换，跨页导航用链接 |
| 图标按钮提示 | `Tooltip` | 在 TooltipProvider 下用 TooltipTrigger asChild 包 IconButton，保留 label 并设 nativeTitle={false}。快捷键用 Kbd，提示内不放交互控件 |
| 居中编辑或侧边详情 | `Dialog`、`Drawer` | 短表单用 Dialog。需要保留页面位置感、浏览长内容时用 Drawer，给 DrawerContent 设置 side（默认 right，也可用 left 或 bottom）和 closeLabel。标题放在 DrawerTitle，滚动内容放在 DrawerBody，固定操作放在 DrawerFooter |
| 对象快捷操作 | `ContextMenu` | 右键对象打开 ContextMenu，危险项用 tone="danger"。同时提供可见的 DropdownMenu 按钮，让键盘和触屏用户也能访问相同操作 |
| 多列数据 | `Table` | 逐项浏览用 List，跨行比较相同字段用 Table。TableCaption 说明表格用途，列头设置 scope="col"，数值列用 text-right tabular-nums。窄屏可横向滚动 |
| 分页 | `Pagination` | 传入 aria-label，按钮名称和页码描述由调用方提供。当前页设置 active，首尾禁用对应方向。PaginationEllipsis 可传 label 供读屏使用 |
| 局部滚动 | `ScrollArea` | 设置固定高度，默认纵向滚动。用 viewportProps 为滚动区设置角色和名称，用 scrollbars 传入一个或多个 ScrollBar，横向条设置 orientation="horizontal" |
| 结构化卡片 | `Card` | 简单内容直接传 children。分区时在 CardHeader 内放 CardTitle 和 CardDescription，正文用 CardContent，操作用 CardFooter。两种写法均支持六种 tone |
| 更多操作 | `DropdownMenu` | 用 Group 和 Label 分组，CheckboxItem 表示开关，危险项用 variant="danger"。Shortcut 只展示按键，绑定由应用处理 |
| 锚点旁的轻量面板 | `Popover` | 为 Content 提供可访问名称，交互控件放在面板内，Close asChild 包关闭按钮。强制确认用 AlertDialog |
| 加载占位 | `Skeleton` | 用宽高类匹配预期内容，默认对读屏隐藏。加载状态由外层表达 |
| 分隔内容 | `Separator` | 默认水平装饰线，语义分隔传 decorative={false}，竖线用 orientation="vertical" 并由父行提供高度 |
| 常驻列表 | `ListBox` | 分组展示，用方向键导航，空格或回车选择。多选传 selectionMode="multiple" 和字符串数组 |
| 搜索选项 | `Combobox` | Select 用于少量固定选项，Combobox 输入过滤并保存选中值，Command 用来搜索并执行操作 |
| 验证码 | `InputOTP` | 单个数字字符串，默认 6 格，可传 length，保留开头的零 |
| 日期与范围 | `Calendar` / `RangeCalendar` | 月历常驻页面，适合对照日期。表单中用 DatePicker / DateRangePicker 按需展开 |
| 24 小时时间 | `TimeField` | 值为 HH:MM 或空字符串，分别传 hourLabel 和 minuteLabel，方向键调整当前段 |
| 单行输入、有限选项 | `Field` 配 `Input` 或 `Select` | 默认宽 200px，允许收缩。Select 的 className 作用于控件，wrapperClassName 控制外层布局 |
| 输入前后缀、单位或操作 | `InputGroup` | 用 `InputGroupAddon` 放图标或文字，中间放 `InputGroupInput`，操作用带 label 的 IconButton |
| 可清空搜索 | `SearchField` | 传 clearLabel，用 onValueChange 接收输入和清空。按 Escape 清空并保留焦点 |
| 精确数值 | `NumberField` | 传 decrementLabel 和 incrementLabel。上下键按 step 调节，Home / End 跳到已设边界。输入后失焦或回车时裁剪并提交，空值恢复上次提交值 |
| 单值或区间调节 | `Slider` | 单值传 aria-label，范围传 thumbLabels={[下限名称, 上限名称]}。value、defaultValue 和 onValueChange 使用数字数组，垂直方向用 orientation="vertical" |
| 管理一组选项 | `CheckboxGroup`、`RadioGroup` | 分别给 Checkbox、RadioGroupItem 传唯一字符串 value 并用 label 包裹。组用 aria-label 或 aria-labelledby 命名，多选值是字符串数组，单选值是字符串。默认纵向，横向用 orientation="horizontal" |
| 混合表单分组 | `Fieldset` | 首个子元素用 FieldsetLegend 命名，再放 FieldsetDescription 和 FieldsetContent。disabled 由原生表单控件继承 |
| 多选、互斥单选、即时开关 | `Checkbox`、同名 `Radio`、`Switch` | 用可见标签关联控件，选项组用 fieldset 和 legend。保留原生 name、value 和 disabled 语义 |
| 相邻操作、页面跳转 | `ButtonGroup`、`Link` | 将 Button 和 IconButton 直接放入组中，垂直排列用 orientation="vertical"。导航用 Link，路由链接用 asChild |
| 成员头像 | `Avatar`、`AvatarGroup` | 提供 alt 和 fallback，堆叠时可用最后一个 Avatar 的 fallback 显示剩余人数 |
| 筛选标签 | `Chip`、`TagGroup` | 只读状态用 Badge。可移除标签同时提供 onRemove 和 removeLabel，集合用 aria-label 或 aria-labelledby 命名 |
| 正在处理 | `Spinner`、`Progress` | Button 的 aria-busy 表示操作进行中，内嵌无 label 的 Spinner 提供视觉提示。独立 Spinner 传 label。Progress 必须命名，省略 value 表示进度未知 |
| 多段折叠 | `Accordion` | 单段用 Disclosure。多段用 AccordionItem 包含 AccordionTrigger 和 AccordionContent，single 可配 collapsible，multiple 允许同时展开 |
| 展开补充信息 | `Disclosure` | 第一个子元素用 DisclosureTrigger，后接 DisclosureContent。展开由原生 open 和 onToggle 管理 |
| 空列表、持续提醒 | `EmptyState`、`Banner` | 用 title、description、actions 组合。默认 muted、warning，错误传 tone="danger"。需要播报时由应用选 role="status" 或紧急的 role="alert" |
| 普通容器、行、计数 | `Card`、`List` 和 `ListRow`、`Badge` | 中性标签用 Badge 的 muted 变体，错误说明用 ListRowDescription 的 danger 色调 |
| 页面层次 | `PageHeader`、`Breadcrumb`、`PageTitle`、`SectionTitle` | 页面布局和业务操作由使用者组合，保持标题层级 |
| 常规编辑、搜索、短暂反馈 | `Dialog`、`CommandDialog`、`toast` | 对话框长内容可内部滚动。快捷键用 Kbd，持续错误保留在字段或 Banner 中 |

已有等价组件时，禁止手写原生控件来复制外观，也不要复制焦点环、硬编码颜色或使用 Tailwind 任意值。对于尚无等价语义的控件（如多行文本），保留原生语义并使用现有设计值。组件源码中的可见文案、占位文字和读屏名称都由调用方传入。业务文案与操作留在应用层。

ListBox 与 Combobox 单选值为字符串或 `null`。使用 `value` / `onValueChange` 控制选中值，或以 `defaultValue` 初始化。Combobox 的 `items` 每项包含 `value`、`label` 和可选的 `disabled`。外部搜索时用 `onQueryChange` 更新结果，传 `filter={() => true}` 跳过本地过滤，用 `empty` 提供空态。

日期均用 `YYYY-MM-DD`，范围为 `{ start, end }`，清空后为 `null`。用 `locale` 设置显示语言，`weekStartsOn={1}` 从星期一开始。传入 `previousMonthLabel` 和 `nextMonthLabel` 命名翻月按钮。日期选择器另需 `aria-label` 与 `placeholder`，传 `clearLabel` 开启清除按钮。

### 字段关联

```tsx
<Field label={m.name} description={m.hint} error={error}>
  {(control) => <Input {...control} name="name" readOnly={locked} />}
</Field>
```

将 control 展开到唯一的可标记控件上。Field 自动关联标签、说明和错误，错误清除时同步移除无效状态。需要固定控件 ID 用 controlId，已有说明 ID 用 describedBy 追加。自定义布局可单独组合 FieldLabel、FieldDescription、FieldError 并自行关联。

Select 的 readOnly 由组件拦截指针和键盘更改，保持可聚焦和表单提交。原生 select 没有 readonly 属性，需锁定业务值时同时使用受控 value。disabled 会让原生控件退出表单提交。

## 组件

完整的状态和用法见 Storybook（`npm run storybook`）。几个约定：

- 所有组件都接受 `className`。它和组件自带的类合并，冲突时以传入的为准。
- `Button` 的 `variant` 可选 `default`、`primary`、`danger`、`ghost`。默认 `type="button"`，表单提交按钮要显式写 `type="submit"`。
- `Breadcrumb` 必须传 `aria-label`。`Switch` 需要用 `<label htmlFor>` 关联标签，或者传 `aria-label`。
- `Select` 是原生 `<select>`，保留系统自带的下拉菜单和键盘操作。

### Dialog

基于 Radix Dialog：打开时焦点进入对话框，Tab 不会离开，Esc 或点遮罩关闭。关闭后焦点回到打开前聚焦的元素，不经过 `DialogTrigger`（比如用快捷键）打开也一样。

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent closeLabel={m.close}>
    <DialogHeader>
      <DialogTitle>{m.renameTitle}</DialogTitle>
      <DialogDescription>{m.renameHint}</DialogDescription>
    </DialogHeader>
    …
    <DialogFooter>
      <DialogClose asChild><Button>{m.cancel}</Button></DialogClose>
      <Button variant="primary" onClick={save}>{m.save}</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

- `DialogTitle` 必须有。没有 `DialogDescription` 时，给 `DialogContent` 传 `aria-describedby={undefined}`。
- 传了 `closeLabel` 才显示右上角的关闭按钮，它就是按钮的读屏文字。

### Command

基于 cmdk：输入过滤、方向键移动、回车选中，输入法选字时的回车不会触发选中。`CommandDialog` 是浮在页面上方的命令面板。

```tsx
<CommandDialog label={m.search} open={open} onOpenChange={setOpen}>
  <CommandInput placeholder={m.searchPlaceholder} />
  <CommandList>
    {items.map((item) => (
      <CommandItem key={item.id} value={item.id} onSelect={() => run(item)}>
        <CommandItemTitle>{item.title}</CommandItemTitle>
        <CommandItemDescription>{item.subtitle}</CommandItemDescription>
        {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
      </CommandItem>
    ))}
  </CommandList>
  <CommandEmpty>{m.noMatches}</CommandEmpty>
</CommandDialog>
```

- 必传 `label`，默认也用于输入框和结果列表。可用 `inputLabel`、`listLabel` 独立命名。用 `contentRef` 获取浮层节点，在 `onOpenAutoFocus`、`onCloseAutoFocus` 中调用 `event.preventDefault()` 后自行安排焦点。
- `CommandEmpty` 放在 `CommandList` 后面，不要放进列表里。没有条目时列表会整个隐藏。
- 结果由外部搜索得到时，给 `Command` 或 `CommandDialog` 传 `shouldFilter={false}`。这时只渲染外部给出的条目，`value` 用条目 id 就行。

### Toast

基于 sonner。整个应用放一个 `<Toaster label={m.notifications} />`，然后在任何地方调用 `toast(message)`。提示默认 5 秒后消失，鼠标停在提示上时暂停计时。提示放在带名称的 aria-live 区域里，读屏会读出来。

## 文档语言

文档站默认跟随浏览器的首选语言。中文环境（包括 `zh-CN`、`zh-TW` 和 `zh-HK`）显示简体中文，其他环境显示英文。点击顶栏的语言图标可手动切换，浏览器会记住选择。分享链接时可指定语言，例如 `?lang=en#/components/button`。链接指定的语言优先于手动选择，手动选择优先于浏览器语言。

- 页面文案通过 `t("中文原文")` 引用。目录、属性说明和示例的译文按内容放在 `site/i18n/*.en.json` 中。
- 示例和范式保留独立可运行的 TSX。构建时从同一份源码生成英文预览和可复制代码。更新示例、组件注释或目录时，一并更新英文译文。
- 站点提供英文索引 `llms.en.txt` 和完整参考 `llms-full.en.txt`。组件包继续提供原有的 `llms.txt` 和 `llms-full.txt`。

## 开发

```sh
npm run docs:meta   # 导出 API、示例或主题变更后同步文档与两份 AI 参考
npm run docs:meta:check # 校验生成文件与源码一致
npm run docs:dev    # 启动交互文档站
npm run docs:build  # 生成可部署到任意子路径的 site/dist
npm run docs:preview # 预览已构建的文档站
npm run docs:check-i18n # 构建后验证语言切换、英文页面、搜索和示例
npm run storybook   # 组件开发和预览，工具栏里可以切换深浅色和强调色
npm test            # Storybook 组件测试：交互、键盘、焦点、无障碍检查
npm run check       # 类型检查和 lint（包括禁止任意值、禁止组件里写死文字）
npm run release -- 0.3.0   # 测试、构建，并打带 dist/ 的发布 tag
```

## 尺寸与交互

- Button、IconButton、Input、InputGroup、SearchField、NumberField、Select、Badge、Chip、Switch、Checkbox、Radio、Progress、Tabs 支持 `size="sm" | "md" | "lg"`，默认 md。IconButton 的 default 等同 md。原生输入和选择框仍接受数字 size。
- Button 新增 ghost。传入布尔值 loading 可保持切换前后等宽。加载时自动设置 aria-busy、禁用操作并在文字前显示 Spinner，单传 aria-busy 保留虚线边框。Tabs 默认 segmented，也可用 underline。
- DropdownMenuItem 和 ContextMenuItem 均支持 tone="default" 或 "danger"，DropdownMenuItem 兼容 variant，tone 优先。
- DialogContent、AlertDialogContent、DrawerContent 的 backdrop 默认 opaque，可选 blur 或 transparent。
- Combobox、ListBox、Calendar、RangeCalendar、DatePicker、DateRangePicker 支持 name 和 required。选中值用隐藏字段提交，多选用 FormData.getAll(name) 读取。单日格式为 YYYY-MM-DD，范围为 start..end，如 2026-05-05..2026-05-08。空选择不提交字段。ListBox 可输入名称前缀，Combobox 方向键滚动到活动项。
- Checkbox 和 Radio 的 readOnly 保留焦点。InputOTP 设置 required 后必须填满。TimeField 支持 required，Field 传入的 id 关联小时输入框。
- 容器设置 data-density="compact" 或 "comfortable" 可调整间距，默认每格 4px。阴影用 --shadow-surface、--shadow-overlay、--shadow-dialog。--duration-fast、--duration-normal、--duration-slow 分别为 100、150、220ms，曲线为 --ease-out 和 --ease-in-out。层级使用 --z-dropdown、--z-overlay、--z-dialog、--z-toast。微交互尊重 prefers-reduced-motion。

## 自动验证与文档部署

主分支推送和拉取请求在 Node 24 与 Chromium 下运行检查、组件测试及组件库和文档构建。在仓库 Pages 设置中选择 GitHub Actions 后，main 推送或手动运行 Documentation 工作流会部署 site/dist。
