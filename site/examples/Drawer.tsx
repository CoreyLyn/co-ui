import {
  Drawer,
  DrawerTrigger,
  Button,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
} from "../../src";
export default function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>查看详情</Button>
      </DrawerTrigger>
      <DrawerContent closeLabel="关闭">
        <DrawerHeader>
          <DrawerTitle>任务详情</DrawerTitle>
          <DrawerDescription>查看分配与进度</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>进度 60%</DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
