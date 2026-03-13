// components/file-tree/FileIcon.tsx
import { Folder, FileText } from "lucide-react";

export function FileIcon({ isDir }: { isDir: boolean }) {
  return isDir ? (
    <Folder className="w-4 h-4 text-blue-400" />
  ) : (
    <FileText className="w-4 h-4 text-gray-400" />
  );
}
