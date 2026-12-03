import { getTaskById } from "@/lib/tasks-service";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export type FetchTaskByIdProps = {
    params: Promise<{ taskId: string }>;
};

async function GetTaskById({ params }: FetchTaskByIdProps) {
    const { taskId } = await params;

    const task = await getTaskById(taskId);

    if (!task) {
        notFound();
    }

    return (
        <div>
            <h2>Title: {task.title}</h2>
            <p>Description: {task.description ?? "No Description"}</p>
            <p>Completion Status: {task.completed ? "completed" : "pending"}</p>

            <Link href="/tasks">Return Back to all Task</Link>
        </div>
    );
}

export default function fetchTaskById({ params }: FetchTaskByIdProps) {
    return (
        <Suspense fallback={<p>loading...</p>}>
            <GetTaskById params={params} />
        </Suspense>
    );
}
