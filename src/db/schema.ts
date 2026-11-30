import { integer, pgTable, timestamp, varchar, text,boolean } from "drizzle-orm/pg-core";

export const taskTable = pgTable("tasks", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    title: varchar({ length: 255 }).notNull(),
    description: text(),
    completed: boolean().notNull().default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// export type Task = typeof taskTable.$inferSelect;
// export type NewTask = typeof taskTable.$inferInsert;
