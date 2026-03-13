import { Card, CardContent } from "@/components/ui/card"

export default function ExtraSection() {
  const stats = [
    { label: "Contributions", value: 540 },
    { label: "Projects", value: 12 },
    { label: "Stars", value: 300 },
  ]

  return (
    <Card className="bg-[#161b22] border border-gray-500/10 shadow-none w-full">
      <CardContent className="p-4">
        <h2 className="text-white text-xl font-semibold mb-4">Stats</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-white font-bold text-lg">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
