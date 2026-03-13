import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import RepoCard from "../repoCard/RepoCard"

type Repo = {
  repoName: string
  description?: string
  language?: string
  stars?: number
  visibility?: string
  pinned?: boolean
}

export default function PinnedRepos() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const { userName } = useParams<{ userName?: string }>()

  useEffect(() => {
    let aborted = false
    const ac = new AbortController()

    const fetchPinned = async () => {
      setLoading(true)
      setError(null)
      try {
        // Pass userName as query parameter to view other users' public pinned repos
        const url = new URL(`${import.meta.env.VITE_BACKEND_URL}/api/v1/repo/pinned`)
        if (userName) {
          url.searchParams.set("userName", userName)
        }

        const res = await fetch(url.toString(), {
          method: "GET",
          credentials: "include",
          signal: ac.signal,
          headers: { Accept: "application/json" },
        })

        // handle non-200 responses with body parsing where useful
        if (!res.ok) {
          if (res.status === 401) {
            setError("Not authenticated")
            return
          }

          // parse body to get specific error code/message (server returns JSON)
          let body: any = null
          try { body = await res.json() } catch (e) { /* ignore parse error */ }

          if (res.status === 404) {
            // server returns NO-PINNED-REPO when there are no pinned repos
            if (body?.error === "NO-PINNED-REPO") {
              // show a friendly non-error UI state instead of error
              setRepos([])
              return
            }
            // other 404 reasons (user not found)
            setError(body?.message ?? "Not found")
            return
          }

          setError(`Failed to fetch pinned repos (${res.status})`)
          return
        }

        const json = await res.json()
        const raw = json?.data

        if (!Array.isArray(raw) || raw.length === 0) {
          setRepos([])
          return
        }

        // backend now returns an array of repo objects directly
        if (!aborted) setRepos(raw as Repo[])
      } catch (err) {
        if ((err as any)?.name !== "AbortError") {
          console.error("Failed to fetch pinned repos:", err)
          setError("Failed to load pinned repositories")
        }
      } finally {
        if (!aborted) setLoading(false)
      }
    }

    fetchPinned()
    return () => {
      aborted = true
      ac.abort()
    }
  }, [userName])

  if (loading) {
    return <div className="text-gray-400">Loading pinned repositories...</div>
  }

  if (error) {
    return <div className="text-red-300">{error}</div>
  }

  if (!repos.length) {
    return <div className="text-gray-400">No pinned repositories.</div>
  }

  return (
    <div className="space-y-4">
      <h2 className="text-white text-xl font-semibold">Pinned Repositories</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo) => (
          <RepoCard
            key={repo.repoName}
            name={repo.repoName}
            description={repo.description ?? ""}
            language={repo.language}
            stars={repo.stars}
          />
        ))}
      </div>
    </div>
  )
}
