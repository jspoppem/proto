import { boolean, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import type { Answers, Ratings } from "../lib/discovery";

// Future server boundary only. The anonymous demo never connects to Postgres.
export const tasteProfiles = pgTable("taste_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  category: text("category", { enum: ["wine", "beer", "spirits"] }).notNull(),
  preferences: jsonb("preferences").$type<Answers>().notNull(),
  persistenceConsent: boolean("persistence_consent").notNull().default(false),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
export const wineFeedback = pgTable("wine_feedback", {
  id: uuid("id").defaultRandom().primaryKey(),
  profileId: uuid("profile_id").references(() => tasteProfiles.id, { onDelete: "cascade" }).notNull(),
  wineId: text("wine_id").notNull(),
  rating: text("rating").$type<Ratings[string]>().notNull(),
});
