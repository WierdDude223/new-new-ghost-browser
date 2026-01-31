import { useState } from "react";
import { Search } from "lucide-react";
import { useBookmarks } from "@/hooks/use-bookmarks";

interface NewTabDashboardProps {
  onNavigate: (url: string) => void;
}

export function NewTabDashboard({ onNavigate }: NewTabDashboardProps) {
  const [searchVal, setSearchVal] = useState("");
  const { data: bookmarks } = useBookmarks();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;
    onNavigate(`https://www.google.com/search?q=${encodeURIComponent(searchVal)}&igu=1`);
  };

  // Only show first 8 bookmarks as shortcuts
  const shortcuts = bookmarks?.slice(0, 8) || [];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] w-full bg-background animate-in fade-in zoom-in-95 duration-300">
      {/* GH0ST BROWS3R Logo */}
      <div className="text-6xl font-black mb-8 tracking-tighter text-primary italic select-none" style={{ textShadow: "0 0 20px rgba(0,255,65,0.5)" }}>
        GH0ST BROWS3R
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="w-full max-w-xl px-4 relative mb-12">
        <div className="relative group">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-full border border-border bg-white dark:bg-muted/30 shadow-sm hover:shadow-md focus:shadow-lg focus:outline-none focus:border-transparent focus:ring-2 focus:ring-primary/20 transition-all text-base"
            placeholder="Search Google or type a URL"
            autoFocus
          />
        </div>
      </form>

      {/* Speed Dial / Shortcuts */}
      <div className="grid grid-cols-4 sm:grid-cols-4 gap-4 sm:gap-6 px-4 max-w-2xl w-full">
        {shortcuts.map((site) => (
          <button
            key={site.id}
            onClick={() => onNavigate(site.url)}
            className="group flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center overflow-hidden group-hover:shadow-md transition-shadow bg-white dark:bg-muted">
              <img 
                src={site.icon || `https://www.google.com/s2/favicons?domain=${site.url}&sz=64`} 
                alt={site.title}
                className="h-6 w-6 object-contain"
              />
            </div>
            <span className="text-xs sm:text-sm text-center text-foreground font-medium truncate w-full px-2">
              {site.title}
            </span>
          </button>
        ))}
        
        {/* Add Shortcut Button */}
        <button 
          onClick={() => {
            // In a real app, this would open a dialog
            const url = prompt("Enter URL to add:");
            if (url) onNavigate(url); 
          }}
          className="group flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-muted/50 transition-colors"
        >
          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center group-hover:shadow-md transition-shadow">
            <span className="text-xl text-muted-foreground">+</span>
          </div>
          <span className="text-xs sm:text-sm text-center text-foreground font-medium">Add shortcut</span>
        </button>
      </div>
    </div>
  );
}
