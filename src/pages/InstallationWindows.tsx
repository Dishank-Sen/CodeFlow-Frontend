import { Button } from "@/components/ui/button";
import { Download, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function InstallationWindows() {
  const [copied, setCopied] = useState<string | null>(null);
  const navigate = useNavigate();

  const commands = {
    scoop_policy: "Set-ExecutionPolicy RemoteSigned -Scope CurrentUser",
    scoop_install: "irm get.scoop.sh | iex",
    scoop_bucket: "scoop bucket add codeflow https://github.com/Dishank-Sen/codeflow-scoop",
    scoop_add: "scoop install codeflow",
    manual_download: "curl -L -o codeflow.exe https://github.com/Dishank-Sen/CodeFlow-CLI/releases/latest/download/codeflow-windows-amd64.exe",
    manual_mkdir: "mkdir $HOME\\bin -Force",
    manual_move: "move codeflow.exe $HOME\\bin\\",
    manual_path: "setx PATH \"$HOME\\bin;$env:PATH\"",
    verify: "codeflow --version",
    uninstall: "scoop uninstall codeflow",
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
    const platform = navigator.platform.toLowerCase();

    // safe default
    let arch = "amd64";

    // detect ARM Windows
    if (platform.includes("arm") || ua.includes("arm")) {
      arch = "arm64";
    }

    window.location.href = `${base}/codeflow-windows-${arch}.exe`;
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

        <h1 className="text-4xl font-bold mb-2 text-white">CodeFlow CLI for Windows</h1>
        <p className="text-gray-400 mb-8">Installation guide for Windows 10 and 11 using Scoop</p>

        {/* Quick Install */}
        <section className="mb-12 bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Quick Install (Recommended)</h2>
          <p className="text-gray-300 mb-4">Scoop installs without admin rights and auto-manages PATH:</p>
          
          <div className="space-y-3">
            <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
              <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_policy}</code>
              <button
                onClick={() => handleCopy("scoop_policy")}
                className="ml-4 transition-colors cursor-pointer shrink-0"
                title={copied === "scoop_policy" ? "Copied!" : "Copy"}
              >
                {copied === "scoop_policy" ? (
                  <Check className="h-5 w-5 text-green-400" />
                ) : (
                  <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                )}
              </button>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
              <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_install}</code>
              <button
                onClick={() => handleCopy("scoop_install")}
                className="ml-4 transition-colors cursor-pointer shrink-0"
              >
                {copied === "scoop_install" ? (
                  <Check className="h-5 w-5 text-green-400" />
                ) : (
                  <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                )}
              </button>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
              <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_bucket}</code>
              <button
                onClick={() => handleCopy("scoop_bucket")}
                className="ml-4 transition-colors cursor-pointer shrink-0"
              >
                {copied === "scoop_bucket" ? (
                  <Check className="h-5 w-5 text-green-400" />
                ) : (
                  <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                )}
              </button>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
              <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_add}</code>
              <button
                onClick={() => handleCopy("scoop_add")}
                className="ml-4 transition-colors cursor-pointer shrink-0"
              >
                {copied === "scoop_add" ? (
                  <Check className="h-5 w-5 text-green-400" />
                ) : (
                  <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Installation Methods */}
        <section className="mb-12 space-y-6">
          <h2 className="text-2xl font-bold">Installation Methods</h2>

          {/* Method 1 */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">Option 1 — Scoop (Recommended)</h3>
            <p className="text-gray-300 mb-4">No admin rights required. Scoop auto-manages PATH.</p>
            <div className="space-y-3">
              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_policy}</code>
                <button
                  onClick={() => handleCopy("scoop_policy")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "scoop_policy" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_install}</code>
                <button
                  onClick={() => handleCopy("scoop_install")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "scoop_install" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_bucket}</code>
                <button
                  onClick={() => handleCopy("scoop_bucket")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "scoop_bucket" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.scoop_add}</code>
                <button
                  onClick={() => handleCopy("scoop_add")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "scoop_add" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Method 2 */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">Option 2 — Manual Download</h3>
            <p className="text-gray-300 mb-4">For manual installation:</p>
            <div className="space-y-3">
              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.manual_download}</code>
                <button
                  onClick={() => handleCopy("manual_download")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "manual_download" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.manual_mkdir}</code>
                <button
                  onClick={() => handleCopy("manual_mkdir")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "manual_mkdir" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.manual_move}</code>
                <button
                  onClick={() => handleCopy("manual_move")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "manual_move" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm text-gray-100 overflow-auto">{commands.manual_path}</code>
                <button
                  onClick={() => handleCopy("manual_path")}
                  className="ml-4 transition-colors cursor-pointer shrink-0"
                >
                  {copied === "manual_path" ? (
                    <Check className="h-5 w-5 text-green-400" />
                  ) : (
                    <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
                  )}
                </button>
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-3">Then restart your PowerShell terminal.</p>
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
            Download codeflow.exe
          </Button>
          <p className="text-gray-400 text-sm mt-4">For manual Option 2 installation</p>
        </section>

        {/* Uninstall */}
        <section className="mb-12 bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Uninstall</h2>
          <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
            <code className="text-sm text-gray-100">{commands.uninstall}</code>
            <button
              onClick={() => handleCopy("uninstall")}
              className="ml-4 transition-colors cursor-pointer shrink-0"
            >
              {copied === "uninstall" ? (
                <Check className="h-5 w-5 text-green-400" />
              ) : (
                <Copy className="h-5 w-5 text-gray-400 hover:text-gray-200" />
              )}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
