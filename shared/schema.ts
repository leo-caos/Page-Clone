import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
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

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertSchedulingLead = z.infer<typeof insertSchedulingLeadSchema>;
export type SchedulingLead = typeof schedulingLeads.$inferSelect;

export type InsertMaterialLead = z.infer<typeof insertMaterialLeadSchema>;
export type MaterialLead = typeof materialLeads.$inferSelect;
