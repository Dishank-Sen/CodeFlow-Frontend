// src/pages/auth/Login.tsx
import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";
import bg from "@/assets/bg3.jpg";
import { useUserStore } from "@/store/userStore";

type LoginResponse = {
  message?: string;
  data?: {
    userId?: string;
    userName?: string;
    email?: string;
    profileImg?: string;
  };
  error?: string;
};

export default function Login() {
  const navigate = useNavigate();
  const { isLoggedIn, setUser, clearUser } = useUserStore();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const acRef = useRef<AbortController | null>(null);
  const statusRef = useRef<AbortController | null>(null);

  // if already logged in, redirect home
  useEffect(() => {
    if (isLoggedIn) navigate("/", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  // on mount: check auth status (will redirect if already logged in)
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

        if (!res.ok) {
          // not logged in or invalid token — nothing to do
          return;
        }

        const json = await res.json();
        const user = json?.data;
        if (user) {
          // update store and navigate away
          clearUser();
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

    return () => {
      statusRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      acRef.current?.abort();
      statusRef.current?.abort();
    };
  }, []);

  const validate = () => {
    const errors: { email?: string; password?: string } = {};
    const email = formData.email.trim();
    const password = formData.password;

    if (!email) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email";

    if (!password) errors.password = "Password is required";
    else if (password.length < 8) errors.password = "Password must be at least 8 characters";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    acRef.current = new AbortController();

    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: formData.email.trim(), password: formData.password }),
        signal: acRef.current.signal,
      });

      const json = (await res.json().catch(() => ({}))) as LoginResponse;

      if (res.ok) {
        const user = json.data ?? {};
        clearUser();
        setUser({
          id: user.userId ?? null,
          userName: user.userName ?? null,
          email: user.email ?? null,
          profileImg: user.profileImg ?? null,
        });

        setFormData({ email: "", password: "" });
        toast.success(json.message ?? "Logged in");
        navigate("/", { replace: true });
      } else {
        if (res.status === 400 || res.status === 422) {
          toast.error(json.error ?? json.message ?? "Invalid input");
        } else if (res.status === 401) {
          toast.error(json.message ?? "Invalid credentials");
        } else if (res.status === 403) {
          toast.error(json.message ?? "Forbidden");
        } else {
          toast.error(json.message ?? `Login failed (${res.status})`);
        }
      }
    } catch (err: any) {
      if (err?.name === "AbortError") {
        // noop
      } else {
        console.error("Login error:", err);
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
          <h2 className="text-3xl font-bold text-center text-white mb-4">Login</h2>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="text-white mb-1 block">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white placeholder-white border focus:outline-none transition duration-150 shadow-inner ${
                  fieldErrors.email ? "border-red-600" : "border-white/20"
                }`}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                autoComplete="email"
                required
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
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white placeholder-white border focus:outline-none transition duration-150 shadow-inner ${
                  fieldErrors.password ? "border-red-600" : "border-white/20"
                }`}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? "password-error" : undefined}
                autoComplete="current-password"
                required
                minLength={8}
                disabled={loading}
              />
              {fieldErrors.password && (
                <p id="password-error" className="text-red-300 text-sm mt-1">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Login"}
            </Button>
          </form>

          <p className="mt-4 text-center text-white/80 text-sm">
            Don't have an account?{" "}
            <NavLink to="/signup" className="text-blue-400 font-medium">
              Sign Up
            </NavLink>
          </p>
        </div>
      </div>
    </>
  );
}
