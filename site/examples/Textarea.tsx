import { Textarea } from "../../src";
export default function Example() {
  return (
    <div className="grid gap-3 text-md md:grid-cols-2">
      <label className="grid gap-1">
        备注
        <Textarea rows={2} placeholder="添加备注" />
      </label>
      <label className="grid gap-1">
        只读
        <Textarea rows={2} readOnly value="春季计划" />
      </label>
      <label className="grid gap-1">
        错误 · 内容过短
        <Textarea rows={2} aria-invalid defaultValue="春" />
      </label>
      <label className="grid gap-1">
        禁用
        <Textarea rows={2} disabled defaultValue="归档内容" />
      </label>
    </div>
  );
}
