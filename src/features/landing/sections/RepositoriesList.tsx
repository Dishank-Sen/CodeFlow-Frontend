import { useEffect } from "react";
import React from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { getAllRepositories } from "@/services/repositories";
import RepositoryCard from "./RepositoriesBrowser";
import Footer from "@/layout/footer/Footer";
import { useErrorHandler } from "@/hooks/useErrorHandler";
import { useUserStore } from "@/store/userStore";

const ITEMS_PER_PAGE = 30;

export default function RepositoriesSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showErrorToast } = useErrorHandler();
  const { userName } = useUserStore();
  const [searchTerm, setSearchTerm] = React.useState("");
  const [pageHistory, setPageHistory] = React.useState<Array<{ cursor: string | null; page: number }>>([
    { cursor: null, page: 1 },
  ]);

  // Get current page from history
  const currentPageIndex = parseInt(searchParams.get("pageIndex") || "0", 10);
  const currentPageData = pageHistory[currentPageIndex];
  const currentCursor = currentPageData?.cursor || null;

  // Fetch repositories with cursor-based pagination
  const { data, isPending, error } = useQuery({
    queryKey: ["allRepositories", currentCursor],
    queryFn: () => {
      if (!userName) {
        throw new Error("User not logged in");
      }
      return getAllRepositories(currentCursor, ITEMS_PER_PAGE, "stars");
    },
    enabled: !!userName,
    staleTime: 60000, // 1 minute
    gcTime: 300000,   // 5 minutes
    retry: 2,
  });

  // Handle error
  useEffect(() => {
    if (error) {
      showErrorToast(error, "Failed to load repositories");
    }
  }, [error, showErrorToast]);

  const handleNextPage = () => {
    if (!data?.meta?.nextCursor) return;
    
    const newPageIndex = currentPageIndex + 1;
    
    // Add to history if not already there
    if (newPageIndex >= pageHistory.length) {
      setPageHistory([
        ...pageHistory,
        { cursor: data.meta.nextCursor, page: newPageIndex + 1 },
      ]);
    }
    
    const params = new URLSearchParams(searchParams);
    params.set("pageIndex", String(newPageIndex));
    setSearchParams(params, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrevPage = () => {
    if (currentPageIndex <= 0) return;
    
    const newPageIndex = currentPageIndex - 1;
    const params = new URLSearchParams(searchParams);
    params.set("pageIndex", String(newPageIndex));
    setSearchParams(params, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter repositories: only public + search term
  const filteredRepos = (data?.data || []).filter((repo) => {
    // Only show public repositories
    if (repo.visibility !== "public") return false;
    
    const searchLower = searchTerm.toLowerCase();
    return (
      repo.userName.toLowerCase().includes(searchLower) ||
      repo.repoName.toLowerCase().includes(searchLower) ||
      (repo.description?.toLowerCase().includes(searchLower) ?? false)
    );
  });

  const hasNextPage = !!data?.meta?.nextCursor && (data?.data?.length || 0) >= ITEMS_PER_PAGE;
  const hasPrevPage = currentPageIndex > 0;
  const currentPage = currentPageIndex + 1;


  // Handle not logged in state
  if (!userName) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="w-full bg-linear-to-b from-[#0d1117] to-[#010409] py-16 grow">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center py-16">
              <h2 className="text-3xl font-bold text-white mb-4">Repositories</h2>
              <p className="text-gray-400 text-lg mb-6">
                Please log in to view repositories
              </p>
              <a
                href="/login"
                className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
              >
                Log In
              </a>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="w-full bg-linear-to-b from-[#0d1117] to-[#010409] py-16 grow">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Repositories</h2>
          <p className="text-gray-400">
            All public repositories sorted by popularity
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 relative">
          <Search
            className="absolute left-3 top-3 text-gray-500"
            size={20}
          />
          <input
            type="text"
            placeholder="Search repositories by name, owner, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#161b22] border border-[#30363d] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Loading State */}
        {isPending && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin">
              <div className="w-8 h-8 border-4 border-[#30363d] border-t-blue-500 rounded-full"></div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-900 border border-red-700 rounded-lg p-4 text-red-200 mb-6">
            Failed to load repositories. Please try again later.
          </div>
        )}

        {/* Empty State */}
        {!isPending && !error && filteredRepos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              {searchTerm
                ? "No repositories match your search"
                : "No repositories found"}
            </p>
          </div>
        )}

        {/* Repositories Grid */}
        {!isPending && !error && filteredRepos.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {filteredRepos.map((repo) => (
                <RepositoryCard key={repo._id} repo={repo} />
              ))}
            </div>

            {/* Pagination - Cursor Based */}
            <div className="flex items-center justify-between bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-sm text-gray-400">
                Page {currentPage} (Showing {filteredRepos.length} repositories)
              </div>

              <div className="flex items-center gap-2">
                {/* Previous Button */}
                <button
                  onClick={handlePrevPage}
                  disabled={!hasPrevPage}
                  className={`flex items-center gap-1 px-3 py-2 rounded border transition-colors ${
                    hasPrevPage
                      ? "border-[#30363d] text-gray-300 hover:bg-[#238636] hover:border-[#238636]"
                      : "border-[#30363d] text-gray-600 cursor-not-allowed opacity-50"
                  }`}
                  title="Previous page"
                >
                  <ChevronLeft size={16} />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                {/* Next Button */}
                <button
                  onClick={handleNextPage}
                  disabled={!hasNextPage}
                  className={`flex items-center gap-1 px-3 py-2 rounded border transition-colors ${
                    hasNextPage
                      ? "border-[#30363d] text-gray-300 hover:bg-[#238636] hover:border-[#238636]"
                      : "border-[#30363d] text-gray-600 cursor-not-allowed opacity-50"
                  }`}
                  title="Next page"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      </div>
      <Footer />
    </div>
  );
}
