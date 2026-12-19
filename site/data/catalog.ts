export const catalog = [
  {
    name: "Button",
    slug: "button",
    title: "按钮",
    description: "触发即时操作。用主按钮突出最重要的动作，危险操作使用独立的警示色。",
    group: "按钮与链接",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["loading", "boolean", "false", "显示等待图标并禁用"],
      ["variant", '"default" | "primary" | "danger" | "ghost"', "default", "操作的视觉层级"],
      ["type", '"button" | "submit" | "reset"', "button", "原生按钮行为"],
      ["disabled", "boolean", "false", "禁用交互"],
      ["asChild", "boolean", "false", "将样式传给唯一子元素"],
      ["onClick", "MouseEventHandler", "—", "点击时执行"],
    ],
  },
  {
    name: "IconButton",
    slug: "icon-button",
    title: "图标按钮",
    description: "在紧凑工具栏中用图标执行操作，并提供读屏名称。",
    group: "按钮与链接",
    props: [
      ["loading", "boolean", "false", "显示等待图标并禁用"],
      ["variant", "ghost | default | primary | danger", "ghost", "按钮外观"],
      ["label", "string", "必填", "按钮名称"],
      ["size", '"default" | "sm" | "md" | "lg"', "md", "default 等同 md"],
      ["nativeTitle", "boolean", "true", "显示原生提示"],
    ],
  },
  {
    name: "ButtonGroup",
    slug: "button-group",
    title: "按钮组",
    description: "将相关操作拼成一个连续的控件。",
    group: "按钮与链接",
    props: [
      ["orientation", '"horizontal" | "vertical"', "horizontal", "排列方向"],
      ["aria-label", "string", "—", "操作组名称"],
    ],
  },
  {
    name: "CloseButton",
    slug: "close-button",
    title: "关闭按钮",
    description: "关闭浮层、提示或标签页。",
    group: "按钮与链接",
    props: [],
  },
  {
    name: "ToggleButton",
    slug: "toggle-button",
    title: "切换按钮",
    description: "切换工具状态或组合为单选、多选工具栏。",
    group: "按钮与链接",
    props: [],
  },
  {
    name: "Link",
    slug: "link",
    title: "链接",
    description: "跳转到页面或文档中的指定位置。",
    group: "按钮与链接",
    props: [
      ["variant", "default | accent | muted", "default", "链接外观"],
      ["href", "string", "—", "目标地址"],
      ["underline", '"hover" | "always" | "none"', "hover", "下划线策略"],
    ],
  },
  {
    name: "Input",
    slug: "input",
    title: "输入框",
    description: "录入单行文本，支持原生表单属性。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["placeholder", "string", "—", "输入提示"],
      ["readOnly", "boolean", "false", "只读模式"],
    ],
  },
  {
    name: "Form",
    slug: "form",
    title: "表单",
    description: "通过原生校验提交数据并显示字段错误。",
    group: "表单与输入",
    props: [],
  },
  {
    name: "InputGroup",
    slug: "input-group",
    title: "输入框组",
    description: "将前后缀、单位与输入区域组合在一起。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["children", "ReactNode", "—", "组合输入和附加区域"],
      ["InputGroupInput.type", "string", "text", "输入类型"],
    ],
  },
  {
    name: "Textarea",
    slug: "textarea",
    title: "多行文本",
    description: "编辑可换行的说明或备注。",
    group: "表单与输入",
    props: [
      ["rows", "number", "—", "可见行数"],
      ["maxLength", "number", "—", "字符限制"],
    ],
  },
  {
    name: "SearchField",
    slug: "search-field",
    title: "搜索框",
    description: "输入关键词并一键清空查询。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["clearLabel", "string", "必填", "清空按钮名称"],
      ["onValueChange", "(value: string) => void", "—", "查询变化"],
    ],
  },
  {
    name: "NumberField",
    slug: "number-field",
    title: "数字输入",
    description: "按指定步长精确增减数值。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["onValueChange", "(value: number) => void", "—", "值变化时调用"],
      ["min", "number", "不限", "下限"],
      ["max", "number", "不限", "上限"],
      ["step", "number", "1", "增减步长"],
      ["incrementLabel", "string", "必填", "增加按钮名称"],
      ["decrementLabel", "string", "必填", "减少按钮名称"],
    ],
  },
  {
    name: "Select",
    slug: "select",
    title: "下拉选择",
    description: "从少量固定选项中选择一项。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["defaultValue", "string", "—", "初始选项"],
      ["readOnly", "boolean", "false", "锁定选择"],
    ],
  },
  {
    name: "Checkbox",
    slug: "checkbox",
    title: "复选框",
    description: "独立切换一个选项的选中状态。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["readOnly", "boolean", "false", "保留焦点并锁定选择"],
      ["defaultChecked", "boolean", "false", "初始选中"],
      ["disabled", "boolean", "false", "禁用"],
    ],
  },
  {
    name: "Radio",
    slug: "radio",
    title: "单选框",
    description: "为同组单选框设置相同的名称，实现互斥选择。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["readOnly", "boolean", "false", "保留焦点并锁定选择"],
      ["name", "string", "—", "互斥组名"],
      ["value", "string", "on", "提交值"],
    ],
  },
  {
    name: "CheckboxGroup",
    slug: "checkbox-group",
    title: "复选框组",
    description: "用字符串数组管理多个选项。",
    group: "表单与输入",
    props: [
      ["defaultValue", "string[]", "[]", "初始选项"],
      ["onValueChange", "(value: string[]) => void", "—", "选项变化"],
    ],
  },
  {
    name: "RadioGroup",
    slug: "radio-group",
    title: "单选组",
    description: "用方向键切换一组互斥选项。",
    group: "表单与输入",
    props: [
      ["defaultValue", "string", "—", "初始选项"],
      ["onValueChange", "(value: string) => void", "—", "选项变化"],
    ],
  },
  {
    name: "Switch",
    slug: "switch",
    title: "开关",
    description: "即时开启或关闭一个设置。",
    group: "表单与输入",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["checked", "boolean", "—", "受控开关"],
      ["onCheckedChange", "(checked: boolean) => void", "—", "状态变化"],
    ],
  },
  {
    name: "Slider",
    slug: "slider",
    title: "滑块",
    description: "拖动滑块或用方向键调整数值。",
    group: "表单与输入",
    props: [
      ["aria-label", "string", "单滑块必填", "单滑块名称，与 thumbLabels 互斥"],
      ["min", "number", "0", "最小值"],
      ["max", "number", "100", "最大值"],
      ["thumbLabels", "readonly [string, string]", "双滑块必填", "两个端点的名称"],
    ],
  },
  {
    name: "Field",
    slug: "field",
    title: "表单字段",
    description: "自动关联标签、控件、说明与错误信息。",
    group: "表单与输入",
    props: [
      ["children", "(control: FieldControlProps) => ReactNode", "必填", "将关联属性传给控件"],
      ["label", "ReactNode", "必填", "字段名称"],
      ["description", "ReactNode", "—", "辅助说明"],
      ["error", "ReactNode", "—", "校验信息"],
    ],
  },
  {
    name: "Fieldset",
    slug: "fieldset",
    title: "字段组",
    description: "用图例为一组相关字段命名。",
    group: "表单与输入",
    props: [
      ["disabled", "boolean", "false", "禁用整组"],
      ["children", "ReactNode", "—", "图例与字段"],
    ],
  },
  {
    name: "InputOTP",
    slug: "input-otp",
    title: "验证码输入",
    description: "按位录入数字字符串，保留前导零。",
    group: "表单与输入",
    props: [
      ["name", "string", "—", "表单字段名"],
      ["required", "boolean", "false", "必须填满所有位"],
      ["onValueChange", "(value: string) => void", "—", "值变化时调用"],
      ["length", "number", "6", "位数"],
      ["defaultValue", "string", "空字符串", "初始验证码"],
    ],
  },
  {
    name: "ListBox",
    slug: "list-box",
    title: "选项列表",
    description: "常驻显示一组可用键盘选择的选项。",
    group: "选择与日期时间",
    props: [
      ["name", "string", "—", "多选提交多个同名值"],
      ["required", "boolean", "false", "原生必填校验"],
      [
        "onValueChange",
        "(value: string | null | string[]) => void",
        "—",
        "单选返回字符串或 null，多选返回数组",
      ],
      ["selectionMode", '"single" | "multiple"', "single", "选择模式"],
      ["ListBoxOption.value", "string", "必填", "选项标识"],
    ],
  },
  {
    name: "Combobox",
    slug: "combobox",
    title: "组合框",
    description: "输入关键词过滤选项，再选择并保存结果。",
    group: "选择与日期时间",
    props: [
      ["name", "string", "—", "多选提交多个同名值"],
      ["required", "boolean", "false", "原生必填校验"],
      ["selectionMode", "single | multiple", "single", "选择模式"],
      ["clearLabel", "string", "—", "传入后显示清除按钮"],
      [
        "onValueChange",
        "(value: string | null | string[]) => void",
        "—",
        "单选返回字符串或 null，多选返回数组",
      ],
      ["items", "readonly ComboboxItem[]", "必填", "选项数据"],
      ["empty", "ReactNode", "必填", "无结果提示"],
      ["onQueryChange", "(query: string) => void", "—", "查询变化"],
    ],
  },
  {
    name: "Calendar",
    slug: "calendar",
    title: "日历",
    description: "在常驻月视图中选择单日，日期使用 YYYY-MM-DD 格式。",
    group: "选择与日期时间",
    props: [
      ["name", "string", "—", "表单字段名"],
      ["required", "boolean", "false", "原生必填校验"],
      ["onValueChange", "(value: string | null) => void", "—", "值变化时调用"],
      ["value", "string | null", "—", "受控选择"],
      ["previousMonthLabel", "string", "必填", "上月按钮名称"],
      ["nextMonthLabel", "string", "必填", "下月按钮名称"],
      ["locale", "string", "en", "日期语言"],
      ["weekStartsOn", "0 | 1", "0", "周日或周一开始"],
    ],
  },
  {
    name: "DateField",
    slug: "date-field",
    title: "日期输入",
    description: "分段录入年、月、日并限制日期范围。",
    group: "选择与日期时间",
    props: [],
  },
  {
    name: "RangeCalendar",
    slug: "range-calendar",
    title: "范围日历",
    description: "依次点选起止日期，在月视图中突出整个区间。",
    group: "选择与日期时间",
    props: [
      ["name", "string", "—", "提交 start..end"],
      ["required", "boolean", "false", "原生必填校验"],
      ["onValueChange", "(value: DateRange | null) => void", "—", "值变化时调用"],
      ["value", "DateRange | null", "—", "受控选择"],
      ["previousMonthLabel", "string", "必填", "上月按钮名称"],
      ["nextMonthLabel", "string", "必填", "下月按钮名称"],
      ["locale", "string", "en", "日期语言"],
      ["weekStartsOn", "0 | 1", "0", "周日或周一开始"],
    ],
  },
  {
    name: "DatePicker",
    slug: "date-picker",
    title: "日期选择器",
    description: "点击字段展开日历，选定日期后收起。",
    group: "选择与日期时间",
    props: [
      ["name", "string", "—", "表单字段名"],
      ["required", "boolean", "false", "原生必填校验"],
      ["clearLabel", "string", "—", "传入后显示清除按钮"],
      ["onValueChange", "(value: string | null) => void", "—", "值变化时调用"],
      ["placeholder", "string", "必填", "未选择日期时的提示"],
      ["aria-label", "string", "必填", "字段名称"],
      ["value", "string | null", "—", "受控选择"],
      ["previousMonthLabel", "string", "必填", "上月按钮名称"],
      ["nextMonthLabel", "string", "必填", "下月按钮名称"],
      ["locale", "string", "en", "日期语言"],
      ["weekStartsOn", "0 | 1", "0", "周日或周一开始"],
    ],
  },
  {
    name: "DateRangePicker",
    slug: "date-range-picker",
    title: "范围日期选择器",
    description: "在弹出日历中依次指定开始和结束日期。",
    group: "选择与日期时间",
    props: [
      ["name", "string", "—", "提交 start..end"],
      ["required", "boolean", "false", "原生必填校验"],
      ["clearLabel", "string", "—", "传入后显示清除按钮"],
      ["onValueChange", "(value: DateRange | null) => void", "—", "值变化时调用"],
      ["placeholder", "string", "必填", "未选择日期时的提示"],
      ["aria-label", "string", "必填", "字段名称"],
      ["value", "DateRange | null", "—", "受控选择"],
      ["previousMonthLabel", "string", "必填", "上月按钮名称"],
      ["nextMonthLabel", "string", "必填", "下月按钮名称"],
      ["locale", "string", "en", "日期语言"],
      ["weekStartsOn", "0 | 1", "0", "周日或周一开始"],
    ],
  },
  {
    name: "TimeField",
    slug: "time-field",
    title: "时间输入",
    description: "分段编辑小时与分钟，输出 HH:mm 字符串。",
    group: "选择与日期时间",
    props: [
      ["name", "string", "—", "表单字段名"],
      ["required", "boolean", "false", "原生必填校验"],
      ["id", "string", "—", "关联小时输入框"],
      ["onValueChange", "(value: string) => void", "—", "值变化时调用"],
      ["hourLabel", "string", "必填", "小时名称"],
      ["minuteLabel", "string", "必填", "分钟名称"],
    ],
  },
  {
    name: "PageHeader",
    slug: "page-header",
    title: "页头",
    description: "组合页面标题与上级导航。",
    group: "导航",
    props: [
      ["children", "ReactNode", "—", "标题与导航"],
      ["PageTitle.asChild", "boolean", "false", "自定义标题层级"],
    ],
  },
  {
    name: "Breadcrumb",
    slug: "breadcrumb",
    title: "面包屑",
    description: "展示当前位置并提供上级入口。",
    group: "导航",
    props: [
      ["aria-label", "string", "必填", "导航名称"],
      ["BreadcrumbLink.href", "string", "—", "上级地址"],
    ],
  },
  {
    name: "Tabs",
    slug: "tabs",
    title: "选项卡",
    description: "在同一空间切换关联内容。",
    group: "导航",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["variant", "segmented | underline", "segmented", "标签样式"],
      ["defaultValue", "string", "—", "初始页签"],
      ["TabsTrigger.value", "string", "必填", "对应面板标识"],
    ],
  },
  {
    name: "Accordion",
    slug: "accordion",
    title: "手风琴",
    description: "组织多个可折叠的内容区块。",
    group: "导航",
    props: [
      ["type", '"single" | "multiple"', "必填", "展开模式"],
      ["collapsible", "boolean", "false", "单选时允许全部收起"],
    ],
  },
  {
    name: "Disclosure",
    slug: "disclosure",
    title: "折叠面板",
    description: "按需展开一段补充说明。",
    group: "导航",
    props: [
      ["open", "boolean", "false", "展开状态"],
      ["onToggle", "ToggleEventHandler", "—", "展开或收起事件"],
    ],
  },
  {
    name: "Pagination",
    slug: "pagination",
    title: "分页",
    description: "在多页数据中定位当前页并跳转。",
    group: "导航",
    props: [
      ["aria-label", "string", "必填", "分页名称"],
      ["PaginationButton.active", "boolean", "false", "标记当前页"],
    ],
  },
  {
    name: "Dialog",
    slug: "dialog",
    title: "对话框",
    description: "在当前任务上方展示需要集中处理的内容。",
    group: "浮层",
    props: [
      ["DialogContent.backdrop", "opaque | blur | transparent", "opaque", "遮罩外观"],
      ["open", "boolean", "—", "受控显示"],
      ["DialogContent.closeLabel", "string", "—", "关闭按钮名称"],
    ],
  },
  {
    name: "AlertDialog",
    slug: "alert-dialog",
    title: "确认对话框",
    description: "在执行高风险操作前明确告知后果。",
    group: "浮层",
    props: [
      ["AlertDialogContent.backdrop", "opaque | blur | transparent", "opaque", "遮罩外观"],
      ["defaultOpen", "boolean", "false", "默认打开"],
      ["onOpenChange", "(open: boolean) => void", "—", "显示变化"],
    ],
  },
  {
    name: "Drawer",
    slug: "drawer",
    title: "抽屉",
    description: "从页面边缘展开详情或辅助操作。",
    group: "浮层",
    props: [
      ["DrawerContent.backdrop", "opaque | blur | transparent", "opaque", "遮罩外观"],
      ["DrawerContent.side", '"left" | "right" | "bottom"', "right", "展开方向"],
      ["DrawerContent.closeLabel", "string", "—", "关闭按钮名称"],
    ],
  },
  {
    name: "Popover",
    slug: "popover",
    title: "弹出面板",
    description: "在触发控件旁呈现短小操作。",
    group: "浮层",
    props: [
      ["open", "boolean", "—", "受控显示"],
      ["PopoverContent.side", "string", "bottom", "定位方向"],
    ],
  },
  {
    name: "Tooltip",
    slug: "tooltip",
    title: "工具提示",
    description: "悬停或聚焦控件时补充简短说明。",
    group: "浮层",
    props: [
      ["TooltipProvider.delayDuration", "number", "—", "等待毫秒数"],
      ["TooltipTrigger.asChild", "boolean", "false", "复用触发元素"],
    ],
  },
  {
    name: "DropdownMenu",
    slug: "dropdown-menu",
    title: "下拉菜单",
    description: "从触发按钮展开操作列表。",
    group: "浮层",
    props: [
      ["DropdownMenuItem.tone", "default | danger", "default", "兼容 variant"],
      ["onOpenChange", "(open: boolean) => void", "—", "展开状态变化"],
      ["DropdownMenuItem.onSelect", "(event: Event) => void", "—", "选中操作"],
    ],
  },
  {
    name: "ContextMenu",
    slug: "context-menu",
    title: "右键菜单",
    description: "右键或长按目标打开关联操作。",
    group: "浮层",
    props: [
      ["ContextMenuItem.tone", "default | danger", "default", "操作语义"],
      ["onOpenChange", "(open: boolean) => void", "—", "展开状态变化"],
      ["ContextMenuItem.disabled", "boolean", "false", "禁用操作"],
    ],
  },
  {
    name: "Command",
    slug: "command",
    title: "命令面板",
    description: "搜索命令并通过方向键和回车执行。",
    group: "浮层",
    props: [
      ["label", "string", "必填", "面板名称"],
      ["shouldFilter", "boolean", "true", "内置过滤"],
    ],
  },
  {
    name: "Toast",
    slug: "toast",
    title: "消息提示",
    description: "在应用根部挂载一次 Toaster，调用 toast 显示短暂反馈。",
    group: "浮层",
    props: [
      ["Toaster.label", "string", "必填", "通知区域名称"],
      ["Toaster.duration", "number", "5000", "显示毫秒数"],
    ],
  },
  {
    name: "Card",
    slug: "card",
    title: "卡片",
    description: "把相关内容和操作收纳在同一容器中。",
    group: "数据与展示",
    props: [
      ["tone", "default | muted | info | success | warning | danger", "default", "语义外观"],
      ["children", "ReactNode", "—", "卡片内容"],
    ],
  },
  {
    name: "Surface",
    slug: "surface",
    title: "表面",
    description: "用背景层级区分内容与嵌套操作区。",
    group: "数据与展示",
    props: [],
  },
  {
    name: "List",
    slug: "list",
    title: "列表",
    description: "按行组织标题、摘要与操作。",
    group: "数据与展示",
    props: [
      ["children", "ReactNode", "—", "列表行"],
      ["ListRowDescription.tone", '"default" | "danger"', "default", "行语义"],
    ],
  },
  {
    name: "Table",
    slug: "table",
    title: "表格",
    description: "用列标题组织可横向比较的数据。",
    group: "数据与展示",
    props: [
      ["children", "ReactNode", "—", "表头和数据行"],
      ["TableHead.scope", "string", "—", "标题关联范围"],
    ],
  },
  {
    name: "Avatar",
    slug: "avatar",
    title: "头像",
    description: "展示成员图片，缺少图片时使用备用文字。",
    group: "数据与展示",
    props: [
      ["size", "sm | md | lg", "md", "头像尺寸"],
      ["src", "string", "—", "图片地址"],
      ["alt", "string", "必填", "图片说明"],
      ["fallback", "ReactNode", "必填", "备用内容"],
    ],
  },
  {
    name: "Badge",
    slug: "badge",
    title: "徽标",
    description: "突出只读计数或状态。",
    group: "数据与展示",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["variant", "default | muted | accent | info | success | warning | danger", "default", "语义外观"],
      ["children", "ReactNode", "—", "徽标内容"],
    ],
  },
  {
    name: "BadgeAnchor",
    slug: "badge-anchor",
    title: "角标",
    description: "为通知入口附加未读数或状态点。",
    group: "数据与展示",
    props: [],
  },
  {
    name: "Chip",
    slug: "chip",
    title: "标签",
    description: "展示可移除的筛选条件。",
    group: "数据与展示",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["variant", "default | muted | accent | info | success | warning | danger", "default", "语义外观"],
      ["onRemove", "() => void", "—", "移除回调"],
      ["removeLabel", "string", "移除时必填", "移除按钮名称"],
    ],
  },
  {
    name: "Kbd",
    slug: "kbd",
    title: "快捷键",
    description: "标记键盘按键和组合键。",
    group: "数据与展示",
    props: [
      ["children", "ReactNode", "—", "按键文字"],
      ["className", "string", "—", "附加样式"],
    ],
  },
  {
    name: "Snippet",
    slug: "snippet",
    title: "命令片段",
    description: "展示可一键复制的命令或配置。",
    group: "数据与展示",
    props: [],
  },
  {
    name: "Code",
    slug: "code",
    title: "行内代码",
    description: "在说明中标记属性名和命令。",
    group: "数据与展示",
    props: [],
  },
  {
    name: "Icon",
    slug: "icon",
    title: "图标",
    description: "使用统一尺寸与线宽渲染图标。",
    group: "数据与展示",
    props: [
      ["icon", "LucideIcon", "必填", "图标组件"],
      ["className", "string", "—", "附加样式"],
    ],
  },
  {
    name: "SectionTitle",
    slug: "section-title",
    title: "分区标题",
    description: "为内容区块提供简短标题。",
    group: "数据与展示",
    props: [
      ["asChild", "boolean", "false", "使用子元素"],
      ["children", "ReactNode", "—", "标题文字"],
    ],
  },
  {
    name: "Separator",
    slug: "separator",
    title: "分隔线",
    description: "用水平或垂直细线分隔内容。",
    group: "数据与展示",
    props: [
      ["orientation", '"horizontal" | "vertical"', "horizontal", "分隔方向"],
      ["decorative", "boolean", "true", "纯装饰用途"],
    ],
  },
  {
    name: "ScrollArea",
    slug: "scroll-area",
    title: "滚动区域",
    description: "限制内容高度并保留键盘滚动能力。",
    group: "数据与展示",
    props: [
      ["viewportProps", "ComponentProps", "—", "视口属性"],
      ["scrollbars", "ReactNode", "ScrollBar", "滚动条"],
    ],
  },
  {
    name: "ScrollShadow",
    slug: "scroll-shadow",
    title: "滚动阴影",
    description: "用边缘渐隐提示列表还有更多内容。",
    group: "数据与展示",
    props: [],
  },
  {
    name: "Banner",
    slug: "banner",
    title: "横幅",
    description: "在内容区持续显示重要提醒。",
    group: "反馈与状态",
    props: [
      ["tone", 'CardProps["tone"]', "warning", "语义外观"],
      ["title", "ReactNode", "—", "提醒标题"],
      ["description", "ReactNode", "—", "详细说明"],
    ],
  },
  {
    name: "EmptyState",
    slug: "empty-state",
    title: "空状态",
    description: "解释列表为空的原因并给出下一步。",
    group: "反馈与状态",
    props: [
      ["tone", 'CardProps["tone"]', "muted", "语义外观"],
      ["actions", "ReactNode", "—", "操作入口"],
    ],
  },
  {
    name: "Spinner",
    slug: "spinner",
    title: "加载指示器",
    description: "提示操作正在进行。",
    group: "反馈与状态",
    props: [
      ["size", '"sm" | "md" | "lg"', "md", "尺寸"],
      ["label", "string", "—", "状态说明"],
    ],
  },
  {
    name: "Progress",
    slug: "progress",
    title: "进度条",
    description: "展示完成比例，省略数值表示进度未知。",
    group: "反馈与状态",
    props: [
      ["size", "sm | md | lg", "md", "控件尺寸"],
      ["value", "number", "—", "当前进度"],
      ["max", "number", "100", "上限"],
      ["tone", "neutral | accent | info | success | warning | danger", "accent", "进度颜色"],
    ],
  },
  {
    name: "ProgressCircle",
    slug: "progress-circle",
    title: "环形进度",
    description: "在紧凑区域显示任务完成比例。",
    group: "反馈与状态",
    props: [],
  },
  {
    name: "Meter",
    slug: "meter",
    title: "用量计",
    description: "展示存储配额与用量警戒区间。",
    group: "反馈与状态",
    props: [],
  },
  {
    name: "Skeleton",
    slug: "skeleton",
    title: "骨架屏",
    description: "在数据加载时保留内容占位。",
    group: "反馈与状态",
    props: [["className", "string", "—", "设置宽度和高度"]],
  },
];

export function byGroup<T extends { group: string }>(items: T[]) {
  const groups: Record<string, T[]> = {};
  for (const item of items) (groups[item.group] ??= []).push(item);
  return groups;
}

export type Entry = (typeof catalog)[number];
export function keyboard(name: string): string[][] {
  const mappings: Record<string, string[][]> = {
    Tabs: [
      ["← →", "切换水平标签页"],
      ["Home End", "转到首项或末项"],
      ["Tab", "进入当前面板"],
    ],
    ToggleButton: [
      ["Enter Space", "切换按下状态"],
      ["← → ↑ ↓", "沿按钮组排列方向移动焦点"],
      ["Home End", "聚焦首项或末项"],
    ],
    Combobox: [
      ["↑ ↓", "展开候选并移动高亮"],
      ["Enter", "确认当前候选"],
      ["Esc", "收起候选列表"],
    ],
    ListBox: [
      ["↑ ↓", "移动焦点"],
      ["Enter Space", "选择当前项"],
      ["字符", "按名称前缀定位"],
    ],
    Command: [
      ["↑ ↓", "移动高亮"],
      ["Enter", "执行当前命令"],
      ["Esc", "关闭命令对话框"],
    ],
    DateField: [
      ["← →", "切换日期段"],
      ["↑ ↓", "递增或递减当前段"],
    ],
    ScrollArea: [
      ["Tab", "聚焦滚动区域"],
      ["↑ ↓", "滚动内容"],
    ],
    ScrollShadow: [
      ["Tab", "聚焦滚动区域"],
      ["↑ ↓ ← →", "沿可滚动方向浏览"],
    ],
    Chip: [["Enter Space", "激活移除按钮（如有）"]],
  };
  if (mappings[name]) return mappings[name];
  if (name === "Calendar" || name === "RangeCalendar")
    return [
      ["← → ↑ ↓", "移动一天或一周"],
      ["Home End", "移动到本周首日或末日"],
      ["PageUp PageDown", "切换月份"],
      ["Enter Space", "选取日期"],
    ];
  if (/^(Dialog|Drawer|AlertDialog|Popover|DropdownMenu|Command|DatePicker|DateRangePicker)$/.test(name))
    return [
      ["Tab", "在可操作项之间移动"],
      ["Esc", "关闭浮层并恢复焦点"],
      ["Enter", "激活当前操作"],
    ];
  if (name === "Table")
    return [
      ["Tab", "移动到排序按钮或行选择框"],
      ["Enter", "切换当前列的排序方向"],
      ["Space", "切换勾选状态"],
    ];
  if (
    /^(Tabs|Combobox|ListBox|RadioGroup|Calendar|RangeCalendar|Slider|Select|DateField|TimeField|NumberField|Radio)$/.test(
      name,
    )
  )
    return [
      ["Tab", "进入或离开控件"],
      ["方向键", "按方向移动焦点或调整当前值"],
    ];
  if (
    /^(Button|IconButton|ToggleButton|CloseButton|ButtonGroup|Accordion|Disclosure|Pagination|Snippet|Form)$/.test(
      name,
    )
  )
    return [
      ["Tab", "移动到下一操作"],
      ["Enter Space", "激活聚焦的按钮"],
    ];
  if (/^(Switch|Checkbox|CheckboxGroup)$/.test(name))
    return [
      ["Tab", "定位控件"],
      ["Space", "切换选中状态"],
    ];
  if (/Input|SearchField|Textarea|Field/.test(name))
    return [
      ["Tab", "依次聚焦可编辑字段"],
      ["← →", "移动光标"],
    ];
  if (/Link|Breadcrumb/.test(name)) return [["Enter", "打开聚焦的链接"]];
  if (name === "Tooltip")
    return [
      ["Tab", "聚焦触发器显示提示"],
      ["Esc", "关闭提示"],
    ];
  if (name === "ContextMenu")
    return [
      ["Shift F10", "打开上下文菜单"],
      ["Esc", "关闭菜单"],
    ];
  return [];
}
