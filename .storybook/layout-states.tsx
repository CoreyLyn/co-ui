import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { settled } from "./test-helpers";
import { Inline, Stack } from "../src/components/stack/stack";

export function layoutStates(Layout: typeof Inline | typeof Stack): StoryObj<typeof Inline> {
  const inline = Layout === Inline;
  return {
    render: () => (
      <div className="grid gap-4">
        <Layout role="group" aria-label="默认"><span>标题</span><span>描述</span></Layout>
        <Layout asChild align="end" justify="between" {...(inline ? { wrap: false } : {})} className="gap-5">
          <section aria-label="自定义"><span>名称</span><span>状态</span></section>
        </Layout>
        {(["none", "xs", "sm", "md", "lg", "xl"] as const).map(gap => (
          <Layout key={gap} gap={gap} role="group" aria-label={gap}>
            <span className="bg-surface p-1">{gap}</span><span className="bg-surface p-1">示例</span>
          </Layout>
        ))}
      </div>
    ),
    play: async ({ canvas }) => {
      const style = await settled(canvas.getByRole("group", { name: "默认" }));
      await expect(style.gap).toBe(inline ? "8px" : "12px");
      await expect(style.flexDirection).toBe(inline ? "row" : "column");
      await expect(style.flexWrap).toBe(inline ? "wrap" : "nowrap");
      const custom = await settled(canvas.getByRole("region", { name: "自定义" }));
      await expect(custom.gap).toBe("20px");
      await expect(custom.flexWrap).toBe("nowrap");
      await expect(custom.alignItems).toMatch(/^(flex|flow)-end$/);
      await expect(custom.justifyContent).toBe("space-between");
      for (const [name, px] of Object.entries({ none: 0, xs: 4, sm: 8, md: 12, lg: 16, xl: 24 })) {
        await expect((await settled(canvas.getByRole("group", { name }))).gap).toBe(px + "px");
      }
    },
  };
}
