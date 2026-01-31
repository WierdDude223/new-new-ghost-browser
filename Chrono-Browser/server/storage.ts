
import { db } from "./db";
import {
  bookmarks,
  history,
  type Bookmark,
  type InsertBookmark,
  type HistoryItem,
  type InsertHistoryItem,
} from "@shared/schema";
import { eq, desc, like } from "drizzle-orm";

export interface IStorage {
  getBookmarks(): Promise<Bookmark[]>;
  createBookmark(bookmark: InsertBookmark): Promise<Bookmark>;
  deleteBookmark(id: number): Promise<void>;
  
  getHistory(search?: string, limit?: number): Promise<HistoryItem[]>;
  addHistoryItem(item: InsertHistoryItem): Promise<HistoryItem>;
  clearHistory(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getBookmarks(): Promise<Bookmark[]> {
    return await db.select().from(bookmarks).orderBy(desc(bookmarks.createdAt));
  }

  async createBookmark(insertBookmark: InsertBookmark): Promise<Bookmark> {
    const [bookmark] = await db.insert(bookmarks).values(insertBookmark).returning();
    return bookmark;
  }

  async deleteBookmark(id: number): Promise<void> {
    await db.delete(bookmarks).where(eq(bookmarks.id, id));
  }

  async getHistory(search?: string, limit: number = 50): Promise<HistoryItem[]> {
    let query = db.select().from(history).orderBy(desc(history.visitedAt)).limit(limit);
    
    if (search) {
      // @ts-ignore - basic search implementation
      query.where(like(history.title, `%${search}%`));
    }
    
    return await query;
  }

  async addHistoryItem(item: InsertHistoryItem): Promise<HistoryItem> {
    const [historyItem] = await db.insert(history).values(item).returning();
    return historyItem;
  }

  async clearHistory(): Promise<void> {
    await db.delete(history);
  }
}

export const storage = new DatabaseStorage();
