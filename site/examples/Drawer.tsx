import {
  Drawer,
  DrawerTrigger,
  Button,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
  DrawerFooter,
  DrawerClose,
  Progress,
  Badge,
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
          <DrawerDescription>核对负责人和进度后，确认任务完成。</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <div className="grid gap-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">整理设计规范</h3>
              <Badge variant="accent">进行中</Badge>
            </div>
            <div className="grid gap-2">
              <div className="flex justify-between text-md text-fg-muted">
                <span>完成进度</span>
                <span>60%</span>
              </div>
              <Progress aria-label="完成进度" value={60} />
            </div>
            <dl className="grid grid-cols-2 gap-3 border-t border-line pt-4">
              <dt className="text-fg-muted">负责人</dt>
              <dd className="text-right">陈林</dd>
              <dt className="text-fg-muted">截止日期</dt>
              <dd className="text-right">12 月 24 日</dd>
            </dl>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>取消</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button variant="primary">标记完成</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
