import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useErrorHandler } from "@/hooks/useErrorHandler";
import type { SettingsData } from "../types";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

interface GeneralSettingsProps {
  settings: SettingsData;
  onSettingsChange: (settings: SettingsData) => void;
}

export default function GeneralSettings({ settings, onSettingsChange }: GeneralSettingsProps) {
  const { showErrorToast, showSuccessToast } = useErrorHandler();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);

  const handleBioSave = async () => {
    try {
      setSaving(true);
      const res = await fetch(`${BACKEND_URL}/api/v1/profile/settings`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bio: settings.bio,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to save bio");
      }

      const data = await res.json();
      if (data.data) {
        onSettingsChange(data.data);
      }
      showSuccessToast("Bio updated successfully");
    } catch (err) {
      showErrorToast(err as Error, "Failed to save bio");
    } finally {
      setSaving(false);
    }
  };

  const handleProfileImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showErrorToast(new Error("File must be an image"), "Invalid file type");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showErrorToast(new Error("File must be less than 10MB"), "File too large");
      return;
    }

    setProfileImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setProfileImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleProfileImageUpload = async () => {
    if (!profileImageFile) return;

    try {
      setUploadingImage(true);
      const formData = new FormData();
      formData.append("profileImage", profileImageFile);

      const res = await fetch(`${BACKEND_URL}/api/v1/profile/update`, {
        method: "PATCH",
        credentials: "include",
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to upload image");
      }

      setProfileImageFile(null);
      setProfileImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      showSuccessToast("Profile picture updated successfully");
    } catch (err) {
      showErrorToast(err as Error, "Failed to upload profile picture");
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Profile</CardTitle>
          <p className="text-gray-400 text-sm mt-2">
            Manage your public profile information
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Image */}
          <div>
            <label className="text-gray-300 font-medium block mb-2">
              Profile Picture
            </label>
            <div className="flex items-start gap-4">
              {profileImagePreview ? (
                <img
                  src={profileImagePreview}
                  alt="Preview"
                  className="h-20 w-20 rounded-full object-cover border-2 border-gray-700"
                />
              ) : (
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center border-2 border-gray-700">
                  <Upload className="h-8 w-8 text-white" />
                </div>
              )}
              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleProfileImageSelect}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition block mb-2"
                >
                  Choose Image
                </button>
                {profileImageFile && (
                  <>
                    <p className="text-gray-400 text-sm mb-2">
                      {profileImageFile.name}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={handleProfileImageUpload}
                        disabled={uploadingImage}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          uploadingImage
                            ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                      >
                        {uploadingImage ? "Uploading..." : "Upload"}
                      </button>
                      <button
                        onClick={() => {
                          setProfileImageFile(null);
                          setProfileImagePreview(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg font-medium transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
                <p className="text-gray-500 text-xs mt-2">
                  JPG, PNG or GIF (max 10MB)
                </p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="border-t border-gray-700 pt-6">
            <label className="text-gray-300 font-medium block mb-2">
              Bio
            </label>
            <textarea
              value={settings.bio}
              onChange={(e) =>
                onSettingsChange({ ...settings, bio: e.target.value.slice(0, 500) })
              }
              maxLength={500}
              placeholder="Tell us about yourself..."
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none transition"
              rows={4}
            />
            <p className="text-gray-500 text-xs mt-2">
              {settings.bio.length}/500 characters
            </p>
          </div>

          {/* Save Button */}
          <div className="border-t border-gray-700 pt-6">
            <button
              onClick={handleBioSave}
              disabled={saving}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                saving
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
