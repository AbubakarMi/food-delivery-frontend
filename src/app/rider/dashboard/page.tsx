
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Map, DollarSign, History, Power, List, CheckCircle, Navigation, User as UserIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import LogoutDialog from '@/components/logout-dialog';
import { useToast } from '@/hooks/use-toast';
import ThemeToggleButton from '@/components/theme-toggle-button';
import NotificationBell from '@/components/notification-bell';

const availableDeliveries = [
  { id: 'DEL001', restaurant: 'Jollof & Co.', destination: '123 Fagge St.', distance: '2.5 km' },
  { id: 'DEL002', restaurant: 'The Suya Spot', destination: '456 Gwarzo Rd.', distance: '4.1 km' },
];

const deliveryHistory = [
  { id: 'DEL000', restaurant: 'Buka Specials', date: '2023-10-27', earnings: 2500 },
  { id: 'DEL999', restaurant: 'Mama Put', date: '2023-10-27', earnings: 2000 },
]

export default function RiderDashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogout = () => {
    try {
        logout();
        toast({ title: "Logged Out", description: "You have been successfully logged out." });
        router.push('/login');
    } catch (e: any) {
        toast({ title: "Logout Failed", description: e.message, variant: 'destructive'});
    }
  }

  return (
    <>
    <div className="bg-primary/5 min-h-screen">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
             <Avatar className="h-16 w-16 border-2 border-primary">
                <AvatarImage src="https://placehold.co/100x100" data-ai-hint="rider avatar" />
                <AvatarFallback>{user?.displayName?.charAt(0) ?? 'R'}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold font-headline">Rider Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {user?.displayName}!</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
             <div className="flex items-center gap-2 flex-grow sm:flex-grow-0">
                <Label htmlFor="online-toggle" className="font-semibold text-lg whitespace-nowrap">Go Online</Label>
                <Switch id="online-toggle" className="data-[state=checked]:bg-green-500" />
             </div>
             <div className="flex items-center gap-1">
                <ThemeToggleButton />
                <NotificationBell />
                <Button variant="outline" size="icon" asChild>
                    <Link href="/account">
                        <UserIcon className="h-5 w-5"/>
                        <span className="sr-only">Account</span>
                    </Link>
                </Button>
                <Button variant="outline" size="icon" onClick={() => setShowLogoutDialog(true)}>
                    <Power className="h-5 w-5"/>
                    <span className="sr-only">Logout</span>
                </Button>
             </div>
          </div>
        </header>

        {/* Earnings Summary */}
        <Card className="mb-8 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2"><DollarSign/>Today's Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">₦25,750</p>
            <p className="opacity-80">3 deliveries completed</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Available Deliveries */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-headline flex items-center gap-2"><List/> Available Deliveries</h2>
            <div className="space-y-4">
              {availableDeliveries.map(delivery => (
                <Card key={delivery.id}>
                  <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <p className="font-bold">{delivery.restaurant}</p>
                      <p className="text-sm text-muted-foreground">To: {delivery.destination}</p>
                      <Badge variant="secondary" className="mt-2">{delivery.distance}</Badge>
                    </div>
                    <div className="flex gap-2 self-stretch sm:self-center">
                        <Button variant="outline" size="icon"><Navigation/></Button>
                        <Button className="w-full sm:w-auto"><CheckCircle className="mr-2"/>Accept</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Delivery History */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-headline flex items-center gap-2"><History/> Delivery History</h2>
            <Card>
                <CardContent className="p-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Restaurant</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Earnings</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {deliveryHistory.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.restaurant}</TableCell>
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell className="text-right font-mono">₦{item.earnings.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </div>
    <LogoutDialog 
        open={showLogoutDialog} 
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogout}
      />
    </>
  );
}
