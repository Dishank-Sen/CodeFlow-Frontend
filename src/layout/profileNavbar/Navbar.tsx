import { useEffect, useState, useRef, useCallback } from "react"
import { Search, Plus, ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Link, NavLink, useNavigate } from "react-router-dom"
import logo from "@/assets/logo.svg"
import { useUserStore } from "@/store/userStore"

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

interface SearchResult {
  _id: string
  repoName: string
  description: string
  userName: string
  visibility: "public" | "private"
  stars: number
  forks: number
}

export default function ProfileNavbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navigate = useNavigate()
  const { isLoggedIn, userName, profileImg, setUser, clearUser } = useUserStore()

  useEffect(() => {
    if (isLoggedIn) return

    const ac = new AbortController()
    const getUserDetail = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/v1/profile/navbar`, {
          credentials: "include",
          signal: ac.signal,
        })
        if (!res.ok) return
        const json = await res.json()
        const d = json?.data
        if (!d) return
        setUser({
          id: d.userId ?? null,
          userName: d.userName ?? null,
          email: d.email ?? null,
          profileImg: d.profileImg ?? null,
        })
      } catch (err) {
        if ((err as any)?.name !== "AbortError") console.error("Navbar fetch error:", err)
      }
    }

    getUserDetail()
    return () => ac.abort()
  }, [isLoggedIn, setUser])

  // Debounced search with 300ms delay
  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query)

      // Clear previous timeout
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }

      if (!query.trim()) {
        setSearchResults([])
        setShowResults(false)
        return
      }

      // Set new timeout for debounced search
      searchTimeoutRef.current = setTimeout(async () => {
        try {
          setIsSearching(true)
          const res = await fetch(`${BACKEND_URL}/api/v1/repo/search?q=${encodeURIComponent(query)}`, {
            method: "GET",
            credentials: "include",
          })

          if (!res.ok) {
            setSearchResults([])
            setShowResults(false)
            return
          }

          const data = await res.json()
          setSearchResults(data.data?.repositories || [])
          setShowResults(true)
        } catch (err) {
          console.error("Search error:", err)
          setSearchResults([])
          setShowResults(false)
        } finally {
          setIsSearching(false)
        }
      }, 300) // 300ms debounce delay
    },
    []
  )

  const handleSignOut = async () => {
    try {
      await fetch(`${BACKEND_URL}/api/v1/auth/logout`, {
        method: "POST",
        credentials: "include",
      })
    } catch (e) {
      console.error(e)
    } finally {
      clearUser()
      navigate("/")
    }
  }

  const handleRepoClick = (repoUserName: string, repoName: string) => {
    setSearchQuery("")
    setSearchResults([])
    setShowResults(false)
    navigate(`/${repoUserName}/${repoName}`)
  }

  return (
    <header className="w-full bg-[#0d1117] text-gray-200">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <Link to="/">
            <img src={logo} alt="logo" className="w-8 h-8 rounded-full" />
          </Link>
          <span className="text-white font-semibold text-sm">@{userName ?? ""}</span>
        </div>

        <div className="flex items-center gap-3 relative">
          {/* Desktop Search */}
          <div className="hidden md:block relative">
            <Input
              placeholder="Search repositories..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => searchQuery && setShowResults(true)}
              className="bg-[#161b22] border-gray-700 text-gray-200 placeholder:text-gray-500 w-60 focus-visible:ring-gray-700"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSearchResults([])
                  setShowResults(false)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Search Results Dropdown */}
            {showResults && (searchResults.length > 0 || isSearching) && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#161b22] border border-gray-700 rounded-lg shadow-lg z-50">
                {isSearching ? (
                  <div className="px-4 py-3 text-gray-400 text-sm">Searching...</div>
                ) : searchResults.length > 0 ? (
                  <div className="max-h-96 overflow-y-auto">
                    {searchResults.map((repo) => (
                      <button
                        key={repo._id}
                        onClick={() => handleRepoClick(repo.userName, repo.repoName)}
                        className="w-full px-4 py-3 text-left hover:bg-[#0d1117] transition border-b border-gray-700 last:border-b-0"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {repo.userName}/{repo.repoName}
                            </p>
                            <p className="text-xs text-gray-400 truncate mt-1">
                              {repo.description || "No description"}
                            </p>
                          </div>
                          <div className="ml-2 shrink-0 text-xs text-gray-500 whitespace-nowrap">
                            ⭐ {repo.stars}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-3 text-gray-400 text-sm">No repositories found</div>
                )}
              </div>
            )}
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="md:hidden text-gray-400 hover:text-white"
            onClick={() => setSearchOpen((s) => !s)}
          >
            <Search className="h-5 w-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white flex items-center">
                <Plus className="h-5 w-5" />
                <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#161b22] border-gray-700 text-gray-200 w-56">
              <DropdownMenuItem asChild className="hover:bg-[#0d1117] focus:bg-[#0d1117] cursor-pointer">
                <NavLink to="/newRepository" className="w-full">
                  New repository
                </NavLink>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 hover:opacity-90">
                {profileImg ? (
                  <img src={profileImg} alt="profile" className="w-8 h-8 rounded-full" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-700" />
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#161b22] border-gray-700 text-gray-200 w-56">
              <DropdownMenuLabel>
                Signed in as <span className="font-medium text-white">{userName ?? ""}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-gray-700" />
              <DropdownMenuItem asChild className="hover:bg-[#0d1117] focus:bg-[#0d1117] cursor-pointer">
                <NavLink to={`/${userName}`} className="w-full">
                  Your profile
                </NavLink>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="hover:bg-[#0d1117] focus:bg-[#0d1117] cursor-pointer">
                <NavLink to="/settings" className="w-full">
                  Settings
                </NavLink>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-700" />
              <DropdownMenuItem 
                onClick={handleSignOut}
                className="hover:bg-[#0d1117] focus:bg-[#0d1117] cursor-pointer text-red-400 hover:text-red-300"
              >
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile Search */}
      {searchOpen && (
        <div className="md:hidden bg-[#0d1117] px-4 py-2 border-t border-[#30363d] relative">
          <div className="relative">
            <Input
              placeholder="Search repositories..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => searchQuery && setShowResults(true)}
              className="bg-[#161b22] border-gray-700 text-gray-200 placeholder:text-gray-500 w-full focus-visible:ring-gray-700 pr-8"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSearchResults([])
                  setShowResults(false)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Mobile Search Results */}
            {showResults && (searchResults.length > 0 || isSearching) && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#161b22] border border-gray-700 rounded-lg shadow-lg z-50">
                {isSearching ? (
                  <div className="px-4 py-3 text-gray-400 text-sm">Searching...</div>
                ) : searchResults.length > 0 ? (
                  <div className="max-h-96 overflow-y-auto">
                    {searchResults.map((repo) => (
                      <button
                        key={repo._id}
                        onClick={() => handleRepoClick(repo.userName, repo.repoName)}
                        className="w-full px-4 py-3 text-left hover:bg-[#0d1117] transition border-b border-gray-700 last:border-b-0"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {repo.userName}/{repo.repoName}
                            </p>
                            <p className="text-xs text-gray-400 truncate mt-1">
                              {repo.description || "No description"}
                            </p>
                          </div>
                          <div className="ml-2 shrink-0 text-xs text-gray-500 whitespace-nowrap">
                            ⭐ {repo.stars}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-3 text-gray-400 text-sm">No repositories found</div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
