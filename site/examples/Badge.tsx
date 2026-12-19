import { Badge } from "../../src";
export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>12</Badge>
      <Badge variant="muted">草稿</Badge>
      <Badge variant="accent">新功能</Badge>
      <Badge variant="info">处理中</Badge>
      <Badge variant="success">已发布</Badge>
      <Badge variant="warning">待确认</Badge>
      <Badge variant="danger">失败</Badge>
    </div>
  );
}
