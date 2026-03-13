import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface RepoNameInputProps {
  value: string
  onChange: (val: string) => void
  error?: string | null
}

export default function RepoNameInput({ value, onChange, error }: RepoNameInputProps) {
  return (
    <div className="flex flex-col space-y-1">
      <Label htmlFor="repoName" className="text-gray-200">Repository name</Label>
      <Input
        id="repoName"
        placeholder="my-awesome-repo"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`bg-[#0d1117] border ${error ? "border-red-600" : "border-gray-500/20"} text-gray-200`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "repoNameError" : undefined}
      />
      <p className="text-gray-400 text-sm">Choose a short, memorable name. Allowed: letters, numbers, dot, underscore, hyphen.</p>
      {error && <p id="repoNameError" className="text-red-300 text-sm mt-1">{error}</p>}
    </div>
  )
}
