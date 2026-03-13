import { Button } from "@/components/ui/button"

interface Props {
  children?: React.ReactNode
  type?: "button" | "submit"
  disabled?: boolean
  loading?: boolean
  className?: string
}

export default function CreateRepoButton({ children = "Create repository", type = "submit", disabled = false, loading = false, className = "" }: Props) {
  return (
    <div className="flex justify-end">
      <Button
        type={type}
        disabled={disabled}
        className={`bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 ${className}`}
      >
        {loading ? "Creating..." : children}
      </Button>
    </div>
  )
}
