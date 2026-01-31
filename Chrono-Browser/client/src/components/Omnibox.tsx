import { useState, useEffect, useRef } from "react";
import { 
  ArrowLeft, ArrowRight, RotateCw, Home, Star, Lock, Search, MoreVertical 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useBookmarks, useCreateBookmark, useDeleteBookmark } from "@/hooks/use-bookmarks";

interface OmniboxProps {
  url: string;
  isLoading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  onNavigate: (url: string) => void;
  onReload: () => void;
  onBack: () => void;
  onForward: () => void;
  onHome: () => void;
  title: string;
}

export function Omnibox({
  url,
  isLoading,
  canGoBack,
  canGoForward,
  onNavigate,
  onReload,
  onBack,
  onForward,
  onHome,
  title
}: OmniboxProps) {
  const [inputVal, setInputVal] = useState(url);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync input with prop URL when not focused
  useEffect(() => {
    if (!isFocused) {
      setInputVal(url);
    }
  }, [url, isFocused]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    let targetUrl = inputVal;
    
    // Simple heuristic for URL vs Search
    const isUrl = targetUrl.includes(".") && !targetUrl.includes(" ");
    const hasProtocol = targetUrl.startsWith("http://") || targetUrl.startsWith("https://") || targetUrl.startsWith("chrome://");

    if (isUrl) {
      if (!hasProtocol) {
        targetUrl = `https://${targetUrl}`;
      }
    } else {
      // It's a search
      targetUrl = `https://www.google.com/search?q=${encodeURIComponent(targetUrl)}&igu=1`;
    }

    onNavigate(targetUrl);
    inputRef.current?.blur();
  };

  // Bookmark logic
  const { data: bookmarks } = useBookmarks();
  const createBookmark = useCreateBookmark();
  const deleteBookmark = useDeleteBookmark();
  
  const currentBookmark = bookmarks?.find(b => b.url === url);
  const isBookmarked = !!currentBookmark;

  const handleBookmarkToggle = () => {
    if (isBookmarked) {
      deleteBookmark.mutate(currentBookmark!.id);
    } else {
      createBookmark.mutate({
        title: title || inputVal,
        url: url,
        icon: `https://www.google.com/s2/favicons?domain=${url}&sz=32`
      });
    }
  };

  return (
    <div className="flex items-center gap-2 px-2 py-2 bg-[var(--toolbar-bg)] border-b border-border shadow-sm z-20">
      {/* Navigation Controls */}
      <div className="flex items-center gap-1 text-muted-foreground">
        <button 
          onClick={onBack} 
          disabled={!canGoBack}
          className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button 
          onClick={onForward}
          disabled={!canGoForward}
          className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
        <button 
          onClick={onReload}
          className={cn(
            "p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors",
            isLoading && "animate-spin text-primary"
          )}
        >
          <RotateCw className="h-4 w-4" />
        </button>
        <button 
          onClick={onHome}
          className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <Home className="h-4 w-4" />
        </button>
      </div>

      {/* Address Bar */}
      <form 
        onSubmit={handleSubmit}
        className={cn(
          "flex-1 flex items-center h-8 px-3 bg-[var(--omnibox-bg)] border transition-all duration-200 relative group hacker-border",
          isFocused ? "border-primary ring-1 ring-primary/30 bg-background shadow-[0_0_15px_rgba(0,255,65,0.2)]" : "border-border/50 hover:border-primary/50"
        )}
      >
        <div className="mr-2 text-muted-foreground">
          {url.startsWith("https") ? <Lock className="h-3 w-3" /> : <Search className="h-3 w-3" />}
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onFocus={(e) => {
            setIsFocused(true);
            e.target.select();
          }}
          onBlur={() => setIsFocused(false)}
          className="flex-1 bg-transparent border-none outline-none text-sm font-mono placeholder:text-muted-foreground/50"
          placeholder="Search Google or type a URL"
          autoComplete="off"
        />

        {url && url !== "chrome://newtab" && (
          <button
            type="button"
            onClick={handleBookmarkToggle}
            className={cn(
              "ml-2 p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors",
              isBookmarked ? "text-blue-500 fill-blue-500" : "text-muted-foreground"
            )}
          >
            <Star className={cn("h-4 w-4", isBookmarked && "fill-current")} />
          </button>
        )}
      </form>

      {/* Menu / Profile */}
      <div className="flex items-center gap-1 text-muted-foreground pl-1">
        <button className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
