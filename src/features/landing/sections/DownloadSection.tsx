import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Terminal, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { FC } from "react";

interface IconProps {
  className?: string;
}

const LinuxIcon: FC<IconProps> = ({ className = "h-12 w-12 mx-auto mb-4 object-contain" }) => (
  <img 
    src="https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg" 
    alt="Linux Tux" 
    className={className}
  />
);

const MacOSIcon: FC<IconProps> = ({ className = "h-12 w-12 mx-auto mb-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className={className}>
    <path d="M97.905 67.885c.174 18.8 16.494 25.057 16.674 25.137-.138.44-2.607 8.916-8.597 17.669-5.178 7.568-10.553 15.108-19.018 15.266-8.318.152-10.993-4.934-20.504-4.934-9.508 0-12.479 4.776-20.354 5.086-8.172.31-14.395-8.185-19.616-15.724C15.822 94.961 7.669 66.8 18.616 47.791c5.438-9.44 15.158-15.417 25.707-15.571 8.024-.153 15.598 5.398 20.503 5.398 4.902 0 14.106-6.676 23.782-5.696 4.051.169 15.421 1.636 22.722 12.324-.587.365-13.566 7.921-13.425 23.639M82.272 21.719c4.338-5.251 7.258-12.563 6.462-19.836-6.254.251-13.816 4.167-18.301 9.416-4.02 4.647-7.54 12.087-6.591 19.216 6.971.54 14.091-3.542 18.43-8.796" fill="#F5F5F7"/>
  </svg>
);

const WindowsIcon: FC<IconProps> = ({ className = "h-12 w-12 mx-auto mb-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className={className}>
    <path fill="#00ADEF" d="M126 1.637l-67 9.834v49.831l67-.534zM1.647 66.709l.003 42.404 50.791 6.983-.04-49.057zm56.82.68l.094 49.465 67.376 9.509.016-58.863zM1.61 19.297l.047 42.383 50.791-.289-.023-49.016z"/>
  </svg>
);

const platforms = [
  {
    name: "Linux",
    icon: LinuxIcon,
    downloadText: "Download for Linux",
    installPath: "/install/ubuntu"
  },
  {
    name: "macOS",
    icon: MacOSIcon,
    downloadText: "Download for macOS",
    installPath: "/install/macos"
  },
  {
    name: "Windows",
    icon: WindowsIcon,
    downloadText: "Download for Windows",
    installPath: "/install/windows"
  }
];

export default function DownloadSection() {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const curlCommand = "curl -fsSL https://dishank-sen.github.io/CodeFlow-CLI/install.sh | bash";

  const handleCopy = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNavigate = (path: string) => {
    navigate(path);
  };
  return (
    <section className="py-20 px-6 bg-gray-950 text-white font-vt323">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 text-white font-vt323">Get CodeFlow CLI</h2>
        <p className="text-gray-400 mb-8 font-vt323">
          Download the latest version for your platform
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {platforms.map((platform, index) => (
            <Card key={index} className="text-center bg-gray-900 border-gray-700 hover:border-blue-500 transition-colors cursor-pointer" onClick={() => handleNavigate(platform.installPath)}>
              <CardHeader>
                <platform.icon className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <CardTitle className="font-vt323">{platform.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNavigate(platform.installPath);
                  }}
                  className="w-full font-vt323"
                >
                  <Download className="mr-2 h-4 w-4" />
                  {platform.downloadText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center justify-center gap-2 text-white font-vt323">
              <Terminal className="h-5 w-5" />
              Install with curl
            </h3>
            <div className="flex gap-2 items-center justify-center">
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-vt323 text-sm">
                {curlCommand}
              </div>
              <button
                onClick={handleCopy}
                className="transition-colors cursor-pointer"
                title={copied ? "Copied!" : "Copy"}
              >
                {copied ? (
                  <Check className="h-5 w-5 text-green-400" />
                ) : (
                  <Copy className="h-5 w-5 text-gray-300 hover:text-gray-100" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 text-sm text-gray-400 font-vt323">
          Latest version: v0.0.1 • <a href="#" className="hover:text-blue-400">View all releases</a>
        </div>
      </div>
    </section>
  );
}