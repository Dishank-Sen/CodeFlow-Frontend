interface RepositorySearchSortProps {
  query: string;
  sortBy: "updated" | "stars" | "name";
  onQueryChange: (query: string) => void;
  onSortChange: (sort: "updated" | "stars" | "name") => void;
}

export default function RepositorySearchSort({
  query,
  sortBy,
  onQueryChange,
  onSortChange,
}: RepositorySearchSortProps) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="repoSearch" className="sr-only">
        Search repos
      </label>
      <input
        id="repoSearch"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Find a repository..."
        className="bg-[#161b22] border border-[#30363d] text-gray-200 placeholder:text-gray-500 px-3 py-2 rounded w-full md:w-64"
      />

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as any)}
        aria-label="Sort repositories"
        className="bg-[#161b22] border border-[#30363d] text-gray-200 px-3 py-2 rounded"
      >
        <option value="updated">Last updated</option>
        <option value="stars">Stars</option>
        <option value="name">Name (A–Z)</option>
      </select>
    </div>
  );
}
