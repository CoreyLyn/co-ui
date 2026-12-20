import { CodeBlock } from "../../src";
export default function Example() {
  return (
    <CodeBlock
      filename="settings.ts"
      language="TypeScript"
      showLineNumbers
      highlightLines={[2, 3]}
      copyLabel="复制代码"
      copiedLabel="已复制"
      code={`export const settings = {
  cache: true,
  limit: 20,
  delay: 250,
}`}
    />
  );
}
