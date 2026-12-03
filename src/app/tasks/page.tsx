import { getTasks } from "@/lib/tasks-service";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

async function GetAllTask() {

  
  const allTask = await getTasks();

  if (allTask.length === 0) {
    notFound();
  }

  return (
    <div>
      {allTask.map((task) => (
        <div key={task.id}>
          <>
            <Link
              className="text-2xl text-amber-300"
              href={`/tasks/${task.id}`}
            >
              <h2>Title: {task.title}</h2>
            </Link>
            <p>Description: {task.description ?? "No Description"}</p>
            <p>Completed: {task.completed ? "completed" : "pending"}</p>
            <p>Time Created: {task.createdAt.toDateString()}</p>
            <br></br>
          </>
        </div>
      ))}
      <Link href="/">Return Back to Task</Link>
    </div>
  );
}

export default function page() {
  return (
    <Suspense fallback={<p>Loading..</p>}>
      <GetAllTask />
    </Suspense>
  );
}
