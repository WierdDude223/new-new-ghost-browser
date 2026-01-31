import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export interface Tab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  isLoading?: boolean;
}

interface TabStripProps {
  tabs: Tab[];
  activeTabId: string;
  onTabClick: (id: string) => void;
  onTabClose: (id: string) => void;
  onNewTab: () => void;
}

export function TabStrip({ 
  tabs, 
  activeTabId, 
  onTabClick, 
  onTabClose, 
  onNewTab 
}: TabStripProps) {
  return (
    <div className="flex h-10 items-end px-2 gap-1 bg-muted/60 pt-2 select-none overflow-x-auto no-scrollbar w-full">
      <AnimatePresence initial={false}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <motion.div
              key={tab.id}
              layout
              initial={{ opacity: 0, scale: 0.9, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, width: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className={cn(
                "group relative flex items-center h-[34px] min-w-[140px] max-w-[240px] flex-1 px-3 text-sm cursor-default transition-all duration-200 border-r border-border/50",
                isActive 
                  ? "hacker-tab-active text-foreground z-10" 
                  : "bg-transparent text-muted-foreground hover:bg-primary/5"
              )}
              onClick={() => onTabClick(tab.id)}
            >
              {/* Divider (only show if not active and previous not active) */}
              {!isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-muted-foreground/20 group-first:hidden" />
              )}
              
              {/* Favicon or Default Icon */}
              <div className="flex-shrink-0 mr-2">
                {tab.isLoading ? (
                  <div className="h-3 w-3 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                ) : (
                  <img 
                    src={tab.favicon || `https://www.google.com/s2/favicons?domain=${tab.url || 'google.com'}&sz=32`} 
                    alt="" 
                    className="h-4 w-4 rounded-sm"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://www.google.com/s2/favicons?domain=example.com";
                    }}
                  />
                )}
              </div>

              {/* Title */}
              <span className="truncate flex-1 font-medium text-xs sm:text-sm">
                {tab.title || "New Tab"}
              </span>

              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onTabClose(tab.id);
                }}
                className={cn(
                  "ml-1 p-0.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10 transition-all",
                  isActive && "opacity-100"
                )}
              >
                <X className="h-3 w-3" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <button
        onClick={onNewTab}
        className="ml-1 p-1.5 rounded-full hover:bg-muted-foreground/10 text-muted-foreground transition-colors"
        title="New Tab"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}
