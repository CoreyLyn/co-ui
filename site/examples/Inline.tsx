import { Button, Inline } from "../../src";
export default function Example() {
  return (
    <Inline justify="end">
      <Button>取消</Button>
      <Button variant="primary">保存更改</Button>
    </Inline>
  );
}
