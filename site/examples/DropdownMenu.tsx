import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuItem,
  toast,
} from "../../src";
export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>更多操作</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={() => toast("已归档")}>归档</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => toast("已收藏")}>收藏</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
