import type { StoryObj } from "@storybook/react-vite";
import Segments from "../site/examples/SegmentedControl";
import Preview from "../site/examples/HoverCard";
import Code from "../site/examples/CodeBlock";
import Thinking from "../site/examples/ThinkingIndicator";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Card,
  Reasoning,
  ReasoningTrigger,
  ReasoningContent,
  TextDiff,
} from "./index";
export default { title: "Patterns/Motion" };
export const Selection: StoryObj = {
  render: () => (
    <div className="flex items-start gap-10 p-6">
      <div className="flex w-80 flex-col gap-4">
        <strong>筛选状态</strong>
        <Segments />
      </div>
      <div className="flex w-72 flex-col gap-4">
        <strong>悬停预览</strong>
        <Preview />
      </div>
    </div>
  ),
};
export const Changes: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-6 p-6">
      <Code />
      <TextDiff
        interactive
        mode="lines"
        acceptLabel="接受"
        rejectLabel="拒绝"
        acceptedLabel="已接受"
        rejectedLabel="已拒绝"
        hunks={[
          { id: "cache", before: "cache: false", after: "cache: true", status: "accepted" },
          { id: "limit", before: "limit: 10", after: "limit: 20", status: "rejected" },
          { id: "delay", before: "delay: 500", after: "delay: 250" },
        ]}
      />
    </div>
  ),
};
export const Progress: StoryObj = {
  render: () => (
    <div className="flex items-start gap-10 p-6">
      <div className="flex w-48 flex-col gap-5">
        <strong>处理状态</strong>
        <Thinking />
      </div>
      <div className="flex w-96 flex-col gap-5">
        <Reasoning streaming defaultOpen meta="2.4s">
          <ReasoningTrigger>整理依据</ReasoningTrigger>
          <ReasoningContent>
            <Card className="shadow-surface">已按更新时间合并重复记录。</Card>
          </ReasoningContent>
        </Reasoning>
        <Accordion type="single" collapsible defaultValue="summary">
          <AccordionItem value="summary">
            <AccordionTrigger>变更摘要</AccordionTrigger>
            <AccordionContent>
              <Card className="shadow-surface">保留原始引用，补全缺失的标题。</Card>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="history">
            <AccordionTrigger>历史记录</AccordionTrigger>
            <AccordionContent>暂无其他记录</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  ),
};
