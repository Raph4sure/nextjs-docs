import { db } from ".";
import { taskTable } from "./schema";

export default async function seed() {
  const clearData = await db.delete(taskTable).returning();
  
  console.log("Deleting Table: ", clearData)
  try {
    const insertTask = await db
      .insert(taskTable)
      .values([
        { title: "Name", description: "My name is Raph", completed: true },
        { title: "Job", description: "I am a Software Developer" },
        { title: "Hobby" },
        {
          title: "Experience",
          description: "I have 5 years of Experience",
          completed: true,
        },
        {
          title: "Tools",
          description: "I use Vscode, Ghosty etc.",
          completed: false,
        },
      ])
      .returning();
    console.log("Inserted tasks:", insertTask);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();

