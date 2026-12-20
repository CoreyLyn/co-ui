import {
  Timeline,
  TimelineItem,
  Icon,
  TimelineHeader,
  TimelineTitle,
  TimelineMeta,
  TimelineBody,
} from "../../src";
import { CircleCheck } from "lucide-react";
export default function Example() {
  return (
    <Timeline>
      <TimelineItem status="done" icon={<Icon icon={CircleCheck} />} collapsible>
        <TimelineHeader>
          <TimelineTitle>收集资料</TimelineTitle>
          <TimelineMeta>0.8s</TimelineMeta>
        </TimelineHeader>
        <TimelineBody>读取了 12 份文档</TimelineBody>
      </TimelineItem>
      <TimelineItem status="active">
        <TimelineHeader>
          <TimelineTitle>正在核对版本差异</TimelineTitle>
          <TimelineMeta>2.4s</TimelineMeta>
        </TimelineHeader>
        <TimelineBody>逐条比对变更记录与引用来源。</TimelineBody>
      </TimelineItem>
      <TimelineItem>
        <TimelineHeader>
          <TimelineTitle>等待生成摘要</TimelineTitle>
        </TimelineHeader>
      </TimelineItem>
    </Timeline>
  );
}
