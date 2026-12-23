import { t } from "../i18n";
import { useState } from "react";
import { PageTitle, ToggleButtonGroup, ToggleButton } from "../../src";
import { install } from "./HomePage";
import { CodeBlock } from "../components/CodeBlock";
import { generateThemeCss, defaults } from "../theme-state";
export function Guide() {
  const [pkg, set] = useState("npm");
  return (
    <>
      <PageTitle>{t("安装与接入")}</PageTitle>
      <h2>{t("1 · 安装依赖")}</h2>
      <p>{t("准备 Node.js 24、React 19、React DOM 19、lucide-react 1 和 Tailwind CSS v4。")}</p>
      <ToggleButtonGroup
        className="my-3"
        aria-label={t("包管理器")}
        allowEmpty={false}
        value={pkg}
        onValueChange={(v) => v && set(v)}
      >
        {["npm", "pnpm", "bun"].map((n) => (
          <ToggleButton key={n} value={n}>
            {n}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <CodeBlock
        language="bash"
        code={pkg === "npm" ? install : install.replace("npm install", pkg + " add")}
      />
      <h2>{t("2 · 引入主题")}</h2>
      <p>{t("按样式文件位置调整 @source 路径。")}</p>
      <CodeBlock
        language="css"
        code={'@import "tailwindcss";\n@import "coui/theme.css";\n@source "../node_modules/coui/dist";'}
      />
      <h2>{t("3 · 使用组件")}</h2>
      <CodeBlock
        code={`import { Button } from "coui";
export function Save() {
  return <Button variant="primary">${t("保存")}</Button>;
}`}
      />
      <h2>{t("4 · 切换主题")}</h2>
      <p>{t("设置 light 或 dark，删除属性恢复跟随系统。")}</p>
      <CodeBlock code={'document.documentElement.dataset.theme = "dark";'} />
      <h2>{t("5 · 自定义强调色")}</h2>
      <CodeBlock language="css" code={generateThemeCss({ ...defaults, accent: "blue" })} />
    </>
  );
}
