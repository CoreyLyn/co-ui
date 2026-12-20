import { TextDiff } from "../../src";

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <TextDiff
        segments={[
          { kind: "equal", text: "将摘要更新频率调整为 " },
          { kind: "remove", text: "每天" },
          { kind: "add", text: "每小时" },
          { kind: "equal", text: "，并保留历史记录。" },
        ]}
      />
      <TextDiff
        mode="lines"
        before={"export const options = {\n  interval: 86400,\n  history: true\n}"}
        after={"export const options = {\n  interval: 3600,\n  history: true\n}"}
      />
    </div>
  );
}
