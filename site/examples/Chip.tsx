import { TagGroup, Chip, Button } from "../../src";
import { useState } from "react";
export default function Example() {
  const [visible, set] = useState(true);
  return (
    <TagGroup aria-label="筛选">
      {visible ? (
        <Chip variant="accent" removeLabel="移除设计" onRemove={() => set(false)}>设计</Chip>
      ) : (
        <Button onClick={() => set(true)}>恢复筛选</Button>
      )}
      <Chip>全部</Chip>
      <Chip variant="muted">归档</Chip>
      <Chip variant="info">进行中</Chip>
      <Chip variant="success">已完成</Chip>
      <Chip className="border-warning-line bg-warning-soft">即将到期</Chip>
      <Chip variant="danger">已逾期</Chip>
    </TagGroup>
  );
}
