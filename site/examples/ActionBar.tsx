import { ActionBar, IconButton, Icon } from "../../src";
import { Copy, RefreshCw, Bookmark, Ellipsis } from "lucide-react";
export default function Example() {
  return (
    <ActionBar variant="floating" aria-label="文本操作">
      <IconButton label="复制">
        <Icon icon={Copy} />
      </IconButton>
      <IconButton label="重试">
        <Icon icon={RefreshCw} />
      </IconButton>
      <IconButton label="收藏">
        <Icon icon={Bookmark} />
      </IconButton>
      <IconButton label="更多">
        <Icon icon={Ellipsis} />
      </IconButton>
    </ActionBar>
  );
}
