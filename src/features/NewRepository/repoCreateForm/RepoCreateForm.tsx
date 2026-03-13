import { useState } from "react"
import RepoNameInput from "../repoNameInput/RepoNameInput"
import RepoDescriptionInput from "../repoDescriptionInput/RepoDescriptionInput"
import RepoVisibilitySelect from "../repoVisibilitySelect/RepoVisibilitySelect"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import CreateRepoButton from "../createRepoButton/CreateRepoButton"
import { Toaster, toast } from "sonner"
import { useNavigate } from "react-router-dom"

// client-side validation regex (matches server-side)
const REPO_NAME_RE = /^[A-Za-z0-9._-]{1,100}$/

export default function RepoCreateForm() {
  const [repoName, setRepoName] = useState("")
  const [description, setDescription] = useState("")
  const [visibility, setVisibility] = useState<"public" | "private">("public")
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{ repoName?: string; description?: string } | null>(null)
  const navigate = useNavigate()

  const validate = () => {
    const errs: { repoName?: string; description?: string } = {}
    const name = repoName.trim()
    if (!name) errs.repoName = "Repository name is required"
    else if (!REPO_NAME_RE.test(name)) errs.repoName = "Use letters, numbers, dots, underscores or hyphens (no spaces). Max 100 chars."
    if (description && description.length > 2000) errs.description = "Description must be at most 2000 characters."
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFieldErrors(null)
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      return
    }

    setLoading(true)
    try {
      const payload = {
        repoName: repoName.trim(),
        description: description.trim(),
        visibility
      }

      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/repo/new`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload)
      })

      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        toast.success(data.message ?? "Repository created")
        const url = `/${data?.data?.userName}/${data?.data?.repoName}`
        navigate(url)
        setRepoName("")
        setDescription("")
        setVisibility("public")
      } else {
        // handle common server responses
        if (res.status === 400 && data?.error === "VALIDATION_ERROR") {
          // map server validation details to field errors if available
          const details = Array.isArray(data.details) ? data.details : []
          const newErrs: any = {}
          details.forEach((d: any) => { if (d.param) newErrs[d.param] = d.msg })
          setFieldErrors(newErrs)
          toast.error("Validation failed")
        } else if (res.status === 401) {
          toast.error(data.message || "Not authenticated")
          // optionally redirect to login
        } else if (res.status === 409) {
          toast.error(data.message || "Repository name already taken")
          setFieldErrors({ repoName: "Repository name already taken" })
        } else {
          toast.error(data?.message ?? `Failed to create repository (${res.status})`)
        }
      }
    } catch (err: any) {
      console.error("Create repo error:", err)
      toast.error(err?.message ?? "Network error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Toaster position="top-right" richColors />
      <Card className="bg-[#161b22] border border-gray-500/10 shadow-none w-full max-w-2xl mx-auto mt-6">
        <CardHeader>
          <CardTitle className="text-white">Create a new repository</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <RepoNameInput value={repoName} onChange={setRepoName} error={fieldErrors?.repoName} />
            <RepoDescriptionInput value={description} onChange={setDescription} error={fieldErrors?.description} />
            <RepoVisibilitySelect value={visibility} onChange={setVisibility} />
            <CreateRepoButton disabled={loading} loading={loading} />
          </form>
        </CardContent>
      </Card>
    </>
  )
}
