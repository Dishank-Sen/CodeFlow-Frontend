import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface RepoDescriptionInputProps {
  value: string
  onChange: (val: string) => void
  error?: string | null
}

export default function RepoDescriptionInput({ value, onChange, error }: RepoDescriptionInputProps) {
  return (
    <div className="flex flex-col space-y-1">
      <Label htmlFor="repoDescription" className="text-gray-200">Description (optional)</Label>
      <Textarea
        id="repoDescription"
        placeholder="A brief description of your repository"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`bg-[#0d1117] border ${error ? "border-red-600" : "border-gray-500/20"} text-gray-200`}
        rows={3}
      />
      <div className="flex justify-between">
        <p className="text-gray-400 text-sm">Add a short description so others know what your repository is about.</p>
        <p className="text-gray-400 text-xs">{value.length}/2000</p>
      </div>
      {error && <p className="text-red-300 text-sm mt-1">{error}</p>}
    </div>
  )
}
