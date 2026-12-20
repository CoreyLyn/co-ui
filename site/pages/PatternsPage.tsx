import { type ComponentType } from "react";
import {
  PageTitle,
  Badge,
  Button,
  Card,
  Disclosure,
  DisclosureTrigger,
  DisclosureContent,
  Link,
} from "../../src";
import { patterns } from "../data/patterns";
import { catalog } from "../data/catalog";
import { CodeBlock } from "../components/CodeBlock";
const views = import.meta.glob<ComponentType>("../patterns/*.tsx", { eager: true, import: "default" });
const sources = import.meta.glob<string>("../patterns/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
});
export function Recipe({ item }: { item: (typeof patterns)[number] }) {
  const path = "../patterns/" + item.id + ".tsx";
  const View = views[path]!;
  return (
    <Card className="grid min-w-0 gap-3 p-4 md:p-5">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="m-0!">{item.title}</h2>
        <span className="text-md text-fg-muted">{item.name}</span>
      </div>
      <p className="text-md text-fg-muted">{item.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {item.components.map((name) => (
          <Link key={name} href={"#/components/" + catalog.find((c) => c.name === name)!.slug}>
            <Badge variant="muted">{name}</Badge>
          </Link>
        ))}
      </div>
      <div className="min-w-0 rounded-xl bg-surface p-2 md:p-5">
        <Card className="p-3 shadow-surface md:p-5">
          <View />
        </Card>
      </div>
      <Disclosure>
        <DisclosureTrigger>查看 TSX 源码</DisclosureTrigger>
        <DisclosureContent>
          <CodeBlock
            collapsible={false}
            filename={item.id + ".tsx"}
            code={sources[path]!.replaceAll("../../src", "co-ui")}
          />
        </DisclosureContent>
      </Disclosure>
    </Card>
  );
}
export function Patterns({ id }: { id?: string }) {
  const groups = [...new Set(patterns.map((p) => p.group))];
  const filter = groups.find((group) => encodeURIComponent(group) === id) ?? "全部";
  const focused = patterns.find((item) => item.id === id);
  return (
    <>
      <PageTitle>AI Agent 范式</PageTitle>
      <p className="mt-2 text-fg-muted">{patterns.length} 个可交互的工作台配方。所有操作均在本地模拟。</p>
      <div className="my-5 flex flex-wrap gap-2">
        {["全部", ...groups].map((group) => (
          <Button
            key={group}
            size="sm"
            variant={!focused && filter === group ? "primary" : "default"}
            aria-pressed={!focused && filter === group}
            onClick={() => {
              location.hash = group === "全部" ? "#/patterns" : "#/patterns/" + encodeURIComponent(group);
            }}
          >
            {group}
          </Button>
        ))}
      </div>
      <div className="grid gap-6">
        {patterns
          .filter((p) => (focused ? p === focused : filter === "全部" || p.group === filter))
          .map((item) => (
            <Recipe key={item.id} item={item} />
          ))}
      </div>
    </>
  );
}
