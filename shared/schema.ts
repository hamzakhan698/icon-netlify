import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const icons = pgTable("icons", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  concept: text("concept").notNull(),
  refinedPrompt: text("refined_prompt").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").default("general"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertIconSchema = createInsertSchema(icons).pick({
  concept: true,
  refinedPrompt: true,
  imageUrl: true,
  category: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertIcon = z.infer<typeof insertIconSchema>;
export type Icon = typeof icons.$inferSelect;
