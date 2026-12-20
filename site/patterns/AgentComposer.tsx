import { ArrowUp, Square } from "lucide-react";
import { useState } from "react";
import {
  Composer,
  ComposerAttachments,
  ComposerInput,
  ComposerFooter,
  AttachmentList,
  AttachmentItem,
  FileDropzone,
  ThinkingIndicator,
  Select,
  SelectOption,
  Switch,
  Button,
  Icon,
  IconButton,
  KbdGroup,
  Kbd,
} from "../../src";
const files = ["notes.md", "plan.txt"];
export default function AgentComposer() {
  const [attachments, setFiles] = useState(files);
  const [draft, setDraft] = useState("对比两份记录，列出下周需要确认的事项。");
  const [model, setModel] = useState("标准");
  const [tools, setTools] = useState(true);
  const [sent, setSent] = useState("");
  const [running, run] = useState(false);
  function send(value: string) {
    if (running || !value.trim()) return;
    run(true);
    setSent([model, tools ? "工具已启用" : "仅文本", ...attachments, value].join(" · "));
    setDraft("");
    setFiles([]);
  }
  return (
    <div className="grid gap-3">
      {sent && (
        <p role="status" className="justify-self-end rounded-xl bg-accent-soft p-3 wrap-anywhere">
          已发送 · {sent}
        </p>
      )}
      <Composer>
        {running ? (
          <ThinkingIndicator>正在生成 · 可随时停止</ThinkingIndicator>
        ) : (
          <FileDropzone
            className="p-2"
            multiple
            label="添加附件"
            onFiles={(list) => setFiles([...new Set([...attachments, ...list.map((f) => f.name)])])}
          />
        )}
        <ComposerAttachments>
          <AttachmentList>
            {attachments.map((file) => (
              <AttachmentItem
                name={file}
                key={file}
                removeLabel={"移除 " + file}
                onRemove={() => setFiles(attachments.filter((f) => f !== file))}
              />
            ))}
          </AttachmentList>
          {files.some((file) => !attachments.includes(file)) && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setFiles([...new Set([...attachments, ...files])])}
            >
              恢复附件
            </Button>
          )}
        </ComposerAttachments>
        <ComposerInput
          aria-label="提问"
          placeholder="输入后继续对话…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onSubmit={send}
        />
        <ComposerFooter className="flex-wrap">
          <div className="flex items-center gap-3">
            <Select
              wrapperClassName="w-24 max-md:w-24"
              size="sm"
              aria-label="模型"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              {["标准", "快速", "推理"].map((m) => (
                <SelectOption key={m} value={m}>
                  {m}
                </SelectOption>
              ))}
            </Select>
            <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm">
              <Switch size="sm" checked={tools} onCheckedChange={setTools} />
              工具
            </label>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>↵</Kbd>
            </KbdGroup>
            <IconButton
              label={running ? "停止生成" : "发送"}
              variant="primary"
              disabled={!running && !draft.trim()}
              onClick={() => (running ? run(false) : send(draft))}
            >
              <Icon icon={running ? Square : ArrowUp} />
            </IconButton>
          </div>
        </ComposerFooter>
      </Composer>
    </div>
  );
}
