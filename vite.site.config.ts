import { readFileSync, writeFileSync } from "node:fs";
import { docsExamples } from "./scripts/docs-examples.ts";
import { references } from "./scripts/docs-references.ts";
import { api, anatomy, tokens } from "./site/data/generated-api.ts";
import pkg from "./package.json" with { type: "json" };
import type { Plugin } from "vite";

function copyLlmsFiles(): Plugin {
  const { brief, full } = references({ api, anatomy, tokens, version: pkg.version }, true);
  const files = new Map([
    ["llms.txt", readFileSync("llms.txt", "utf8")],
    ["llms-full.txt", readFileSync("llms-full.txt", "utf8")],
    ["llms.en.txt", brief],
    ["llms-full.en.txt", full],
  ]);
  return {
    name: "docs-references",
    closeBundle() {
      for (const [file, data] of files) writeFileSync("site/dist/" + file, data);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = req.url?.slice(1);
        if (!file || !files.has(file)) return next();
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end(files.get(file));
      });
    },
  };
}
import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  root: "site",
  base: "./",
  plugins: [tailwind(), docsExamples(), copyLlmsFiles()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "api", test: /generated-api/ },
            { name: "primitives", test: /node_modules\/(radix-ui|@radix-ui|cmdk|sonner)/ },
            { name: "react", test: /node_modules\/(react|react-dom|scheduler)\// },
          ],
        },
      },
      onwarn(warning, warn) {
        // 纯浏览器站点无需保留依赖的服务端组件边界。
        if (warning.code === "MODULE_LEVEL_DIRECTIVE" && warning.message.includes("use client")) return;
        warn(warning);
      },
    },
  },
});
