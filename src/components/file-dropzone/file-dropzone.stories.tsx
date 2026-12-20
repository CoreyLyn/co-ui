import type { StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { useState } from "react";
import { FileDropzone, AttachmentList, AttachmentItem } from "./file-dropzone";
export default { title: "Components/FileDropzone" };
function Demo() {
  const [files, set] = useState<File[]>([]);
  return (
    <>
      <FileDropzone multiple accept=".md" label="添加" onFiles={set} />
      <FileDropzone disabled label="禁用" onFiles={set} />
      <AttachmentList>
        {files.map((f) => (
          <AttachmentItem
            key={f.name}
            name={f.name}
            meta={f.size}
            status="就绪"
            removeLabel="移除"
            onRemove={() => set([])}
          />
        ))}
      </AttachmentList>
    </>
  );
}
export const AllStates: StoryObj = {
  render: () => <Demo />,
  play: async ({ canvas, userEvent }) => {
    const drop = canvas.getByRole("button", { name: "添加" });
    const dt = new DataTransfer();
    for (const name of ["test.md", "test.txt"]) dt.items.add(new File(["a"], name));
    for (const type of ["dragover", "drop"])
      drop.dispatchEvent(new DragEvent(type, { bubbles: true, dataTransfer: dt }));
    await expect(await canvas.findByText("test.md")).toBeVisible();
    await expect(canvas.queryByText("test.txt")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "移除" }));
    await expect(canvas.queryByText("test.md")).toBeNull();
    await expect(canvas.getByRole("button", { name: "禁用" })).toBeDisabled();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
