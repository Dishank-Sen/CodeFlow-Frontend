interface RepositoryPaginationProps {
  loading: boolean;
  hasMore: boolean;
  repoCount: number;
  onLoadMore: () => void;
}

export default function RepositoryPagination({
  loading,
  hasMore,
  repoCount,
  onLoadMore,
}: RepositoryPaginationProps) {
  return (
    <div className="flex justify-center mt-4">
      {loading && repoCount > 0 && (
        <button className="px-4 py-2 text-sm bg-[#161b22] text-gray-200 rounded">
          Loading...
        </button>
      )}
      {!loading && hasMore && repoCount > 0 && (
        <button
          onClick={onLoadMore}
          className="px-4 py-2 text-sm bg-[#238636] hover:bg-[#2ea043] text-white font-medium rounded"
        >
          Load more
        </button>
      )}
      {!hasMore && repoCount > 0 && (
        <div className="text-gray-500 text-sm">End of results</div>
      )}
    </div>
  );
}
