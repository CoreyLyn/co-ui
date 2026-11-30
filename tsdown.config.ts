import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: "esm",
  platform: "neutral",
  target: "es2023",
  dts: true,
  // 产物保持可读：应用用 @source 扫描 dist 里的类名字符串。
  minify: false,
  copy: [{ from: "src/theme.css", to: "dist" }],
});
