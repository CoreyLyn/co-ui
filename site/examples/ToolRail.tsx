import { ToolRail, IconButton, Icon } from "../../src";
import { Files, Search, History } from "lucide-react";
export default function Example() {
  return (
    <ToolRail aria-label="视图">
      <IconButton label="文件" aria-pressed>
        <Icon icon={Files} />
      </IconButton>
      <IconButton label="搜索">
        <Icon icon={Search} />
      </IconButton>
      <IconButton label="历史">
        <Icon icon={History} />
      </IconButton>
    </ToolRail>
  );
}
