import { useState, useEffect } from "react";
import { Disclosure, DisclosureTrigger, DisclosureContent, StatusPill, CodeBlock, Button } from "../../src";
export default function ToolArtifact() {
  const [running, run] = useState(false);
  const [preview, show] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => run(false), 1800);
    return () => clearTimeout(timer);
  }, [running]);
  const report = "# 检查报告\n\n扫描 18 个文件，未发现失效引用。";
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <strong>check_links</strong>
        <StatusPill pulse={running} tone={running ? "accent" : "success"}>
          {running ? "运行中" : "已完成"}
        </StatusPill>
        <Button size="sm" className="ml-auto" disabled={running} onClick={() => run(true)}>
          重新运行
        </Button>
      </div>
      <Disclosure>
        <DisclosureTrigger>输入与输出</DisclosureTrigger>
        <DisclosureContent className="flex flex-col gap-3">
          <CodeBlock filename="input.json" code={JSON.stringify({ path: "docs/" })} />
          <CodeBlock filename="output.json" code={running ? "…" : JSON.stringify({ files: 18, broken: 0 })} />
        </DisclosureContent>
      </Disclosure>
      {!running && (
        <div className="grid gap-3 rounded-xl bg-surface p-3">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="mr-auto">report.md</strong>
            <Button size="sm" onClick={() => show(!preview)}>
              {preview ? "收起" : "预览"}
            </Button>
            <Button size="sm" asChild>
              <a download="report.md" href={"data:text/markdown;charset=utf-8," + encodeURIComponent(report)}>
                下载
              </a>
            </Button>
          </div>
          {preview && <CodeBlock code={report} />}
        </div>
      )}
    </div>
  );
}
