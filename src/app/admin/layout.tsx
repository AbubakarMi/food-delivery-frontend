
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Utensils,
  Bike,
  CreditCard,
  Settings,
  User as UserIcon,
  LogOut,
  PanelLeft,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import LogoutDialog from '@/components/logout-dialog';
import ThemeToggleButton from '@/components/theme-toggle-button';
import NotificationBell from '@/components/notification-bell';

function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogout = () => {
    try {
      logout();
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
      router.push('/');
    } catch (error: any) {
      toast({
        title: "Logout Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const menuItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/restaurants', label: 'Restaurants', icon: Utensils },
    { href: '/admin/riders', label: 'Riders', icon: Bike },
    { href: '/admin/payments', 'label': 'Payments', 'icon': CreditCard },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex items-center justify-between">
        <Link href="/admin/dashboard" className="font-bold text-2xl text-primary font-headline group-data-[collapsible=icon]:hidden">
          Admin Panel
        </Link>
         <div className="group-data-[collapsible=icon]:hidden">
            <SidebarTrigger />
        </div>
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
       <SidebarFooter>
        <Separator className="my-2" />
         <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Toggle Theme">
                  <ThemeToggleButton />
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Notifications">
                    <NotificationBell />
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Account" isActive={pathname === '/account'}>
                    <Link href="/account">
                        <UserIcon/>
                        <span>Account</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setShowLogoutDialog(true)} tooltip="Log Out" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                    <LogOut/>
                    <span>Log Out</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
    <LogoutDialog 
        open={showLogoutDialog} 
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogout}
      />
    </>
  );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login?redirect=/admin/dashboard');
      } else if (user.role !== 'admin') {
        router.push('/');
      }
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'admin') {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
     <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col w-full">
            <header className="flex items-center justify-between md:hidden mb-4 border-b pb-4">
                <Link href="/admin/dashboard" className="font-bold text-xl text-primary font-headline">
                  Admin
                </Link>
                <SidebarTrigger>
                    <PanelLeft/>
                </SidebarTrigger>
            </header>
            <main className="flex-grow">{children}</main>
            <footer className="text-center text-xs text-muted-foreground pt-8">
              <p>Powered by <a href="#" className="font-semibold text-primary hover:underline">Nubenta Technology</a></p>
            </footer>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
