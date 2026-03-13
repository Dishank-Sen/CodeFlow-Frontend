import type { Socket } from "socket.io-client";

type FileTimelineReq = {
  userName: string;
  repoName: string;
  filePath: string;
  index: number; // 0-based
};

type FileTimelineData = {
  ownerName: string;
  repoName: string;
  filePath: string;
  index: number;
  total: number;
  reconstructedFromIndex: number;
  timestamp: string;
  type: "snapshot" | "delta";
  content: string;
  currentSize?: number;
};

type FileTimelineAck =
  | { ok: true; data: FileTimelineData }
  | { ok: false; error: { code: string; message: string; details?: any } };

/**
 * Request-response (Socket.IO ack)
 * Calls "fileTimeline:req" and returns reconstructed file content at index.
 */
export function getFileTimelineAtIndex(
  socket: Socket,
  data: FileTimelineReq,
  timeoutMs = 8000
): Promise<FileTimelineData> {
  return new Promise((resolve, reject) => {
    if (!socket?.connected) {
      reject(new Error("Socket is not connected"));
      return;
    }

    socket
      .timeout(timeoutMs)
      .emit("fileTimeline:req", data, (err: any, res: FileTimelineAck) => {
        if (err) {
          reject(new Error("Socket request timed out or failed"));
          return;
        }

        if (!res) {
          reject(new Error("Empty response from server"));
          return;
        }

        if (!res.ok) {
          reject(res.error ?? new Error("Unknown server error"));
          return;
        }

        resolve(res.data);
      });
  });
}
