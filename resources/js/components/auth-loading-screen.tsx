import { Spinner } from '@/components/ui/spinner';

type Props = {
    title: string;
    description: string;
};

export default function AuthLoadingScreen({
    title,
    description,
}: Props) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background/95 px-4 backdrop-blur-xl">
            <style>{`
                @keyframes ih-logo-float {
                    0%,
                    100% {
                        transform: translateY(0) scale(1);
                    }
                    25% {
                        transform: translateY(-6px) scale(1.01);
                    }
                    50% {
                        transform: translateY(0) scale(1.02);
                    }
                    75% {
                        transform: translateY(6px) scale(1.01);
                    }
                }
            `}</style>

            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl animate-pulse"
                    style={{ animationDelay: '400ms' }}
                />
                <div
                    className="absolute bottom-[-6rem] right-[-4rem] h-64 w-64 rounded-full bg-black/10 blur-3xl animate-pulse dark:bg-white/10"
                    style={{ animationDelay: '1100ms' }}
                />
            </div>

            <div className="relative flex w-full max-w-sm flex-col items-center rounded-3xl border border-sidebar-border/70 bg-background p-8 text-center shadow-2xl dark:border-sidebar-border">
                <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-muted/40 px-6">
                    <div className="absolute inset-2 rounded-[1.15rem] border border-orange-500/15 animate-[spin_22s_linear_infinite]" />
                    <div className="absolute inset-3 rounded-[1rem] border border-orange-500/10 animate-[spin_16s_linear_infinite_reverse]" />
                    <div
                        className="absolute h-20 w-20 rounded-full bg-orange-500/10 blur-2xl animate-pulse"
                        style={{ animationDelay: '650ms' }}
                    />
                    <div
                        className="relative z-10 flex items-center justify-center"
                        style={{
                            animation: 'ih-logo-float 5.8s ease-in-out infinite',
                            animationDelay: '900ms',
                        }}
                    >
                        <img
                            src="/ih-logo-landscape-scaled.png"
                            alt="InfinityHub"
                            className="h-12 w-auto object-contain drop-shadow-[0_0_18px_rgba(249,115,22,0.22)]"
                        />
                    </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Spinner className="size-4" />
                    <span>Loading</span>
                </div>

                <h1 className="mt-4 text-2xl font-semibold tracking-tight">
                    {title}
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    {description}
                </p>
            </div>
        </div>
    );
}