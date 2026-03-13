import type { Socket } from "socket.io-client";

type BaseReq = {
  userName: string;
  repoName: string;
};

type FileReq = BaseReq & {
  filePath: string;
};

type Ack =
  | { ok: true; maxIndex: number } // 0-based
  | { ok: false; error: { code: string; message: string; details?: any } };

export function getRootTimelineMaxIndex(socket: Socket, data: BaseReq, timeoutMs = 5000): Promise<number> {
  return new Promise((resolve, reject) => {
    if (!socket?.connected) return reject(new Error("Socket is not connected"));

    socket.timeout(timeoutMs).emit("rootTimeline:maxIndex:req", data, (err: any, res: Ack) => {
      if (err) return reject(new Error("Timeout / ack not received"));
      if (!res) return reject(new Error("Empty response"));
      if (!res.ok) return reject(res.error ?? new Error("Unknown error"));
      resolve(res.maxIndex);
    });
  });
}

export function getFileTimelineMaxIndex(socket: Socket, data: FileReq, timeoutMs = 5000): Promise<number> {
  return new Promise((resolve, reject) => {
    if (!socket?.connected) return reject(new Error("Socket is not connected"));

    socket.timeout(timeoutMs).emit("fileTimeline:maxIndex:req", data, (err: any, res: Ack) => {
      if (err) return reject(new Error("Timeout / ack not received"));
      if (!res) return reject(new Error("Empty response"));
      if (!res.ok) return reject(res.error ?? new Error("Unknown error"));
      resolve(res.maxIndex);
    });
  });
}
