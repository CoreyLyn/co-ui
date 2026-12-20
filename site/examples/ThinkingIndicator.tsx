import { ThinkingIndicator } from "../../src";
export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <ThinkingIndicator>正在分析请求</ThinkingIndicator>
      <ThinkingIndicator variant="bars">整理参考资料</ThinkingIndicator>
      <ThinkingIndicator variant="pulse">检查变更</ThinkingIndicator>
      <ThinkingIndicator variant="dots" size="sm">
        准备摘要
      </ThinkingIndicator>
    </div>
  );
}
