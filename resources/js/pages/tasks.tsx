import { Form, Head, usePage } from '@inertiajs/react';
import { dashboard } from '@/routes';
import tasks from '@/routes/tasks';

type Employee = {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'employee';
};

type Task = {
    id: number;
    title: string;
    description: string | null;
    status: 'pending' | 'in_progress' | 'completed';
    users: Employee[];
};

type Props = {
    tasks: Task[];
};

function statusLabel(status: Task['status']) {
    if (status === 'in_progress') {
        return 'In progress';
    }

    if (status === 'completed') {
        return 'Completed';
    }

    return 'Pending';
}

function statusTone(status: Task['status']) {
    if (status === 'in_progress') {
        return 'bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300';
    }

    if (status === 'completed') {
        return 'bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300';
    }

    return 'bg-slate-100 text-slate-900 dark:bg-slate-500/15 dark:text-slate-300';
}

export default function Tasks({ tasks }: Props) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Tasks" />

            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 md:p-8">
                <section className="rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                        Employee task board
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                        All tasks for {auth.user.name}
                    </h1>
                    <p className="mt-2 max-w-2xl text-muted-foreground">
                        Review every assigned task, track progress, and move
                        work forward without relying on a popup panel.
                    </p>
                </section>

                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {tasks.length ? (
                        tasks.map((task) => (
                            <article
                                key={task.id}
                                className="rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h2 className="text-lg font-semibold">
                                            {task.title}
                                        </h2>
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            {task.description ||
                                                'No description provided.'}
                                        </p>
                                    </div>
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusTone(task.status)}`}
                                    >
                                        {statusLabel(task.status)}
                                    </span>
                                </div>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {task.users.map((employee) => (
                                        <span
                                            key={employee.id}
                                            className="rounded-full border border-border px-3 py-1 text-xs"
                                        >
                                            {employee.name}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-6 flex gap-3">
                                    {task.status === 'pending' && (
                                        <Form
                                            action={`/tasks/${task.id}/status`}
                                            method="patch"
                                        >
                                            <input
                                                type="hidden"
                                                name="status"
                                                value="in_progress"
                                            />
                                            <button
                                                type="submit"
                                                className="inline-flex h-9 items-center justify-center rounded-md bg-black px-4 text-sm font-medium text-white dark:bg-white dark:text-black"
                                            >
                                                Start
                                            </button>
                                        </Form>
                                    )}

                                    {task.status === 'in_progress' && (
                                        <Form
                                            action={`/tasks/${task.id}/status`}
                                            method="patch"
                                        >
                                            <input
                                                type="hidden"
                                                name="status"
                                                value="completed"
                                            />
                                            <button
                                                type="submit"
                                                className="inline-flex h-9 items-center justify-center rounded-md bg-emerald-600 px-4 text-sm font-medium text-white hover:bg-emerald-700"
                                            >
                                                Complete
                                            </button>
                                        </Form>
                                    )}
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border sm:col-span-2 xl:col-span-3">
                            <p className="text-sm text-muted-foreground">
                                No tasks are currently available.
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}

Tasks.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Tasks',
            href: tasks.index(),
        },
    ],
};