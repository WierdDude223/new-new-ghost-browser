import { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { TabStrip, Tab } from "@/components/TabStrip";
import { Omnibox } from "@/components/Omnibox";
import { BookmarksBar } from "@/components/BookmarksBar";
import { NewTabDashboard } from "@/components/NewTabDashboard";
import { HistoryPage } from "@/components/HistoryPage";
import { SettingsPage } from "@/components/SettingsPage";
import { useAddHistory } from "@/hooks/use-history";
import { AlertCircle } from "lucide-react";

const HOME_URL = "chrome://newtab";

export default function Browser() {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: uuidv4(), title: "New Tab", url: HOME_URL }
  ]);
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const addHistory = useAddHistory();

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  // Helper to update specific fields of the active tab
  const updateActiveTab = useCallback((updates: Partial<Tab>) => {
    setTabs(prev => prev.map(t => t.id === activeTabId ? { ...t, ...updates } : t));
  }, [activeTabId]);

  // Navigate function
  const navigate = useCallback((url: string) => {
    // Basic normalization
    if (!url.startsWith("http") && !url.startsWith("chrome://")) {
      url = "https://" + url;
    }

    updateActiveTab({ url, isLoading: true, title: url });

    // Record history if it's a real web page
    if (url.startsWith("http")) {
      addHistory.mutate({ 
        url, 
        title: url, // Title will be updated when page "loads"
      });
    }

    // Simulate page load for iframe
    setTimeout(() => {
      updateActiveTab({ isLoading: false });
    }, 1000);

  }, [updateActiveTab, addHistory]);

  const handleNewTab = () => {
    const newTab = { id: uuidv4(), title: "New Tab", url: HOME_URL };
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
  };

  const handleCloseTab = (id: string) => {
    if (tabs.length === 1) {
      // If closing last tab, just reset it to home
      setTabs([{ id: uuidv4(), title: "New Tab", url: HOME_URL }]);
      setActiveTabId(tabs[0].id); // This might be stale, logic handled by state update
      return;
    }

    setTabs(prev => {
      const newTabs = prev.filter(t => t.id !== id);
      // If we closed active tab, switch to last one
      if (id === activeTabId) {
        setActiveTabId(newTabs[newTabs.length - 1].id);
      }
      return newTabs;
    });
  };

  // Render content based on URL
  const renderContent = () => {
    const url = activeTab.url;

    if (url === "chrome://newtab" || url === "") {
      return <NewTabDashboard onNavigate={navigate} />;
    }
    
    if (url === "chrome://history") {
      return <HistoryPage onNavigate={navigate} />;
    }

    if (url === "chrome://settings") {
      return <SettingsPage onNavigate={navigate} />;
    }

    // Fallback for real websites
    return (
      <div className="w-full h-full relative bg-white">
        <iframe 
          key={activeTabId} // Force remount on tab switch
          src={url}
          className="w-full h-full border-none"
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-presentation"
          title={activeTab.title}
          onLoad={() => {
             updateActiveTab({ isLoading: false });
             // In a real browser we'd get the title here, but cross-origin prevents accessing iframe content
          }}
          onError={() => updateActiveTab({ isLoading: false })}
        />
        
        {/* Iframe blocker fallback overlay - many sites block iframes (X-Frame-Options) */}
        <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center bg-muted text-muted-foreground p-8 text-center">
           <AlertCircle className="h-12 w-12 mb-4 opacity-20" />
           <h3 className="text-lg font-medium text-foreground mb-2">Can't open this page here</h3>
           <p className="max-w-md mb-6">
             {url} might prevent itself from being displayed in a frame (X-Frame-Options).
           </p>
           <a 
             href={url} 
             target="_blank" 
             rel="noreferrer"
             className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
           >
             Open in new window
           </a>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-background overflow-hidden relative">
      {/* Scanline Overlay */}
      <div className="scanline-container">
        <div className="scanline-moving" />
      </div>

      {/* Top UI Chrome */}
      <div className="flex-shrink-0 bg-[var(--toolbar-bg)] border-b border-border z-50">
        <TabStrip 
          tabs={tabs} 
          activeTabId={activeTabId} 
          onTabClick={setActiveTabId}
          onTabClose={handleCloseTab}
          onNewTab={handleNewTab}
        />
        
        <Omnibox 
          url={activeTab.url}
          title={activeTab.title}
          isLoading={activeTab.isLoading || false}
          canGoBack={true}
          canGoForward={true}
          onNavigate={navigate}
          onReload={() => {
            updateActiveTab({ isLoading: true });
            const currentUrl = activeTab.url;
            updateActiveTab({ url: "" }); // hack to force iframe reload
            setTimeout(() => updateActiveTab({ url: currentUrl, isLoading: false }), 50);
          }}
          onBack={() => {}}
          onForward={() => {}}
          onHome={() => navigate(HOME_URL)}
        />
        
        <BookmarksBar 
          onNavigate={navigate} 
          isVisible={activeTab.url !== "chrome://newtab"} 
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden bg-white">
        {renderContent()}
      </div>
    </div>
  );
}
