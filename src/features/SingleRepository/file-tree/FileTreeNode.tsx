import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { type FileNode } from "@/interface/interface";
import { FileIcon } from "./FileIcon";
import { useRepoStore } from "@/store/repoStore";

type Props = {
  node: FileNode;
  depth?: number;
};

export function FileTreeNode({ node, depth = 0 }: Props) {
  const [open, setOpen] = useState(false);
  const hasChildren = node.isDir && node.children?.length;

  const selectedPath = useRepoStore((s) => s.selectedPath);
  const setSelectedPath = useRepoStore((s) => s.setSelectedPath);

  const handleClick = () => {
    if (node.isDir) {
      if (hasChildren) setOpen((prev) => !prev);
      return;
    }

    // file clicked
    setSelectedPath(node.path);
  };

  const isSelected = !node.isDir && selectedPath === node.path;

  return (
    <div>
      <div
        className={`flex items-center gap-2 py-2 px-3 cursor-pointer rounded-md transition-colors duration-200 text-gray-200
          ${isSelected ? "bg-gray-800" : "hover:bg-gray-800"}
        `}
        style={{ paddingLeft: depth * 20 }}
        onClick={handleClick}
      >
        {hasChildren ? (
          open ? (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )
        ) : (
          <span className="w-4" />
        )}

        <FileIcon isDir={node.isDir} />
        <span className="text-sm font-medium">{node.name}</span>
      </div>

      {open &&
        node.children?.map((child) => (
          <FileTreeNode key={child.path} node={child} depth={depth + 1} />
        ))}
    </div>
  );
}
