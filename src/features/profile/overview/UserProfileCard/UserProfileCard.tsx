import { useEffect, useState, useRef } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useUserStore } from "@/store/userStore"

interface ProfileCardData {
  userId?: string | null
  userName?: string | null
  email?: string | null
  profileImg?: string | null
  bio?: string | null
  followerCount?: number | null
  followingCount?: number | null
}

export default function UserProfileCard() {
  const { userName: routeUserName } = useParams<{ userName?: string }>()
  const navigate = useNavigate()
  const storeUser = useUserStore()

  const [profile, setProfile] = useState<ProfileCardData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const acRef = useRef<AbortController | null>(null)

  // helper to determine owner relationship
  const isOwner = Boolean(
    (storeUser.userName && routeUserName && storeUser.userName === routeUserName) ||
    (!routeUserName && storeUser.isLoggedIn)
  )

  useEffect(() => {
    // reset state when route changes
    setProfile(null)
    setError(null)
    setLoading(false)

    const ac = new AbortController()
    acRef.current = ac

    const fetchProfile = async () => {
      setLoading(true)
      setError(null)

      try {
        let url = `${import.meta.env.VITE_BACKEND_URL}/api/v1/profile/card`
        if (routeUserName && !(storeUser.userName === routeUserName)) {
          url = `${url}?userName=${encodeURIComponent(routeUserName)}`
        }

        const res = await fetch(url, {
          method: "GET",
          credentials: "include",
          signal: ac.signal,
          headers: { Accept: "application/json" },
        })
        console.log(res)
        if (!res.ok) {
          if (res.status === 401) setError("Not authenticated")
          else if (res.status === 404) setError("User not found")
          else setError(`Failed to fetch profile (${res.status})`)
          return
        }

        const json = await res.json().catch(() => null)
        const d = json?.data

        if (!d) {
          setError("No profile data")
          return
        }

        const fetched: ProfileCardData = {
          userId: d.userId ?? null,
          userName: d.userName ?? null,
          email: d.email ?? null,
          profileImg: d.profileImg ?? null,
          bio: d.bio ?? null,
          followerCount: typeof d.followerCount === "number" ? d.followerCount : null,
          followingCount: typeof d.followingCount === "number" ? d.followingCount : null,
        }

        setProfile(fetched)

        // update store only when owner data
        if (
          (routeUserName && storeUser.userName === routeUserName) ||
          (!routeUserName && storeUser.isLoggedIn)
        ) {
          storeUser.setUser({
            id: fetched.userId ?? storeUser.id ?? null,
            userName: fetched.userName ?? storeUser.userName ?? null,
            email: fetched.email ?? storeUser.email ?? null,
            profileImg: fetched.profileImg ?? storeUser.profileImg ?? null,
            bio: fetched.bio ?? storeUser.bio,
            followerCount: fetched.followerCount ?? storeUser.followerCount,
            followingCount: fetched.followingCount ?? storeUser.followingCount,
          })
        }
      } catch (err) {
        if ((err as any)?.name !== "AbortError") {
          console.error("Profile card fetch error:", err)
          setError("Failed to load profile")
        }
      } finally {
        setLoading(false)
      }
    }

    // use store if no route param and store has profile fields
    if (
      !routeUserName &&
      storeUser &&
      (storeUser.bio !== undefined || storeUser.followerCount !== undefined || storeUser.followingCount !== undefined)
    ) {
      setProfile({
        userId: storeUser.id ?? null,
        userName: storeUser.userName ?? null,
        email: storeUser.email ?? null,
        profileImg: storeUser.profileImg ?? null,
        bio: storeUser.bio ?? null,
        followerCount: storeUser.followerCount ?? null,
        followingCount: storeUser.followingCount ?? null,
      })
      return () => ac.abort()
    }

    fetchProfile()

    return () => {
      ac.abort()
      acRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeUserName, storeUser.userName, storeUser.isLoggedIn])

  const p = profile ?? null

  return (
    <div className="text-center flex flex-col items-center p-6 bg-transparent">
      {error && (
        <div className="mb-3 px-3 py-2 w-full text-sm text-red-300 bg-red-900/20 rounded">
          {error}
        </div>
      )}

      <Avatar className="w-28 h-28 border border-gray-700 shadow-sm">
        {p?.profileImg ? (
          <AvatarImage src={p.profileImg} alt={p.userName ?? "profile"} />
        ) : (
          <AvatarFallback className="bg-gray-700 text-gray-300 text-lg">
            {p?.userName ? p.userName[0] : undefined}
          </AvatarFallback>
        )}
      </Avatar>

      <h2 className="text-white font-semibold text-2xl mt-4 tracking-wide">
        {p?.userName ?? (loading ? "Loading..." : undefined)}
      </h2>

      <Badge variant="secondary" className="mt-2 bg-[#161b22] text-gray-300 border border-[#30363d]">
        {p?.email ?? (isOwner && loading ? "Loading..." : undefined)}
      </Badge>

      {p?.bio !== undefined && p?.bio !== null && (
        <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-xs min-h-12">
          {loading ? "Loading..." : p.bio}
        </p>
      )}

      <Separator className="bg-[#30363d] my-5 w-2/3" />

      <div className="flex justify-center gap-8 text-gray-300 text-sm">
        <div className="flex flex-col items-center">
          <span className="text-white font-medium">
            {p?.followerCount ?? (loading ? "…" : undefined)}
          </span>
          <span className="text-gray-400 text-xs">Followers</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-white font-medium">
            {p?.followingCount ?? (loading ? "…" : undefined)}
          </span>
          <span className="text-gray-400 text-xs">Following</span>
        </div>
      </div>

      {isOwner ? (
        <button
          onClick={() => navigate("/edit-profile")}
          className="mt-6 px-4 py-2 text-sm bg-[#238636] hover:bg-[#2ea043] text-white font-medium rounded-lg transition-all"
        >
          Edit Profile
        </button>
      ) : null}
    </div>
  )
}
