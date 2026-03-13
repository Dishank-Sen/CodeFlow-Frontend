import { useSearchParams } from "react-router-dom";

export default function Tabs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  const navLinks = [
    { name: "Overview", tab: "overview" },
    { name: "Repositories", tab: "repositories" },
    { name: "Stars", tab: "stars" },
  ];

  const handleTabChange = (tab: string) => {
    setSearchParams({ tab });
  };

  return (
    <div className="flex items-center gap-6 px-6 py-2 border-b border-[#30363d] overflow-x-auto">
      {navLinks.map((link) => (
        <button
          key={link.tab}
          onClick={() => handleTabChange(link.tab)}
          className={`text-sm pb-2 border-b-2 transition-all duration-150 cursor-pointer whitespace-nowrap ${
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
