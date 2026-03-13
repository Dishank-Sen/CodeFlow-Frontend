import { useRepoStore } from "@/store/repoStore";

interface RepositoryTab {
  name: string;
  tab: "code" | "about";
}

export default function RepositoryTabs() {
  const activeTab = useRepoStore((s) => s.activeTab);
  const setActiveTab = useRepoStore((s) => s.setActiveTab);

  const navLinks: RepositoryTab[] = [
    { name: "Code", tab: "code" },
    { name: "About", tab: "about" },
  ];

  const handleTabChange = (tab: "code" | "about") => {
    setActiveTab(tab);
  };

  return (
    <div className="flex items-center gap-6 px-6 border-b border-[#30363d] overflow-x-auto">
      {navLinks.map((link) => (
        <button
          key={link.tab}
          onClick={() => handleTabChange(link.tab)}
          className={`text-sm pb-2 border-b-2 transition-all duration-150 cursor-pointer ${
            activeTab === link.tab
              ? "border-white text-white"
              : "border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500"
          }`}
        >
          {link.name}
        </button>
      ))}
    </div>
  );
}
