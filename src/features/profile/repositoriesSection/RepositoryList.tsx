import { type Repository } from "./RepositoryCardItem";
import RepositoryCard from "./RepositoryCardItem";

interface RepositoryListProps {
  repos: Repository[];
  loading: boolean;
  error: string | null;
}

export default function RepositoryList({
  repos,
  loading,
  error,
}: RepositoryListProps) {
  if (error) {
    return <div className="text-red-300">{error}</div>;
  }

  if (loading && repos.length === 0) {
    return <div className="text-gray-400">Loading repositories...</div>;
  }

  if (!repos.length && !loading) {
    return (
      <p className="text-gray-400 text-center">No repositories found.</p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {repos.map((r) => (
        <RepositoryCard key={r._id ?? r.repoName} repo={r} />
      ))}
    </div>
  );
}
