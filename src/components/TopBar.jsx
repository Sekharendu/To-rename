import { useState } from "react";
import {
  Search,
  ArrowLeft,
  ArrowRight,
  RotateCw,
} from "lucide-react";

export default function TopBar() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <header className="flex items-center h-[44px] bg-dark-topbar border-b border-dark-border px-3 shrink-0">
      {/* Navigation buttons */}
      <div className="flex items-center gap-2">
        <button className="text-dark-text-muted hover:text-dark-text transition-colors">
          <ArrowLeft size={16} />
        </button>
        <button className="text-dark-text-muted hover:text-dark-text transition-colors">
          <ArrowRight size={16} />
        </button>
        <button className="text-dark-text-muted hover:text-dark-text transition-colors">
          <RotateCw size={14} />
        </button>
      </div>

      {/* Search bar */}
      <div className="flex-1 flex justify-center px-4">
        <div className="flex items-center gap-2 bg-dark-search-bg rounded-md px-3 py-1.5 w-full max-w-[340px]">
          <Search size={14} className="text-dark-text-muted shrink-0" />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="bg-transparent border-none outline-none text-sm text-dark-text placeholder-dark-text-muted w-full"
          />
        </div>
      </div>

      {/* Spacer to balance layout */}
      <div className="w-[72px]" />
    </header>
  );
}
