import { EmptyState, Button } from "../../src";
export default function Example() {
  return (
    <EmptyState
      title="暂无收藏"
      description="从组件索引开始浏览。"
      actions={
        <Button variant="primary" onClick={() => location.assign("#/components")}>
          浏览组件
        </Button>
      }
    />
  );
}
