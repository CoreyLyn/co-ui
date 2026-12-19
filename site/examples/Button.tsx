import { Button, toast } from "../../src";
export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" onClick={() => toast("已保存")}>
        保存修改
      </Button>
      <Button loading>保存修改</Button>
      <Button variant="ghost" onClick={() => toast("已取消")}>取消</Button>
      <Button variant="danger" onClick={() => toast("已移入回收站")}>
        删除
      </Button>
      <Button disabled>不可用</Button>
    </div>
  );
}
