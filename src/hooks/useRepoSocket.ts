// hooks/useRepoSocket.ts
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

export function useRepoSocket(url = "http://localhost:3000/repoPage") {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const s = io(url, { autoConnect: true });
    setSocket(s);

    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);

    s.on("connect", onConnect);
    s.on("disconnect", onDisconnect);

    return () => {
      s.off("connect", onConnect);
      s.off("disconnect", onDisconnect);
      s.disconnect();
      setSocket(null);
    };
  }, [url]);

  return { socket, connected };
}
