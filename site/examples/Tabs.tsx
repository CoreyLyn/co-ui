import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../src";
export default function Example() {
  return (
    <Tabs defaultValue="a">
      <TabsList aria-label="活动">
        <TabsTrigger value="a">动态</TabsTrigger>
        <TabsTrigger value="b">评论</TabsTrigger>
      </TabsList>
      <TabsContent value="a">已更新标题</TabsContent>
      <TabsContent value="b">暂无评论</TabsContent>
    </Tabs>
  );
}
