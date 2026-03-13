import { useState, useEffect } from "react";
import { Trash2, Pin, PinOff, Eye, EyeOff, Lock, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useErrorHandler } from "@/hooks/useErrorHandler";
import type { Repository } from "../types";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

interface RepositorySettingsProps {
  userName: string;
}

export default function RepositorySettings({ userName }: RepositorySettingsProps) {
  const { showErrorToast, showSuccessToast } = useErrorHandler();
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [reposLoading, setReposLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [pinnedCount, setPinnedCount] = useState(0);

  useEffect(() => {
    fetchRepositories();
  }, []);

  const fetchRepositories = async () => {
    try {
      setReposLoading(true);
      const res = await fetch(`${BACKEND_URL}/api/v1/profile/repositories`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch repositories");
      }

      const data = await res.json();
      if (data.data?.repositories) {
        setRepositories(data.data.repositories);
        setPinnedCount(data.data.repositories.filter((r: Repository) => r.pinned).length);
      }
    } catch (err) {
      showErrorToast(err as Error, "Failed to load repositories");
    } finally {
      setReposLoading(false);
    }
  };

  const handleToggleVisibility = async (repoId: string, repo: Repository) => {
    try {
      const newVisibility = repo.visibility === "public" ? "private" : "public";
      const res = await fetch(`${BACKEND_URL}/api/v1/repo/${userName}/${repo.repoName}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ visibility: newVisibility }),
      });

      if (!res.ok) {
        throw new Error("Failed to update visibility");
      }

      setRepositories((prev) =>
        prev.map((r) =>
          r._id === repoId ? { ...r, visibility: newVisibility } : r
        )
      );
      showSuccessToast(`Visibility changed to ${newVisibility}`);
    } catch (err) {
      showErrorToast(err as Error, "Failed to update repository");
    }
  };

  const handlePinUnpin = async (repoId: string, repo: Repository) => {
    try {
      const newPinnedStatus = !repo.pinned;

      if (newPinnedStatus && pinnedCount >= 6) {
        showErrorToast(new Error("Max limit reached"), "Maximum 6 repositories can be pinned");
        return;
      }

      const res = await fetch(`${BACKEND_URL}/api/v1/repo/${userName}/${repo.repoName}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pinned: newPinnedStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to update pin status");
      }

      setRepositories((prev) =>
        prev.map((r) =>
          r._id === repoId ? { ...r, pinned: newPinnedStatus } : r
        )
      );
      setPinnedCount((prev) => (newPinnedStatus ? prev + 1 : prev - 1));
      showSuccessToast(
        newPinnedStatus ? "Repository pinned" : "Repository unpinned"
      );
    } catch (err) {
      showErrorToast(err as Error, "Failed to update repository");
    }
  };

  const handleDeleteRepository = async () => {
    if (!deleteConfirm) return;

    try {
      const repo = repositories.find((r) => r._id === deleteConfirm);
      if (!repo) return;

      const res = await fetch(
        `${BACKEND_URL}/api/v1/repo/${userName}/${repo.repoName}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!res.ok) {
        throw new Error("Failed to delete repository");
      }

      setRepositories((prev) => prev.filter((r) => r._id !== deleteConfirm));
      if (repo.pinned) {
        setPinnedCount((prev) => prev - 1);
      }
      showSuccessToast("Repository deleted successfully");
    } catch (err) {
      showErrorToast(err as Error, "Failed to delete repository");
    } finally {
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Repositories</CardTitle>
          <p className="text-gray-400 text-sm mt-2">
            Manage your repositories (Pinned: {pinnedCount}/6)
          </p>
        </CardHeader>
        <CardContent>
          {reposLoading ? (
            <div className="text-center py-8 text-gray-400">
              Loading repositories...
            </div>
          ) : repositories.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No repositories found
            </div>
          ) : (
            <div className="space-y-3">
              {repositories.map((repo) => (
                <div
                  key={repo._id}
                  className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-gray-600/50 transition"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white truncate">
                        {repo.repoName}
                      </h3>
                      {repo.pinned && (
                        <Pin className="h-4 w-4 text-yellow-500 shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-gray-400 truncate mt-1">
                      {repo.description || "No description"}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          repo.visibility === "public"
                            ? "bg-green-900/30 text-green-300"
                            : "bg-blue-900/30 text-blue-300"
                        }`}
                      >
                        {repo.visibility === "public" ? (
                          <span className="flex items-center gap-1">
                            <Globe className="h-3 w-3" /> Public
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Lock className="h-3 w-3" /> Private
                          </span>
                        )}
                      </span>
                      {repo.updatedAt && (
                        <span className="text-xs text-gray-500">
                          {new Date(repo.updatedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4 shrink-0">
                    {/* Toggle Visibility */}
                    <button
                      onClick={() => handleToggleVisibility(repo._id, repo)}
                      className="p-2 rounded-lg transition bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white"
                      title={`Make ${
                        repo.visibility === "public" ? "private" : "public"
                      }`}
                    >
                      {repo.visibility === "public" ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </button>

                    {/* Pin/Unpin */}
                    <button
                      onClick={() => handlePinUnpin(repo._id, repo)}
                      disabled={!repo.pinned && pinnedCount >= 6}
                      className={`p-2 rounded-lg transition ${
                        repo.pinned
                          ? "bg-yellow-900/30 hover:bg-yellow-900/50 text-yellow-400"
                          : pinnedCount >= 6
                          ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                          : "bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white"
                      }`}
                      title={repo.pinned ? "Unpin repository" : "Pin repository"}
                    >
                      {repo.pinned ? (
                        <Pin className="h-4 w-4" />
                      ) : (
                        <PinOff className="h-4 w-4" />
                      )}
                    </button>

                    {/* Delete */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <button
                          onClick={() => setDeleteConfirm(repo._id)}
                          className="p-2 rounded-lg transition bg-red-900/20 hover:bg-red-900/40 text-red-400 hover:text-red-300"
                          title="Delete repository"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle className="text-red-400">
                            Delete Repository
                          </DialogTitle>
                          <DialogDescription>
                            Are you sure you want to delete "
                            <span className="font-semibold text-white">
                              {repo.repoName}
                            </span>
                            "? This action cannot be undone.
                          </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-200"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleDeleteRepository}
                            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium"
                          >
                            Delete
                          </button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
