import { Form, Head, usePage } from '@inertiajs/react';
import { dashboard } from '@/routes';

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
    role: 'admin' | 'employee';
    tasks: Task[];
    employees: Employee[];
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

export default function Dashboard({ role, tasks, employees }: Props) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Dashboard" />

            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 md:p-8">
                <section className="rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                        {role === 'admin' ? 'Admin dashboard' : 'My work'}
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                        Welcome back, {auth.user.name}
                    </h1>
                    <p className="mt-2 max-w-2xl text-muted-foreground">
                        {role === 'admin'
                            ? 'Create tasks, assign employees, and manage the team from one place.'
                            : 'Track the tasks assigned to you and move them through the workflow.'}
                    </p>
                </section>

                {role === 'admin' ? (
                    <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
                        <section className="rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border">
                            <h2 className="text-lg font-semibold">Create Task</h2>

                            <Form
                                action="/tasks"
                                method="post"
                                options={{ preserveScroll: true }}
                                resetOnSuccess={['title', 'description', 'user_ids']}
                                className="mt-6 space-y-4"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <label
                                                htmlFor="title"
                                                className="text-sm font-medium"
                                            >
                                                Title
                                            </label>
                                            <input
                                                id="title"
                                                name="title"
                                                className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                                placeholder="Task title"
                                            />
                                            {errors.title && (
                                                <p className="text-sm text-red-500">
                                                    {errors.title}
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid gap-2">
                                            <label
                                                htmlFor="description"
                                                className="text-sm font-medium"
                                            >
                                                Description
                                            </label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                rows={5}
                                                className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                                placeholder="What needs to be done?"
                                            />
                                            {errors.description && (
                                                <p className="text-sm text-red-500">
                                                    {errors.description}
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid gap-2">
                                            <label
                                                htmlFor="status"
                                                className="text-sm font-medium"
                                            >
                                                Status
                                            </label>
                                            <select
                                                id="status"
                                                name="status"
                                                defaultValue="pending"
                                                className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            >
                                                <option value="pending">
                                                    Pending
                                                </option>
                                                <option value="in_progress">
                                                    In progress
                                                </option>
                                                <option value="completed">
                                                    Completed
                                                </option>
                                            </select>
                                            {errors.status && (
                                                <p className="text-sm text-red-500">
                                                    {errors.status}
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid gap-2">
                                            <label
                                                className="text-sm font-medium"
                                            >
                                                Assign employees
                                            </label>
                                            <div className="grid gap-2 rounded-md border border-input bg-background p-3">
                                                {employees.map((employee) => {
                                                    const checkboxId = `user-${employee.id}`;

                                                    return (
                                                        <label
                                                            key={employee.id}
                                                            htmlFor={checkboxId}
                                                            className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted/60"
                                                        >
                                                            <input
                                                                id={checkboxId}
                                                                name="user_ids[]"
                                                                type="checkbox"
                                                                value={employee.id}
                                                                className="h-4 w-4 rounded border-input text-black focus-visible:ring-2 focus-visible:ring-ring"
                                                            />
                                                            <span>{employee.name}</span>
                                                            <span className="text-muted-foreground">
                                                                {employee.email}
                                                            </span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                Select one or more employees.
                                            </p>
                                            {errors.user_ids && (
                                                <p className="text-sm text-red-500">
                                                    {errors.user_ids}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex h-10 items-center justify-center rounded-md bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black"
                                        >
                                            Create task
                                        </button>
                                    </>
                                )}
                            </Form>
                        </section>

                        <section id="tasks" className="space-y-6">
                            <div id="users" className="rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border">
                                <h2 className="text-lg font-semibold">
                                    All Tasks
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Every task and who is assigned to it.
                                </p>

                                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                                    {tasks.length ? (
                                        tasks.map((task) => (
                                            <article
                                                key={task.id}
                                                className="rounded-2xl border border-border/70 p-5"
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <div>
                                                        <h3 className="text-base font-semibold">
                                                            {task.title}
                                                        </h3>
                                                        <p className="mt-1 text-sm text-muted-foreground">
                                                            {task.description ||
                                                                'No description provided.'}
                                                        </p>
                                                    </div>
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusTone(task.status)}`}
                                                    >
                                                        {statusLabel(
                                                            task.status,
                                                        )}
                                                    </span>
                                                </div>

                                                <div className="mt-4 space-y-2">
                                                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                                        Assigned employees
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {task.users.map(
                                                            (employee) => (
                                                                <span
                                                                    key={employee.id}
                                                                    className="rounded-full border border-border px-3 py-1 text-xs"
                                                                >
                                                                    {
                                                                        employee.name
                                                                    }
                                                                </span>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            </article>
                                        ))
                                    ) : (
                                        <p className="text-sm text-muted-foreground">
                                            No tasks have been created yet.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </section>
                    </div>
                ) : (
                    <section id="tasks" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
                                    No tasks are currently assigned to you.
                                </p>
                            </div>
                        )}
                    </section>
                )}
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
