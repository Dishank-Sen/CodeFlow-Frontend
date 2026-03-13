import { Button } from "@/components/ui/button";
import { Download, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function InstallationMacOS() {
  const [copied, setCopied] = useState<string | null>(null);
  const navigate = useNavigate();

  const commands = {
    script: "curl -fsSL https://dishank-sen.github.io/CodeFlow-CLI/install.sh | bash",
    brew1: "brew tap Dishank-Sen/codeflow",
    brew2: "brew install codeflow",
    manual_amd64: "curl -L https://github.com/Dishank-Sen/CodeFlow-CLI/releases/download/v0.0.1/codeflow-darwin-amd64 -o codeflow",
    manual_arm64: "curl -L https://github.com/Dishank-Sen/CodeFlow-CLI/releases/download/v0.0.1/codeflow-darwin-arm64 -o codeflow",
    manual2: "chmod +x codeflow",
    manual3: "sudo mv codeflow /usr/local/bin/",
    verify: "codeflow --version",
  };

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(commands[key as keyof typeof commands]);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDownload = () => {
    const base =
      "https://github.com/Dishank-Sen/CodeFlow-CLI/releases/latest/download";

    const ua = navigator.userAgent.toLowerCase();

    // default to amd64 (safe fallback)
    let arch = "amd64";

    // detect Apple Silicon
    if (ua.includes("arm") || ua.includes("apple")) {
      arch = "arm64";
    }

    window.location.href = `${base}/codeflow-darwin-${arch}`;
  };


  return (
    <div className="min-h-screen bg-gray-950 text-white font-vt323 py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate("/")}
          className="mb-8 text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
        >
          ← Back to Home
        </button>

        <h1 className="text-4xl font-bold mb-2 text-white">CodeFlow CLI for macOS</h1>
        <p className="text-gray-400 mb-8">Complete installation guide for Intel and Apple Silicon Macs</p>

        {/* Quick Install */}
        <section className="mb-12 bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Quick Install (Recommended)</h2>
          <p className="text-gray-300 mb-4">Auto-detects your system and installs globally:</p>
          
          <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
            <code className="text-sm text-gray-100 overflow-auto">{commands.script}</code>
            <button
              onClick={() => handleCopy("script")}
              className="ml-4 transition-colors cursor-pointer shrink-0"
              title={copied === "script" ? "Copied!" : "Copy"}
            >
              {copied === "script" ? (
                <Check className="h-5 w-5 text-green-400" />
              ) : (
                <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
              )}
            </button>
          </div>
        </section>

        {/* Installation Methods */}
        <section className="mb-12 space-y-6">
          <h2 className="text-2xl font-bold">Installation Methods</h2>

          {/* Method 1 */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">Method 1: Script (Fastest)</h3>
            <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
              <code className="text-sm text-gray-100 overflow-auto">{commands.script}</code>
              <button
                onClick={() => handleCopy("script")}
                className="ml-4 transition-colors cursor-pointer shrink-0"
              >
                {copied === "script" ? (
                  <Check className="h-5 w-5 text-green-400" />
                ) : (
                  <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                )}
              </button>
            </div>
          </div>

          {/* Method 2 */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">Method 2: Homebrew (Recommended)</h3>
            <p className="text-gray-300 mb-4">Seamless macOS package management:</p>
            <div className="space-y-3">
              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.brew1}</code>
                <button
                  onClick={() => handleCopy("brew1")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "brew1" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.brew2}</code>
                <button
                  onClick={() => handleCopy("brew2")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "brew2" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Method 3 */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">Method 3: Manual Binary</h3>
            <p className="text-gray-300 mb-4">For advanced users. Choose your Mac architecture:</p>
            
            {/* Intel/AMD64 Section */}
            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2 font-semibold">For Intel Macs (x86_64/AMD64):</p>
              <div className="space-y-3">
                <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                  <code className="text-sm text-gray-100 overflow-auto">{commands.manual_amd64}</code>
                  <button
                    onClick={() => handleCopy("manual_amd64")}
                    className="ml-4 transition-colors cursor-pointer shrink-0"
                  >
                    {copied === "manual_amd64" ? (
                      <Check className="h-5 w-5 text-green-400" />
                    ) : (
                      <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                    )}
                  </button>
                </div>
                <a 
                  href="https://github.com/Dishank-Sen/CodeFlow-CLI/releases/download/v0.0.1/codeflow-darwin-amd64"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-blue-400 hover:text-blue-300 text-sm"
                >
                  Direct Download (Intel/AMD64)
                </a>
              </div>
            </div>

            {/* ARM64/Apple Silicon Section */}
            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2 font-semibold">For Apple Silicon Macs (M1/M2/M3, ARM64):</p>
              <div className="space-y-3">
                <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                  <code className="text-sm text-gray-100 overflow-auto">{commands.manual_arm64}</code>
                  <button
                    onClick={() => handleCopy("manual_arm64")}
                    className="ml-4 transition-colors cursor-pointer shrink-0"
                  >
                    {copied === "manual_arm64" ? (
                      <Check className="h-5 w-5 text-green-400" />
                    ) : (
                      <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                    )}
                  </button>
                </div>
                <a 
                  href="https://github.com/Dishank-Sen/CodeFlow-CLI/releases/download/v0.0.1/codeflow-darwin-arm64"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-blue-400 hover:text-blue-300 text-sm"
                >
                  Direct Download (Apple Silicon/ARM64)
                </a>
              </div>
            </div>

            {/* Common steps */}
            <div className="border-t border-gray-700 pt-4">
              <p className="text-sm text-gray-400 mb-2 font-semibold">Then run these commands:</p>
              <div className="space-y-3">
                <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                  <code className="text-sm text-gray-100 overflow-auto">{commands.manual2}</code>
                  <button
                    onClick={() => handleCopy("manual2")}
                    className="ml-4 transition-colors cursor-pointer shrink-0"
                  >
                    {copied === "manual2" ? (
                      <Check className="h-5 w-5 text-green-400" />
                    ) : (
                      <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                    )}
                  </button>
                </div>
                <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                  <code className="text-sm text-gray-100 overflow-auto">{commands.manual3}</code>
                  <button
                    onClick={() => handleCopy("manual3")}
                    className="ml-4 transition-colors cursor-pointer shrink-0"
                  >
                    {copied === "manual3" ? (
                      <Check className="h-5 w-5 text-green-400" />
                    ) : (
                      <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Verify Installation */}
        <section className="mb-12 bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Verify Installation</h2>
          <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
            <code className="text-sm text-gray-100">{commands.verify}</code>
            <button
              onClick={() => handleCopy("verify")}
              className="ml-4 transition-colors cursor-pointer shrink-0"
            >
              {copied === "verify" ? (
                <Check className="h-5 w-5 text-green-400" />
              ) : (
                <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
              )}
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-3">Expected output: <code>codeflow version 0.0.1</code></p>
        </section>

        {/* Download Button */}
        <section className="mb-12 text-center">
          <Button
            onClick={handleDownload}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white font-vt323 px-8 py-3 cursor-pointer"
          >
            <Download className="mr-2 h-5 w-5" />
            Download codeflow-darwin
          </Button>
          <p className="text-gray-400 text-sm mt-4">Auto-detects Intel (x86_64) and Apple Silicon (arm64)</p>
        </section>
      </div>
    </div>
  );
}
