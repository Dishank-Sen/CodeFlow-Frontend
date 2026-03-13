import { useSearchParams } from "react-router-dom";
import Footer from "../../layout/footer/Footer";
import Navbar from "../../layout/profileNavbar/Navbar";
import Tabs from "./tabs/Tabs";
import Overview from "./overview/Overview";
import RepositoriesSection from "./repositoriesSection/RepositoriesSection";
import UserProfileCard from "./overview/UserProfileCard/UserProfileCard";
import StarsSection from "./starsSection/StarsSection";

function Profile() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  const renderSection = () => {
    switch (activeTab) {
      case "repositories":
        return <RepositoriesSection />;
      case "stars":
        return <StarsSection />;
      case "overview":
        return <Overview />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0d1117] text-gray-200">
      <Navbar />
      
      {/* Tabs - Full Width Below Navbar */}
      <Tabs />
      
      {/* Main Content Area - Like GitHub */}
      <div className="grow">
        <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
          {/* Left Side - User Info */}
          <aside className="w-80 shrink-0">
            <div className="sticky top-6">
              <UserProfileCard />
            </div>
          </aside>
          
          
          {/* Right Side - main content */}
          <main className="flex-1 min-w-0">
            {renderSection()}
          </main>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default Profile;
