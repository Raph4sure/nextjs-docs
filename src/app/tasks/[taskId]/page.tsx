import Link from "next/link";
import { notFound } from "next/navigation";
import { getTaskById } from "@/lib/tasks-service";

export type FetchTaskByIdProps = {
  params: Promise<{ taskId: string }>;
};


export default async function fetchTaskById({ params }: FetchTaskByIdProps) {
  const { taskId } = await params;

  const task = await getTaskById(taskId);

  if (!task) {
    notFound();
  }

  return (
    <div>
      <h2>{task.title}</h2>
      <h2>{task.description ?? "No Description"}</h2>
      <Link href="/tasks">Return Back to Task</Link>
    </div>
  );
}
