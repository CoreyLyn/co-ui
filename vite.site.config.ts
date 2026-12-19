import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  root: "site",
  base: "./",
  plugins: [tailwind()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: "react", test: /node_modules\/(react|react-dom|scheduler)\// }],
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
