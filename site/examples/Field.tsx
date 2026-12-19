import { Field, Input } from "../../src";
export default function Example() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="昵称" description="最多 12 个字">
        {(control) => <Input {...control} maxLength={12} placeholder="输入昵称" />}
      </Field>
      <Field label="账号（只读）">
        {(control) => <Input {...control} readOnly value="lin" />}
      </Field>
      <Field label="邮箱" error="请输入完整邮箱地址">
        {(control) => <Input {...control} type="email" defaultValue="lin@" />}
      </Field>
      <Field label="团队（禁用）">
        {(control) => <Input {...control} disabled defaultValue="设计组" />}
      </Field>
    </div>
  );
}
