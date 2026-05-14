import { usePage } from '@inertiajs/react';
import { ChevronsUpDown } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { UserMenuContent } from '@/components/user-menu-content';
import { useIsMobile } from '@/hooks/use-mobile';

export function NavUser() {
    const { auth } = usePage().props;
    const { state } = useSidebar();
    const isMobile = useIsMobile();

    if (!auth.user) {
        return null;
    }

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            className="group mt-2 h-auto rounded-3xl border border-sidebar-border/60 bg-gradient-to-br from-sidebar-accent/10 via-sidebar-accent/5 to-transparent px-3 py-3 text-sidebar-accent-foreground shadow-[0_12px_30px_-24px_rgba(0,0,0,0.95)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sidebar-border data-[state=open]:border-sidebar-border data-[state=open]:bg-sidebar-accent/15"
                            data-test="sidebar-menu-button"
                        >
                            <div className="flex w-full items-center gap-3 text-left">
                                <div className="relative">
                                    <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-orange-400/70 via-cyan-400/70 to-yellow-400/70 opacity-80 blur-[1px]" />
                                    <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-sidebar-border/70 bg-sidebar">
                                        {auth.user.avatar ? (
                                            <img
                                                src={auth.user.avatar}
                                                alt={auth.user.name}
                                                className="h-full w-full rounded-full object-cover"
                                            />
                                        ) : (
                                            <span className="text-sm font-semibold uppercase text-sidebar-foreground">
                                                {auth.user.name
                                                    .split(/\s+/)
                                                    .filter(Boolean)
                                                    .map((part) => part[0])
                                                    .join('')
                                                    .slice(0, 2)}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="truncate text-sm font-semibold">
                                            {auth.user.name}
                                        </span>
                                        <span className="rounded-full border border-sidebar-border/70 bg-background/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                                            {auth.user.role}
                                        </span>
                                    </div>
                                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                        Open account menu
                                    </p>
                                </div>

                                <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
                            </div>
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-72 overflow-hidden rounded-3xl border border-border/70 bg-background p-2 shadow-2xl"
                        align="end"
                        side={
                            isMobile
                                ? 'bottom'
                                : state === 'collapsed'
                                  ? 'left'
                                  : 'bottom'
                        }
                    >
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
