
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Utensils,
  Bike,
  CreditCard,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarInset } from '@/components/ui/sidebar';

function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/restaurants', label: 'Restaurants', icon: Utensils },
    { href: '/admin/riders', label: 'Riders', icon: Bike },
    { href: '/admin/payments', 'label': 'Payments', 'icon': CreditCard },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link href="/admin/dashboard" className="font-bold text-2xl text-primary font-headline group-data-[collapsible=icon]:hidden">
          Admin Panel
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <SidebarProvider>
      <div className="flex min-h-screen bg-background dark">
        <AdminSidebar />
        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-8 flex-1">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
