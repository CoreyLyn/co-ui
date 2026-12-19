import { Button, Form, Input } from "../../src";
export default function Example() {
  return (
    <Form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
      <Input aria-label="名称" name="name" required placeholder="名称" />
      <Button type="submit">提交</Button>
    </Form>
  );
}
