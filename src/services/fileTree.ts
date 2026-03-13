// hooks/useFileTree.ts
import { useEffect, useState } from "react";
import { type FileNode } from "@/interface/interface";

export function useFileTree(userName: string, repoName: string) {
  const [tree, setTree] = useState<FileNode[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTree() {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/v1/repo/${userName}/${repoName}/tree`, {credentials: "include"}
        );
        if (!res.ok) throw new Error("Failed to fetch tree");

        const data = await res.json();

        setTree(data.files);
      } finally {
        setLoading(false);
      }
    }

    fetchTree();
  }, [userName, repoName]);

  return { tree, loading };
}
