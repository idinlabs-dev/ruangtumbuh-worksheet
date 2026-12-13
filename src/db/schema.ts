import { index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import type { WorksheetConfig } from "@/lib/worksheet";

export const savedWorksheets = pgTable("saved_worksheets", {
  id: uuid("id").defaultRandom().primaryKey(),
  ownerId: text("owner_id").notNull(),
  title: text("title").notNull(),
  config: jsonb("config").$type<WorksheetConfig>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index("saved_worksheets_owner_idx").on(table.ownerId),
]);

export type SavedWorksheetRow = typeof savedWorksheets.$inferSelect;
