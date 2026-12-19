import { Badge } from "../../src";
export default function Example() {
  return (
    <div className="flex gap-2">
      <Badge>12</Badge>
      <Badge variant="accent">新功能</Badge>
      <Badge variant="success">已发布</Badge>
    </div>
  );
}
