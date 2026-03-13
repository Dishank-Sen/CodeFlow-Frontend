export default function Sidebar({
  files,
  activeFile,
  onSelect
}: {
  files: string[];
  activeFile?: string;
  onSelect: (f: string) => void;
}) {
  return (
    <aside className="w-64 bg-[#0d1117] border-r border-[#30363d]/30 p-3">
      <h2 className="font-semibold text-gray-200 mb-4">Explorer</h2>

      <div className="space-y-1">
        {files.map(file => (
          <button
            key={file}
            onClick={() => onSelect(file)}
            className={`w-full text-left px-2 py-1 rounded-md ${
              file === activeFile
                ? "bg-[#161b22] text-blue-300"
                : "hover:bg-[#0b1013] text-gray-300"
            }`}
          >
            {file}
          </button>
        ))}
      </div>
    </aside>
  );
}
