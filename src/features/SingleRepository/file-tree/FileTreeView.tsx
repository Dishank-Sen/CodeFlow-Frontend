// components/file-tree/FileTreeView.tsx
import { type FileNode } from "@/interface/interface";
import { FileTreeNode } from "./FileTreeNode";
import { Card } from "@/components/ui/card";

export function FileTreeView({ tree }: { tree: FileNode[] }) {
  return (
    <Card className="p-3 border-0">
      {tree.map((node) => (
        <FileTreeNode key={node.path} node={node} />
      ))}
    </Card>
  );
}
