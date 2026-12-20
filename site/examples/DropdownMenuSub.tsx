import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  Button,
} from "../../src";
export default function Example() {
  const [format, set] = useState("");
  return (
    <div className="grid gap-2">
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button>点击 · 导出</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>导出为</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onSelect={() => set("Markdown")}>Markdown</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => set("CSV")}>CSV</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
      <span role="status">{format}</span>
    </div>
  );
}
