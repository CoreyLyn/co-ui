import js from "@eslint/js";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";
import tseslint from "typescript-eslint";

const tailwindSettings = {
  // 带上 theme.css 的入口，lint 才知道哪些类名是设计值生成的。
  entryPoint: ".storybook/storybook.css",
};

/** 会被读屏读出或显示给用户的属性。 */
const textAttributes =
  "aria-label|aria-description|aria-placeholder|aria-roledescription|aria-valuetext|title|placeholder|alt|label";

export default tseslint.config(
  { ignores: ["dist", "site/dist", "storybook-static", "node_modules"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["scripts/**/*.mjs"],
    languageOptions: { globals: { console: "readonly", process: "readonly" } },
  },

  // 所有用到类名的地方：只能用设计值生成的工具类。
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { "better-tailwindcss": betterTailwindcss },
    settings: { "better-tailwindcss": tailwindSettings },
    rules: {
      "better-tailwindcss/no-restricted-classes": [
        "error",
        {
          restrict: [
            {
              pattern: "^.*\\[.*$",
              message: "不要用 Tailwind 任意值 \"$0\"，改用 theme.css 里的设计值；缺少的设计值先加进 theme.css。",
            },
            {
              pattern: "^.*\\(--.*$",
              message: "不要用 Tailwind 任意值 \"$0\"，改用 theme.css 里的设计值生成的工具类。",
            },
          ],
        },
      ],
      "better-tailwindcss/no-unknown-classes": "error",
      "better-tailwindcss/no-conflicting-classes": "error",
      "better-tailwindcss/no-duplicate-classes": "error",
      "better-tailwindcss/no-deprecated-classes": "error",
    },
  },

  // 组件源码：界面文字全部由使用者通过 props 传入。
  {
    files: ["src/components/**/*.tsx"],
    ignores: ["**/*.stories.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXText[value=/\\S/]",
          message: "组件里不写界面文字，改成由 props 传入。",
        },
        {
          selector: "JSXExpressionContainer > :matches(Literal[value=/\\S/], TemplateLiteral)",
          message: "组件里不写界面文字，改成由 props 传入。",
        },
        {
          selector: `JSXAttribute[name.name=/^(${textAttributes})$/] > :matches(Literal, JSXExpressionContainer > Literal, JSXExpressionContainer > TemplateLiteral)`,
          message: "读屏文字、占位文字等也是界面文字，改成由 props 传入。",
        },
      ],
    },
  },
);
