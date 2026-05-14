import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#09090b] p-6 md:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.1),transparent_34%),radial-gradient(circle_at_center,rgba(255,255,255,0.02),transparent_50%)]" />
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-[-8rem] left-[-6rem] h-80 w-80 rounded-full bg-[#f97316]/18 blur-3xl" />
                <div className="absolute right-[-6rem] bottom-[-8rem] h-80 w-80 rounded-full bg-[#f97316]/8 blur-3xl" />
            </div>

            <div className="relative grid w-full max-w-6xl gap-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-8">
                <section className="relative overflow-hidden">
                    <div>
                        <div className="rounded-[22px] border border-white/10 bg-transparent p-5 shadow-none md:p-6">
                            {children}
                        </div>
                    </div>
                </section>

                <div className="hidden min-h-[32rem] flex-col justify-start gap-12 text-white lg:flex lg:translate-y-10 xl:p-10">
                    <div className="space-y-6">
                        <div className="inline-flex text-xs font-semibold uppercase tracking-[0.22em] text-[#fdba74]">
                            InfinityHub Dashboard
                        </div>
                        <div className="max-w-sm space-y-4">
                            <h2 className="text-4xl font-semibold tracking-tight">
                                Orange energy.
                                <br />
                                Black structure.
                            </h2>
                            <p className="text-sm leading-6 text-white/70">
                                A clean workspace for tasks, users, and profile
                                management with a sharper visual rhythm.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-6 text-sm text-white/75">
                        <p>Task cards, employee assignment, and status flows in one place.</p>
                        <p className="text-[#fdba74]">
                            Built for a stronger orange, black, and white
                            identity.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
