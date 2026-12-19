import { IconButton, Icon, toast } from "../../src";
import { useState } from "react";
import { Archive, Plus, Star, Trash2, Pin } from "lucide-react";
export default function Example() {
  const [active, set] = useState(true);
  return (
    <div className="flex items-center gap-3">
      <IconButton variant="ghost" label="归档" onClick={() => toast("已归档")}>
        <Icon icon={Archive} />
      </IconButton>
      <IconButton variant="default" label="收藏" aria-pressed={active} onClick={() => set(!active)}>
        <Icon icon={Star} />
      </IconButton>
      <IconButton variant="primary" label="新建" onClick={() => toast("已新建")}>
        <Icon icon={Plus} />
      </IconButton>
      <IconButton variant="danger" label="删除" onClick={() => toast("已删除")}>
        <Icon icon={Trash2} />
      </IconButton>
      <IconButton size="sm" label="置顶" onClick={() => toast("已置顶")}>
        <Icon icon={Pin} />
      </IconButton>
    </div>
  );
}
