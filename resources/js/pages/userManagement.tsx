import { Form, Head, usePage } from '@inertiajs/react';
import { dashboard } from '@/routes';

type Employee = {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'employee';
    avatar: string | null;
    tasks_count: number;
};

type Props = {
    employees: Employee[];
};

function getInitials(name: string) {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
}

export default function UserManagement({ employees }: Props) {
    const { auth } = usePage().props;

    const employeeCount = employees.length;
    const adminCount = employees.filter((employee) => employee.role === 'admin').length;
    const totalTasks = employees.reduce(
        (sum, employee) => sum + employee.tasks_count,
        0,
    );

    return (
        <>
            <Head title="User Management" />

            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 md:p-8">
                <section className="relative overflow-hidden rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border md:p-8">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_35%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_30%)]" />

                    <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                        <div>
                            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                Employee profiles
                            </p>
                            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                                User Management
                            </h1>
                            <p className="mt-3 max-w-2xl text-muted-foreground">
                                Review employee profiles, see their current
                                position, and update that position from the same
                                screen.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border/70 bg-muted/40 px-4 py-3">
                            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                Signed in as
                            </p>
                            <p className="mt-1 text-sm font-medium text-foreground">
                                {auth.user.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {auth.user.role}
                            </p>
                        </div>
                    </div>

                    <div className="relative mt-6 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-border/70 bg-background/80 p-4 backdrop-blur">
                            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                Employees
                            </p>
                            <p className="mt-2 text-2xl font-semibold tracking-tight">
                                {employeeCount}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border/70 bg-background/80 p-4 backdrop-blur">
                            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                Admins
                            </p>
                            <p className="mt-2 text-2xl font-semibold tracking-tight">
                                {adminCount}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border/70 bg-background/80 p-4 backdrop-blur">
                            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                Assigned tasks
                            </p>
                            <p className="mt-2 text-2xl font-semibold tracking-tight">
                                {totalTasks}
                            </p>
                        </div>
                    </div>
                </section>

                {employees.length ? (
                    <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
                        {employees.map((employee) => (
                            <article
                                key={employee.id}
                                className="group rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-sidebar-border"
                            >
                                <div className="flex items-start gap-4">
                                    {employee.avatar ? (
                                        <img
                                            src={employee.avatar}
                                            alt={employee.name}
                                            className="h-14 w-14 rounded-full border border-border object-cover ring-4 ring-transparent transition group-hover:ring-muted/60"
                                        />
                                    ) : (
                                        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-muted text-base font-semibold ring-4 ring-transparent transition group-hover:ring-muted/60">
                                            {getInitials(employee.name)}
                                        </div>
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h2 className="text-lg font-semibold tracking-tight">
                                                {employee.name}
                                            </h2>
                                            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                                                {employee.role}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {employee.email}
                                        </p>
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            Assigned tasks: {employee.tasks_count}
                                        </p>
                                    </div>
                                </div>

                                <Form
                                    action={`/user-management/${employee.id}`}
                                    method="patch"
                                    options={{ preserveScroll: true }}
                                    className="mt-6 space-y-3"
                                >
                                    {({ processing, errors }) => (
                                        <>
                                            <div className="grid gap-2">
                                                <label
                                                    htmlFor={`role-${employee.id}`}
                                                    className="text-sm font-medium"
                                                >
                                                    Position
                                                </label>
                                                <select
                                                    id={`role-${employee.id}`}
                                                    name="role"
                                                    defaultValue={employee.role}
                                                    className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                                >
                                                    <option value="employee">
                                                        Employee
                                                    </option>
                                                    <option value="admin">
                                                        Admin
                                                    </option>
                                                </select>
                                                {errors.role && (
                                                    <p className="text-sm text-red-500">
                                                        {errors.role}
                                                    </p>
                                                )}
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="inline-flex h-10 items-center justify-center rounded-md bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black"
                                            >
                                                Update position
                                            </button>
                                        </>
                                    )}
                                </Form>
                            </article>
                        ))}
                    </section>
                ) : (
                    <div className="rounded-3xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border">
                        <p className="text-sm text-muted-foreground">
                            No employee profiles are available right now.
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}

UserManagement.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'User Management',
            href: '/user-management',
        },
    ],
};