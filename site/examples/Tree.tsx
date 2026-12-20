import { Tree, TreeItem, Icon } from "../../src";
import { Folder, FileText, Lock } from "lucide-react";
export default function Example() {
  return (
    <Tree aria-label="资料目录" defaultExpandedKeys={["docs"]} defaultSelectedKey="intro">
      <TreeItem value="docs" label="文档" icon={<Icon icon={Folder} />} meta="2">
        <TreeItem value="intro" label="概览.md" icon={<Icon icon={FileText} />} />
        <TreeItem value="notes" label="笔记.md" icon={<Icon icon={FileText} />} />
      </TreeItem>
      <TreeItem value="locked" label="只读归档" disabled icon={<Icon icon={Lock} />} />
      <TreeItem value="assets" label="资源" icon={<Icon icon={Folder} />}>
        <TreeItem value="img" label="图像" />
      </TreeItem>
    </Tree>
  );
}
