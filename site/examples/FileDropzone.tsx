import { useState } from "react";
import { FileDropzone, AttachmentItem, AttachmentList } from "../../src";
export default function Example() {
  const [files, set] = useState([{ name: "summary.md", size: 2048 }]);
  return (
    <div className="grid w-full gap-3">
      <FileDropzone
        label="拖入文件或点击选择"
        multiple
        onFiles={(list) => set((prev) => [...prev, ...list])}
      />
      <AttachmentList>
        {files.map(({ name, size }, i) => (
          <AttachmentItem
            key={i}
            name={name}
            meta={(size / 1024).toFixed(1) + " KB"}
            status="就绪"
            removeLabel={"移除 " + name}
            onRemove={() => set(files.filter((_, j) => j !== i))}
          />
        ))}
      </AttachmentList>
    </div>
  );
}
