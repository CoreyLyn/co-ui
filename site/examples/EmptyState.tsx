import { EmptyState, Link } from "../../src";
export default function Example() {
  return (
    <EmptyState
      title="暂无收藏"
      description="从组件索引开始浏览。"
      actions={<Link href="#/components">浏览组件</Link>}
    />
  );
}
