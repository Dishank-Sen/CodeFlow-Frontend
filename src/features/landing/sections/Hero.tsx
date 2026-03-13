import { Button } from "@/components/ui/button";
import { Github, Download, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const [latestVersion, setLatestVersion] = useState("")
  const navigate = useNavigate()
  useEffect(() => {
    const getLatestVersion = async () => {
      const res = await fetch(
        "https://api.github.com/repos/Dishank-Sen/CodeFlow-CLI/releases/latest"
      );
  
      const data = await res.json();
      setLatestVersion(data.tag_name);
    };

    getLatestVersion()
  },[])
  return (
    <section className="bg-gray-950 text-white py-20 px-6 font-vt323">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-5xl font-bold mb-4 font-vt323">
              CodeFlow CLI — track file changes automatically
            </h1>
            <p className="text-xl text-gray-300 font-vt323">
              A lightweight CLI that monitors your project, records events (create/write/rename/move/remove), builds a live file-tree, and stores history locally.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 font-vt323 cursor-pointer" onClick={() => navigate("/?tab=products")}>
              <Download className="mr-2 h-5 w-5" />
              Download CLI
            </Button>
            <Button variant="outline" size="lg" className="border-gray-600 text-gray-300 hover:bg-gray-800 font-vt323">
              <BookOpen className="mr-2 h-5 w-5" />
              View Docs
            </Button>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-400 font-vt323">
            <span>Latest version: {latestVersion}</span>
            <a href="https://github.com/Dishank-Sen/CodeFlow-CLI" target="_blank" className="hover:text-white flex items-center gap-1">
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Right: Terminal Preview */}
        <div className="bg-gray-950 border border-gray-700 rounded-lg p-6 font-vt323 text-sm">
          <div className="text-green-400 mb-2">$ codeflow init</div>
          <div className="text-gray-300 mb-2">Initializing CodeFlow in current directory...</div>
          <div className="text-green-400 mb-2">$ codeflow start</div>
          <div className="text-gray-300 mb-2">Watching for file changes...</div>
          <div className="text-yellow-400">Detected: create src/main.ts</div>
          <div className="text-yellow-400">Timeline updated at 2026-01-14 10:30:00</div>
        </div>
      </div>
    </section>
  );
}