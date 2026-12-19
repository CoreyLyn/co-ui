import { Field, Input } from "../../src";
export default function Example() {
  return (
    <Field label="昵称" description="最多 12 个字">
      {(control) => <Input {...control} maxLength={12} />}
    </Field>
  );
}
