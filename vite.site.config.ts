import { copyFileSync, readFileSync } from "node:fs";
import type { Plugin } from "vite";
function copyLlmsFiles(): Plugin {
  const files = ["llms.txt", "llms-full.txt"];
  return {
    name: "docs-references",
    closeBundle() {
      for (const file of files) copyFileSync(file, "site/dist/" + file);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = req.url?.slice(1);
        if (!file || !files.includes(file)) return next();
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end(readFileSync(file));
      });
    },
  };
}
import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  root: "site",
  base: "./",
  plugins: [tailwind(), copyLlmsFiles()],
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
