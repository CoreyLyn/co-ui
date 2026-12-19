import { Banner } from "../../src";
export default function Example() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Banner tone="info" title="正在同步" description="可以继续编辑当前内容。" />
      <Banner tone="success" title="保存成功" description="所有修改已同步。" />
      <Banner tone="warning" title="有未保存的修改" description="离开前请保存当前内容。" />
      <Banner tone="danger" title="同步失败" description="请检查网络后重试。" />
    </div>
  );
}
