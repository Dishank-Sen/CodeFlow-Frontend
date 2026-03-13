import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock, TreePine, History, Move, WifiOff } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "File Watcher",
    description: "fsnotify-based monitoring for real-time file change detection"
  },
  {
    icon: Clock,
    title: "Debounced Writes",
    description: "Noise-free history with intelligent write debouncing"
  },
  {
    icon: TreePine,
    title: "File Tree Tracking",
    description: "Maintains a live, accurate representation of your project structure"
  },
  {
    icon: History,
    title: "Root Timeline",
    description: "Comprehensive history log of all file operations"
  },
  {
    icon: Move,
    title: "Rename/Move Detection",
    description: "Tracks file renames and moves as single operations"
  },
  {
    icon: WifiOff,
    title: "Local-First",
    description: "Works completely offline with local storage"
  }
];

export default function Features() {
  return (
    <section className="py-20 px-6 bg-gray-950 text-white font-vt323">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-white font-vt323">How it helps</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-vt323">
            CodeFlow CLI provides powerful features to track and understand your project's evolution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-gray-700 bg-gray-900 text-white">
              <CardHeader>
                <feature.icon className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle className="text-lg font-vt323">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-vt323">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}