
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Loader2, LogOut, User as UserIcon, PanelLeft } from 'lucide-react';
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
  ClipboardList,
  BookOpen,
  Settings,
  BarChart3,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import LogoutDialog from '@/components/logout-dialog';
import ThemeToggleButton from '@/components/theme-toggle-button';
import NotificationBell from '@/components/notification-bell';

function VendorSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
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
    { href: '/vendor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/vendor/orders', label: 'Orders', icon: ClipboardList },
    { href: '/vendor/menu', label: 'Menu', icon: BookOpen },
    { href: '/vendor/reports', label: 'Reports', icon: BarChart3 },
    { href: '/vendor/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader className="flex items-center justify-between group-data-[collapsible=icon]:justify-center">
          <Link href="/vendor/dashboard" className="font-bold text-2xl text-primary font-headline group-data-[collapsible=icon]:hidden">
            Vendor Portal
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
                  <UserIcon />
                  <span>Account</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setShowLogoutDialog(true)} tooltip="Log Out" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                <LogOut />
                <span>Log Out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <Separator className="my-2" />
          <div className="flex items-center gap-2 group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:justify-center p-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://placehold.co/40x40" data-ai-hint="vendor avatar" />
              <AvatarFallback>V</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="font-semibold text-sm">{user?.displayName || 'Vendor'}</span>
              <span className="text-xs text-muted-foreground">Vendor</span>
            </div>
          </div>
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


export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login?redirect=/vendor/dashboard');
      } else if (user.role !== 'vendor') {
        router.push('/');
      }
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'vendor') {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <VendorSidebar />
        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col w-full">
            <header className="flex items-center justify-between md:hidden mb-4 border-b pb-4">
                <Link href="/vendor/dashboard" className="font-bold text-xl text-primary font-headline">
                    Vendor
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
