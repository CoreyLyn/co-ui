import type { Preview } from "@storybook/react-vite";
import { applyAccent, type AccentName } from "./accents";
import "./storybook.css";

type Theme = "system" | "light" | "dark";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "深浅色",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "system", title: "跟随系统" },
          { value: "light", title: "浅色" },
          { value: "dark", title: "深色" },
        ],
        dynamicTitle: true,
      },
    },
    accent: {
      description: "强调色",
      toolbar: {
        title: "Accent",
        icon: "paintbrush",
        items: [
          { value: "default", title: "默认" },
          { value: "blue", title: "蓝（示例）" },
          { value: "green", title: "绿（示例）" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "system",
    accent: "default",
  },
  decorators: [
    (Story, context) => {
      // 和应用一样作用在 <html> 上，这样 color-scheme 和变量覆盖的效果与真实使用一致。
      const root = document.documentElement;
      const theme = context.globals.theme as Theme;
      if (theme === "system") delete root.dataset.theme;
      else root.dataset.theme = theme;
      applyAccent(root, context.globals.accent as AccentName);
      return <Story />;
    },
  ],
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    a11y: { test: "error" },
    controls: { expanded: true },
  },
};

export default preview;
