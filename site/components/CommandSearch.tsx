import { t, translate, english } from "../i18n";
import { useState } from "react";
import { Search, Blocks, type LucideIcon, SwatchBook } from "lucide-react";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandItem,
  CommandItemTitle,
  CommandItemDescription,
  CloseButton,
  Icon,
  Kbd,
  KbdGroup,
} from "../../src";
import { api, tokens } from "../data/generated-api";
export function keywords(name: string) {
  return [
    {
      FileDropzone: t("上传 拖放 附件 AttachmentList AttachmentItem"),
      Sparkline: t("趋势 迷你图"),
      SpanWaterfall: t("Trace 时间轴 耗时"),
      Dialog: t("模态 弹窗"),
      Snippet: t("复制"),
      Table: t("DataTable 数据表"),
      Checkbox: t("indeterminate 半选"),
      Progress: t("indeterminate 不确定"),
      ProgressCircle: t("indeterminate 不确定"),
      ToggleButton: "ToggleButtonGroup",
    }[name],
    ...(api[name]?.flatMap((part) => [part.name, ...part.props.map((p) => p.name)]) ?? []),
  ].join(" ");
}
type Page = {
  name: string;
  title: string;
  href: string;
  group: string;
  icon: LucideIcon | null;
  description?: string;
};
export function CommandSearch({
  pages,
  go,
  close,
  onCloseAutoFocus,
}: {
  pages: Page[];
  go: (href: string) => void;
  close: () => void;
  onCloseAutoFocus: (e: Event) => void;
}) {
  const [query, set] = useState("");
  const matches = pages.filter((p) =>
    [p.name, p.title, p.group, p.description ?? "", keywords(p.name)]
      .map(translate)
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const groups: Record<string, Page[]> = {
    [t("指南与页面")]: matches.filter((p) => p.icon),
    [t("组件与 Props")]: matches.filter((p) => !p.icon),
    [t("设计 Token")]: Object.keys(tokens)
      .filter((k) => /^--(color|shadow|radius|density)/.test(k) && k.includes(query.trim().toLowerCase()))
      .map((name) => ({ name, title: t("复制变量"), icon: SwatchBook, href: "#/tokens", group: "Token" })),
  };
  const count = Object.values(groups).flat().length;
  return (
    <CommandDialog
      open
      onOpenChange={(v) => {
        if (!v) close();
      }}
      onCloseAutoFocus={onCloseAutoFocus}
      shouldFilter={false}
      label={t("搜索文档")}
    >
      <div className="flex items-center gap-2 border-b border-line px-4">
        <Icon icon={Search} />
        <CommandInput
          value={query}
          onValueChange={set}
          placeholder={t("搜索组件、属性或 Token…")}
          className="min-w-0 border-0 px-1"
        />
        {query && (
          <CloseButton
            label={t("清空搜索")}
            onClick={() => {
              set("");
              document
                .querySelector<HTMLInputElement>(
                  "[data-slot=command-input]:focus-within, [data-slot=command-dialog] input",
                )
                ?.focus();
            }}
          />
        )}
      </div>
      <CommandList>
        {Object.entries(groups).map(
          ([title, items]) =>
            items.length > 0 && (
              <div key={title} role="group" aria-label={title}>
                <div aria-hidden className="px-3 py-2 text-sm text-fg-muted">
                  {title}
                </div>
                {items.map((p) => (
                  <CommandItem
                    key={p.name}
                    value={p.name}
                    onSelect={() => {
                      if (p.group === "Token")
                        (navigator.clipboard?.writeText(p.name) ?? Promise.reject()).catch(() =>
                          window.prompt(t("复制变量"), p.name),
                        );
                      go(p.href);
                    }}
                  >
                    {p.name.startsWith("--color") ? (
                      <span
                        className="size-4 rounded-sm border border-border"
                        style={{ background: "var(" + p.name + ")" }}
                      />
                    ) : (
                      <Icon icon={p.icon ?? Blocks} />
                    )}
                    <CommandItemTitle>{p.name}</CommandItemTitle>
                    <CommandItemDescription>{translate(p.title)}</CommandItemDescription>
                  </CommandItem>
                ))}
              </div>
            ),
        )}
      </CommandList>
      {!count && <p className="p-4">{t("没有匹配的文档")}</p>}
      <div className="flex items-center justify-between border-t border-line bg-surface px-3 py-2 text-xs text-fg-muted">
        <span>
          <KbdGroup>
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
          </KbdGroup>{" "}
          {t("导航 ·")} <Kbd>↵</Kbd> {t("打开 ·")} <Kbd>Esc</Kbd> {t("关闭")}
        </span>
        {count} {english && count === 1 ? "result" : t("项")}
      </div>
    </CommandDialog>
  );
}
