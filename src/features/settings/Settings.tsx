import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useErrorHandler } from "@/hooks/useErrorHandler";
import Navbar from "@/layout/profileNavbar/Navbar";
import Footer from "@/layout/footer/Footer";
import {
  GeneralSettings,
  AccountSettings,
  RepositorySettings,
  PublicKeySettings,
} from "./components";
import type { SettingsData } from "./types";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

type TabType = "general" | "account" | "repositories" | "keys";

export default function Settings() {
  const navigate = useNavigate();
  const { showErrorToast } = useErrorHandler();

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [settings, setSettings] = useState<SettingsData>({
    userName: "",
    email: "",
    bio: "",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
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
      if (data.data) {
        setSettings(data.data);
      }
    } catch (err) {
      showErrorToast(err as Error, "Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  const tabs: { id: TabType; label: string }[] = [
    { id: "general", label: "General" },
    { id: "account", label: "Account" },
    { id: "repositories", label: "Repositories" },
    { id: "keys", label: "SSH Keys" },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-950 to-gray-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-white">Settings</h1>
          <p className="text-gray-400 mt-2">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-800 mb-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium text-sm whitespace-nowrap transition border-b-2 ${
                  activeTab === tab.id
                    ? "text-blue-400 border-blue-400"
                    : "text-gray-400 border-transparent hover:text-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="pb-16">
          {loading ? (
            <div className="text-center py-12 text-gray-400">
              Loading settings...
            </div>
          ) : (
            <>
              {activeTab === "general" && (
                <GeneralSettings
                  settings={settings}
                  onSettingsChange={setSettings}
                />
              )}

              {activeTab === "account" && (
                <AccountSettings settings={settings} />
              )}

              {activeTab === "repositories" && (
                <RepositorySettings userName={settings.userName} />
              )}

              {activeTab === "keys" && <PublicKeySettings />}
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
