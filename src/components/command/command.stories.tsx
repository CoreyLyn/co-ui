import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import { rgb } from "../../../.storybook/test-helpers";
import { Button } from "../button/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemDescription,
  CommandItemTitle,
  CommandList,
  CommandShortcut,
} from "./command";

const items = [
  { id: "inbox", title: "Inbox", description: "Pages" },
  { id: "settings", title: "Settings", description: "Pages", shortcut: "⌘ ," },
  { id: "new-note", title: "New note", description: "Commands", shortcut: "⌘ N" },
  { id: "long", title: "A very long title that keeps going until it has to be cut off", description: "With a description that is also far too long to fit" },
];

const meta = {
  title: "Components/Command",
  component: Command,
  args: { label: "Search" },
  parameters: { onSelect: fn() },
} satisfies Meta<typeof Command>;

export default meta;
type Story = StoryObj<typeof meta>;

function Results({ onSelect }: { onSelect?: (value: string) => void }) {
  return (
    <>
      {items.map((item) => (
        <CommandItem key={item.id} value={item.title} onSelect={onSelect}>
          <CommandItemTitle>{item.title}</CommandItemTitle>
          <CommandItemDescription>{item.description}</CommandItemDescription>
          {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
        </CommandItem>
      ))}
    </>
  );
}

function Panel({ onSelect, ...props }: { label: string; onSelect?: (value: string) => void }) {
  return (
    <Command className="w-150 rounded-2xl border border-line" {...props}>
      <CommandInput placeholder="Search pages and commands" />
      <CommandList>
        <Results onSelect={onSelect} />
      </CommandList>
      <CommandEmpty>No matches</CommandEmpty>
    </Command>
  );
}

export const Default: Story = { render: (args) => <Panel label={args.label} /> };

export const AllStates: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Panel label={args.label} />
      <Command label="Empty search" className="w-150 rounded-2xl border border-line">
        <CommandInput placeholder="Search" value="zzz" />
        <CommandList>
          <Results />
        </CommandList>
        <CommandEmpty>No matches</CommandEmpty>
      </Command>
    </div>
  ),
};
export const AllStatesDark: Story = { ...AllStates, globals: { theme: "dark" } };

/** 输入过滤，方向键移动选中项，回车选中；选中项用 selected 设计值标出。 */
export const Keyboard: Story = {
  globals: { theme: "light" },
  render: (args, { parameters }) => <Panel label={args.label} onSelect={parameters.onSelect} />,
  play: async ({ canvas, userEvent, parameters }) => {
    const input = canvas.getByRole("combobox", { name: "Search" });
    await expect(canvas.getByRole("listbox")).toHaveAccessibleName("Search");
    await userEvent.click(input);

    await expect(canvas.getAllByRole("option")).toHaveLength(items.length);
    const first = canvas.getByRole("option", { name: /Inbox/ });
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(getComputedStyle(first).backgroundColor).toBe(rgb("#e9e8e6"));

    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("option", { name: /Settings/ })).toHaveAttribute("aria-selected", "true");
    await expect(first).toHaveAttribute("aria-selected", "false");
    await userEvent.keyboard("{ArrowUp}");
    await expect(first).toHaveAttribute("aria-selected", "true");

    await userEvent.type(input, "new");
    await waitFor(() => expect(canvas.getAllByRole("option")).toHaveLength(1));
    const match = canvas.getByRole("option", { name: /New note/ });
    await expect(match).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(input).toHaveAttribute("aria-activedescendant", match.id));

    await userEvent.keyboard("{Enter}");
    await expect(parameters.onSelect).toHaveBeenCalledTimes(1);
    await expect(parameters.onSelect).toHaveBeenCalledWith("New note");
  },
};

/** 没有匹配的条目时显示传入的文字。 */
export const Empty: Story = {
  render: (args) => <Panel label={args.label} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByText("No matches")).toBeNull();
    await userEvent.type(canvas.getByRole("combobox"), "zzz");
    await expect(await canvas.findByText("No matches")).toBeVisible();
    await expect(canvas.queryAllByRole("option")).toHaveLength(0);
  },
};

/** 结果来自外部搜索：关闭内置过滤，按给出的顺序显示全部条目。 */
export const ExternalResults: Story = {
  render: function Render(args) {
    const [query, setQuery] = useState("");
    const found = items.filter((item) => item.description.toLowerCase().startsWith(query.toLowerCase()));
    return (
      <Command {...args} shouldFilter={false} className="w-150 rounded-2xl border border-line">
        <CommandInput placeholder="Search" value={query} onValueChange={setQuery} />
        <CommandList>
          {found.map((item) => (
            <CommandItem key={item.id} value={item.id}>
              <CommandItemTitle>{item.title}</CommandItemTitle>
            </CommandItem>
          ))}
        </CommandList>
        <CommandEmpty>No matches</CommandEmpty>
      </Command>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "pages");
    await waitFor(() => expect(canvas.getAllByRole("option")).toHaveLength(2));
    await expect(canvas.getAllByRole("option")[0]).toHaveAttribute("aria-selected", "true");
  },
};

function PaletteDemo({ label, onSelect }: { label: string; onSelect?: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open search</Button>
      <CommandDialog label={label} open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search pages and commands" />
        <CommandList>
          <Results
            onSelect={(value) => {
              setOpen(false);
              onSelect?.(value);
            }}
          />
        </CommandList>
        <CommandEmpty>No matches</CommandEmpty>
      </CommandDialog>
    </>
  );
}

export const InDialog: Story = { render: (args) => <PaletteDemo label={args.label} /> };

/** 打开后焦点在搜索框；Esc 关闭，焦点回到打开它的按钮。回车选中后关闭。 */
export const InDialogKeyboard: Story = {
  render: (args, { parameters }) => <PaletteDemo label={args.label} onSelect={parameters.onSelect} />,
  play: async ({ canvas, userEvent, parameters }) => {
    const trigger = canvas.getByRole("button", { name: "Open search" });
    await userEvent.click(trigger);
    await expect(await screen.findByRole("dialog", { name: "Search" })).toBeVisible();
    await expect(screen.getByRole("combobox", { name: "Search" })).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    await userEvent.keyboard("sett{Enter}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(parameters.onSelect).toHaveBeenCalledTimes(1);
    await expect(parameters.onSelect).toHaveBeenCalledWith("Settings");
  },
};

/** 浮层打开时的样子，用于检查遮罩、阴影和深浅色。 */
export const InDialogOpen: Story = {
  render: (args) => (
    <CommandDialog label={args.label} defaultOpen>
      <CommandInput placeholder="Search pages and commands" />
      <CommandList>
        <Results />
      </CommandList>
    </CommandDialog>
  ),
  play: async () => {
    await expect(await screen.findByRole("dialog", { name: "Search" })).toBeVisible();
  },
};
export const InDialogOpenDark: Story = { ...InDialogOpen, globals: { theme: "dark" } };

export const SeparateLabels: Story = {
  render: function SearchDialog() {
    const content = useRef<HTMLDivElement>(null);
    const destination = useRef<HTMLButtonElement>(null);
    return (
      <>
        <Button ref={destination}>Destination</Button>
        <CommandDialog label="Find" inputLabel="Query" listLabel="Matches" defaultOpen
          contentRef={content}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            content.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            destination.current?.focus();
          }}>
          <CommandInput />
          <CommandList><Results /></CommandList>
        </CommandDialog>
      </>
    );
  },
  play: async ({ userEvent }) => {
    await expect(await screen.findByRole("dialog", { name: "Find" })).toHaveFocus();
    await expect(screen.getByRole("combobox", { name: "Query" })).toBeVisible();
    await expect(screen.getByRole("listbox", { name: "Matches" })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.getByRole("button", { name: "Destination" })).toHaveFocus());
  },
};
