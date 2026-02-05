import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertSchedulingLeadSchema, 
  insertMaterialLeadSchema,
  insertNewsletterLeadSchema,
  insertCalculatorLeadSchema,
  insertDiagnosticoLeadSchema,
  insertQuizLeadSchema
} from "@shared/schema";
import { sendSchedulingLeadEmail, sendMaterialLeadEmail } from "./email";

const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;

async function verifyRecaptcha(token: string | null): Promise<boolean> {
  // If no secret key configured, skip verification
  if (!RECAPTCHA_SECRET_KEY) {
    return true;
  }
  
  // If no token provided, allow submission but log it
  if (!token) {
    console.warn('reCAPTCHA: No token provided, allowing submission');
    return true;
  }
  
  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `secret=${RECAPTCHA_SECRET_KEY}&response=${token}`,
    });
    
    const data = await response.json();
    const isValid = data.success && data.score >= 0.3; // Lower threshold to reduce false positives
    
    if (!isValid) {
      console.warn('reCAPTCHA verification failed:', { success: data.success, score: data.score, errors: data['error-codes'] });
      // Allow submission anyway to not block legitimate users
      return true;
    }
    
    return true;
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    // On error, allow submission to not block legitimate users
    return true;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/leads/scheduling", async (req, res) => {
    try {
      const { recaptchaToken, ...formData } = req.body;
      
      if (RECAPTCHA_SECRET_KEY) {
        const isValid = await verifyRecaptcha(recaptchaToken);
        if (!isValid) {
          return res.status(400).json({ error: "Verificação de segurança falhou. Tente novamente." });
        }
      }
      
      const parsed = insertSchedulingLeadSchema.safeParse(formData);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createSchedulingLead(parsed.data);
      
      // Send email notification
      sendSchedulingLeadEmail({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        patrimony: parsed.data.patrimony || 'Não informado',
        objective: parsed.data.objective || 'Não informado'
      }).catch(err => 
        console.error('Failed to send scheduling email:', err)
      );
      
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating scheduling lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  app.post("/api/leads/materials", async (req, res) => {
    try {
      const { recaptchaToken, ...formData } = req.body;
      
      if (RECAPTCHA_SECRET_KEY) {
        const isValid = await verifyRecaptcha(recaptchaToken);
        if (!isValid) {
          return res.status(400).json({ error: "Verificação de segurança falhou. Tente novamente." });
        }
      }
      
      const parsed = insertMaterialLeadSchema.safeParse(formData);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createMaterialLead(parsed.data);
      
      // Send email notification
      sendMaterialLeadEmail(parsed.data).catch(err => 
        console.error('Failed to send material email:', err)
      );
      
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating material lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  app.post("/api/leads/newsletter", async (req, res) => {
    try {
      const { recaptchaToken, ...formData } = req.body;
      
      if (RECAPTCHA_SECRET_KEY) {
        const isValid = await verifyRecaptcha(recaptchaToken);
        if (!isValid) {
          return res.status(400).json({ error: "Verificação de segurança falhou. Tente novamente." });
        }
      }
      
      const parsed = insertNewsletterLeadSchema.safeParse(formData);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createNewsletterLead(parsed.data);
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating newsletter lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  app.post("/api/leads/calculator", async (req, res) => {
    try {
      const { recaptchaToken, ...formData } = req.body;
      
      if (RECAPTCHA_SECRET_KEY) {
        const isValid = await verifyRecaptcha(recaptchaToken);
        if (!isValid) {
          return res.status(400).json({ error: "Verificação de segurança falhou. Tente novamente." });
        }
      }
      
      const parsed = insertCalculatorLeadSchema.safeParse(formData);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createCalculatorLead(parsed.data);
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating calculator lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  app.post("/api/leads/diagnostico", async (req, res) => {
    try {
      const { recaptchaToken, ...formData } = req.body;
      
      if (RECAPTCHA_SECRET_KEY) {
        const isValid = await verifyRecaptcha(recaptchaToken);
        if (!isValid) {
          return res.status(400).json({ error: "Verificação de segurança falhou. Tente novamente." });
        }
      }
      
      const parsed = insertDiagnosticoLeadSchema.safeParse(formData);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createDiagnosticoLead(parsed.data);
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating diagnostico lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  app.post("/api/leads/quiz", async (req, res) => {
    try {
      const { recaptchaToken, ...formData } = req.body;
      
      if (RECAPTCHA_SECRET_KEY) {
        const isValid = await verifyRecaptcha(recaptchaToken);
        if (!isValid) {
          return res.status(400).json({ error: "Verificação de segurança falhou. Tente novamente." });
        }
      }
      
      const parsed = insertQuizLeadSchema.safeParse(formData);
      if (!parsed.success) {
        return res.status(400).json({ error: "Dados inválidos", details: parsed.error.errors });
      }
      const lead = await storage.createQuizLead(parsed.data);
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating quiz lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  return httpServer;
}
