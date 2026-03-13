import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import useDebounce from "@/hooks/useDebounce";
import RepositorySearchSort from "./RepositorySearchSort";
import RepositoryList from "./RepositoryList";
import RepositoryPagination from "./RepositoryPagination";
import { type Repository } from "./RepositoryCardItem";

type ApiResponse = { message?: string; data?: Repository[] };

export default function RepositoriesSection() {
  const { userName } = useParams<{ userName?: string }>();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 350);
  const [sortBy, setSortBy] = useState<"updated" | "stars" | "name">("updated");
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 10;

  useEffect(() => {
    setRepos([]);
    setCursor(null);
    setHasMore(true);
    setError(null);
  }, [userName, debouncedQuery, sortBy]);

  const fetchPage = useCallback(
    async (nextCursor: string | null) => {
      if (!userName) {
        setError("User not found");
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const body = {
          userName,
          query: debouncedQuery || undefined,
          sortBy,
          limit: pageSize,
          cursor: nextCursor ?? undefined,
        };

        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/v1/repo/all`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(body),
          }
        );

        if (!res.ok) {
          if (res.status === 401) {
            setError("Authentication required");
          } else if (res.status === 403) {
            setError("Invalid token");
          } else {
            const t = await res.text().catch(() => "");
            setError(
              `Failed to load repositories (${res.status}) ${t ? `: ${t}` : ""}`
            );
          }
          setLoading(false);
          return;
        }

        const json: ApiResponse = await res.json().catch(() => ({}));
        const fetched = Array.isArray(json.data) ? json.data : [];

        setHasMore(fetched.length === 0 ? false : fetched.length >= pageSize);

        if (!nextCursor) {
          setRepos(fetched);
        } else {
          setRepos((prev) => [...prev, ...fetched]);
        }

        if (fetched.length > 0) {
          const last = fetched[fetched.length - 1];
          setCursor(last.updatedAt ?? null);
        }
      } catch (err: any) {
        console.error("Failed to fetch repos:", err);
        setError("Failed to load repositories");
      } finally {
        setLoading(false);
      }
    },
    [userName, debouncedQuery, sortBy]
  );

  useEffect(() => {
    fetchPage(null);
  }, [fetchPage]);

  const loadMore = () => {
    if (!hasMore || loading) return;
    fetchPage(cursor);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-white text-xl font-semibold">Repositories</h2>
      <RepositorySearchSort
        query={query}
        sortBy={sortBy}
        onQueryChange={setQuery}
        onSortChange={setSortBy}
      />
      <RepositoryList repos={repos} loading={loading} error={error} />
      <RepositoryPagination
        loading={loading}
        hasMore={hasMore}
        repoCount={repos.length}
        onLoadMore={loadMore}
      />
    </div>
  );
}
