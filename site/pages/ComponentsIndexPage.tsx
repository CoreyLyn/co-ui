import { t, translate, english } from "../i18n";
import { ScrollableTabsList } from "../components/ScrollableTabsList";
import { mini } from "../data/mini-previews";
import { useState } from "react";
import {
  PageTitle,
  Badge,
  SearchField,
  Tabs,
  TabsTrigger,
  TabsContent,
  EmptyState,
  Button,
  Icon,
} from "../../src";
import { ArrowUpRight } from "lucide-react";
import { catalog, byGroup, type Entry } from "../data/catalog";
import { keywords } from "../components/CommandSearch";
import { samples } from "../i18n/samples";
export function Grid({ items }: { items: Entry[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {items.map((item) => {
        const Preview = mini[item.name] ?? samples["../examples/" + item.name + ".tsx"]!.default;
        return (
          <div
            key={item.slug}
            className="group relative min-w-0 overflow-hidden rounded-xl border border-line bg-canvas transition-colors hover:border-accent hover:shadow-surface"
          >
            <div
              inert
              aria-hidden
              className="pointer-events-none flex h-32 select-none items-center justify-center overflow-hidden border-b border-line bg-surface"
            >
              <div
                className="flex shrink-0 items-center justify-center"
                style={{
                  zoom: /Calendar|Fieldset|ListBox|^List$|ScrollArea/.test(item.name) ? 0.41 : 0.9,
                }}
              >
                <Preview />
              </div>
            </div>
            <a href={"#/components/" + item.slug} className="block p-4 after:absolute after:inset-0">
              <div className="flex items-center gap-2 font-semibold">
                {item.name}
                {!english && <Badge variant="muted">{item.title}</Badge>}
                <Icon icon={ArrowUpRight} className="ml-auto text-fg-muted group-hover:text-accent" />
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-fg-muted">{translate(item.description)}</p>
            </a>
          </div>
        );
      })}
    </div>
  );
}
const groups = { 全部: catalog, ...byGroup(catalog) };
export function Index() {
  const [query, set] = useState(""),
    [group, change] = useState("全部");
  const items = (groups[group as keyof typeof groups] ?? catalog).filter((p) =>
    [p.name, p.title, p.description, p.group, keywords(p.name)]
      .map(translate)
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <PageTitle>{t("全部组件")}</PageTitle>
        <Badge variant="muted">{items.length}</Badge>
        <div className="w-full md:ml-auto md:w-64">
          <SearchField
            className="w-full"
            aria-label={t("筛选组件")}
            clearLabel={t("清空筛选")}
            value={query}
            onValueChange={set}
            placeholder={t("按名称、用途或属性筛选…")}
          />
        </div>
      </div>
      <Tabs variant="underline" className="mt-4" value={group} onValueChange={change}>
        <ScrollableTabsList aria-label={t("分类")}>
          {Object.entries(groups).map(([g, list]) => (
            <TabsTrigger key={g} value={g}>
              {translate(g)} · {list.length}
            </TabsTrigger>
          ))}
        </ScrollableTabsList>
        {Object.keys(groups).map((g) => (
          <TabsContent key={g} value={g} className="mt-5">
            {items.length ? (
              <Grid items={items} />
            ) : (
              <EmptyState
                title={t("没有匹配的组件")}
                actions={
                  <Button
                    onClick={() => {
                      set("");
                      change("全部");
                    }}
                  >
                    {t("重置筛选")}
                  </Button>
                }
              />
            )}
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
