import { Link, usePage } from '@inertiajs/react';
import {
    BookOpen,
    ClipboardList,
    FolderGit2,
    LayoutGrid,
    UserPen,
} from 'lucide-react';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import tasks from '@/routes/tasks';
import type { NavItem } from '@/types';

const footerNavItems: NavItem[] = [
];

export function AppSidebar() {
    const { auth } = usePage<{
        auth: {
            user: {
                role: 'admin' | 'employee';
            };
        };
    }>().props;

    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: 'Tasks',
            href: tasks.index(),
            icon: ClipboardList,
        },
        ...(auth.user.role === 'admin'
            ? [
                  {
                      title: 'User Management',
                      href: '/user-management',
                      icon: UserPen,
                  },
              ]
            : []),
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch aria-label="InfinityHub Dashboard">
                                <img
                                    src="/ih-logo-landscape-scaled.png"
                                    alt="InfinityHub Dashboard"
                                    className="h-10 w-auto max-w-[10rem] shrink-0 object-contain"
                                />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
