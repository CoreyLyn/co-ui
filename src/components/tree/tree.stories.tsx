import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Example from "../../../site/examples/Tree";

export default { title: "Components/Tree" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex max-w-144 flex-col items-stretch gap-4">
      <Example />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const item = (name: string) => canvas.getByRole("treeitem", { name });
    item("概览.md").focus();
    for (const [key, name] of [
      ["ArrowLeft", "文档 2"],
      ["ArrowLeft", "文档 2"],
      ["ArrowDown", "资源"],
      ["Home", "文档 2"],
      ["ArrowRight", "文档 2"],
      ["ArrowRight", "概览.md"],
      ["ArrowDown", "笔记.md"],
      ["ArrowUp", "概览.md"],
      ["End", "资源"],
    ] as const) {
      await userEvent.keyboard("{" + key + "}");
      await expect(item(name)).toHaveFocus();
    }
    await userEvent.keyboard("{Enter}");
    await expect(item("资源")).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Home} ");
    await expect(item("文档 2")).toHaveAttribute("aria-selected", "true");
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };

import { Tree, TreeItem } from "./tree";
import { useState } from "react";
export const Controlled: StoryObj = {
  render: function Controlled() {
    const [expanded, setExpanded] = useState<string[]>([]);
    const [selected, setSelected] = useState<string | null>(null);
    return (
      <Tree
        aria-label="页面"
        expandedKeys={expanded}
        onExpandedChange={setExpanded}
        selectedKey={selected}
        onSelect={setSelected}
      >
        <TreeItem value="parent" label="目录">
          <TreeItem value="child" label="正文" />
        </TreeItem>
      </Tree>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const parent = canvas.getByRole("treeitem", { name: "目录" });
    await userEvent.click(parent);
    const child = canvas.getByRole("treeitem", { name: "正文" });
    await userEvent.click(child);
    await expect(child).toHaveAttribute("aria-selected", "true");
    await expect(parent).toHaveAttribute("aria-selected", "false");
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await expect(parent).toHaveFocus();
    await expect(parent).toHaveAttribute("aria-expanded", "false");
  },
};
