import { Route, Routes } from "react-router-dom"
import { Toaster } from "sonner"
import Landing from "./features/landing/Landing"
import Login from "./features/authentication/login/Login"
import Signup from "./features/authentication/signup/Signup"
import Profile from "./features/profile/Profile"
import EditProfile from "./features/profile/EditProfile"
import NewRepository from "./features/NewRepository/NewRepository"
import SingleRepositoryPage from "./pages/SingleRepository"
import Settings from "./features/settings/Settings"
import Products from "./features/products/Products"
import InstallationUbuntu from "./pages/InstallationUbuntu"
import InstallationMacOS from "./pages/InstallationMacOS"
import InstallationWindows from "./pages/InstallationWindows"
import ErrorBoundary from "./components/ErrorBoundary"

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/install/ubuntu" element={<InstallationUbuntu />} />
        <Route path="/install/macos" element={<InstallationMacOS />} />
        <Route path="/install/windows" element={<InstallationWindows />} />
        <Route path="/:userName" element={<Profile />} />
        <Route path="/:userName/:repoName" element={<SingleRepositoryPage />} />
        <Route path="/newRepository" element={<NewRepository />} />
      </Routes>
      <Toaster position="top-right" richColors />
    </ErrorBoundary>
  )
}

export default App
