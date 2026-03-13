import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, X } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { useErrorHandler } from "@/hooks/useErrorHandler";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

interface FormData {
  bio: string;
  profileImage: File | null;
}

export default function EditProfile() {
  const navigate = useNavigate();
  const { userName, profileImg, bio, setUser } = useUserStore();
  const { showErrorToast, showSuccessToast } = useErrorHandler();

  const [formData, setFormData] = useState<FormData>({
    bio: "",
    profileImage: null,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [previewImg, setPreviewImg] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");

  useEffect(() => {
    if (bio !== undefined) {
      setFormData((prev) => ({
        ...prev,
        bio: bio || "",
      }));
    }
    if (profileImg) {
      setPreviewImg(profileImg);
    }
  }, [bio, profileImg]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      showErrorToast(
        new Error("Invalid file type"),
        "Only JPEG, PNG, and SVG images are allowed"
      );
      return;
    }

    // Validate file size (10 MB)
    if (file.size > 10 * 1024 * 1024) {
      showErrorToast(
        new Error("File too large"),
        "File size must not exceed 10 MB"
      );
      return;
    }

    setFormData((prev) => ({
      ...prev,
      profileImage: file,
    }));
    setFileName(file.name);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImg(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({
      ...prev,
      profileImage: null,
    }));
    setFileName("");
    setPreviewImg(profileImg || "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.bio && !formData.profileImage) {
      showErrorToast(
        new Error("At least one field must be updated"),
        "Please update bio or upload a profile image"
      );
      return;
    }

    if (formData.bio.length > 500) {
      showErrorToast(
        new Error("Bio too long"),
        "Bio cannot exceed 500 characters"
      );
      return;
    }

    setIsLoading(true);
    try {
      const formDataToSend = new FormData();

      if (formData.bio) {
        formDataToSend.append("bio", formData.bio);
      }

      if (formData.profileImage) {
        formDataToSend.append("profileImage", formData.profileImage);
      }

      const response = await fetch(`${BACKEND_URL}/api/v1/profile/update`, {
        method: "PATCH",
        credentials: "include",
        body: formDataToSend,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update profile");
      }

      const data = await response.json();

      // Update user store with new profile data
      setUser({
        id: null,
        userName: userName || null,
        email: null,
        profileImg: data.data.profileImg,
        bio: data.data.bio,
      });

      showSuccessToast("Profile updated successfully!");

      // Redirect back to profile after a short delay
      setTimeout(() => {
        navigate(`/${userName}`);
      }, 1000);
    } catch (error) {
      showErrorToast(error, "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#0d1117] to-[#010409] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-[#161b22] rounded-lg transition-colors"
            title="Go back"
          >
            <ArrowLeft className="text-gray-400 hover:text-white" size={20} />
          </button>
          <h1 className="text-3xl font-bold text-white">Edit Profile</h1>
        </div>

        {/* Form Card */}
        <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Image Section */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Profile Image
              </label>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="flex items-center justify-center w-full px-4 py-8 bg-[#161b22] border-2 border-dashed border-[#30363d] rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                    <div className="text-center">
                      <Upload className="mx-auto mb-2 text-gray-400" size={24} />
                      <p className="text-sm text-gray-400">
                        Click to upload image
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        JPEG, PNG, SVG • Max 10 MB
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg,image/svg+xml"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>

                  {fileName && (
                    <div className="mt-2 flex items-center justify-between bg-[#161b22] border border-[#30363d] rounded p-2">
                      <span className="text-xs text-gray-300 truncate">
                        {fileName}
                      </span>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="text-gray-400 hover:text-red-400 transition-colors"
                        title="Remove image"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Image Preview */}
              {previewImg && (
                <div className="mt-4">
                  <p className="text-sm text-gray-300 mb-2">Preview:</p>
                  <img
                    src={previewImg}
                    alt="Preview"
                    className="w-24 h-24 rounded-full object-cover border border-[#30363d]"
                  />
                </div>
              )}
            </div>

            {/* Bio Section */}
            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-gray-300 mb-3">
                Bio
              </label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Tell us about yourself..."
                maxLength={500}
                rows={4}
                className="w-full px-4 py-2 bg-[#161b22] border border-[#30363d] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-gray-500">
                  {formData.bio.length}/500 characters
                </p>
                {formData.bio.length > 450 && (
                  <p className="text-xs text-yellow-500">
                    ⚠️ Getting close to the limit
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 px-4 py-2 bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-gray-300 font-medium rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-[#238636] hover:bg-[#2ea043] disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"></div>
                    </div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
