import { 
  users, 
  schedulingLeads, 
  materialLeads,
  type User, 
  type InsertUser,
  type SchedulingLead,
  type InsertSchedulingLead,
  type MaterialLead,
  type InsertMaterialLead
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createSchedulingLead(lead: InsertSchedulingLead): Promise<SchedulingLead>;
  getSchedulingLeads(): Promise<SchedulingLead[]>;
  createMaterialLead(lead: InsertMaterialLead): Promise<MaterialLead>;
  getMaterialLeads(): Promise<MaterialLead[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createSchedulingLead(lead: InsertSchedulingLead): Promise<SchedulingLead> {
    const [newLead] = await db
      .insert(schedulingLeads)
      .values(lead)
      .returning();
    return newLead;
  }

  async getSchedulingLeads(): Promise<SchedulingLead[]> {
    return await db.select().from(schedulingLeads);
  }

  async createMaterialLead(lead: InsertMaterialLead): Promise<MaterialLead> {
    const [newLead] = await db
      .insert(materialLeads)
      .values(lead)
      .returning();
    return newLead;
  }

  async getMaterialLeads(): Promise<MaterialLead[]> {
    return await db.select().from(materialLeads);
  }
}

export const storage = new DatabaseStorage();
