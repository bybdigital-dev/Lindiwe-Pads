import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema, insertResellerApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const data = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(data);
      res.json({ success: true, inquiry });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // Reseller application submission
  app.post("/api/reseller", async (req, res) => {
    try {
      const data = insertResellerApplicationSchema.parse(req.body);
      const application = await storage.createResellerApplication(data);
      res.json({ success: true, application });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
