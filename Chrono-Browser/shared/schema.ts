
import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const bookmarks = pgTable("bookmarks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  url: text("url").notNull(),
  icon: text("icon"), // Favicon URL if available
  createdAt: timestamp("created_at").defaultNow(),
});

export const history = pgTable("history", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  url: text("url").notNull(),
  visitedAt: timestamp("visited_at").defaultNow(),
});

// === SCHEMAS ===
export const insertBookmarkSchema = createInsertSchema(bookmarks).omit({ id: true, createdAt: true });
export const insertHistorySchema = createInsertSchema(history).omit({ id: true, visitedAt: true });

// === TYPES ===
export type Bookmark = typeof bookmarks.$inferSelect;
export type InsertBookmark = z.infer<typeof insertBookmarkSchema>;

export type HistoryItem = typeof history.$inferSelect;
export type InsertHistoryItem = z.infer<typeof insertHistorySchema>;

// === API CONTRACT TYPES ===
export type CreateBookmarkRequest = InsertBookmark;
export type CreateHistoryRequest = InsertHistoryItem;

export interface HistoryQueryParams {
  search?: string;
  limit?: number;
}
