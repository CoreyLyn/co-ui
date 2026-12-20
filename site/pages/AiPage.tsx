import { ScrollableTabsList } from "../components/ScrollableTabsList";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Icon,
  PageTitle,
  Card,
  Badge,
  Button,
  Tabs,
  TabsTrigger,
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Banner,
} from "../../src";
import { CopyButton } from "../components/CopyButton";
import { CodeBlock } from "../components/CodeBlock";
const names = ["llms.txt", "llms-full.txt"];
export function Ai() {
  const [files, set] = useState<string[]>([]),
    [error, fail] = useState(false);
  useEffect(() => {
    Promise.all(
      names.map(async (n) => {
        const r = await fetch("./" + n);
        if (!r.ok) throw Error(n);
        return r.text();
      }),
    )
      .then(set)
      .catch(() => fail(true));
  }, []);
  return (
    <>
      <PageTitle>AI 协作</PageTitle>
      <p className="my-4 text-fg-muted">先用精简索引定位组件，再按需读取当前版本的属性、示例和设计令牌。</p>
      {error && <Banner className="mb-3" tone="danger" title="无法读取参考文件" />}
      <div className="grid gap-4 md:grid-cols-2">
        {files.map((file, i) => (
          <Card key={i} className="p-5">
            <strong className="font-mono text-lg">{names[i]}</strong>{" "}
            <Badge variant="accent">{i ? "完整参考" : "精简索引"}</Badge>
            <p className="my-3 text-md text-fg-muted">
              {file.trimEnd().split("\n").length} 行 · {(new Blob([file]).size / 1024).toFixed(1)} KB
            </p>
            <div className="flex flex-wrap gap-2">
              <CopyButton text value={file} label="复制全文" />
              <CopyButton text value={new URL("./" + names[i], location.href).href} label="复制直链" />
              <Button size="sm" asChild variant="ghost">
                <a href={"./" + names[i]}>打开原始文件 <Icon icon={ArrowUpRight} /></a>
              </Button>
            </div>
          </Card>
        ))}
      </div>
      <h2>快速接入</h2>
      <div className="grid gap-3 md:grid-cols-3">
        {Object.entries({
          Cursor: ".cursor/rules/coui.mdc",
          "Claude Code": "CLAUDE.md",
          "Windsurf / 通用 Agent": "AGENTS.md",
        }).map(([title, path], i) => (
          <Card className="grid min-w-0 gap-3 p-4" key={title}>
            <h3>{title}</h3>
            <CodeBlock
              filename={path}
              language="text"
              code={`编写界面前请先阅读\nnode_modules/coui/${names[i === 0 ? 1 : 0]}\n使用 coui 组件和设计令牌。\n禁止任意值工具类。`}
            />
          </Card>
        ))}
      </div>
      <h2>目录预览</h2>
      <Tabs variant="underline" defaultValue={names[0]}>
        <ScrollableTabsList aria-label="文档">
          {names.map((n) => (
            <TabsTrigger key={n} value={n}>
              {n}
            </TabsTrigger>
          ))}
        </ScrollableTabsList>
        {files.map((file, i) => (
          <TabsContent key={i} value={names[i]!}>
            <Accordion type="single" collapsible>
              {file.split(/^## /m).map((part, j) => {
                const [title, ...lines] = part.split("\n");
                return (
                  <AccordionItem key={j} value={String(j)}>
                    <AccordionTrigger>{title}</AccordionTrigger>
                    <AccordionContent>
                      <CodeBlock language="text" code={lines.join("\n")} />
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
