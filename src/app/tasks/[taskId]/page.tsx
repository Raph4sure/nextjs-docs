import Link from "next/link";
import { notFound } from "next/navigation";
import { getTaskById } from "@/lib/tasks-service";

// type taskId = {
// params: Promise<{taskId: string}>
// };

// export async function fetchTaskById(getTaskById: taskId) {
//   return (
//     <h2>Just testing</h2>
//   )
// }
//

// export async function fetchTaskById({
//   params,
// }: {
//   params: Promise<{ taskId: string }>;
// }) {
//   const { taskId } = await params;

//   const task = await getTaskById(taskId);

//   if (!task ) {
//     notFound();
//   }

//   if (!task) {
//     throw new Error(`Failed to get task with ${taskId}`);
//   }

//   return task;
// }

export default async function fetchTaskById({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) {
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
