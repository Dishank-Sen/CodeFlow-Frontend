import { Switch } from "@/components/ui/switch";

type props = {
  repo: string;
  owner: string;
  viewTimeline: boolean;
  setViewTimeline: (v: boolean) => void;
}

export default function Header({repo, owner, viewTimeline, setViewTimeline}: props) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-[#30363d]/30 bg-[#0b0f13]">
      <div>
        <h1 className="text-xl font-semibold text-gray-100">CodeFlow</h1>
        <div className="text-xs text-gray-400">{owner} / {repo}</div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-sm">Timeline</div>
        <Switch
          checked={viewTimeline}
          onCheckedChange={setViewTimeline}
          className="
            h-5 w-9
            data-[state=unchecked]:bg-[#374151]
            data-[state=checked]:bg-[#2563eb]/60
            transition-colors duration-300
            shadow-inner
            [&>span]:h-4 [&>span]:w-4
            [&>span]:bg-gray-200
            [&>span]:rounded-full
            [&>span]:shadow
            [&>span]:transition-transform [&>span]:duration-300
          "
        />


      </div>
    </header>
  );
}
