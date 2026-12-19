import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { Plus } from "lucide-react";
import { settled } from "../.storybook/test-helpers";
import {
  Button,
  IconButton,
  Icon,
  Badge,
  Chip,
  Progress,
  Input,
  SearchField,
  NumberField,
  Select,
  SelectOption,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  Switch,
  Checkbox,
  Radio,
  Combobox,
  ListBox,
  ListBoxOption,
  Calendar,
  RangeCalendar,
  DatePicker,
  DateRangePicker,
  TimeField,
  InputOTP,
  Field,
} from "./index";

export default { title: "Foundations/Review" } satisfies Meta;
const sizes = ["sm", "md", "lg"] as const;
const dark = { theme: "dark" };
const light = { theme: "light" };
const layout = "mx-auto flex max-w-200 flex-col gap-6 p-6";
const row = "flex items-center gap-4";
const items = Array.from({ length: 24 }, (_, i) => ({ label: "记录 " + (i + 1), value: String(i + 1) }));

export const Sizes: StoryObj = {
  globals: light,
  render: () => (
    <main className={layout}>
      <h1 className="text-xl font-semibold">操作与输入</h1>
      {sizes.map((size) => (
        <div key={size} className={row}>
          <strong className="w-8 text-md text-fg-muted">{size.toUpperCase()}</strong>
          <Button size={size} variant="primary" loading={false}>
            保存
          </Button>
          <Button size={size} variant="primary" loading>
            保存
          </Button>
          <Button size={size} variant="ghost">
            取消
          </Button>
          <IconButton label="添加" size={size} variant="default">
            <Icon icon={Plus} />
          </IconButton>
          <Input aria-label="名称" size={size} defaultValue="每周计划" />
          <Select aria-label="范围" size={size}>
            <SelectOption>全部页面</SelectOption>
          </Select>
        </div>
      ))}
      <h2 className="border-t border-line pt-5 text-lg font-semibold">提醒与进度</h2>
      {sizes.map((size, index) => (
        <div key={size} className={row}>
          <strong className="w-8 text-md text-fg-muted">{size.toUpperCase()}</strong>
          <Badge size={size} variant="warning">
            待确认
          </Badge>
          <Chip size={size} variant="warning">
            即将到期
          </Chip>
          <Progress size={size} className="flex-1" aria-label="待确认" tone="warning" value={35 + index * 20} />
          <Progress size={size} className="flex-1" aria-label="已归档" tone="neutral" value={65 - index * 20} />
        </div>
      ))}
    </main>
  ),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole("button", { name: "保存" });
    for (const [i, height] of [26, 30, 36].entries()) {
      const normal = buttons[i * 2]!;
      const busy = buttons[i * 2 + 1]!;
      await expect(busy).toBeDisabled();
      await expect(busy).toHaveAttribute("aria-busy", "true");
      const style = await settled(busy);
      await expect(style.borderStyle).toBe("solid");
      await expect(style.cursor).toBe("progress");
      await expect(style.opacity).toBe("1");
      await expect(busy).toHaveTextContent("保存");
      await expect(busy.offsetWidth).toBe(normal.offsetWidth);
      for (const control of [
        normal,
        busy,
        canvas.getAllByRole("textbox")[i]!,
        canvas.getAllByRole("combobox")[i]!,
      ]) {
        await expect(control.offsetHeight).toBe(height);
      }
    }
  },
};
export const SizesDark: StoryObj = { ...Sizes, globals: dark };

export const Surfaces: StoryObj = {
  globals: light,
  render: () => (
    <main className={layout}>
      <h1 className="text-xl font-semibold">页面导航</h1>
      <div className="grid grid-cols-2 gap-6">
        {(["segmented", "underline"] as const).map((variant) => (
          <Tabs variant={variant} key={variant} defaultValue="all">
            <TabsList aria-label={variant}>
              <TabsTrigger value="all">全部页面</TabsTrigger>
              <TabsTrigger value="recent">最近查看</TabsTrigger>
              <TabsTrigger value="saved">已收藏</TabsTrigger>
            </TabsList>
            <TabsContent value="all">全部页面 · 24</TabsContent>
            <TabsContent value="recent">最近查看 · 8</TabsContent>
            <TabsContent value="saved">已收藏 · 3</TabsContent>
          </Tabs>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-6 rounded-xl bg-surface-secondary p-6">
        <div className="rounded-xl bg-surface p-5 shadow-surface">内容卡片</div>
        <div className="rounded-xl bg-overlay p-5 shadow-overlay">浮动面板</div>
        <div className="rounded-xl bg-overlay p-5 shadow-dialog">对话框</div>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="self-start">预览模糊遮罩</Button>
        </DialogTrigger>
        <DialogContent backdrop="blur" closeLabel="关闭" className="top-3/4">
          <DialogTitle>页面预览</DialogTitle>
          <DialogDescription>按 Esc 返回页面列表。</DialogDescription>
        </DialogContent>
      </Dialog>
    </main>
  ),
  play: async ({ canvas, userEvent }) => {
    const tab = canvas.getAllByRole("tab", { name: "最近查看" })[1]!;
    await userEvent.click(tab);
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect((await settled(tab)).borderBottomWidth).toBe("2px");
    await userEvent.click(canvas.getByRole("button", { name: "预览模糊遮罩" }));
    await settled(await screen.findByRole("dialog"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};
export const SurfacesDark: StoryObj = { ...Surfaces, globals: dark };

export const Controls: StoryObj = {
  globals: light,
  render: () => (
    <main className={layout}>
      <h1 className="text-xl font-semibold">选择与筛选</h1>
      <div className="grid grid-cols-2 gap-8">
        <div className="grid grid-cols-4 place-items-center gap-5 rounded-xl bg-surface p-5">
          <span>尺寸</span>
          <span>开关</span>
          <span>多选</span>
          <span>单选</span>
          {sizes.map((size) => (
            <div key={size} className="contents">
              <strong className="text-md text-fg-muted">{size.toUpperCase()}</strong>
              <Switch size={size} aria-label={size} defaultChecked />
              <Checkbox size={size} aria-label={size} defaultChecked />
              <Radio size={size} aria-label={size} defaultChecked />
            </div>
          ))}
          <span>锁定</span>
          <Switch aria-label="锁定" disabled />
          <Checkbox aria-label="只读" readOnly defaultChecked />
          <Radio aria-label="只读" readOnly />
        </div>
        <div className="space-y-3">
          <h2 className="font-medium">查找记录</h2>
          <Combobox aria-label="记录" items={items} empty="无结果" className="w-full" />
        </div>
      </div>
    </main>
  ),
  play: async ({ canvas, userEvent }) => {
    for (const role of ["checkbox", "radio"]) {
      const choice = canvas.getByRole(role, { name: "只读" });
      await userEvent.click(choice);
      await expect(choice).toHaveFocus();
      await expect((choice as HTMLInputElement).checked).toBe(role === "checkbox");
      await userEvent.keyboard(" ");
      await expect((choice as HTMLInputElement).checked).toBe(role === "checkbox");
    }
    const combo = canvas.getByRole("combobox");
    await userEvent.click(combo);
    await userEvent.keyboard("{ArrowDown>14/}");
    const list = canvas.getByRole("listbox");
    await settled(list);
    const active = canvas.getByRole("option", { name: "记录 15" });
    await expect(combo).toHaveAttribute("aria-activedescendant", active.id);
    await expect(list.scrollTop).toBeGreaterThan(0);
    await expect(active.getBoundingClientRect().bottom).toBeLessThanOrEqual(list.getBoundingClientRect().bottom);
  },
};
export const ControlsDark: StoryObj = { ...Controls, globals: dark };

const day = "2026-05-05";
const range = { start: day, end: "2026-05-08" };
const dates = { previousMonthLabel: "上月", nextMonthLabel: "下月", today: day };
export const Submission: StoryObj = {
  render: () => (
    <form aria-label="编辑" className="flex flex-wrap items-start gap-5">
      <Calendar {...dates} name="day" required defaultValue={day} />
      <RangeCalendar {...dates} name="period" required defaultValue={range} />
      <DatePicker {...dates} aria-label="日期" placeholder="选择" name="date" required defaultValue={day} />
      <DateRangePicker
        {...dates}
        aria-label="区间"
        placeholder="选择"
        name="range"
        required
        defaultValue={range}
      />
      <ListBox name="tags" required aria-label="标签" selectionMode="multiple" defaultValue={["a"]}>
        <ListBoxOption value="a">Alpha</ListBoxOption>
        <ListBoxOption value="b" disabled>
          Beta
        </ListBoxOption>
        <ListBoxOption value="c">Blue</ListBoxOption>
      </ListBox>
      <Combobox name="records" aria-label="记录" selectionMode="multiple" required items={items} empty="无结果" />
      <Field label="时间">
        {(control) => (
          <TimeField {...control} name="time" required hourLabel="时" minuteLabel="分" defaultValue="09:30" />
        )}
      </Field>
      <InputOTP aria-label="验证码" name="code" required length={4} defaultValue="012" />
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    const form = canvas.getByRole("form") as HTMLFormElement;
    const otp = canvas.getByRole("textbox");
    await expect(otp).toBeInvalid();
    await userEvent.click(canvas.getByText("时间"));
    await expect(canvas.getByRole("spinbutton", { name: "时" })).toHaveFocus();
    otp.focus();
    await userEvent.keyboard("{End}3");
    await expect(otp).toBeValid();
    await expect(form.checkValidity()).toBe(false);
    await userEvent.click(canvas.getByRole("combobox"));
    await userEvent.keyboard("{Enter}{ArrowDown}{Enter}{Escape}");
    canvas.getByRole("listbox", { name: "标签" }).focus();
    await userEvent.keyboard("bl");
    await expect(canvas.getByRole("option", { name: "Blue" })).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(form.checkValidity()).toBe(true);
    const data = new FormData(form);
    await expect(data.getAll("tags")).toEqual(["a", "c"]);
    await expect(data.getAll("records")).toEqual(["1", "2"]);
    for (const key of ["day", "date"]) await expect(data.get(key)).toBe(day);
    for (const key of ["period", "range"]) await expect(data.get(key)).toBe(day + ".." + range.end);
    await expect(data.get("time")).toBe("09:30");
    await expect(data.get("code")).toBe("0123");
  },
};

export const DensityAndCompatibility: StoryObj = {
  render: () => (
    <div className="grid gap-3">
      <div data-density="compact">
        <Button>紧凑</Button>
      </div>
      <div data-density="comfortable">
        <Button>宽松</Button>
      </div>
      <div className={row}>
        <IconButton size="default" label="旧尺寸">
          <Icon icon={Plus} />
        </IconButton>
        <IconButton size="md" label="中尺寸">
          <Icon icon={Plus} />
        </IconButton>
        <Button aria-busy>同步</Button>
        <Button asChild loading>
          <a href="#details">详情</a>
        </Button>
      </div>
      {sizes.map((size) => (
        <div key={size} className={row}>
          <SearchField size={size} aria-label={size} clearLabel="清空" defaultValue="关键字" />
          <NumberField size={size} aria-label={size} incrementLabel="增加" decrementLabel="减少" />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    await expect(button("紧凑").offsetHeight).toBeLessThan(30);
    await expect(button("宽松").offsetHeight).toBeGreaterThan(30);
    await expect(button("旧尺寸").offsetHeight).toBe(button("中尺寸").offsetHeight);
    await expect(button("同步")).toBeEnabled();
    const link = canvas.getByRole("link");
    const before = window.location.href;
    await userEvent.click(link);
    await expect(window.location.href).toBe(before);
    for (const role of ["searchbox", "spinbutton"]) {
      const heights = canvas.getAllByRole(role).map((el) => el.offsetHeight);
      await expect(heights).toEqual([24, 28, 34]);
    }
  },
};
