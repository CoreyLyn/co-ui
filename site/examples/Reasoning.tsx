import { Reasoning, ReasoningTrigger, ReasoningContent } from "../../src";

export default function Example() {
  return (
    <Reasoning streaming defaultOpen meta="2.4s">
      <ReasoningTrigger>整理依据</ReasoningTrigger>
      <ReasoningContent>已按更新时间合并重复记录，保留每条结论的原始引用。</ReasoningContent>
    </Reasoning>
  );
}
