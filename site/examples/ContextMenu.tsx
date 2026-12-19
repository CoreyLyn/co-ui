import {
  ContextMenu,
  ContextMenuTrigger,
  Button,
  ContextMenuContent,
  ContextMenuItem,
  toast,
} from "../../src";
export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button onClick={() => toast("已收藏")}>点击收藏，右键查看更多</Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onSelect={() => toast("已收藏")}>收藏</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
