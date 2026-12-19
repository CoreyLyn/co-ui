import { Fieldset, FieldsetLegend, FieldsetContent, Field, Input } from "../../src";
export default function Example() {
  return (
    <Fieldset>
      <FieldsetLegend>联系信息</FieldsetLegend>
      <FieldsetContent>
        <Field label="邮箱">{(control) => <Input {...control} type="email" />}</Field>
      </FieldsetContent>
    </Fieldset>
  );
}
