import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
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
  CommandDialog,
  CommandInput,
  CommandList,
  CommandItem,
  CommandEmpty,
  CommandItemTitle,
  CommandItemDescription,
  Toaster,
  cn,
} from "../src";
import { catalog, byGroup } from "./catalog";
import { Home, Index, Detail, Guide, Tokens, accents } from "./pages";
import "./style.css";

const intro = [
  { title: "概览", name: "Home", icon: BookOpen, slug: "" },
  { title: "安装与接入", name: "Getting started", icon: Download, slug: "getting-started" },
  { title: "设计 Token", name: "Tokens", icon: SwatchBook, slug: "tokens" },
  { title: "AI 协作", name: "llms.txt", icon: Bot, slug: "ai" },
  { title: "全部组件", name: "Components", icon: LayoutGrid, slug: "components" },
].map((item) => ({ ...item, group: "入门", href: "#/" + item.slug }));
const pages = [
  ...intro,
  ...catalog.map((item) => ({ ...item, href: "#/components/" + item.slug, icon: null })),
];
const groups = byGroup(pages);
function Navigation({ hash, close }: { hash: string; close?: () => void }) {
  return (
    <nav aria-label="文档导航" className="grid gap-5 px-2 py-3 text-md">
      {Object.entries(groups).map(([group, items]) => (
        <div key={group}>
          <div className="mb-1 px-3 text-sm font-semibold text-fg-muted">{group}</div>
          {items?.map((p) => (
            <a
              key={p.href}
              href={p.href}
              aria-current={p.href === hash ? "page" : undefined}
              onClick={close}
              className={cn(
                "flex h-8 items-center gap-2 rounded-md px-3 hover:bg-hover",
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
function preference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // 禁用存储时仍允许在当前页面切换。
  }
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
  const [menu, showMenu] = useState(false);
  const [search, showSearch] = useState(false);
  const [dark, setDark] = useState(() => {
    const theme = preference("co-ui.theme");
    return theme === "dark" || (theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  });
  const [accent, setAccent] = useState(() => {
    const saved = preference("co-ui.accent");
    return Object.keys(accents).find((name) => name === saved) ?? "梅红 Plum";
  });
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
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = dark ? "dark" : "light";
    for (const [key, value] of Object.entries(accents[accent as keyof typeof accents]))
      root.style.setProperty(key, value);
  }, [dark, accent]);
  useEffect(() => {
    if (previousHash.current !== hash) {
      previousHash.current = hash;
      focusTitle();
    }
    document.title = (pages.find((p) => p.href === hash)?.name ?? "Home") + " · co-ui";
    if (component) document.querySelector("aside a[aria-current]")?.scrollIntoView({ block: "nearest" });
    else document.querySelector("aside [data-slot=scroll-area-viewport]")?.scrollTo(0, 0);
  }, [hash]);
  const component = catalog.find((p) => hash === "#/components/" + p.slug);
  const themeLabel = dark ? "切换浅色" : "切换深色";
  return (
    <TooltipProvider>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-canvas px-3 md:px-6">
        <div className="flex items-center gap-2">
          <IconButton label="打开导航" className="md:hidden" onClick={() => showMenu(true)}>
            <Icon icon={Menu} />
          </IconButton>
          <a href="#/" className="flex items-center gap-2 text-xl font-bold">
            <span className="flex size-7 items-center justify-center rounded-lg bg-accent text-accent-fg">
              <Icon icon={Blocks} />
            </span>
            co-ui
          </a>
          <Badge variant="muted">v0.4.0</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button
            aria-keyshortcuts="Meta+K Control+K"
            className="gap-2 border-line bg-surface px-2 text-md text-fg-muted md:mr-2 md:w-56"
            onClick={() => showSearch(true)}
          >
            <Icon icon={Search} />
            <span className="sr-only md:not-sr-only md:flex-1 md:text-left">搜索文档…</span>
            <Kbd className="hidden md:inline-flex">⌘ K</Kbd>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <IconButton label="切换强调色">
                <span className="size-4 rounded-full bg-accent" />
              </IconButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {Object.entries(accents).map(([name, colors]) => (
                <DropdownMenuItem
                  key={name}
                  onSelect={() => {
                    setAccent(name);
                    savePreference("co-ui.accent", name);
                  }}
                >
                  <span
                    className="size-3 rounded-full"
                    style={{ backgroundColor: colors["--color-accent"] }}
                  />
                  {name}
                  {accent === name && <Icon icon={Check} />}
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
                  setDark(!dark);
                  savePreference("co-ui.theme", dark ? "light" : "dark");
                }}
              >
                <Icon icon={dark ? Sun : Moon} />
              </IconButton>
            </TooltipTrigger>
            <TooltipContent>{themeLabel}</TooltipContent>
          </Tooltip>
          <a
            href="https://github.com/CoreyLyn/co-ui"
            aria-label="GitHub 仓库"
            title="GitHub"
            className="flex size-7 items-center justify-center rounded-md text-fg-muted hover:bg-hover"
          >
            <Icon icon={CodeXml} />
          </a>
        </div>
      </header>
      <aside className="fixed bottom-0 left-0 top-14 hidden w-56 border-r border-line md:block">
        <ScrollArea className="h-full">
          <Navigation hash={hash} />
        </ScrollArea>
      </aside>
      <Drawer open={menu} onOpenChange={showMenu}>
        <DrawerContent onCloseAutoFocus={onCloseAutoFocus} side="left" closeLabel="关闭导航">
          <DrawerHeader>
            <DrawerTitle>co-ui</DrawerTitle>
            <DrawerDescription>文档导航</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <Navigation hash={hash} close={() => {
              leavingDialog.current = true;
              showMenu(false);
            }} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      <main className="md:ml-56">
        <div key={hash} className="mx-auto max-w-256 px-4 py-8 md:px-12">
          {component ? (
            <Detail item={component} />
          ) : hash === "#/tokens" ? (
            <Tokens />
          ) : hash === "#/components" ? (
            <Index />
          ) : hash === "#/getting-started" || hash === "#/ai" ? (
            <Guide ai={hash === "#/ai"} />
          ) : (
            <Home />
          )}
        </div>
      </main>
      <CommandDialog onCloseAutoFocus={onCloseAutoFocus} label="搜索文档" open={search} onOpenChange={showSearch}>
        <CommandInput placeholder="输入组件、中文名或分组…" />
        <CommandList>
          {pages.map((p) => (
            <CommandItem
              key={p.href}
              value={p.name}
              keywords={[p.title, p.group]}
              onSelect={() => {
                leavingDialog.current = true;
                showSearch(false);
                location.hash = p.href;
              }}
            >
              <Icon icon={p.icon ?? Blocks} />
              <CommandItemTitle>{p.name}</CommandItemTitle>
              <CommandItemDescription>{p.title}</CommandItemDescription>
              <span className="text-sm text-fg-muted">{p.group}</span>
            </CommandItem>
          ))}
        </CommandList>
        <CommandEmpty>没有匹配的文档</CommandEmpty>
      </CommandDialog>
      <Toaster label="通知" />
    </TooltipProvider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
