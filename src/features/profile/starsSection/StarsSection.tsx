import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useErrorHandler } from "../../../hooks/useErrorHandler";
import { Skeleton } from "../../../components/ui/skeleton";
import { fetchStarredRepos, type StarredRepo } from "../../../services/profile";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export default function StarsSection() {
  const [repos, setRepos] = useState<StarredRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [starredRepos, setStarredRepos] = useState<Set<string>>(new Set());
  const { showErrorToast, showSuccessToast } = useErrorHandler();

  useEffect(() => {
    let aborted = false;
    const ac = new AbortController();

    const fetchStarredReposList = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchStarredRepos(ac.signal);
        if (!aborted) {
          setRepos(data);
          // Track which repos are starred by the current user
          setStarredRepos(new Set(data.map((r) => r.repoName)));
        }
      } catch (err) {
        if ((err as any)?.name !== "AbortError") {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to load starred repositories";
          setError(errorMessage);
          showErrorToast(err, errorMessage);
        }
      } finally {
        if (!aborted) setLoading(false);
      }
    };

    fetchStarredReposList();
    return () => {
      aborted = true;
      ac.abort();
    };
  }, [showErrorToast]);

  const handleStarToggle = async (e: React.MouseEvent, repoName: string, repoUserName: string) => {
    e.stopPropagation();
    
    const isStarred = starredRepos.has(repoName);
    const action = isStarred ? "unstar" : "star";

    try {
      const response = await fetch(
        `${BACKEND_URL}/api/v1/collaboration/${repoUserName}/${repoName}/action`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ action }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        const errorCode = errorData.errorCode || "UNKNOWN_ERROR";
        
        if (errorCode === "CANNOT-STAR-OWN-REPO") {
          showErrorToast(new Error("Cannot star your own repository"), "Cannot star your own repository");
          return;
        } else if (errorCode === "ALREADY-STARRED") {
          // Set as starred if not already
          if (!isStarred) {
            setStarredRepos(new Set([...starredRepos, repoName]));
          }
          showErrorToast(new Error("Repository already starred"), "You already starred this repository");
          return;
        } else if (errorCode === "NOT-STARRED") {
          // Remove from starred if it was marked as starred locally
          if (isStarred) {
            const newStarred = new Set(starredRepos);
            newStarred.delete(repoName);
            setStarredRepos(newStarred);
          }
          showErrorToast(new Error("Repository not starred"), "You haven't starred this repository");
          return;
        }
        
        throw new Error(`Failed to ${action} repository`);
      }

      // Update local state
      const newStarred = new Set(starredRepos);
      if (isStarred) {
        newStarred.delete(repoName);
      } else {
        newStarred.add(repoName);
      }
      setStarredRepos(newStarred);

      // Update repos list with new star count
      setRepos((prev) =>
        prev.map((repo) =>
          repo.repoName === repoName
            ? { ...repo, stars: isStarred ? (repo.stars || 0) - 1 : (repo.stars || 0) + 1 }
            : repo
        )
      );

      showSuccessToast(`Repository ${action}red successfully`);
    } catch (err) {
      showErrorToast(err, `Failed to ${action} repository`);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Starred Repositories</h2>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Starred Repositories</h2>
        <div className="text-red-400 bg-red-950 bg-opacity-20 p-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!repos.length) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Starred Repositories</h2>
        <div className="text-gray-400">No repositories with stars.</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-white text-xl font-semibold">Starred Repositories</h2>
      <div className="space-y-3">
        {repos.map((repo) => (
          <div
            key={repo.repoName}
            className="bg-[#161b22] rounded-md p-4 border border-gray-500/10 hover:bg-[#21262d] transition-colors shadow-sm"
          >
            {/* Repository Header */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg truncate">
                  {repo.userName}/{repo.repoName}
                </h3>
                <p className="text-gray-400 mt-1 text-sm line-clamp-3">{repo.description}</p>
              </div>
            </div>

            {/* Stats and Star Button */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                {repo.language && (
                  <span className="px-2 py-1 bg-[#30363d] rounded text-gray-300">
                    {repo.language}
                  </span>
                )}
                <span>{repo.stars} stars</span>
              </div>
              
              {/* Star Button */}
              <button
                onClick={(e) => handleStarToggle(e, repo.repoName, repo.userName)}
                className={`flex items-center gap-2 px-3 py-2 rounded border transition-colors ${
                  starredRepos.has(repo.repoName)
                    ? "border-yellow-500 text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20"
                    : "border-gray-600 text-gray-400 hover:text-yellow-500 hover:border-yellow-500"
                }`}
                title={starredRepos.has(repo.repoName) ? "Unstar" : "Star"}
              >
                <Star size={16} fill={starredRepos.has(repo.repoName) ? "currentColor" : "none"} />
                <span className="text-sm">{starredRepos.has(repo.repoName) ? "Starred" : "Star"}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
