import { useState } from "react";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  Button,
} from "../../src";
export default function Example() {
  const [format, set] = useState("");
  return (
    <div className="grid gap-2">
      <ContextMenu modal={false}>
        <ContextMenuTrigger asChild>
          <Button>右键 · 导出</Button>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuSub>
            <ContextMenuSubTrigger>导出为</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onSelect={() => set("Markdown")}>Markdown</ContextMenuItem>
              <ContextMenuItem onSelect={() => set("CSV")}>CSV</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
      <span role="status">{format}</span>
    </div>
  );
}
