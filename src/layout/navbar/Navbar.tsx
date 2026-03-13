import { useEffect, useState } from "react";
import logo from "../../assets/logo.svg";
import menu from "../../assets/menu.svg";
import cross from "../../assets/cross.svg";
import defaultProfile from "../../assets/profile.jpeg";

import { Button } from "../../components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "../../components/ui/avatar";

import { User, LogOut, Settings } from "lucide-react";
import { useUserStore } from "../../store/userStore";
import { NavLink, useSearchParams, useLocation, useNavigate } from "react-router-dom";

type NavTab = "home" | "repositories" | "products" | "feedback";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  // read user from Zustand store
  const { userName, profileImg, isLoggedIn, email, setUser, clearUser } = useUserStore();

  // Determine current tab based on location and search params
  let currentTab = (searchParams.get("tab") || "home") as NavTab;
  
  // Map routes to tabs
  if (location.pathname === "/") {
    currentTab = (searchParams.get("tab") || "home") as NavTab;
  } else if (location.pathname === "/repository" || location.pathname.startsWith("/:")) {
    currentTab = "repositories";
  }

  useEffect(() => {
    if (userName && profileImg && isLoggedIn && email) return;

    const getUserDetail = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/v1/layout/navbar`,
          { credentials: "include" }
        );

        if (!res.ok) return;

        const data = await res.json();
        
        if (data?.data) {
          setUser({
            id: data.data.userId ?? null,
            userName: data.data.userName ?? null,
            email: data.data.email ?? null,
            profileImg: data.data.profileImg ?? null,
          });
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };

    getUserDetail();
  }, [userName, profileImg, isLoggedIn, email, setUser]);

  const handleLogout = async () => {
    localStorage.removeItem("user");
    try {
      await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (e) {
      console.error("Logout error:", e);
    }
    clearUser();
    navigate("/");
  };

  const handleTabChange = (tab: NavTab) => {
    const params = new URLSearchParams(searchParams);
    if (tab === "home") {
      params.delete("tab");
      params.delete("page");
    } else {
      params.set("tab", tab);
      params.delete("page");
    }
    setSearchParams(params, { replace: true });
  };

  return (
    <>
      <nav className="bg-gray-950 text-gray-200 w-full h-20 flex items-center justify-between py-4 px-4 relative z-50 border-b border-gray-800">
        {/* Logo and brand */}
        <div className="flex items-center px-4">
          <img src={logo} alt="logo" className="h-6 w-auto" />
          <span className="text-2xl font-sans flex cursor-pointer ml-2">CODEFLOW</span>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center justify-center space-x-6 px-4 text-lg">
          {/* Home Tab */}
          <button
            onClick={() => navigate("/")}
            className={`relative py-1 px-2 transition-colors cursor-pointer ${
              currentTab === "home"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            Home
            {currentTab === "home" && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </button>

          {/* Repositories Tab */}
          <button
            onClick={() => handleTabChange("repositories")}
            className={`relative py-1 px-2 transition-colors cursor-pointer ${
              currentTab === "repositories"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            Repositories
            {currentTab === "repositories" && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </button>

          {/* Products Tab */}
          <button
            onClick={() => handleTabChange("products")}
            className={`relative py-1 px-2 transition-colors cursor-pointer ${
              currentTab === "products"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            Products
            {currentTab === "products" && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </button>

          {/* Feedback Tab */}
          <button
            onClick={() => handleTabChange("feedback")}
            className={`relative py-1 px-2 transition-colors cursor-pointer ${
              currentTab === "feedback"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            Feedback
            {currentTab === "feedback" && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        </div>

        {/* Desktop auth or profile */}
        <div className="hidden md:flex px-4 items-center space-x-3">
          {userName ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center space-x-2 cursor-pointer">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={profileImg || defaultProfile}
                      alt={userName || "User"}
                    />
                    <AvatarFallback>
                      {(userName?.charAt(0) ?? "").toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{userName}</span>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="bottom" align="end" className="w-48 bg-gray-900 text-gray-200 border border-gray-700 shadow-lg">
                <DropdownMenuItem asChild className="hover:bg-gray-800 focus:bg-gray-800 cursor-pointer">
                  <NavLink to={`/${userName}`} className="flex items-center gap-2 w-full">
                    <User className="h-4 w-4" />
                    Profile
                  </NavLink>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="hover:bg-gray-800 focus:bg-gray-800 cursor-pointer">
                  <NavLink to="/settings" className="flex items-center gap-2 w-full">
                    <Settings className="h-4 w-4" />
                    Settings
                  </NavLink>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="hover:bg-gray-800 focus:bg-gray-800 cursor-pointer text-red-400 hover:text-red-300">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <NavLink to="/login">
                <Button className="w-full cursor-pointer">Log in</Button>
              </NavLink>
              <NavLink to="/signup">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 cursor-pointer">
                  Sign up
                </Button>
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <img
            src={menu}
            alt="menu"
            className="h-8 w-auto cursor-pointer"
            onClick={() => setMobileMenuOpen(true)}
          />
        </div>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed inset-0 bg-gray-950/95 backdrop-blur-md flex flex-col items-center justify-center space-y-8 text-white z-50"
            >
              <div className="absolute top-6 right-6">
                <img
                  src={cross}
                  alt="close"
                  className="h-8 w-auto cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                />
              </div>

              <NavLink to="/" className="text-2xl font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/repository" className="text-2xl font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Repository
              </NavLink>
              <NavLink to="/?tab=products" className="text-2xl font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Products
              </NavLink>
              <NavLink to="/?tab=feedback" className="text-2xl font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Feedback
              </NavLink>

              <div className="flex flex-col space-y-3 mt-6">
                {userName ? (
                  <>
                    <div className="flex flex-col items-center space-y-2">
                      <Avatar className="h-16 w-16">
                        <AvatarImage
                          src={profileImg || defaultProfile}
                          alt={userName || "User"}
                        />
                        <AvatarFallback>
                          {(userName?.charAt(0) ?? "").toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-semibold">{userName}</span>
                    </div>
                    <Button
                      onClick={handleLogout}
                      className="w-40 bg-red-600 hover:bg-red-700 cursor-pointer"
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <NavLink to="/login">
                      <Button className="w-40 cursor-pointer">Log in</Button>
                    </NavLink>
                    <NavLink to="/signup">
                      <Button className="w-40 bg-blue-600 hover:bg-blue-700 cursor-pointer">
                        Sign up
                      </Button>
                    </NavLink>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
