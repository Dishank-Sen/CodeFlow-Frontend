import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export type Repository = {
  _id?: string;
  userName?: string;
  repoName: string;
  description?: string;
  language?: string;
  stars?: number;
  updatedAt?: string;
  remoteUrl?: string;
};

interface RepositoryCardProps {
  repo: Repository;
}

export default function RepositoryCard({ repo }: RepositoryCardProps) {
  return (
    <Card className="bg-[#161b22] border border-[#30363d]/40 hover:border-[#8b949e]/40 transition-all">
      <CardContent className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <Link
              to={`/${repo.userName}/${repo.repoName}`}
              className="text-lg font-semibold text-blue-400 hover:underline block truncate"
            >
              {repo.repoName}
            </Link>
            <div className="text-sm text-gray-400 truncate mt-1">
              {repo.description}
            </div>
          </div>

          <div className="text-right text-xs text-gray-400">
            {repo.updatedAt
              ? new Date(repo.updatedAt).toLocaleDateString()
              : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-gray-400 text-sm pt-2">
          {repo.language && (
            <Badge className="bg-[#30363d] text-gray-300">
              {repo.language}
            </Badge>
          )}
          {typeof repo.stars === "number" && <span>★ {repo.stars}</span>}
          {repo.userName && (
            <span className="text-xs text-gray-500">• {repo.userName}</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
