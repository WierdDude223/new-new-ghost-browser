# replit.md

## Overview

A browser simulator application that mimics a Chromium-like interface. The app features tabbed browsing, an address bar (omnibox), bookmarks bar, history tracking, and internal pages (new tab, history, settings). The frontend renders a browser UI while the backend persists bookmarks and browsing history to a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state, local React state for tab/session management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with a custom "Cyber-Hacker" dark theme using CSS variables
- **Animations**: Framer Motion for smooth tab transitions
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared for shared code)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript compiled with tsx
- **API Design**: RESTful endpoints defined in shared/routes.ts with Zod validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Development**: Vite dev server middleware integration for HMR

### Data Storage
- **Database**: PostgreSQL (requires DATABASE_URL environment variable)
- **Schema**: Two tables - `bookmarks` and `history` defined in shared/schema.ts
- **Migrations**: Drizzle Kit with `db:push` command for schema synchronization

### Shared Code Pattern
- The `shared/` directory contains code used by both frontend and backend
- `shared/schema.ts`: Database table definitions and Zod schemas for validation
- `shared/routes.ts`: API route definitions with input/output schemas for type-safe API contracts

### Build Process
- Development: `npm run dev` runs tsx with Vite middleware
- Production: Custom build script bundles server with esbuild, client with Vite
- Output: Server bundle to `dist/index.cjs`, client assets to `dist/public`

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Query builder and schema management
- **connect-pg-simple**: PostgreSQL session store (available but session auth not currently implemented)

### Frontend Libraries
- **@tanstack/react-query**: Async state management for API calls
- **Radix UI**: Accessible UI primitives (dialogs, menus, tooltips, etc.)
- **Framer Motion**: Animation library for tab transitions
- **date-fns**: Date formatting for history display
- **Lucide React**: Icon library

### External Services
- **Google Fonts**: Inter and Roboto Mono fonts loaded via CDN
- **Google Favicon Service**: Fetches website favicons via `https://www.google.com/s2/favicons`