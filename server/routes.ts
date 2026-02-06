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
import { sendSchedulingLeadEmail, sendMaterialLeadEmail, sendMaterialEmails, sendNewsletterLeadEmail, sendCalculatorLeadEmail, sendDiagnosticoLeadEmail, sendQuizLeadEmail } from "./email";

const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;

const MATERIALS_CATALOG: Record<string, { title: string; description: string; format: string; pages: string; fileName: string }> = {
  "checklist-5-areas": { title: "Checklist das 5 Áreas da Vida Financeira", description: "Autodiagnóstico rápido para avaliar sua situação em liquidez, proteção, investimentos, aposentadoria e sucessão.", format: "PDF", pages: "10 páginas", fileName: "checklist_5_areas_vida_financeira_1770406178506.pdf" },
  "guia-reserva": { title: "Guia da Reserva de Emergência", description: "Passo a passo para construir e manter uma reserva de emergência que realmente funciona.", format: "PDF", pages: "10 páginas", fileName: "guia_reserva_emergencia_1770406178493.pdf" },
  "checklist-protecao": { title: "Checklist de Proteção Patrimonial", description: "Lista completa de seguros e coberturas que todo investidor deveria ter.", format: "PDF", pages: "10 páginas", fileName: "checklist_protecao_patrimonial_1770406178506.pdf" },
  "7-erros-patrimonio": { title: "7 Erros que Destroem o Patrimônio de Alta Renda", description: "Os erros mais comuns que empresários e profissionais de alta renda cometem — e como evitá-los.", format: "PDF", pages: "10 páginas", fileName: "7_erros_patrimonio_alta_renda_1770406178505.pdf" },
  "guia-investimentos": { title: "Guia de Investimentos para Iniciantes com Alta Renda", description: "Fundamentos de investimentos pensados para quem já tem patrimônio mas quer aprender a gerenciar melhor.", format: "PDF", pages: "10 páginas", fileName: "guia_investimentos_iniciantes_alta_renda_1770406178505.pdf" },
  "diversificacao-internacional": { title: "Guia de Diversificação Internacional", description: "Por que, como e quanto investir fora do Brasil — um guia prático.", format: "PDF", pages: "10 páginas", fileName: "guia_diversificacao_internacional_1770406178505.pdf" },
  "pgbl-vgbl": { title: "PGBL vs. VGBL: Qual Escolher?", description: "Entenda as diferenças e saiba qual é a melhor opção para o seu perfil tributário.", format: "PDF", pages: "10 páginas", fileName: "pgbl_vs_vgbl_qual_escolher_1770406178505.pdf" },
  "guia-sucessao": { title: "Guia de Planejamento Sucessório", description: "Como proteger o patrimônio familiar e garantir uma transição tranquila.", format: "PDF", pages: "10 páginas", fileName: "guia_planejamento_sucessorio_1770406178505.pdf" },
  "comparativo-corretoras": { title: "Comparativo de Corretoras e Plataformas", description: "Análise detalhada das principais corretoras disponíveis no Brasil.", format: "PDF", pages: "10 páginas", fileName: "comparativo_corretoras_plataformas_1770406178505.pdf" },
  "escolher-consultor": { title: "Como Escolher um Consultor Financeiro", description: "Os 7 critérios que separam um bom profissional de alguém que pode custar caro ao seu patrimônio.", format: "PDF", pages: "10 páginas", fileName: "como_escolher_consultor_financeiro_1770406178505.pdf" },
};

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
      
      const materialId = parsed.data.materialId || req.body.materialId;
      const catalogEntry = materialId ? MATERIALS_CATALOG[materialId] : null;
      
      if (catalogEntry) {
        sendMaterialEmails({
          name: parsed.data.name,
          email: parsed.data.email,
          materialId,
          materialTitle: catalogEntry.title,
          materialDescription: catalogEntry.description,
          materialFormat: catalogEntry.format,
          materialPages: catalogEntry.pages,
          materialFileName: catalogEntry.fileName
        }).catch(err => 
          console.error('Failed to send material emails:', err)
        );
      } else {
        sendMaterialLeadEmail({
          ...parsed.data,
          materialTitle: parsed.data.materialTitle
        }).catch(err => 
          console.error('Failed to send material notification email:', err)
        );
      }
      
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
      
      sendNewsletterLeadEmail({
        name: parsed.data.name,
        email: parsed.data.email
      }).catch(err => console.error('Failed to send newsletter email:', err));
      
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
      
      sendCalculatorLeadEmail({
        name: parsed.data.name,
        email: parsed.data.email,
        calculatorType: parsed.data.calculatorType,
        simulationData: parsed.data.simulationData
      }).catch(err => console.error('Failed to send calculator email:', err));
      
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
      
      sendDiagnosticoLeadEmail({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        scoreTotal: parsed.data.scoreTotal,
        scoreLiquidez: parsed.data.scoreLiquidez,
        scoreProtecao: parsed.data.scoreProtecao,
        scoreInvestimentos: parsed.data.scoreInvestimentos,
        scoreAposentadoria: parsed.data.scoreAposentadoria,
        scoreSucessao: parsed.data.scoreSucessao,
        classification: parsed.data.classification
      }).catch(err => console.error('Failed to send diagnostico email:', err));
      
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
      
      sendQuizLeadEmail({
        name: parsed.data.name,
        email: parsed.data.email,
        scoreTotal: parsed.data.scoreTotal,
        profile: parsed.data.profile
      }).catch(err => console.error('Failed to send quiz email:', err));
      
      res.status(201).json({ success: true, lead });
    } catch (error) {
      console.error("Error creating quiz lead:", error);
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  return httpServer;
}
