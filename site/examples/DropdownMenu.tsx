import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  toast,
} from "../../src";
export default function Example() {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button>更多操作</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={() => toast("已归档")}>归档</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => toast("已收藏")}>收藏</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>移动到</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>工作区</DropdownMenuItem>
            <DropdownMenuItem>个人收藏</DropdownMenuItem>
            <DropdownMenuItem>归档目录</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
