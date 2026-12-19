import { Button, toast } from "../../src";
export default function Example() {
  return <Button onClick={() => toast("更改已保存")}>显示提示</Button>;
}
