import { useState } from "react";
import { useHistory, useClearHistory } from "@/hooks/use-history";
import { format } from "date-fns";
import { Trash2, Search, Clock, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface HistoryPageProps {
  onNavigate: (url: string) => void;
}

export function HistoryPage({ onNavigate }: HistoryPageProps) {
  const [search, setSearch] = useState("");
  const { data: historyItems, isLoading } = useHistory(search, 100);
  const clearHistory = useClearHistory();

  const groupedHistory = historyItems?.reduce((groups, item) => {
    const date = item.visitedAt ? new Date(item.visitedAt).toDateString() : 'Unknown';
    if (!groups[date]) groups[date] = [];
    groups[date].push(item);
    return groups;
  }, {} as Record<string, typeof historyItems>);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border px-8 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Clock className="h-6 w-6 text-primary" />
          History
        </h1>
        
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search history"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-muted border-none focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
            />
          </div>
          
          <button
            onClick={() => {
              if(confirm("Clear all browsing history?")) {
                clearHistory.mutate();
              }
            }}
            disabled={clearHistory.isPending}
            className="px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear browsing data
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto py-8 px-8">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-muted/50 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : !historyItems || historyItems.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p>No history entries found</p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedHistory || {}).map(([date, items]) => (
              <div key={date} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 pl-2 border-l-4 border-primary/20">
                  {date}
                </h3>
                <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                  {items.map((item, index) => (
                    <div 
                      key={item.id}
                      onClick={() => onNavigate(item.url)}
                      className={cn(
                        "group flex items-center gap-4 px-6 py-4 hover:bg-accent/50 cursor-pointer transition-colors",
                        index !== items.length - 1 && "border-b border-border/50"
                      )}
                    >
                      <div className="text-xs font-mono text-muted-foreground w-16">
                        {item.visitedAt && format(new Date(item.visitedAt), "HH:mm")}
                      </div>
                      
                      <div className="h-8 w-8 rounded bg-white dark:bg-muted flex items-center justify-center flex-shrink-0 p-1 border border-border/50">
                        <img 
                          src={`https://www.google.com/s2/favicons?domain=${item.url}&sz=32`}
                          alt=""
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://www.google.com/s2/favicons?domain=example.com";
                          }}
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate font-mono mt-0.5 opacity-60">
                          {item.url}
                        </p>
                      </div>

                      <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
