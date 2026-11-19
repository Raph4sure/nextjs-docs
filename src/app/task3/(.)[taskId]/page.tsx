// src/app/tasks/(.)[taskId]/page.tsx
interface ModalTaskProps {
    params: Promise<{ taskId: string }>;
}

export default async function TaskModal({ params }: ModalTaskProps) {
    const { taskId } = await params;

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 bg-black/50 p-6"
        >
            <div className="bg-white text-black p-6 rounded max-w-md mx-auto">
                <h2>Quick Preview: Task #{taskId}</h2>
                <p>Rendered via same-level interception (.)[taskId].</p>
            </div>
        </div>
    );
}
