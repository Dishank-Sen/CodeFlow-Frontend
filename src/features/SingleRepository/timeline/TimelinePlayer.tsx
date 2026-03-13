import { useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import type { Socket } from "socket.io-client";
import { useQuery } from "@tanstack/react-query";

import TimelineControls from "./TimelineControls";
import TimelineEntryCard from "./TimelineEntryCard";

import { getRootTimelineEntry } from "@/services/rootTimeline";
import { getRootTimelineMaxIndex, getFileTimelineMaxIndex } from "@/services/maxIndex";
import { getFileTimelineAtIndex } from "@/services/fileTimeline";
import { useRepoStore } from "@/store/repoStore";

type RootTimelineAction = "create" | "remove" | "rename" | "move";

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

type TimelineData = {
  entry: RootTimelineEntry | null;
  content: string;
};

type Props = {
  socket: Socket | null;
  ownerName: string;
  repoName: string;
};

export default function TimelinePlayer({ socket, ownerName, repoName }: Props) {
  const [searchParams] = useSearchParams();
  const selectedPath = useRepoStore((s) => s.selectedPath);
  const setSelectedPath = useRepoStore((s) => s.setSelectedPath);

  // ----- UI index is 1-based in URL -----
  const indexUI = useMemo(() => {
    const q = searchParams.get("index");
    const n = q ? parseInt(q, 10) : 1;
    return Number.isFinite(n) && n >= 1 ? n : 1;
  }, [searchParams]);

  // backend expects 0-based
  const indexBackend = indexUI - 1;

  // Determine if we're in file or root mode
  const isFileMode = !!selectedPath;

  // Fetch maxIndex with TanStack Query caching
  // Caches for 30 seconds, reducing redundant requests during rapid scrolling
  const { data: maxIndexUI = 1, isPending: loadingMaxIndex } = useQuery({
    queryKey: ["maxIndex", ownerName, repoName, selectedPath],
    queryFn: useCallback(async () => {
      if (!socket) throw new Error("Socket not available");

      let maxBackend = 0;

      if (!selectedPath) {
        maxBackend = await getRootTimelineMaxIndex(socket, { userName: ownerName, repoName });
      } else {
        maxBackend = await getFileTimelineMaxIndex(socket, {
          userName: ownerName,
          repoName,
          filePath: selectedPath,
        });
      }

      return Math.max(1, maxBackend + 1);
    }, [socket, selectedPath, ownerName, repoName]),
    enabled: !!socket,
    staleTime: 30000, // Cache for 30 seconds
    gcTime: 60000,    // Keep in cache for 60 seconds after stale
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });

  // Fetch timeline content with TanStack Query caching
  // Caches for 10 seconds to prevent redundant requests while scrolling
  const { 
    data: timelineData = { entry: null, content: "" } as TimelineData, 
    isPending: loadingTimeline,
    isFetching: isFetchingTimeline
  } = useQuery({
    queryKey: ["timelineEntry", ownerName, repoName, selectedPath, indexBackend],
    queryFn: useCallback(async () => {
      if (!socket) throw new Error("Socket not available");

      if (!selectedPath) {
        // ROOT TIMELINE MODE
        const entry = await getRootTimelineEntry(socket, {
          userName: ownerName,
          repoName,
          index: indexBackend,
        });

        return { entry, content: "" } as TimelineData;
      }

      // FILE TIMELINE MODE
      const fileData = await getFileTimelineAtIndex(socket, {
        userName: ownerName,
        repoName,
        filePath: selectedPath,
        index: indexBackend,
      });

      return { 
        entry: null, 
        content: fileData.content 
      } as TimelineData;
    }, [socket, selectedPath, ownerName, repoName, indexBackend]),
    enabled: !!socket,
    staleTime: 10000,  // Cache for 10 seconds
    gcTime: 30000,     // Keep in cache for 30 seconds after stale
    retry: 1,
    retryDelay: (attemptIndex) => Math.min(500 * 2 ** attemptIndex, 5000),
  });

  const loading = loadingMaxIndex || loadingTimeline;

  return (
    <div className="flex flex-col h-full gap-3">
      {/* File Mode Header with Back Button */}
      {isFileMode && (
        <div className="flex items-center justify-between bg-[#161b22] rounded p-3 border border-[#30363d]">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">File:</span>
            <span className="text-sm font-mono text-gray-200">{selectedPath}</span>
          </div>
          <button
            onClick={() => setSelectedPath(null)}
            className="text-xs px-3 py-1 bg-[#238636] hover:bg-[#2ea043] text-white rounded transition-colors"
          >
            Back to Root
          </button>
        </div>
      )}

      {/* Content area */}
      <div className="bg-[#010409] border border-[#21262d] rounded p-4 text-sm font-mono text-gray-100 flex-1 overflow-auto min-h-75">
        {loading ? (
          <div className="text-gray-400">Loading...</div>
        ) : isFetchingTimeline ? (
          <div className="text-gray-500 opacity-70">Fetching...</div>
        ) : !isFileMode ? (
          !timelineData.entry ? (
            <div className="text-gray-400 p-4">No timeline data available</div>
          ) : (
            <TimelineEntryCard entry={timelineData.entry} />
          )
        ) : (
          <pre className="whitespace-pre-wrap">{timelineData.content || "No content available"}</pre>
        )}
      </div>

      {/* Controls with debouncing */}
      <div className="pt-2">
        <TimelineControls index={indexUI} maxIndex={maxIndexUI} />
      </div>
    </div>
  );
}
