// @ts-nocheck
import React from "react";
import { FileIcon, FolderIcon, Copy, Trash2, Edit3, CheckCircle } from "lucide-react";

type RootTimelineAction = "create" | "remove" | "rename";

type RootTimelineEntry = {
  id: string;
  action: RootTimelineAction | string;
  path: string;
  name?: string | null;
  isDir?: boolean | null;
  size?: number | null;
  newPath?: string | null;
  newName?: string | null;
  timestamp: string;
  payload?: unknown;
};

// Format bytes to human readable format
const formatFileSize = (bytes?: number): string => {
  if (bytes === null || bytes === undefined) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

// Format ISO timestamp to readable format
const formatTimestamp = (iso: string): string => {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return iso;
  }
};

// Get action badge color and icon
const getActionStyle = (
  action: string
): { color: string; bgColor: string; icon: React.ReactNode } => {
  const actionLower = (action || "").toLowerCase();

  if (actionLower.includes("create")) {
    return {
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      icon: <CheckCircle className="w-4 h-4" />,
    };
  }
  if (actionLower.includes("remove") || actionLower.includes("delete")) {
    return {
      color: "text-red-400",
      bgColor: "bg-red-400/10",
      icon: <Trash2 className="w-4 h-4" />,
    };
  }
  if (actionLower.includes("rename")) {
    return {
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      icon: <Edit3 className="w-4 h-4" />,
    };
  }
  if (actionLower.includes("modify") || actionLower.includes("write")) {
    return {
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/10",
      icon: <Edit3 className="w-4 h-4" />,
    };
  }
  return {
    color: "text-gray-400",
    bgColor: "bg-gray-400/10",
    icon: <Copy className="w-4 h-4" />,
  };
};

const renderFileIcon = (isDir: boolean | null | undefined): React.ReactNode => {
  if (isDir === true) {
    return <FolderIcon className="w-5 h-5 text-blue-400" />;
  }
  return <FileIcon className="w-5 h-5 text-gray-400" />;
};

interface TimelineEntryCardProps {
  entry: RootTimelineEntry;
}

export default function TimelineEntryCard({ entry }: TimelineEntryCardProps): React.ReactElement {
  const { action, path, name, isDir, size, newPath, newName, timestamp } = entry;
  const { color, bgColor, icon } = getActionStyle(String(action));
  const isRename = String(action).toLowerCase().includes("rename");

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Action Header */}
      <div className="flex items-center gap-3">
        <div
          className={`${bgColor} ${color} p-2 rounded-lg flex items-center justify-center`}
        >
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-white text-lg">{String(action)}</h3>
          <p className="text-xs text-gray-400">
            {formatTimestamp(String(timestamp))}
          </p>
        </div>
      </div>

      <div className="bg-[#161b22] rounded-lg p-4 space-y-3 border border-[#30363d]">
        <div className="flex items-center gap-2">
          {renderFileIcon(isDir)}
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">
              Name
            </p>
            <p className="text-white font-mono text-sm">
              {String(name || path?.split("/").pop() || path)}
            </p>
            {isDir === true && (
              <p className="text-xs text-blue-400 mt-1">Directory</p>
            )}
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-1">
            Path
          </p>
          <div className="bg-[#0d1117] rounded p-2 border border-[#30363d]">
            <p className="text-gray-300 font-mono text-xs break-all">
              {String(path || "")}
            </p>
          </div>
        </div>

        {isRename && newPath && (
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase mb-1">
              Renamed To
            </p>
            <div className="bg-[#0d1117] rounded p-2 border border-[#30363d]">
              <p className="text-green-400 font-mono text-xs break-all">
                {String(newName || newPath?.split("/").pop() || newPath || "")}
              </p>
            </div>
          </div>
        )}

        {size !== null && size !== undefined && !isDir && (
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">
              File Size
            </p>
            <p className="text-white font-mono text-sm">
              {formatFileSize(size)}
            </p>
          </div>
        )}

        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-2">
            Action Type
          </p>
          <span
            className={`inline-block ${bgColor} ${color} px-3 py-1 rounded-full text-xs font-semibold`}
          >
            {String(action)}
          </span>
        </div>
      </div>

      {/* Additional Details */}
      {entry.payload && typeof entry.payload === "object" && (
        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-2">
            Additional Details
          </p>
          <div className="bg-[#0d1117] rounded p-3 border border-[#30363d] overflow-auto max-h-32">
            <pre className="text-gray-300 font-mono text-xs">
              {JSON.stringify(entry.payload, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  ) as React.ReactElement;
}
