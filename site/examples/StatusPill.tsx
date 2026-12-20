import { StatusPill, Icon } from "../../src";
import { Check } from "lucide-react";
export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <StatusPill>排队中</StatusPill>
      <StatusPill tone="accent" pulse meta="2.4s">
        生成中
      </StatusPill>
      <StatusPill tone="info">已同步</StatusPill>
      <StatusPill tone="success" icon={<Icon icon={Check} />}>
        完成
      </StatusPill>
      <StatusPill tone="warning">待确认</StatusPill>
      <StatusPill size="sm" tone="danger">
        失败
      </StatusPill>
    </div>
  );
}
