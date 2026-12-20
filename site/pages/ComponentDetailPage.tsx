import { ArrowLeft, ArrowRight } from "lucide-react";
import { patterns } from "../data/patterns";
import { Recipe } from "./PatternsPage";
import type { ReactNode } from "react";
import {
  Icon,
  PageTitle,
  Link,
  Badge,
  Banner,
  Card,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Kbd,
  KbdGroup,
  Disclosure,
  DisclosureTrigger,
  DisclosureContent,
} from "../../src";
import { api, anatomy, demos, type Part } from "../data/generated-api";
import { catalog, keyboard, type Entry } from "../data/catalog";
import { examples } from "./ComponentsIndexPage";
import { scenarios } from "../data/scenarios";
import { Playground } from "../components/PropsPlayground";
import { CodeBlock } from "../components/CodeBlock";
const sources = import.meta.glob<string>("../examples/*.tsx", {
  query: "?raw",
  eager: true,
  import: "default",
});
function demoCode(jsx: string) {
  const alias = { Tasks: "Table", Range: "DateRangePicker", Prefix: "InputGroup" }[
    jsx.match(/^<(\w+)/)?.[1] ?? ""
  ];
  if (alias)
    return `export default function Demo() {
  return ${jsx.replace(/^<\w+/, "<Example")};
}

${sources["../examples/" + alias + ".tsx"]!.replaceAll("../../src", "coui").replace("export default function", "function")}`;
  const tags = [...new Set(Array.from(jsx.matchAll(/<([A-Z]\w*)/g), (m) => m[1]))];
  return (
    (jsx.includes("icon={Plus}") ? 'import { Plus } from "lucide-react";\n' : "") +
    `import { ${tags.join(", ")} } from "coui";\n\n` +
    jsx
  );
}
function Matrix({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  return (
    <Table className="table-fixed">
      <TableHeader>
        <TableRow>
          {headers.map((h) => (
            <TableHead key={h}>{h}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r, i) => (
          <TableRow key={i}>
            {r.map((v, j) => (
              <TableCell key={j}>{v}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
function Props({ part }: { part: Part }) {
  const rows = part.props.map((p) => [
    <span className="font-mono">
      {p.name} {p.required && <Badge variant="danger">必填</Badge>}
    </span>,
    <code className="text-info">{p.type}</code>,
    p.initial,
    p.doc || "—",
  ]);
  return (
    <section className="my-5">
      <h3 className="mb-2">
        {part.name} <Badge variant="muted">{rows.length}</Badge>
      </h3>
      {rows.length ? (
        <>
          <div className="hidden md:block">
            <Matrix headers={["属性", "类型", "默认值", "说明"]} rows={rows} />
          </div>
          <dl className="grid gap-2 wrap-anywhere md:hidden">
            {rows.map(([name, type, initial, doc], i) => (
              <div key={i} className="rounded-lg border border-line p-3">
                <dt>{name}</dt>
                <dd>{type}</dd>
                <dd className="text-sm text-fg-muted">
                  默认 {initial} · {doc}
                </dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <p>无需额外参数。</p>
      )}
    </section>
  );
}
function Scene({ title, code, children }: { title: string; code: string; children: ReactNode }) {
  const [label, body] = title.split(" · ");
  return (
    <Card className="mb-4 min-w-0 overflow-hidden p-4">
      <h3>{label}</h3>
      <p className="mt-1 text-md text-fg-muted">{body}</p>
      <div className="my-4 flex min-h-24 flex-wrap items-center justify-center gap-3 overflow-auto rounded-lg bg-surface p-4">
        {children}
      </div>
      <Disclosure>
        <DisclosureTrigger>查看代码</DisclosureTrigger>
        <DisclosureContent>
          <CodeBlock code={code} />
        </DisclosureContent>
      </Disclosure>
    </Card>
  );
}
export function Detail({ item }: { item: Entry }) {
  const { name } = item,
    path = "../examples/" + name + ".tsx",
    Preview = examples[path]!,
    parts = api[name]!,
    keys = keyboard(name);
  const index = catalog.indexOf(item);
  const slots = parts.flatMap((p) => p.slots.map((s) => [s, p.name, "使用 className 或定位对应部件"]));
  const imports = parts.map((p) => p.name).concat(name === "Toast" ? ["toast"] : []);
  return (
    <>
      <Link href="#/components">全部组件</Link> / {item.group}
      <div className="my-3 flex items-center gap-3">
        <PageTitle>{name}</PageTitle>
        <Badge variant="muted">{item.title}</Badge>
      </div>
      <p className="mb-4 text-fg-muted">{item.description}</p>
      <div className="grid gap-3">
        <CodeBlock filename="导入" code={`import { ${imports.join(", ")} } from "coui";`} />
        {name === "Toast" && <Banner tone="info" title={'在应用根部挂载一次 <Toaster label="通知" />'} />}
      </div>
      <Playground name={name} />
      <h2>使用场景</h2>
      <Scene
        title={
          (name === "Button" ? "操作层级" : name === "Table" ? "发布任务工作台" : "基础用法") +
          " · " +
          item.description
        }
        code={sources[path]!.replaceAll("../../src", "coui")}
      >
        <Preview />
      </Scene>
      {Object.entries(scenarios[name] ?? {}).map(([title, Render]) => (
        <Scene key={title} title={title} code={demoCode(demos[name]![title]!)}>
          <Render />
        </Scene>
      ))}
      {item.group === "工作台" &&
        patterns
          .filter((p) => p.components.includes(name))
          .map((item) => (
            <div key={item.id} className="mb-4">
              <Recipe item={item} />
            </div>
          ))}
      <h2>Anatomy · 结构</h2>
      <CodeBlock code={anatomy[name]!} />
      <h2>data-slot</h2>
      {slots.length ? (
        <Matrix headers={["插槽", "部件", "定制方式"]} rows={slots} />
      ) : (
        <p>此组件未直接声明插槽。</p>
      )}
      <h2>API · Props</h2>
      {parts.map((part) => (
        <Props key={part.name} part={part} />
      ))}
      <h2>Keyboard · 无障碍</h2>
      {keys.length > 0 && (
        <Matrix
          headers={["按键", "行为"]}
          rows={keys.map(([k, v]) => [
            <KbdGroup>
              {k!.split(" ").map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </KbdGroup>,
            v,
          ])}
        />
      )}
      <p className="my-4 text-md text-fg-muted">
        为交互控件提供可访问名称，保留焦点指示。动效尊重 prefers-reduced-motion。
      </p>
      <div className="flex justify-between border-t border-line py-5">
        {[-1, 1].map((n) => {
          const p = catalog[index + n];
          return p ? (
            <Link className="inline-flex items-center gap-1" key={n} href={"#/components/" + p.slug}>
              {n < 0 && <Icon icon={ArrowLeft} />}
              {p.name}
              {n > 0 && <Icon icon={ArrowRight} />}
            </Link>
          ) : (
            <span key={n} />
          );
        })}
      </div>
    </>
  );
}
