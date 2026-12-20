import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import StatusPill from "../site/examples/StatusPill";
import Timeline from "../site/examples/Timeline";
import Reasoning from "../site/examples/Reasoning";
import StatCard from "../site/examples/StatCard";
import TextDiff from "../site/examples/TextDiff";
import TerminalStream from "../site/examples/TerminalStream";
import Tree from "../site/examples/Tree";
import Citation from "../site/examples/Citation";
import SourceStack from "../site/examples/SourceStack";
import Composer from "../site/examples/Composer";
import ActionBar from "../site/examples/ActionBar";
import ToolRail from "../site/examples/ToolRail";
export default { title: "Workbench/Overview", parameters: { layout: "fullscreen" } } satisfies Meta;
function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-168 flex-col gap-6 bg-canvas p-8 text-fg">
      <h1 className="border-b border-line pb-3 text-xl font-semibold">{title}</h1>
      {children}
    </main>
  );
}
export const Activity: StoryObj = {
  render: () => (
    <Panel title="执行进度">
      <StatusPill />
      <Timeline />
      <Reasoning />
    </Panel>
  ),
};
export const Changes: StoryObj = {
  render: () => (
    <Panel title="运行概览">
      <StatCard />
      <TextDiff />
    </Panel>
  ),
};
export const Files: StoryObj = {
  render: () => (
    <Panel title="工作目录">
      <Tree />
      <TerminalStream />
    </Panel>
  ),
};
export const Sources: StoryObj = {
  render: () => (
    <Panel title="资料与引用">
      <Citation />
      <div className="flex justify-end gap-2 pb-28">
        <SourceStack />
      </div>
    </Panel>
  ),
};
export const Compose: StoryObj = {
  render: () => (
    <Panel title="编辑与操作">
      <div className="flex items-start gap-4">
        <ToolRail />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <ActionBar />
          <div className="w-full">
            <Composer />
          </div>
        </div>
      </div>
    </Panel>
  ),
};
