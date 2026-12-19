import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Input,
  DialogFooter,
  DialogClose,
} from "../../src";
export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>打开对话框</Button>
      </DialogTrigger>
      <DialogContent closeLabel="关闭">
        <DialogHeader>
          <DialogTitle>编辑名称</DialogTitle>
          <DialogDescription>为列表设置一个简短标题。</DialogDescription>
        </DialogHeader>
        <Input aria-label="标题" defaultValue="设计清单" />
        <DialogFooter>
          <DialogClose asChild>
            <Button>完成</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
