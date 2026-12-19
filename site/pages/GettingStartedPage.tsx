import { useState } from "react";
import { PageTitle, ToggleButtonGroup, ToggleButton } from "../../src";
import { install } from "./HomePage";
import { CodeBlock } from "../components/CodeBlock";
import { generateThemeCss, defaults } from "../theme-state";
export function Guide() {
  const [pkg, set] = useState("npm");
  return (
    <>
      <PageTitle>安装与接入</PageTitle>
      <h2>1 · 安装依赖</h2>
      <p>准备 Node.js 24、React 19、React DOM 19、lucide-react 1 和 Tailwind CSS v4。</p>
      <ToggleButtonGroup
        className="my-3"
        aria-label="包管理器"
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
      <h2>2 · 引入主题</h2>
      <p>按样式文件位置调整 @source 路径。</p>
      <CodeBlock
        language="css"
        code={'@import "tailwindcss";\n@import "co-ui/theme.css";\n@source "../node_modules/co-ui/dist";'}
      />
      <h2>3 · 使用组件</h2>
      <CodeBlock
        code={
          'import { Button } from "co-ui";\nexport function Save() {\n  return <Button variant="primary">保存</Button>;\n}'
        }
      />
      <h2>4 · 切换主题</h2>
      <p>设置 light 或 dark，删除属性恢复跟随系统。</p>
      <CodeBlock code={'document.documentElement.dataset.theme = "dark";'} />
      <h2>5 · 自定义强调色</h2>
      <CodeBlock language="css" code={generateThemeCss({ ...defaults, accent: "blue" })} />
    </>
  );
}
