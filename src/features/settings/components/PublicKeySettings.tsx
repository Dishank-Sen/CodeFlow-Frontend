import { useState, useEffect } from "react";
import { Key, Trash2, Plus, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useErrorHandler } from "@/hooks/useErrorHandler";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export default function PublicKeySettings() {
  const { showErrorToast, showSuccessToast } = useErrorHandler();
  const [publicKey, setPublicKey] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newKeyTitle, setNewKeyTitle] = useState("");
  const [newKeyValue, setNewKeyValue] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchPublicKey();
  }, []);

  const fetchPublicKey = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BACKEND_URL}/api/v1/profile/settings`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch settings");
      }

      const data = await res.json();
      if (data.data?.publicKey) {
        setPublicKey(data.data.publicKey);
      }
    } catch (err) {
      showErrorToast(err as Error, "Failed to load public key");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveKey = async () => {
    if (!newKeyValue.trim()) {
      showErrorToast(new Error("Public key cannot be empty"), "Validation Error");
      return;
    }

    // Basic SSH key validation
    if (!newKeyValue.startsWith("ssh-") && !newKeyValue.startsWith("ecdsa-") && !newKeyValue.startsWith("-----BEGIN")) {
      showErrorToast(new Error("Invalid SSH key format"), "Validation Error");
      return;
    }

    try {
      setSaving(true);
      const res = await fetch(`${BACKEND_URL}/api/v1/auth/savePublickey`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          publicKey: newKeyValue.trim(),
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to save public key");
      }

      setPublicKey(newKeyValue.trim());
      setNewKeyTitle("");
      setNewKeyValue("");
      setIsAddDialogOpen(false);
      showSuccessToast("SSH key added successfully");
    } catch (err) {
      showErrorToast(err as Error, "Failed to save public key");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteKey = async () => {
    try {
      setSaving(true);
      const res = await fetch(`${BACKEND_URL}/api/v1/auth/savePublickey`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          publicKey: "",
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to delete public key");
      }

      setPublicKey("");
      showSuccessToast("SSH key deleted successfully");
    } catch (err) {
      showErrorToast(err as Error, "Failed to delete public key");
    } finally {
      setSaving(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showSuccessToast("Copied to clipboard");
  };

  const getKeyPreview = (key: string) => {
    if (key.length <= 60) return key;
    return `${key.substring(0, 40)}...${key.substring(key.length - 20)}`;
  };

  const getKeyType = (key: string) => {
    if (key.startsWith("ssh-rsa")) return "RSA";
    if (key.startsWith("ssh-ed25519")) return "ED25519";
    if (key.startsWith("ecdsa-")) return "ECDSA";
    if (key.startsWith("-----BEGIN")) return "PEM";
    return "Unknown";
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white flex items-center gap-2">
                <Key className="h-5 w-5" />
                SSH Keys
              </CardTitle>
              <p className="text-gray-400 text-sm mt-2">
                Manage SSH keys for Git operations
              </p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add SSH Key
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-white">Add New SSH Key</DialogTitle>
                  <DialogDescription>
                    Add a new SSH public key to your account for Git authentication.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <label className="text-gray-300 font-medium block mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={newKeyTitle}
                      onChange={(e) => setNewKeyTitle(e.target.value)}
                      placeholder="My Laptop, Work Computer, etc."
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 font-medium block mb-2">
                      Key
                    </label>
                    <textarea
                      value={newKeyValue}
                      onChange={(e) => setNewKeyValue(e.target.value)}
                      placeholder="Begins with 'ssh-rsa', 'ecdsa-sha2-nistp256', 'ssh-ed25519', etc."
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none transition font-mono text-sm"
                      rows={6}
                    />
                    <p className="text-gray-500 text-xs mt-2">
                      Paste your public SSH key. You can generate one using{" "}
                      <code className="bg-gray-800 px-1 py-0.5 rounded">
                        ssh-keygen -t ed25519 -C "your_email@example.com"
                      </code>
                    </p>
                  </div>
                </div>
                <DialogFooter>
                  <button
                    onClick={() => {
                      setIsAddDialogOpen(false);
                      setNewKeyTitle("");
                      setNewKeyValue("");
                    }}
                    className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveKey}
                    disabled={saving || !newKeyValue.trim()}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      saving || !newKeyValue.trim()
                        ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                        : "bg-green-600 hover:bg-green-700 text-white"
                    }`}
                  >
                    {saving ? "Adding..." : "Add SSH Key"}
                  </button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-gray-400">
              Loading SSH keys...
            </div>
          ) : !publicKey ? (
            <div className="text-center py-12">
              <Key className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 mb-4">
                You don't have any SSH keys configured yet.
              </p>
              <p className="text-gray-500 text-sm">
                SSH keys allow you to establish a secure connection between your computer
                and CodeFlow.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Key className="h-4 w-4 text-green-400 shrink-0" />
                      <h3 className="font-semibold text-white">SSH Key</h3>
                      <span className="text-xs px-2 py-1 rounded bg-blue-900/30 text-blue-300">
                        {getKeyType(publicKey)}
                      </span>
                    </div>
                    <div className="relative group">
                      <code className="text-sm text-gray-400 font-mono break-all block bg-gray-900/50 p-3 rounded border border-gray-700">
                        {getKeyPreview(publicKey)}
                      </code>
                      <button
                        onClick={() => copyToClipboard(publicKey)}
                        className="absolute top-2 right-2 p-1.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition opacity-0 group-hover:opacity-100"
                        title="Copy to clipboard"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Added on {new Date().toLocaleDateString()}
                    </p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        className="ml-4 p-2 rounded-lg transition bg-red-900/20 hover:bg-red-900/40 text-red-400 hover:text-red-300"
                        title="Delete SSH key"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="text-red-400">
                          Delete SSH Key
                        </DialogTitle>
                        <DialogDescription>
                          Are you sure you want to delete this SSH key? You won't be able
                          to use it for Git operations anymore.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-200">
                          Cancel
                        </button>
                        <button
                          onClick={handleDeleteKey}
                          disabled={saving}
                          className={`px-4 py-2 rounded-lg font-medium transition ${
                            saving
                              ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                              : "bg-red-600 hover:bg-red-700 text-white"
                          }`}
                        >
                          {saving ? "Deleting..." : "Delete"}
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-900/20 border border-blue-800/30 rounded-lg">
                <h4 className="text-blue-300 font-medium mb-2 flex items-center gap-2">
                  <Key className="h-4 w-4" />
                  How to use your SSH key
                </h4>
                <ol className="text-sm text-gray-300 space-y-2 list-decimal list-inside">
                  <li>Generate an SSH key pair on your local machine</li>
                  <li>Add the public key (usually ends with .pub) to your account</li>
                  <li>Configure your Git client to use the private key</li>
                  <li>Clone repositories using the SSH URL</li>
                </ol>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
