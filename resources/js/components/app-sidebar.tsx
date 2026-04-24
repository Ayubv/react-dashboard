import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid } from 'lucide-react';
import AppLogo from './app-logo';

// --- Menu items with optional role/permission ---
const mainNavItems: NavItem[] = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutGrid },

  {
    title: 'Permissions',
    url: '/permissions',
    icon: BookOpen,
    roles: ['superadmin','admin'],   // only superadmin and admin
    can: 'view permissions'  // optional permission check
  },

  {
    title: 'Roles',
    url: '/roles',
    icon: Folder,
   roles: ['superadmin','admin'],   // only superadmin and admin
    can: 'view roles'
  },

  {
    title: 'Products',
    url: '/products',
    icon: Folder,
    roles: ['superadmin','admin']           // only users with role 'user'
  },

{
    title: 'User',
    url: '/users',
    icon: Folder,
    roles: ['superadmin','admin']           // only users with role 'user'
  },


 {
    title: 'Products',
    url: '/products',
    icon: Folder,
    roles: ['user']           // only users with role 'user'
  },

];

// Footer items (optional)
const footerNavItems: NavItem[] = [];

export function AppSidebar() {
  // Get current user info from Inertia
  const { auth } = usePage().props as any;
  const userRoles: string[] = auth?.roles ?? [];
	console.log(userRoles)
  const userPermissions: string[] = auth?.permissions ?? [];

  // Filter menu by role and permission
  const filteredMainNav = mainNavItems.filter(item => {
    // No roles or permission required → show
    if (!item.roles && !item.can) return true;

    // Role check: only show if user has one of the allowed roles
    if (item.roles && item.roles.some(role => userRoles.includes(role))) return true;

    // Permission check: only show if user has the permission
    if (item.can && userPermissions.includes(item.can)) return true;

    return false; // hide menu
  });

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard" prefetch>
                <AppLogo />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={filteredMainNav} />
      </SidebarContent>

      <SidebarFooter>
        <NavFooter items={footerNavItems} className="mt-auto" />
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
