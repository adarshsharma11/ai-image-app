import { ChevronDown, Menu, Share } from "lucide-react";

export default function Header() {
  return (
    <header className="px-4 h-[60px] flex items-center justify-between bg-[var(--chatgpt-bg)]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <button className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors">
          <Menu className="w-5 h-5 text-gray-400" />
        </button>
        
        <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/10 rounded-xl transition-all group">
          <span className="font-semibold text-lg text-white">ChatGPT 4o</span>
          <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-gray-300" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400">
           <Share className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#3d3d3d] flex items-center justify-center text-[11px] font-bold text-white border border-white/10">
           AS
        </div>
      </div>
    </header>
  );
}
