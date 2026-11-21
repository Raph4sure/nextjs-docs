// src/lib/tasks-service.ts
import { db } from "@/db";
import { taskTable } from "@/db/schema";
import { insertTaskSchema, type InsertTaskInput } from "@/lib/validation/tasks";

export async function validateAndCreateTask(rawInput: unknown) {
    const parsed = insertTaskSchema.safeParse(rawInput);

    if (!parsed.success) {
        return {
            ok: false as const,
            errors: parsed.error.flatten().fieldErrors,
        };
    }

    const data: InsertTaskInput = parsed.data;

    const [created] = await db
        .insert(taskTable)
        .values({
            title: data.title,
            description: data.description || null,
        })
        .returning();

    return {
        ok: true as const,
        task: created,
    };
}
