import { useBookmarks } from "@/hooks/use-bookmarks";
import { cn } from "@/lib/utils";

interface BookmarksBarProps {
  onNavigate: (url: string) => void;
  isVisible: boolean;
}

export function BookmarksBar({ onNavigate, isVisible }: BookmarksBarProps) {
  const { data: bookmarks, isLoading } = useBookmarks();

  if (!isVisible) return null;

  return (
    <div className="flex items-center h-8 px-2 bg-[var(--toolbar-bg)] border-b border-border shadow-[0_2px_4px_-2px_rgba(0,0,0,0.05)] z-10 overflow-hidden">
      {isLoading ? (
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-5 w-24 bg-muted animate-pulse rounded" />
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-1">
          {bookmarks?.map((bookmark) => (
            <button
              key={bookmark.id}
              onClick={() => onNavigate(bookmark.url)}
              className="flex items-center gap-2 px-2 py-1 rounded-md text-xs hover:bg-black/5 dark:hover:bg-white/10 transition-colors max-w-[160px]"
              title={bookmark.title + "\n" + bookmark.url}
            >
              <img 
                src={bookmark.icon || `https://www.google.com/s2/favicons?domain=${bookmark.url}&sz=16`} 
                alt="" 
                className="h-3.5 w-3.5 rounded-sm flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://www.google.com/s2/favicons?domain=example.com";
                }}
              />
              <span className="truncate">{bookmark.title}</span>
            </button>
          ))}
          
          {bookmarks?.length === 0 && (
            <span className="text-xs text-muted-foreground px-2 italic">
              Bookmarks will appear here
            </span>
          )}
        </div>
      )}
    </div>
  );
}
