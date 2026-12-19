import { expectFocusRing } from "../../../.storybook/test-helpers";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";

export default { title: "Components/Tabs" } satisfies Meta;
export const AllStates: StoryObj = {
  render: function Example() {
    return (
      <Tabs defaultValue="all" className="mx-auto mt-8 max-w-120">
        <TabsList aria-label="页面范围">
          <TabsTrigger value="all">全部页面</TabsTrigger>
          <TabsTrigger value="saved">收藏</TabsTrigger>
          <TabsTrigger disabled value="archive">
            归档
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="rounded-xl border border-line p-4">
          <h3 className="font-semibold">最近更新</h3>
          <p className="mt-2 text-md text-fg-muted">本周计划 · 会议纪要 · 阅读清单</p>
        </TabsContent>
        <TabsContent value="saved">阅读清单</TabsContent>
      </Tabs>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs[2]).toBeDisabled();
    await userEvent.click(tabs[0]!);
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(tabs[1]).toHaveFocus());
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("阅读清单");
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(tabs[0]).toHaveFocus());
    await expectFocusRing(tabs[0]!);
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  },
};
export const Dark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
