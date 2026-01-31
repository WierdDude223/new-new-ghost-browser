import { BookmarksBar } from "./BookmarksBar";
import { Settings, Shield, Palette, Search as SearchIcon, Globe, Moon } from "lucide-react";

interface SettingsPageProps {
  onNavigate: (url: string) => void;
}

export function SettingsPage({ onNavigate }: SettingsPageProps) {
  return (
    <div className="min-h-screen bg-muted/20">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8 text-foreground font-sans">Settings</h1>

        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="col-span-3 space-y-1">
            {[
              { icon: SearchIcon, label: "Search engine", active: true },
              { icon: Shield, label: "Privacy and security" },
              { icon: Palette, label: "Appearance" },
              { icon: Globe, label: "Default browser" },
            ].map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  item.active 
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" 
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="col-span-9 space-y-6">
            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-border">
                <h2 className="font-semibold text-lg">Search engine</h2>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Search engine used in the address bar</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      This setting determines which search engine is used when you type in the address bar.
                    </p>
                  </div>
                  <select className="bg-muted px-4 py-2 rounded-lg text-sm border-none outline-none cursor-pointer">
                    <option>Google</option>
                    <option>DuckDuckGo</option>
                    <option>Bing</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-border">
                <h2 className="font-semibold text-lg">Appearance</h2>
              </div>
              <div className="divide-y divide-border">
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg text-purple-600">
                      <Palette className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">Theme</p>
                      <p className="text-sm text-muted-foreground">Customize browser colors</p>
                    </div>
                  </div>
                  <button className="text-sm text-primary font-medium hover:underline">
                    Open Chrome Web Store
                  </button>
                </div>

                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg text-yellow-600">
                      <Moon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className="text-sm text-muted-foreground">Follow system preference</p>
                    </div>
                  </div>
                  <div className="w-12 h-6 bg-muted rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full shadow-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
