import { languages, locale, switchLanguage, t, translate, type Locale } from "./i18n";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Languages,
  PanelsTopLeft,
  Blocks,
  Menu,
  Search,
  Moon,
  Sun,
  BookOpen,
  Download,
  SwatchBook,
  Bot,
  LayoutGrid,
  Check,
  CodeXml,
} from "lucide-react";
import {
  Badge,
  Button,
  Icon,
  IconButton,
  Kbd,
  KbdGroup,
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  ScrollArea,
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerBody,
  DrawerDescription,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  Toaster,
  cn,
} from "../src";
import { catalog, byGroup } from "./data/catalog";
import { version } from "../package.json";
import { Theme, usePreferences, accents } from "./theme-state";
import { keywords, CommandSearch } from "./components/CommandSearch";
import { Home } from "./pages/HomePage";
import { Index } from "./pages/ComponentsIndexPage";
import { Detail } from "./pages/ComponentDetailPage";
import { Guide } from "./pages/GettingStartedPage";
import { Tokens } from "./pages/TokensPage";
import { Ai } from "./pages/AiPage";
import { Patterns } from "./pages/PatternsPage";
import { patterns } from "./data/patterns";
import "./style.css";

const intro = [
  { title: t("概览"), name: "Home", icon: BookOpen, slug: "" },
  { title: t("安装与接入"), name: "Getting started", icon: Download, slug: "getting-started" },
  { title: t("Token 与主题定制"), name: "Tokens", icon: SwatchBook, slug: "tokens" },
  { title: t("AI 协作"), name: "llms.txt", icon: Bot, slug: "ai" },
  { title: t("全部组件"), name: "Components", icon: LayoutGrid, slug: "components" },
  { title: t("AI Agent 范式"), name: "Patterns", icon: PanelsTopLeft, slug: "patterns" },
].map((item) => ({ ...item, group: t("入门"), href: "#/" + item.slug }));
const pages = [
  ...intro,
  ...catalog.map((item) => ({ ...item, href: "#/components/" + item.slug, icon: null })),
];
const searchPages = [
  ...pages,
  ...patterns.map((p) => ({
    ...p,
    group: t("AI Agent 范式"),
    description: [p.group, p.description, p.keywords]
      .map(translate)
      .concat(p.components, p.components.map(keywords))
      .join(" "),
    icon: PanelsTopLeft,
    href: "#/patterns/" + p.id,
  })),
];
const groups = byGroup(pages);
function Navigation({ hash, close }: { hash: string; close?: () => void }) {
  return (
    <nav aria-label={t("文档导航")} className="grid gap-5 px-2 py-3 text-md">
      {Object.entries(groups).map(([group, items]) => (
        <div key={group} className="grid gap-0.5">
          <div className="mb-0.5 px-3 text-sm font-semibold text-fg-muted">{translate(group)}</div>
          {items?.map((p) => (
            <a
              key={p.href}
              href={p.href}
              aria-current={p.href === hash ? "page" : undefined}
              onClick={close}
              className={cn(
                "flex h-8 whitespace-nowrap items-center gap-2 rounded-md px-3 hover:bg-hover",
                p.href === hash && "bg-accent-soft font-medium text-accent-strong hover:bg-accent-soft",
              )}
            >
              {p.icon ? (
                <>
                  <Icon icon={p.icon} />
                  {p.title}
                </>
              ) : (
                p.name
              )}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}
function focusTitle() {
  const title = document.querySelector("main h1");
  if (title instanceof HTMLElement) {
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
}

function App() {
  const [hash, navigate] = useState(location.hash || "#/");
  const activeHash = hash.startsWith("#/patterns/") ? "#/patterns" : hash;
  const [menu, showMenu] = useState(false);
  const [search, showSearch] = useState(false);
  const prefs = usePreferences();
  const {
    dark,
    state: { accent },
    update,
  } = prefs;
  const previousHash = useRef(hash);
  const leavingDialog = useRef(false);
  function onCloseAutoFocus(event: Event) {
    if (leavingDialog.current) {
      leavingDialog.current = false;
      event.preventDefault();
      focusTitle();
    }
  }
  useEffect(() => {
    const route = () => {
      navigate(location.hash || "#/");
      showMenu(false);
      window.scrollTo(0, 0);
    };
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
        showSearch(true);
      }
    };
    window.addEventListener("hashchange", route);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (previousHash.current !== hash) {
      previousHash.current = hash;
      focusTitle();
    }
    const page = pages.find((p) => p.href === activeHash);
    document.title =
      page && page.slug ? (component?.name ?? page.title) + " · coui" : t("coui · 桌面工作台 React 组件库");
    if (component) document.querySelector("aside a[aria-current]")?.scrollIntoView({ block: "nearest" });
    else document.querySelector("aside [data-slot=scroll-area-viewport]")?.scrollTo(0, 0);
  }, [hash, activeHash]);
  const component = catalog.find((p) => hash === "#/components/" + p.slug);
  const themeLabel = dark ? t("切换浅色") : t("切换深色");
  return (
    <Theme value={prefs}>
      <TooltipProvider>
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-canvas px-3 md:px-6">
          <div className="flex items-center gap-2">
            <IconButton label={t("打开导航")} className="md:hidden" onClick={() => showMenu(true)}>
              <Icon icon={Menu} />
            </IconButton>
            <a href="#/" className="flex items-center gap-2 text-xl font-bold">
              <span className="flex size-7 items-center justify-center rounded-lg bg-accent text-accent-fg">
                <Icon icon={Blocks} />
              </span>
              coui
            </a>
            <Badge variant="muted" className="hidden md:inline-flex">v{version}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button
              aria-keyshortcuts="Meta+K Control+K"
              className="gap-2 border-line bg-surface px-2 text-md text-fg-muted md:mr-2 md:w-56"
              onClick={() => showSearch(true)}
            >
              <Icon icon={Search} />
              <span className="sr-only md:not-sr-only md:flex-1 md:text-left">{t("搜索文档…")}</span>
              <KbdGroup className="hidden md:inline-flex">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <IconButton label={t("切换语言")}>
                  <Icon icon={Languages} />
                </IconButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {(Object.keys(languages) as Locale[]).map((id) => (
                  <DropdownMenuCheckboxItem
                    key={id}
                    lang={id}
                    checked={id === locale}
                    onSelect={() => switchLanguage(id)}
                  >
                    {languages[id]}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <IconButton label={t("切换强调色")}>
                  <span className="size-4 rounded-full bg-accent" />
                </IconButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {Object.entries(accents).map(([id, [name, light, night]]) => (
                  <DropdownMenuItem key={id} onSelect={() => update({ accent: id })}>
                    <span className="size-3 rounded-full" style={{ background: dark ? night : light }} />
                    {name}
                    {id === accent && <Icon icon={Check} />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Tooltip>
              <TooltipTrigger asChild>
                <IconButton
                  label={themeLabel}
                  nativeTitle={false}
                  onClick={() => {
                    update({ theme: dark ? "light" : "dark" });
                  }}
                >
                  <Icon icon={dark ? Sun : Moon} />
                </IconButton>
              </TooltipTrigger>
              <TooltipContent>{themeLabel}</TooltipContent>
            </Tooltip>
            <a
              href="https://github.com/CoreyLyn/co-ui"
              aria-label={t("GitHub 仓库")}
              title="GitHub"
              className="flex size-7 items-center justify-center rounded-md text-fg-muted hover:bg-hover"
            >
              <Icon icon={CodeXml} />
            </a>
          </div>
        </header>
        <aside className="fixed bottom-0 left-0 top-14 hidden w-56 border-r border-line md:block">
          <ScrollArea className="h-full">
            <Navigation hash={activeHash} />
          </ScrollArea>
        </aside>
        <Drawer open={menu} onOpenChange={showMenu}>
          <DrawerContent onCloseAutoFocus={onCloseAutoFocus} side="left" closeLabel={t("关闭导航")}>
            <DrawerHeader>
              <DrawerTitle>coui</DrawerTitle>
              <DrawerDescription>{t("文档导航")}</DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <Navigation
                hash={activeHash}
                close={() => {
                  leavingDialog.current = true;
                  showMenu(false);
                }}
              />
            </DrawerBody>
          </DrawerContent>
        </Drawer>
        <main className="md:ml-56">
          <div key={hash} className="mx-auto max-w-256 px-4 py-8 md:px-12">
            {component ? (
              <Detail item={component} />
            ) : activeHash === "#/patterns" ? (
              <Patterns id={hash.split("/")[2]} />
            ) : hash === "#/tokens" ? (
              <Tokens />
            ) : hash === "#/components" ? (
              <Index />
            ) : hash === "#/getting-started" || hash === "#/ai" ? (
              hash === "#/ai" ? (
                <Ai />
              ) : (
                <Guide />
              )
            ) : (
              <Home />
            )}
          </div>
        </main>
        {search && (
          <CommandSearch
            pages={searchPages}
            go={(href) => {
              leavingDialog.current = true;
              showSearch(false);
              location.hash = href;
            }}
            close={() => showSearch(false)}
            onCloseAutoFocus={onCloseAutoFocus}
          />
        )}
        <Toaster label={t("通知")} />
      </TooltipProvider>
    </Theme>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
