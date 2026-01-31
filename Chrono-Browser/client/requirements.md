## Packages
framer-motion | Animation library for smooth tab transitions and UI interactions
clsx | Utility for constructing className strings conditionally
tailwind-merge | Utility to efficiently merge Tailwind CSS classes

## Notes
A browser simulator interface ("Chromium-like")
Uses local state for tab management (not persisted to backend, simulating a session)
Backend handles persistent History and Bookmarks
Iframe usage requires handling X-Frame-Options headers from external sites (many will fail to load, need fallback UI)
Google Fonts: 'Inter' for UI, 'Roboto Mono' for address bar
