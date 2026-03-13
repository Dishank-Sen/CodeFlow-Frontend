/**
 * Profile API service functions for fetching user packages, projects, and other profile data
 */

export interface Package {
  id: string;
  name: string;
  version: string;
  description?: string;
  repository?: string;
  downloads?: number;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  url?: string;
  image?: string;
  tags?: string[];
}

export interface StarredRepo {
  userName: string;
  repoName: string;
  description?: string;
  language?: string;
  stars?: number;
  visibility?: string;
}

export async function fetchUserPackages(
  userName: string,
  signal?: AbortSignal
): Promise<Package[]> {
  const url = `${import.meta.env.VITE_BACKEND_URL}/api/v1/profile/${userName}/packages`;
  
  try {
    const res = await fetch(url, {
      method: "GET",
      credentials: "include",
      signal,
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Not authenticated");
      }
      if (res.status === 404) {
        return [];
      }
      throw new Error(`Failed to fetch packages (${res.status})`);
    }

    const json = await res.json().catch(() => ({}));
    const raw = json?.data;

    if (!Array.isArray(raw)) {
      return [];
    }

    return raw as Package[];
  } catch (err) {
    if ((err as any)?.name === "AbortError") {
      throw err;
    }
    throw err;
  }
}

export async function fetchUserProjects(
  userName: string,
  signal?: AbortSignal
): Promise<Project[]> {
  const url = `${import.meta.env.VITE_BACKEND_URL}/api/v1/profile/${userName}/projects`;
  
  try {
    const res = await fetch(url, {
      method: "GET",
      credentials: "include",
      signal,
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Not authenticated");
      }
      if (res.status === 404) {
        return [];
      }
      throw new Error(`Failed to fetch projects (${res.status})`);
    }

    const json = await res.json().catch(() => ({}));
    const raw = json?.data;

    if (!Array.isArray(raw)) {
      return [];
    }

    return raw as Project[];
  } catch (err) {
    if ((err as any)?.name === "AbortError") {
      throw err;
    }
    throw err;
  }
}

export async function fetchStarredRepos(
  signal?: AbortSignal
): Promise<StarredRepo[]> {
  const url = `${import.meta.env.VITE_BACKEND_URL}/api/v1/repo/starred`;
  
  try {
    const res = await fetch(url, {
      method: "GET",
      credentials: "include",
      signal,
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Not authenticated");
      }
      if (res.status === 404) {
        return [];
      }
      throw new Error(`Failed to fetch starred repositories (${res.status})`);
    }

    const json = await res.json().catch(() => ({}));
    const raw = json?.data;

    if (!Array.isArray(raw)) {
      return [];
    }

    return raw as StarredRepo[];
  } catch (err) {
    if ((err as any)?.name === "AbortError") {
      throw err;
    }
    throw err;
  }
}
