import { CheckCircle, TrendingUp, FileSearch, Bug, Zap } from "lucide-react";

const capabilities = [
  {
    icon: TrendingUp,
    title: "Track project evolution",
    description: "Monitor how your codebase grows and changes over time"
  },
  {
    icon: FileSearch,
    title: "Generate audit trails",
    description: "Create detailed logs of all file operations for compliance"
  },
  {
    icon: CheckCircle,
    title: "Build time-travel views",
    description: "Explore your filesystem at any point in its history"
  },
  {
    icon: Bug,
    title: "Debug file changes",
    description: "Understand what tools or editors modified your files"
  },
  {
    icon: Zap,
    title: "Integrate with automation",
    description: "Connect with CI/CD pipelines and other dev tools"
  }
];

export default function Capabilities() {
  return (
    <section className="py-20 px-6 bg-gray-950 text-white font-vt323">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-white font-vt323">What you can do with CodeFlow</h2>
          <p className="text-gray-400 font-vt323">
            Powerful capabilities for developers and teams
          </p>
        </div>

        <div className="space-y-8">
          {capabilities.map((item, index) => (
            <div key={index} className="flex items-start gap-6 p-6 rounded-lg border border-gray-700 bg-gray-900 hover:bg-gray-800 transition-colors">
              <item.icon className="h-8 w-8 text-green-600 mt-1 shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white font-vt323">{item.title}</h3>
                <p className="text-gray-400 font-vt323">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}