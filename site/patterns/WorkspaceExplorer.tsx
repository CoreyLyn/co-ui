import { useState } from "react";
import { Files, History, Folder, FileText } from "lucide-react";
import {
  ToolRail,
  IconButton,
  Icon,
  Tree,
  TreeItem,
  CodeBlock,
  TextDiff,
  TerminalStream,
  TerminalStreamLine,
} from "../../src";
const previews: Record<string, React.ReactNode> = {
  "config.ts": (
    <CodeBlock
      code={"export const config = {\n  limit: 32,\n  cache: true\n}"}
      showLineNumbers
      highlightLines={[2]}
      copyLabel="复制"
      copiedLabel="已复制"
    />
  ),
  "notes.md": <TextDiff mode="lines" before="试运行" after="正式启用" />,
  "build.log": (
    <TerminalStream>
      <TerminalStreamLine>$ npm run build</TerminalStreamLine>
      <TerminalStreamLine level="success">✓ 12 modules built</TerminalStreamLine>
    </TerminalStream>
  ),
};
export default function WorkspaceExplorer() {
  const [recent, setRecent] = useState(false);
  const [file, setFile] = useState("config.ts");
  const group = recent ? "最近打开" : "项目文件";
  const names = recent ? ["build.log", "notes.md"] : Object.keys(previews);
  return (
    <div className="flex items-start gap-3">
      <ToolRail aria-label="工作区面板">
        {[Files, History].map((icon, i) => (
          <IconButton
            key={i}
            label={i ? "最近打开" : "项目文件"}
            aria-pressed={recent === !!i}
            variant={recent === !!i ? "primary" : "ghost"}
            onClick={() => {
              setRecent(!!i);
              setFile(i ? "build.log" : "config.ts");
            }}
          >
            <Icon icon={icon} />
          </IconButton>
        ))}
      </ToolRail>
      <div className="grid min-w-0 flex-1 gap-3 md:grid-cols-3">
        <Tree
          key={group}
          aria-label={group}
          selectedKey={file}
          onSelect={(key) => {
            if (key in previews) setFile(key);
          }}
          defaultExpandedKeys={["root"]}
        >
          <TreeItem value="root" label={group} icon={<Icon icon={Folder} />}>
            {names.map((name) => (
              <TreeItem key={name} value={name} label={name} icon={<Icon icon={FileText} />} />
            ))}
          </TreeItem>
        </Tree>
        <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-canvas md:col-span-2">
          <div className="border-b border-line bg-surface px-3 py-2 font-mono text-sm">{file}</div>
          <div className="min-h-28 overflow-auto p-3 wrap-anywhere" aria-live="polite">
            {previews[file]}
          </div>
        </div>
      </div>
    </div>
  );
}
