import {
  ContextMenu,
  ContextMenuTrigger,
  Button,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  toast,
} from "../../src";
export default function Example() {
  return (
    <ContextMenu modal={false}>
      <ContextMenuTrigger asChild>
        <Button onClick={() => toast("已收藏")}>点击收藏，右键查看更多</Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onSelect={() => toast("已收藏")}>收藏</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>移动到</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>工作区</ContextMenuItem>
            <ContextMenuItem>个人收藏</ContextMenuItem>
            <ContextMenuItem>归档目录</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  );
}
