import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Eye, Calendar } from "lucide-react";
import type { Repository } from "@/services/repositories";
import { useErrorHandler } from "@/hooks/useErrorHandler";

interface RepositoryCardProps {
  repo: Repository;
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export default function RepositoryCard({ repo }: RepositoryCardProps) {
  const [starCount, setStarCount] = useState(repo.stars);
  const [isStarred, setIsStarred] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { showErrorToast, showSuccessToast } = useErrorHandler();

  const createdDate = new Date(repo.createdAt);
  const formattedDate = createdDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const handleStarClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLoading) return;

    setIsLoading(true);
    try {
      const action = isStarred ? "unstar" : "star";
      const response = await fetch(
        `${BACKEND_URL}/api/v1/collaboration/${repo.userName}/${repo.repoName}/action`,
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
          setIsStarred(true);
          showErrorToast(new Error("Repository already starred"), "You already starred this repository");
          return;
        } else if (errorCode === "NOT-STARRED") {
          setIsStarred(false);
          showErrorToast(new Error("Repository not starred"), "You haven't starred this repository");
          return;
        }
        
        throw new Error(`Failed to ${action} repository`);
      }

      setIsStarred(!isStarred);
      setStarCount(isStarred ? starCount - 1 : starCount + 1);
      showSuccessToast(`Repository ${action}red successfully`);
    } catch (error) {
      showErrorToast(error, "Failed to update star");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border border-[#30363d] rounded-lg p-4 bg-[#0d1117] hover:bg-[#161b22] transition-colors group">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <Link
          to={`/${repo.userName}/${repo.repoName}`}
          className="flex-1 hover:shadow-lg transition-shadow"
        >
          <h3 className="text-base font-semibold text-blue-400 group-hover:text-blue-300 truncate">
            {repo.userName}/{repo.repoName}
          </h3>
        </Link>
        <button
          onClick={handleStarClick}
          disabled={isLoading}
          className="ml-2 shrink-0 disabled:opacity-50"
          title={isStarred ? "Unstar repository" : "Star repository"}
        >
          <Star
            size={18}
            className={`transition-colors ${
              isStarred
                ? "fill-yellow-400 stroke-yellow-400 text-yellow-400"
                : "stroke-gray-500 text-gray-500 hover:stroke-yellow-400 hover:text-yellow-400"
            }`}
          />
        </button>
      </div>

      {/* Visibility Badge */}
      <div className="flex items-center gap-2 mt-1 mb-3">
        <span
          className={`text-xs px-2 py-1 rounded border ${
            repo.visibility === "public"
              ? "border-[#30363d] text-gray-400 bg-transparent"
              : "border-[#da3633] text-[#da3633] bg-[#3d0a0a]"
          }`}
        >
          {repo.visibility}
        </span>
      </div>

      {/* Description */}
      {repo.description && (
        <p className="text-sm text-gray-400 mb-3 line-clamp-2">
          {repo.description}
        </p>
      )}

      {/* Footer Stats */}
      <div className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-[#30363d]">
        <div className="flex items-center gap-1">
          <Star size={14} />
          <span>{starCount}</span>
        </div>
        <div className="flex items-center gap-1 hover:text-blue-400 transition-colors">
          <Eye size={14} />
          <span>{repo.watchers}</span>
        </div>
        <div className="flex items-center gap-1 hover:text-green-400 transition-colors ml-auto">
          <Calendar size={14} />
          <span>{formattedDate}</span>
        </div>
      </div>
    </div>
  );
}
