import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";
import bg from "@/assets/bg3.jpg";
import { useUserStore } from "@/store/userStore";

type SignupResponse = {
  message?: string;
  data?: {
    userId?: string;
    userName?: string;
    email?: string;
    profileImg?: string;
  };
  error?: string;
};

export default function Signup() {
  const navigate = useNavigate();
  const { isLoggedIn, setUser } = useUserStore();

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const acRef = useRef<AbortController | null>(null);
  const statusRef = useRef<AbortController | null>(null);
  const previewRef = useRef<string | null>(null);

  // If already logged in, redirect immediately
  useEffect(() => {
    if (isLoggedIn) navigate("/", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  // On mount: check auth status and redirect if already authenticated
  useEffect(() => {
    statusRef.current = new AbortController();
    const checkStatus = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/auth/status`, {
          method: "GET",
          credentials: "include",
          signal: statusRef.current!.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) return; // not authenticated or invalid token — continue to signup

        const json = await res.json().catch(() => ({}));
        const user = json?.data;
        if (user) {
          // update store and redirect away from signup
          setUser({
            id: user.userId ?? null,
            userName: user.userName ?? null,
            email: user.email ?? null,
            profileImg: user.profileImg ?? null,
          });
          navigate("/", { replace: true });
        }
      } catch (err: any) {
        if ((err as any)?.name === "AbortError") return;
        console.error("Auth status check failed:", err);
      }
    };

    checkStatus();
    return () => statusRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // cleanup preview object URL on unmount
  useEffect(() => {
    return () => {
      if (previewRef.current) {
        URL.revokeObjectURL(previewRef.current);
        previewRef.current = null;
      }
      acRef.current?.abort();
      statusRef.current?.abort();
    };
  }, []);

  // revoke previous preview when new preview set
  useEffect(() => {
    if (previewRef.current && previewRef.current !== preview) {
      URL.revokeObjectURL(previewRef.current);
      previewRef.current = preview;
    } else if (!previewRef.current && preview) {
      previewRef.current = preview;
    }
  }, [preview]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));
    setFieldErrors((p) => ({ ...p, [e.target.name]: undefined }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setProfileImage(null);
      setPreview(null);
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    const maxSizeBytes = 2 * 1024 * 1024; // 2MB
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG or WEBP images are allowed");
      return;
    }
    if (file.size > maxSizeBytes) {
      toast.error("Image must be smaller than 2MB");
      return;
    }

    setProfileImage(file);
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const validate = () => {
    const errs: { name?: string; email?: string; password?: string } = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;

    if (!name) errs.name = "Username is required";
    else if (!/^[A-Za-z0-9._-]{1,30}$/.test(name)) errs.name = "Use letters, numbers, ., _ or - (1-30 chars)";

    if (!email) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Invalid email";

    if (!password) errs.password = "Password is required";
    else if (password.length < 8) errs.password = "Password must be at least 8 characters";

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    acRef.current = new AbortController();

    try {
      const payload = new FormData();
      payload.append("userName", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append("password", formData.password);
      if (profileImage) payload.append("file", profileImage);

      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/auth/signup`, {
        method: "POST",
        body: payload,
        credentials: "include",
        signal: acRef.current.signal,
      });

      const json = (await res.json().catch(() => ({}))) as SignupResponse;

      if (res.ok) {
        const user = json.data;
        if (user) {
          setUser({
            id: user.userId ?? null,
            userName: user.userName ?? null,
            email: user.email ?? null,
            profileImg: user.profileImg ?? null,
          });
        }

        toast.success(json.message ?? "Account created");
        navigate("/", { replace: true });
      } else {
        if (res.status === 400 || res.status === 422) {
          toast.error(json.error ?? json.message ?? "Invalid input");
        } else if (res.status === 409) {
          toast.error(json.message ?? "User already exists");
          setFieldErrors({ name: "Username or email already taken" });
        } else {
          toast.error(json.message ?? `Signup failed (${res.status})`);
        }
      }
    } catch (err: any) {
      if (err?.name === "AbortError") {
        // noop
      } else {
        console.error("Signup error:", err);
        toast.error(err?.message ?? "Network error");
      }
    } finally {
      setLoading(false);
      acRef.current = null;
    }
  };

  return (
    <>
      <Toaster position="top-right" richColors />
      <div
        className="w-screen h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="bg-white/10 dark:bg-gray-900/30 backdrop-blur-lg rounded-2xl shadow-2xl p-8 sm:p-10 w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-white mb-4">Create Account</h2>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="flex flex-col items-center">
              <label htmlFor="profileImage" className="cursor-pointer">
                <div className="w-24 h-24 mb-2 rounded-full overflow-hidden bg-white/20 border border-white/40 flex items-center justify-center">
                  {preview ? (
                    <img src={preview} alt="Profile preview" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white text-2xl">+</span>
                  )}
                </div>
                <input
                  id="profileImage"
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleImageChange}
                  className="sr-only"
                  disabled={loading}
                />
                <p className="text-white text-sm text-center mt-1">Choose Profile Image (optional)</p>
              </label>
            </div>

            <div>
              <label htmlFor="name" className="text-white mb-1 block">
                Username
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="your-username"
                className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white placeholder-white border focus:outline-none transition duration-150 shadow-inner ${
                  fieldErrors.name ? "border-red-600" : "border-white/20"
                }`}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                autoComplete="username"
                disabled={loading}
              />
              {fieldErrors.name && (
                <p id="name-error" className="text-red-300 text-sm mt-1">
                  {fieldErrors.name}
                </p>
              )}
              <p className="text-gray-400 text-sm mt-1">Allowed: letters, numbers, dot, underscore, hyphen. 1–30 chars.</p>
            </div>

            <div>
              <label htmlFor="email" className="text-white mb-1 block">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white placeholder-white border focus:outline-none transition duration-150 shadow-inner ${
                  fieldErrors.email ? "border-red-600" : "border-white/20"
                }`}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                autoComplete="email"
                disabled={loading}
              />
              {fieldErrors.email && (
                <p id="email-error" className="text-red-300 text-sm mt-1">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="text-white mb-1 block">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white placeholder-white border focus:outline-none transition duration-150 shadow-inner ${
                  fieldErrors.password ? "border-red-600" : "border-white/20"
                }`}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? "password-error" : undefined}
                autoComplete="new-password"
                minLength={8}
                disabled={loading}
              />
              {fieldErrors.password && (
                <p id="password-error" className="text-red-300 text-sm mt-1">
                  {fieldErrors.password}
                </p>
              )}
              <p className="text-gray-400 text-sm mt-1">Use at least 8 characters for a secure password.</p>
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300"
              disabled={loading}
            >
              {loading ? "Creating account…" : "Sign Up"}
            </Button>
          </form>

          <p className="mt-4 text-center text-white/80 text-sm">
            Already have an account?{" "}
            <NavLink to="/login" className="text-blue-400 font-medium">
              Login
            </NavLink>
          </p>
        </div>
      </div>
    </>
  );
}
