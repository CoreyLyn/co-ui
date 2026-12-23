import assert from "node:assert/strict";
import { chromium } from "playwright";
import { preview } from "vite";
import { catalog } from "../site/data/catalog.ts";
import { patterns } from "../site/data/patterns.ts";

const server = await preview({ configFile: "vite.site.config.ts", preview: { host: "127.0.0.1", port: 0 } });
const url = server.resolvedUrls.local[0];
let browser;
try {
  browser = await chromium.launch();
  for (const [locale, expected] of [["en-US", "en"], ["ja-JP", "en"], ["zh", "zh-CN"], ["zh-TW", "zh-CN"]]) {
    const fresh = await browser.newPage({ locale, reducedMotion: "reduce" });
    await fresh.goto(url);
    await fresh.locator("main h1").first().waitFor();
    assert.equal(await fresh.locator("html").getAttribute("lang"), expected, locale);
    const label = expected === "en" ? "Change language" : "切换语言";
    await fresh.getByRole("button", { name: label, exact: true }).waitFor();
    if (locale === "ja-JP") {
      await fresh.getByRole("button", { name: label, exact: true }).click();
      await fresh.getByRole("menuitemcheckbox", { name: "简体中文" }).click();
      await fresh.waitForURL(url + "?lang=zh");
      await fresh.goto(url);
      await fresh.getByRole("button", { name: "切换语言" }).waitFor();
    }
    await fresh.close();
  }

  const page = await browser.newPage({ locale: "zh-CN", reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (error) => errors.push(page.url() + " " + error.message));
  page.setDefaultTimeout(8000);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const language = (name) => page.getByRole("menuitemcheckbox", { name, exact: true });
  const main = page.locator("main");
  const current = async () => page.locator("html").getAttribute("lang");

  await page.goto(url + "#/components/button");
  await button("切换语言").click();
  assert.equal(await current(), "zh-CN");
  assert.equal(await language("简体中文").getAttribute("aria-checked"), "true");
  await language("English").click();
  await button("Change language").waitFor();
  assert.equal(await current(), "en");
  assert.equal(page.url(), url + "?lang=en#/components/button");
  await main.getByText("View code", { exact: true }).first().click();
  await main.locator("pre").filter({ hasText: 'variant="primary">Save changes' }).waitFor();
  await page.goto(url + "#/");
  await button("Change language").waitFor();
  assert.equal(await current(), "en");
  await page.keyboard.press("Control+k");
  await page.getByPlaceholder("Search components, props, or tokens…").fill("modal popup");
  await page.getByRole("option", { name: /Dialog/ }).first().click();
  await page.waitForURL(url + "#/components/dialog");

  const routes = ["", "getting-started", "tokens", "ai", "components", "patterns",
    ...catalog.map((item) => "components/" + item.slug)];
  const nav = page.getByRole("navigation", { name: "Documentation", exact: true });
  for (const route of routes) {
    await page.goto(url + "?lang=en#/" + route);
    await nav.locator(`a[href="#/${route}"][aria-current="page"]`).waitFor();
    await main.locator("h1").first().waitFor();
    if (route === "ai") {
      await main.getByText("Full reference", { exact: true }).waitFor();
      for (const name of ["llms.en.txt", "llms-full.en.txt"]) {
        const response = await page.request.get(url + name);
        assert.equal(response.status(), 200);
        const text = await response.text();
        assert.match(text, /AI agent patterns/);
        assert.doesNotMatch(text, /\p{Script=Han}/u);
      }
    }
    if (route === "patterns")
      assert.equal(await main.getByText("View TSX source", { exact: true }).count(), patterns.length);
    const chinese = await page.evaluate(() => {
      const { document } = globalThis;
      const labels = Array.from(document.querySelectorAll("[aria-label], [placeholder], [title], [alt], input"),
        (el) => [el.ariaLabel, el.placeholder, el.title, el.alt, el.value].join(" "));
      return [document.title, document.body.innerText, ...labels].join("\n").match(/.*\p{Script=Han}.*/gu);
    });
    if (chinese) errors.push(route + " " + chinese.join(", "));
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url + "?lang=en#/components");
  await page.getByRole("searchbox", { name: "Filter components" }).fill("destructive actions");
  await main.getByRole("link", { name: /^Button / }).first().waitFor();
  await button("Open navigation").click();
  await page.getByRole("navigation", { name: "Documentation", exact: true }).waitFor();
  await button("Close navigation").click();
  await button("Change language").click();
  await language("简体中文").click();
  await button("切换语言").waitFor();
  assert.equal(page.url(), url + "?lang=zh#/components");
  assert.equal(await current(), "zh-CN");
  await page.goto(url + "?lang=en#/patterns/ToolArtifact");
  await button("Change language").waitFor();
  await main.getByText("View TSX source", { exact: true }).click();
  await main.locator("pre").filter({ hasText: "export default function ToolArtifact" }).waitFor();
  await button("Change language").click();
  await language("简体中文").click();
  await main.getByText("查看 TSX 源码", { exact: true }).waitFor();
  assert.equal(page.url(), url + "?lang=zh#/patterns/ToolArtifact");
  assert.deepEqual(errors, []);
  console.log(`英文文档 ${routes.length} 个页面，中英文切换、搜索、示例源码与参考文件检查通过`);
} finally {
  await browser?.close();
  await server.close();
}
