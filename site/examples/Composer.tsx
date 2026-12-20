import {
  Composer,
  ComposerAttachments,
  Badge,
  ComposerInput,
  ComposerFooter,
  ComposerActions,
  IconButton,
  Icon,
  Button,
} from "../../src";
import { Paperclip, ChevronDown, ArrowUp } from "lucide-react";
export default function Example() {
  return (
    <Composer>
      <ComposerAttachments>
        <Badge variant="muted">summary.md</Badge>
        <Badge variant="info">notes.txt</Badge>
      </ComposerAttachments>
      <ComposerInput aria-label="消息" placeholder="输入消息" defaultValue="整理这两份资料，列出关键变化。" />
      <ComposerFooter>
        <ComposerActions>
          <IconButton label="附加文件">
            <Icon icon={Paperclip} />
          </IconButton>
          <Button variant="ghost" size="sm">
            摘要模式
            <Icon icon={ChevronDown} />
          </Button>
        </ComposerActions>
        <IconButton label="发送" variant="primary">
          <Icon icon={ArrowUp} />
        </IconButton>
      </ComposerFooter>
    </Composer>
  );
}
