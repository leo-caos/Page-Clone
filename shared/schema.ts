import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const schedulingLeads = pgTable("scheduling_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  patrimony: text("patrimony"),
  objective: text("objective"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const materialLeads = pgTable("material_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  materialId: text("material_id"),
  materialTitle: text("material_title"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterLeads = pgTable("newsletter_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const calculatorLeads = pgTable("calculator_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  calculatorType: text("calculator_type").notNull(),
  simulationData: jsonb("simulation_data"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const diagnosticoLeads = pgTable("diagnostico_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  answers: jsonb("answers").notNull(),
  scoreTotal: integer("score_total").notNull(),
  scoreLiquidez: integer("score_liquidez").notNull(),
  scoreProtecao: integer("score_protecao").notNull(),
  scoreInvestimentos: integer("score_investimentos").notNull(),
  scoreAposentadoria: integer("score_aposentadoria").notNull(),
  scoreSucessao: integer("score_sucessao").notNull(),
  classification: text("classification").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const quizLeads = pgTable("quiz_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  answers: jsonb("answers").notNull(),
  scoreTotal: integer("score_total").notNull(),
  profile: text("profile").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSchedulingLeadSchema = createInsertSchema(schedulingLeads).omit({
  id: true,
  createdAt: true,
});

export const insertMaterialLeadSchema = createInsertSchema(materialLeads).omit({
  id: true,
  createdAt: true,
});

export const insertNewsletterLeadSchema = createInsertSchema(newsletterLeads).omit({
  id: true,
  createdAt: true,
});

export const insertCalculatorLeadSchema = createInsertSchema(calculatorLeads).omit({
  id: true,
  createdAt: true,
});

export const insertDiagnosticoLeadSchema = createInsertSchema(diagnosticoLeads).omit({
  id: true,
  createdAt: true,
});

export const insertQuizLeadSchema = createInsertSchema(quizLeads).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertSchedulingLead = z.infer<typeof insertSchedulingLeadSchema>;
export type SchedulingLead = typeof schedulingLeads.$inferSelect;

export type InsertMaterialLead = z.infer<typeof insertMaterialLeadSchema>;
export type MaterialLead = typeof materialLeads.$inferSelect;

export type InsertNewsletterLead = z.infer<typeof insertNewsletterLeadSchema>;
export type NewsletterLead = typeof newsletterLeads.$inferSelect;

export type InsertCalculatorLead = z.infer<typeof insertCalculatorLeadSchema>;
export type CalculatorLead = typeof calculatorLeads.$inferSelect;

export type InsertDiagnosticoLead = z.infer<typeof insertDiagnosticoLeadSchema>;
export type DiagnosticoLead = typeof diagnosticoLeads.$inferSelect;

export type InsertQuizLead = z.infer<typeof insertQuizLeadSchema>;
export type QuizLead = typeof quizLeads.$inferSelect;
