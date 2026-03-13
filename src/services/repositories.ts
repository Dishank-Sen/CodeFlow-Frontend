export interface Repository {
  _id: string;
  userName: string;
  repoName: string;
  description?: string;
  visibility: "public" | "private";
  stars: number;
  watchers: number;
  createdAt: string;
  updatedAt: string;
  pinned?: boolean;
}

export interface RepositoriesResponse {
  message: string;
  data: Repository[];
  meta: {
    count: number;
    nextCursor: string | null;
  };
}

/**
 * Fetch all public repositories with cursor-based pagination
 * Sorted by stars (descending) then by timestamp (most recent first)
 */
export async function getAllRepositories(
  cursor: string | null = null,
  limit: number = 30,
  sortBy: "stars" | "updated" | "name" = "stars"
): Promise<RepositoriesResponse> {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/v1/repo/all`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: "*",  // Special value to fetch all public repos
          limit: Math.min(limit, 100),
          cursor: cursor || undefined,
          sortBy: sortBy,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch repositories: ${response.status}`);
    }

    const json = await response.json();
    
    // Sort by stars (descending) then by timestamp (most recent first)
    if (json.data && Array.isArray(json.data)) {
      json.data.sort((a: Repository, b: Repository) => {
        // First sort by stars (descending)
        if (b.stars !== a.stars) {
          return b.stars - a.stars;
        }
        // Then by timestamp (most recent first)
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
    }

    return json as RepositoriesResponse;
  } catch (error) {
    console.error("Error fetching repositories:", error);
    throw error;
  }
}
