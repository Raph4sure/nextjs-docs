"use client";

import { createTask, type CreateTaskState } from "../_create-task/action";
import { useActionState } from "react";

const initialState: CreateTaskState = {
    ok: false,
    errors: {},
    message: "",
};

export default function Page() {
    const [state, formAction, Pending] = useActionState(
        createTask,
        initialState
    );

    return (
        <form action={formAction}>
            <div>
                <h2 className="text-2xl">Create Task</h2>
                <input type="text" name="title" />
                {state?.errors?.title && <p>{state.errors.title.join(", ")}</p>}
                <input type="text" name="description" />
                {state?.errors?.description && (
                    <p>{state.errors.description.join(", ")}</p>
                )}
                <select name="completed" defaultValue="false">
                    <option value="false">Pending</option>
                    <option value="true">Completed</option>
                </select>
                {state?.message && <p>{state.message}</p>}
                <button disabled={Pending} type="submit">
                    {Pending ? "Submitting..." : "Create Task"}
                </button>
            </div>
        </form>
    );
}
