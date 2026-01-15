import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSchedulingLeadSchema, insertMaterialLeadSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/leads/scheduling", async (req, res) => {
    try {
      const parsed = insertSchedulingLeadSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createSchedulingLead(parsed.data);
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating scheduling lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  app.post("/api/leads/materials", async (req, res) => {
    try {
      const parsed = insertMaterialLeadSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createMaterialLead(parsed.data);
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating material lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  return httpServer;
}
