import {
  Button,
  Icon,
  Input,
  Textarea,
  Select,
  SelectOption,
  Field,
  Form,
  Combobox,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerClose,
  RadioGroup,
  RadioGroupItem,
  DrawerTitle,
  DrawerDescription,
  DatePicker,
  TimeField,
  DateField,
  Card,
  Surface,
  Banner,
  ToggleButton,
  Snippet,
  Meter,
  ProgressCircle,
  BadgeAnchor,
  ScrollShadow,
  CloseButton,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../../src";
import { Plus } from "lucide-react";
import Tasks from "../examples/Table";
import Range from "../examples/DateRangePicker";
import Prefix from "../examples/InputGroup";
export const scenarios: Record<string, Record<string, () => React.ReactNode>> = {
  Button: {
    "尺寸 · 根据操作区域选择高度": () => (
      <>
        {(["sm", "md", "lg"] as const).map((size) => (
          <Button key={size} size={size}>
            {size}
          </Button>
        ))}
      </>
    ),
    "异步操作 · 避免重复提交": () => (
      <>
        <Button loading>保存</Button>
        <Button disabled>不可用</Button>
      </>
    ),
    "图标与链接 · 保留原生导航": () => (
      <>
        <Button>
          <Icon icon={Plus} />
          新建
        </Button>
        <Button asChild variant="ghost">
          <a href="#/components">返回目录</a>
        </Button>
      </>
    ),
  },
  Table: {
    "排序 · 点击列标题切换方向": () => <Tasks selectionMode="none" />,
    "批量操作 · 勾选后标记完成": () => <Tasks selectionMode="multiple" density="compact" stickyHeader />,
    "空态 · 保留列标题": () => <Tasks empty />,
    "加载 · 预留行高": () => <Tasks loading />,
  },
  Input: {
    "前后缀 · 标明金额与单位": () => <Prefix />,
    "校验 · 自动关联错误信息": () => (
      <Field label="邮箱" error="请填写完整地址">
        {(control) => <Input {...control} defaultValue="name@" />}
      </Field>
    ),
    "紧凑尺寸 · 工具栏搜索": () => <Input size="sm" aria-label="筛选" placeholder="筛选条目" />,
  },
  Textarea: {
    "校验 · 提供修正建议": () => (
      <Field label="说明" error="至少输入十个字">
        {(control) => <Textarea {...control} />}
      </Field>
    ),
    "大尺寸 · 撰写长文": () => <Textarea aria-label="正文" rows={4} />,
  },
  Select: {
    "只读与禁用 · 对比焦点行为": () => (
      <>
        <Select readOnly aria-label="只读">
          <SelectOption>每周</SelectOption>
        </Select>
        <Select disabled aria-label="禁用">
          <SelectOption>每天</SelectOption>
        </Select>
      </>
    ),
    "校验 · 提示补充选择": () => (
      <Field label="频率" error="请选择频率">
        {(control) => (
          <Select {...control} size="sm">
            <SelectOption>请选择</SelectOption>
          </Select>
        )}
      </Field>
    ),
  },
  Combobox: {
    "多选 · 保留已选标签并禁用不可用项": () => (
      <Combobox
        aria-label="标签"
        selectionMode="multiple"
        defaultValue={["设计"]}
        clearLabel="清空"
        empty="无结果"
        items={[
          { label: "设计", value: "设计" },
          { label: "开发", value: "开发" },
          { label: "归档", value: "归档", disabled: true },
        ]}
      />
    ),
    "表单 · 提交必填项": () => (
      <Form onSubmit={(e) => e.preventDefault()}>
        <Combobox
          name="team"
          required
          aria-label="团队"
          placeholder="选择团队"
          empty="无结果"
          items={[{ value: "a", label: "设计组" }]}
        />
        <Button type="submit">提交</Button>
      </Form>
    ),
  },
  Dialog: {
    "毛玻璃 · 弱化背景干扰": () => (
      <Dialog>
        <DialogTrigger asChild>
          <Button>预览</Button>
        </DialogTrigger>
        <DialogContent closeLabel="关闭" backdrop="blur">
          <DialogTitle>发布预览</DialogTitle>
          <DialogDescription>即将发布 6 项变更。</DialogDescription>
        </DialogContent>
      </Dialog>
    ),
    "透明遮罩 · 保留背景细节": () => (
      <Dialog>
        <DialogTrigger asChild>
          <Button>说明</Button>
        </DialogTrigger>
        <DialogContent closeLabel="关闭" backdrop="transparent">
          <DialogTitle>快捷键</DialogTitle>
          <DialogDescription>按 Esc 关闭。</DialogDescription>
        </DialogContent>
      </Dialog>
    ),
  },
  Drawer: {
    "左侧 · 浏览目录": () => (
      <Drawer>
        <DrawerTrigger asChild>
          <Button>目录</Button>
        </DrawerTrigger>
        <DrawerContent side="left" backdrop="blur" closeLabel="关闭">
          <DrawerHeader>
            <DrawerTitle>最近访问</DrawerTitle>
            <DrawerDescription>从目录中选择要打开的页面。</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <RadioGroup aria-label="页面" defaultValue="设计规范" className="items-stretch gap-1">
              {["设计规范", "发布计划", "会议记录", "项目归档"].map((page) => (
                <label key={page} className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 hover:bg-hover has-state-checked:bg-selected">
                  <RadioGroupItem value={page} />
                  {page}
                </label>
              ))}
            </RadioGroup>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button>取消</Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button variant="primary">打开</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
    "底部 · 编辑标题": () => (
      <Drawer>
        <DrawerTrigger asChild>
          <Button>编辑</Button>
        </DrawerTrigger>
        <DrawerContent side="bottom" closeLabel="关闭" className="mx-auto max-w-160">
          <DrawerHeader>
            <DrawerTitle>编辑标题</DrawerTitle>
            <DrawerDescription>新标题将显示在目录和搜索结果中。</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <Field label="页面标题">
              {(control) => <Input {...control} className="w-full" defaultValue="设计规范" />}
            </Field>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button>取消</Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button variant="primary">保存</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
  },
  Tabs: {
    "下划线 · 内容分区": () => (
      <Tabs variant="underline" defaultValue="a">
        <TabsList aria-label="分区">
          <TabsTrigger value="a">摘要</TabsTrigger>
          <TabsTrigger value="b">历史</TabsTrigger>
        </TabsList>
        <TabsContent value="a">本周</TabsContent>
        <TabsContent value="b">上周</TabsContent>
      </Tabs>
    ),
    "尺寸 · 适配工具栏": () => (
      <>
        {(["sm", "md", "lg"] as const).map((size) => (
          <Tabs key={size} size={size} defaultValue="a">
            <TabsList aria-label={size}>
              <TabsTrigger value="a">{size}</TabsTrigger>
            </TabsList>
            <TabsContent value="a">摘要</TabsContent>
          </Tabs>
        ))}
      </>
    ),
  },
  DatePicker: {
    "日期范围 · 选择起止日期": () => <Range />,
    "表单 · 校验必填日期": () => (
      <Form onSubmit={(e) => e.preventDefault()}>
        <DatePicker
          name="date"
          required
          aria-label="日期"
          previousMonthLabel="上月"
          nextMonthLabel="下月"
          placeholder="日期"
        />
        <Button type="submit">提交</Button>
      </Form>
    ),
  },
  DateField: {
    "范围 · 限制可录入年份": () => (
      <DateField min="2026-01-01" max="2026-12-31" yearLabel="年" monthLabel="月" dayLabel="日" />
    ),
    "表单 · 分段填写必填日期": () => (
      <Form onSubmit={(e) => e.preventDefault()}>
        <DateField required name="day" yearLabel="年" monthLabel="月" dayLabel="日" />
        <Button type="submit">提交</Button>
      </Form>
    ),
  },
  TimeField: {
    "时间段 · 分别设置起止时刻": () => (
      <>
        <TimeField hourLabel="开始小时" minuteLabel="开始分钟" />
        <TimeField hourLabel="结束小时" minuteLabel="结束分钟" />
      </>
    ),
    "表单 · 校验完整时刻": () => (
      <Form onSubmit={(e) => e.preventDefault()}>
        <TimeField required name="time" hourLabel="小时" minuteLabel="分钟" />
        <Button type="submit">提交</Button>
      </Form>
    ),
  },
  Card: {
    "嵌套 · 分开工作区域": () => (
      <Surface className="p-4">
        <Card>工作区</Card>
      </Surface>
    ),
    "操作 · 提醒保存": () => (
      <Card tone="warning">
        草稿 <Button>保存</Button>
      </Card>
    ),
  },
  Surface: {
    "分层 · 对比不同深度": () => (
      <Surface level="secondary" className="p-4">
        <Surface level="overlay" className="p-3">
          浮层
        </Surface>
      </Surface>
    ),
    "操作 · 聚合按钮": () => (
      <Surface bordered className="p-3">
        <Button>返回</Button>
      </Surface>
    ),
  },
  Banner: {
    "操作 · 提供恢复路径": () => <Banner title="连接中断" actions={<Button>重试</Button>} />,
    "中性 · 一般信息": () => (
      <>
        <Banner tone="default" title="摘要" />
        <Banner tone="muted" title="备注" />
      </>
    ),
  },
  ToggleButton: { "独立开关 · 固定条目": () => <ToggleButton defaultPressed>置顶</ToggleButton> },
  Snippet: {
    "只读 · 隐藏复制操作": () => (
      <Snippet code="npm test" hideCopyButton copyLabel="复制" copiedLabel="已复制" />
    ),
  },
  Form: {
    "校验 · 就地展示错误": () => (
      <Form validationBehavior="aria" onSubmit={(e) => e.preventDefault()}>
        <Field name="email" label="邮箱">
          {(control) => <Input {...control} type="email" name="email" required />}
        </Field>
        <Button type="submit">提交</Button>
      </Form>
    ),
  },
  Meter: { "警戒 · 接近容量上限": () => <Meter aria-label="磁盘" className="w-48" value={96} /> },
  ProgressCircle: { "等待 · 暂无进度估计": () => <ProgressCircle aria-label="等待" /> },
  BadgeAnchor: {
    "状态点 · 未读消息": () => (
      <BadgeAnchor dot badgeLabel="未读">
        <Button>通知</Button>
      </BadgeAnchor>
    ),
  },
  ScrollShadow: {
    "横向 · 保留溢出提示": () => (
      <ScrollShadow className="w-72 max-w-full" orientation="horizontal">
        <div className="flex w-max gap-2 pb-2">
          {["目录", "收藏", "任务", "日历", "最近访问", "共享页面", "归档", "回收站"].map((item) => (
            <span key={item} className="rounded-md bg-selected px-3 py-1.5">{item}</span>
          ))}
        </div>
      </ScrollShadow>
    ),
  },
  CloseButton: { "小尺寸 · 关闭标签": () => <CloseButton size="sm" variant="default" label="关闭标签" /> },
};
