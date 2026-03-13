import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface RepoVisibilitySelectProps {
  value: "public" | "private"
  onChange: (val: "public" | "private") => void
}

export default function RepoVisibilitySelect({ value, onChange }: RepoVisibilitySelectProps) {
  return (
    <div className="flex flex-col space-y-1">
      <Label className="text-gray-200">Visibility</Label>
      <RadioGroup value={value} onValueChange={(v) => onChange(v as "public" | "private")} className="flex gap-6">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="public" id="public" className="bg-[#0d1117] border border-gray-500/20" />
          <Label htmlFor="public" className="text-gray-200">Public</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="private" id="private" className="bg-[#0d1117] border border-gray-500/20" />
          <Label htmlFor="private" className="text-gray-200">Private</Label>
        </div>
      </RadioGroup>
      <p className="text-gray-400 text-sm">Public repositories are visible to everyone. Private repositories are only visible to you and collaborators.</p>
    </div>
  )
}
