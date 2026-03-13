import { useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import { RepoFileTree } from "../../file-tree/RepoFileTree";
import TimelinePlayer from "../../timeline/TimelinePlayer";
import { NewSocket } from "@/api/socket";

type prop = {
    userName: string,
    repoName: string
}

export default function CodeView(prop: prop){
    const [socket, setSocket] = useState<Socket | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const socketRef = useRef<Socket | null>(null);

    // Initialize socket connection
    useEffect(() => {
        const initializeSocket = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const socketUri = `${import.meta.env.VITE_BACKEND_URL}/codeView`;
                const newSocket = await NewSocket(socketUri);
                
                socketRef.current = newSocket;
                setSocket(newSocket);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : "Failed to connect to socket";
                console.error("Socket connection error:", errorMessage);
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        };

        initializeSocket();

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [prop.userName, prop.repoName]);

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-lg font-semibold mb-2">Connecting...</h1>
                    <p className="text-gray-400">Setting up socket connection</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-semibold mb-2 text-red-400">Connection Error</h1>
                    <p className="text-gray-400">{error}</p>
                </div>
            </div>
        );
    }

    return(
        // Code View
        <div className="flex-1 flex gap-4 p-6 overflow-hidden">
        {/* Left Sidebar - File Tree */}
        <aside className="w-72 shrink-0 bg-[#161b22] rounded-lg border border-[#30363d] p-4 overflow-y-auto">
            <h2 className="text-sm font-semibold mb-3 text-gray-200">Files</h2>
            <RepoFileTree userName={prop.userName} repoName={prop.repoName} />
        </aside>

        {/* Right - Timeline Player */}
        <main className="flex-1 bg-[#161b22] rounded-lg border border-[#30363d] p-4 flex flex-col overflow-hidden">
            <TimelinePlayer
            socket={socket}
            ownerName={prop.userName}
            repoName={prop.repoName}
            />
        </main>
        </div>
    )
}