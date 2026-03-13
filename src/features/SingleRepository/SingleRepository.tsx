import { useParams } from "react-router-dom";
import Navbar from "@/layout/profileNavbar/Navbar";
import Footer from "@/layout/footer/Footer";
import RepositoryTabs from "./tabViews/RepositoryTabs";
import CodeView from "./tabViews/code/CodeView";
import AboutView from "./tabViews/about/AboutView";
import { useRepoStore } from "@/store/repoStore";

export default function SingleRepository() {
  const { userName, repoName } = useParams<{ userName?: string; repoName?: string }>();
  const activeTab = useRepoStore((s) => s.activeTab)

  if (!userName || !repoName) {
    return (
      <div className="flex flex-col min-h-screen bg-[#0d1117] text-gray-200">
        <Navbar />
        <div className="flex items-center justify-center flex-1">
          <div className="text-center">
            <h1 className="text-2xl font-semibold mb-2">Repository Not Found</h1>
            <p className="text-gray-400">Unable to load repository information.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#0d1117] text-gray-200">
      <Navbar />
      
      {/* Repository Tabs */}
      <RepositoryTabs/>

      {/* Repository Header */}
      <div className="border-b border-[#30363d] px-6 py-4">
        <h1 className="text-2xl font-semibold">
          <span className="text-gray-400">{userName} /</span> {repoName}
        </h1>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeTab === "code" ? (
          <CodeView userName={userName} repoName={repoName} />
        ) : (
          <AboutView repoName={repoName} userName={userName} />
        )}
      </div>

      <Footer />
    </div>
  );
}