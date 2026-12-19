import { Button } from "../../src";
export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>取消</Button>
      <Button variant="primary">保存修改</Button>
      <Button variant="danger">删除</Button>
      <Button variant="ghost">稍后</Button>
    </div>
  );
}
