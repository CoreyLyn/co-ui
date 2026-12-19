import { Input } from "../../src";
export default function Example() {
  return (
    <div className="grid gap-3 text-md md:grid-cols-2">
      <label className="grid gap-1">
        项目名称
        <Input placeholder="输入项目名称" />
      </label>
      <label className="grid gap-1">
        只读
        <Input readOnly value="春季计划" />
      </label>
      <label className="grid gap-1">
        错误 · 内容过短
        <Input aria-invalid defaultValue="春" />
      </label>
      <label className="grid gap-1">
        禁用
        <Input disabled defaultValue="归档内容" />
      </label>
    </div>
  );
}
