import type { Socket } from "socket.io-client";
import type { RootTimelineResponse } from "../types/types";

type ClientData = {
  userName: string;
  repoName: string;
  index: number;
};

type RootTimelineEntry = NonNullable<RootTimelineResponse["data"]>["entry"];

type RootTimelineAck =
  | { ok: true; entry: RootTimelineEntry }
  | {
      ok: false;
      error:
        | RootTimelineResponse["error"]
        | { code: string; message: string; details?: any };
    };

/**
 * Request-response (Socket.IO ack) client service.
 * Calls server "rootTimeline:req" and returns the timeline entry for given index.
 */
export function getRootTimelineEntry(
  socket: Socket,
  data: ClientData,
  timeoutMs = 5000
): Promise<RootTimelineEntry> {
  return new Promise((resolve, reject) => {
    if (!socket?.connected) {
      reject(new Error("Socket is not connected"));
      return;
    }

    socket
      .timeout(timeoutMs)
      .emit("rootTimeline:req", data, (err: any, res: RootTimelineAck) => {
        // err is set when timeout happens or ack not received
        if (err) {
          reject(new Error("Socket request timed out or failed"));
          return;
        }

        if (!res) {
          reject(new Error("Empty response from server"));
          return;
        }

        if (!res.ok) {
          // Return the server error object directly for richer handling
          reject(res.error ?? new Error("Unknown server error"));
          return;
        }

        resolve(res.entry);
      });
  });
}
