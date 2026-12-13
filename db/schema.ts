import { index, integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const linksTable = pgTable(
  "links",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    shortCode: varchar("short_code", { length: 32 }).notNull().unique(),
    originalUrl: text("original_url").notNull(),
    userId: varchar("user_id", { length: 255 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    clickCount: integer("click_count").default(0).notNull(),
  },
  (table) => [index("links_user_id_idx").on(table.userId)],
);
