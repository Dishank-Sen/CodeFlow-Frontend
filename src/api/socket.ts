import { io, Socket } from "socket.io-client";

export async function NewSocket(uri: string) {
  const timeout = 10*1000 // ms
  const socket = io(uri, {timeout: timeout})
  await waitForConnect(socket, timeout)
  
  return socket;
}

function waitForConnect(socket: Socket , ms = 8000) {
  return new Promise((resolve, reject) => {
    if (socket.connected) return resolve(true);

    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("Connection timeout"));
    }, ms);

    const onConnect = () => {
      cleanup();
      resolve(true);
    };

    const onError = (err: Error) => {
      cleanup();
      reject(err);
    };

    function cleanup() {
      clearTimeout(timer);
      socket.off("connect", onConnect);
      socket.off("connect_error", onError);
    }

    socket.on("connect", onConnect);
    socket.on("connect_error", onError);
  });
}
