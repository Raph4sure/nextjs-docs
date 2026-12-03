"use server";

import { validateAndCreateTask } from "@/lib/tasks-service";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type CreateTaskState = {
  ok: boolean;
  message: string;
  errors: {
    title?: string[];
    description?: string[];
    completed?: string[];
  };
};

export async function createTask(
  _prevState: CreateTaskState | undefined,
  formData: FormData,
): Promise<CreateTaskState | undefined> {
  const title = formData.get("title");
  const description = formData.get("description");
  const completed = formData.get("completed") === "true";

  const newTask = await validateAndCreateTask({
    title,
    description,
    completed,
  });

  if (!newTask.ok) {
    return {
      ok: false,
      errors: newTask.errors,
      message: "An error occured when creating task",
    };
  }

  if (newTask.ok) {
    revalidatePath("/tasks");
    redirect(`/tasks/${newTask.task.id}`);
  }
}
