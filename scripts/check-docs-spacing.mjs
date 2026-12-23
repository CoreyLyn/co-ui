import { chromium } from "playwright";
import { preview } from "vite";
import { catalog } from "../site/data/catalog.ts";

function scan() {
  const slots = (names) => names.split(" ").map(name => `[data-slot="${name}"]`).join(",");
  const controls = slots("kbd button icon-button badge chip toggle-button") + ",form > *";
  const joined = slots("button-group toggle-button-group input-group tabs-list breadcrumb-list avatar-group");
  const describe = el => el.localName + (el.dataset.slot ? "[" + el.dataset.slot + "]" : "." + el.classList.value);
  const label = el => describe(el) + " " + (el.getAttribute("aria-label") || el.textContent.trim()).slice(0, 45);
  const errors = [];
  const banner = slots("banner");
  const parents = new Set([...globalThis.document.querySelectorAll(controls + "," + banner)].map(el => el.parentElement));
  for (const parent of parents) {
    if (parent.closest(joined)) continue;
    let previous;
    for (const el of parent.children) {
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ||
          ["absolute", "fixed"].includes(globalThis.getComputedStyle(el).position)) continue;
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      if (previous) {
        const a = previous.rect;
        const dx = Math.max(a.left - b.right, b.left - a.right);
        const dy = Math.max(a.top - b.bottom, b.top - a.bottom);
        // 副轴必须有交集，两轴都相交时为重叠。
        const adjacentBanner = el.matches(banner) || previous.el.matches(banner);
        const bothControls = el.matches(controls) && previous.el.matches(controls);
        const gap = dy < 0 && bothControls ? dx : dx < 0 && (bothControls || adjacentBanner) ? dy : Infinity;
        if (gap >= 0 && gap < 2)
          errors.push(`${describe(parent)} | ${label(previous.el)} → ${label(el)} (${dy < 0 ? "横" : "纵"}向 ${gap}px)`);
      }
      previous = { el, rect: b };
    }
  }
  return errors;
}

const server = await preview({ configFile: "vite.site.config.ts", preview: { host: "127.0.0.1", port: 0 } });
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ locale: "zh-CN", viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on("pageerror", error => errors.push(page.url() + " " + error.message));
  const url = server.resolvedUrls.local[0];
  await page.goto(url + "#/");
  const nav = page.locator('nav[aria-label="文档导航"]');
  await nav.waitFor();
  const routes = await nav.locator("a").evaluateAll(links => links.map(a => a.hash));
  for (const path of ["", "getting-started", "tokens", "ai", "components", "patterns", ...catalog.map(c => "components/" + c.slug)]) {
    if (!routes.includes("#/" + path)) throw Error("缺少文档路由 " + path);
  }
  for (const route of routes) {
    await page.goto(url + route);
    await nav.locator(`a[href="${route}"][aria-current="page"]`).waitFor();
    await page.locator("main h1").first().waitFor();
    await page.evaluate(() => globalThis.document.fonts.ready.then(() => true));
    for (const issue of await page.evaluate(scan)) errors.push(route + " " + issue);
  }
  for (const error of errors) console.error(error);
  console.log(`${routes.length} 条路由，${errors.length} 处违规`);
  if (errors.length) process.exitCode = 1;
} finally {
  await browser?.close();
  await server.close();
}
