import { useNavigate, useParams } from "react-router-dom"
import { Badge } from "@/components/ui/badge"

interface RepoCardProps {
  name: string
  description: string
  language?: string | null
  stars?: number | null
}

export default function RepoCard({ name, description, language, stars }: RepoCardProps) {
  const navigate = useNavigate()
  const { userName } = useParams<{ userName?: string }>()

  const handleClick = () => {
    navigate(`/${userName}/${name}`)
  }

  return (
    <div
      onClick={handleClick}
      className="bg-[#161b22] rounded-md p-4 border border-gray-500/10 hover:bg-[#21262d] transition-colors shadow-sm flex flex-col cursor-pointer"
    >
      {/* Repository Name */}
      <h3 className="text-white font-semibold text-lg truncate">{name}</h3>

      {/* Description */}
      <p className="text-gray-400 mt-1 text-sm line-clamp-3">{description}</p>

      {/* Stats */}
      <div className="flex flex-wrap items-center gap-3 mt-3 text-gray-400 text-sm">
        {language && (
          <Badge className="bg-[#30363d] text-gray-300">{language}</Badge>
        )}
        {typeof stars === "number" && <span>★ {stars}</span>}
      </div>
    </div>
  )
}
