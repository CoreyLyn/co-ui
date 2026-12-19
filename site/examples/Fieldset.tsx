import { Fieldset, FieldsetLegend, FieldsetContent, Field, Input } from "../../src";
export default function Example() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Fieldset>
        <FieldsetLegend>联系信息</FieldsetLegend>
        <FieldsetContent>
          <Field label="姓名">{(control) => <Input {...control} placeholder="输入姓名" />}</Field>
          <Field label="账号（只读）">{(control) => <Input {...control} readOnly value="lin" />}</Field>
          <Field label="邮箱" error="请补全地址">
            {(control) => <Input {...control} type="email" defaultValue="lin@" />}
          </Field>
        </FieldsetContent>
      </Fieldset>
      <Fieldset disabled>
        <FieldsetLegend>备用联系信息（禁用）</FieldsetLegend>
        <FieldsetContent>
          <Field label="联系人">{(control) => <Input {...control} defaultValue="陈" />}</Field>
          <Field label="备用邮箱">{(control) => <Input {...control} defaultValue="chen@example.com" />}</Field>
        </FieldsetContent>
      </Fieldset>
    </div>
  );
}
