
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Bookmarks
  app.get(api.bookmarks.list.path, async (req, res) => {
    const list = await storage.getBookmarks();
    res.json(list);
  });

  app.post(api.bookmarks.create.path, async (req, res) => {
    try {
      const input = api.bookmarks.create.input.parse(req.body);
      const bookmark = await storage.createBookmark(input);
      res.status(201).json(bookmark);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.bookmarks.delete.path, async (req, res) => {
    await storage.deleteBookmark(Number(req.params.id));
    res.status(204).end();
  });

  // History
  app.get(api.history.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const list = await storage.getHistory(search, limit);
    res.json(list);
  });

  app.post(api.history.create.path, async (req, res) => {
    try {
      const input = api.history.create.input.parse(req.body);
      const item = await storage.addHistoryItem(input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.history.clear.path, async (req, res) => {
    await storage.clearHistory();
    res.status(204).end();
  });

  // Seed default bookmarks if empty
  const existingBookmarks = await storage.getBookmarks();
  if (existingBookmarks.length === 0) {
    await storage.createBookmark({ title: "Google", url: "https://www.google.com", icon: "https://www.google.com/favicon.ico" });
    await storage.createBookmark({ title: "Replit", url: "https://replit.com", icon: "https://replit.com/favicon.ico" });
    await storage.createBookmark({ title: "Wikipedia", url: "https://www.wikipedia.org", icon: "https://www.wikipedia.org/favicon.ico" });
  }

  return httpServer;
}
